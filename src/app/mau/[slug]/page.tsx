"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";

const PALETTES = [
  { name: "Vỏ ngà", bg: "#F7F3EC", card: "#FFFFFF", text: "#1A1A1A", accent: "#B5654A" },
  { name: "Đất nung", bg: "#EAE0D5", card: "#FBF9F5", text: "#2B1B17", accent: "#B5654A" },
  { name: "Á Đông", bg: "#8C1C13", card: "#F7F3EC", text: "#2B1B17", accent: "#D9B26F" },
  { name: "Mực đêm", bg: "#1A1A1A", card: "#F7F3EC", text: "#1A1A1A", accent: "#8A8378" },
];

export default function TemplatePreviewPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();

  const [template, setTemplate] = useState<any>(null);
  const [groom, setGroom] = useState("Minh");
  const [bride, setBride] = useState("Lan");
  const [weddingDate, setWeddingDate] = useState("25 . 12 . 2026");
  const [selectedPalette, setSelectedPalette] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadTemplate() {
      const { data } = await supabase
        .from("templates")
        .select("*, template_versions(id, base_price)")
        .eq("slug", params.slug)
        .single();
      if (data) setTemplate(data);
    }
    if (params.slug) loadTemplate();
  }, [params.slug]);

  async function handleStartCustomize() {
    if (!template?.template_versions?.[0]?.id) return;
    setSaving(true);

    const sessionId =
      localStorage.getItem("oh_session_id") || crypto.randomUUID();
    localStorage.setItem("oh_session_id", sessionId);

    const { data, error } = await supabase
      .from("designs")
      .insert({
        session_id: sessionId,
        template_version_id: template.template_versions[0].id,
        status: "draft",
        content: {
          groomName: groom,
          brideName: bride,
          groomFullName: `Trần Nhật ${groom}`,
          brideFullName: `Nguyễn Ngọc ${bride}`,
          groomParents: "Ông bà ...",
          brideParents: "Ông bà ...",
          solarDate: weddingDate,
          lunarDate: "Tự động tính",
          time: "17:30",
          ceremonyType: "Thành hôn / Vu quy",
          venue: "Tên nhà hàng, địa chỉ",
          mapUrl: "",
          invitationText:
            "Trân trọng kính mời tới dự bữa tiệc thân mật chung vui cùng gia đình chúng tôi.",
          paletteIndex: selectedPalette,
        },
      })
      .select("id")
      .single();

    setSaving(false);
    if (data?.id) {
      router.push(`/tuy-chinh/${data.id}`);
    } else {
      alert("Chưa tạo được bản nháp: " + error?.message);
    }
  }

  const palette = PALETTES[selectedPalette];
  const price = template?.template_versions?.[0]?.base_price || 299000;

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-10 md:px-10 md:py-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Cột trái: Thiệp xem thử nhảy chữ trực tiếp */}
          <div className="md:col-span-7">
            <div
              className="flex aspect-[4/5] w-full items-center justify-center border border-[#1A1A1A]/10 p-8 transition-colors duration-300 md:p-14"
              style={{ backgroundColor: palette.bg }}
            >
              <div
                className="flex h-full max-h-[500px] w-full max-w-[360px] flex-col items-center justify-center border border-[#1A1A1A]/10 px-8 py-12 text-center shadow-sm transition-colors duration-300"
                style={{ backgroundColor: palette.card, color: palette.text }}
              >
                <p className="text-[10px] tracking-[0.22em] opacity-60 uppercase">
                  TRÂN TRỌNG KÍNH MỜI
                </p>
                <p className="mt-8 font-serif text-4xl leading-snug md:text-5xl">
                  {groom || "Minh"}
                  <span className="my-1 block font-serif text-xl italic opacity-70">
                    và
                  </span>
                  {bride || "Lan"}
                </p>
                <div
                  className="mx-auto my-6 h-[1px] w-12"
                  style={{ backgroundColor: palette.accent }}
                />
                <p className="text-xs tracking-[0.2em] opacity-75">
                  {weddingDate || "25 . 12 . 2026"}
                </p>
              </div>
            </div>
          </div>

          {/* Cột phải: Thông tin mẫu & Khung thử với tên của bạn */}
          <div className="flex flex-col justify-center md:col-span-5">
            <p className="text-[11px] tracking-[0.18em] text-[#8A8378] uppercase">
              THIỆP CƯỚI / {template?.code_no || "NO. 12"}
            </p>
            <h1 className="mt-2 font-serif text-5xl">{template?.name || "Lặng"}</h1>
            <p className="mt-1 text-[11px] tracking-[0.14em] text-[#8A8378] uppercase">
              THIẾT KẾ BỞI OART STUDIO
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#1A1A1A]/80">
              {template?.description ||
                "Mẫu tối giản hai dòng với tinh thần màu chất giấy, kiểu chữ, nhịp thở hợp."}
            </p>

            {/* Box thử tên ngay */}
            <div className="mt-7 border border-[#1A1A1A]/20 bg-white/70 p-5">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase">
                THỬ VỚI TÊN CỦA BẠN
              </p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                    Chú rể
                  </label>
                  <input
                    type="text"
                    value={groom}
                    onChange={(e) => setGroom(e.target.value)}
                    className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 font-serif text-lg focus:border-[#B5654A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                    Cô dâu
                  </label>
                  <input
                    type="text"
                    value={bride}
                    onChange={(e) => setBride(e.target.value)}
                    className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 font-serif text-lg focus:border-[#B5654A] focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                  Ngày dự kiến
                </label>
                <input
                  type="text"
                  value={weddingDate}
                  onChange={(e) => setWeddingDate(e.target.value)}
                  className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm tracking-[0.14em] focus:border-[#B5654A] focus:outline-none"
                />
              </div>
              <p className="mt-2.5 text-[11px] text-[#8A8378]">
                Thiệp bên trái đổi theo ngay khi bạn gõ.
              </p>
            </div>

            {/* Phối màu */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-[11px] tracking-[0.14em] text-[#8A8378] uppercase">
                Phối màu:
              </span>
              {PALETTES.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setSelectedPalette(i)}
                  title={p.name}
                  className={`h-6 w-6 border transition ${
                    selectedPalette === i
                      ? "scale-110 border-[#1A1A1A] ring-1 ring-[#1A1A1A]"
                      : "border-[#1A1A1A]/25"
                  }`}
                  style={{ backgroundColor: p.bg }}
                />
              ))}
            </div>

            {/* Nút hành động chính */}
            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={handleStartCustomize}
                disabled={saving}
                className="flex-1 cursor-pointer bg-[#1A1A1A] px-6 py-3.5 text-xs font-medium tracking-[0.15em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A] disabled:opacity-50"
              >
                {saving ? "Đang tạo bản nháp..." : "Tùy chỉnh mẫu này"}
              </button>
              <Link
                href="/bo-suu-tap"
                className="border border-[#1A1A1A]/25 px-4 py-3.5 text-xs tracking-[0.12em] uppercase hover:border-[#1A1A1A]"
              >
                Mẫu khác
              </Link>
            </div>

            <p className="mt-3 text-xs text-[#8A8378]">
              Từ <strong className="text-[#1A1A1A]">{price.toLocaleString("vi-VN")} đ</strong>. Chưa cần tài khoản, chỉ trả tiền khi đã ưng bản xem thử.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}