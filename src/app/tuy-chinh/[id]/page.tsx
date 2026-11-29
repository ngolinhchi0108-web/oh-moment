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

export default function CustomizePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string>("Chưa lưu");
  const [form, setForm] = useState({
    groomName: "Minh",
    brideName: "Lan",
    groomFullName: "Trần Nhật Minh",
    brideFullName: "Nguyễn Ngọc Lan",
    groomParents: "Ông Trần Văn Hùng & Bà Lê Thị Mai",
    brideParents: "Ông Nguyễn Đức Thành & Bà Phạm Thu Hà",
    solarDate: "25 . 12 . 2026",
    lunarDate: "16 . 11 . Bính Ngọ",
    time: "17:30",
    ceremonyType: "Thành hôn & Tiệc cưới",
    venue: "Metropole Hanoi, 15 Ngô Quyền, Hoàn Kiếm",
    mapUrl: "https://maps.google.com",
    invitationText:
      "Trân trọng kính mời tới dự bữa tiệc thân mật chung vui cùng gia đình chúng tôi.",
    paletteIndex: 0,
    fontStyle: "serif" as "serif" | "sans",
  });

  useEffect(() => {
    async function loadDesign() {
      if (!params.id) return;
      const { data } = await supabase
        .from("designs")
        .select("content")
        .eq("id", params.id)
        .single();

      if (data?.content) {
        setForm((prev) => ({ ...prev, ...data.content }));
        setLastSaved("Đã đồng bộ bản nháp");
      }
    }
    loadDesign();
  }, [params.id]);

  async function saveDraft(nextRoute?: string) {
    if (!params.id) return;
    setSaving(true);
    const { error } = await supabase
      .from("designs")
      .update({
        content: form,
        updated_at: new Date().toISOString(),
      })
      .eq("id", params.id);

    setSaving(false);
    if (!error) {
      const now = new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
      });
      setLastSaved(`Đã lưu lúc ${now}`);
      if (nextRoute) router.push(nextRoute);
    } else {
      alert("Lỗi lưu bản nháp: " + error.message);
    }
  }

  const palette = PALETTES[form.paletteIndex] || PALETTES[0];
  const fontClass = form.fontStyle === "serif" ? "font-serif" : "font-sans";

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      {/* Thanh tiến trình chỉnh sửa */}
      <div className="border-b border-[#1A1A1A]/10 bg-[#EAE3D5]/50">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-3 md:px-10">
          <div className="flex items-center gap-4 text-xs">
            <span className="font-serif text-base">
              {form.groomName} &amp; {form.brideName}
            </span>
            <span className="text-[#8A8378]">·</span>
            <span className="text-[11px] tracking-[0.12em] text-[#8A8378] uppercase">
              {saving ? "Đang lưu..." : lastSaved}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => saveDraft()}
              className="cursor-pointer border border-[#1A1A1A]/30 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition hover:border-[#1A1A1A]"
            >
              Lưu nháp
            </button>
            <button
              type="button"
              onClick={() => saveDraft(`/xem-thu/${params.id}`)}
              className="cursor-pointer bg-[#1A1A1A] px-4 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A]"
            >
              Xem toàn màn hình
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1280px] px-6 py-8 md:px-10 md:py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* CỘT TRÁI: Bảng điều khiển 4 bước */}
          <div className="border border-[#1A1A1A]/15 bg-white/75 p-6 lg:col-span-5">
            {/* 4 Tab bước */}
            <div className="grid grid-cols-4 border-b border-[#1A1A1A]/15 pb-3 text-[10px] font-medium tracking-[0.1em] uppercase">
              {[
                { n: 1, label: "1. Tên & Ngày" },
                { n: 2, label: "2. Lời mời" },
                { n: 3, label: "3. Màu & Font" },
                { n: 4, label: "4. Địa điểm" },
              ].map((t) => (
                <button
                  key={t.n}
                  type="button"
                  onClick={() => setStep(t.n as 1 | 2 | 3 | 4)}
                  className={`cursor-pointer py-1.5 text-left transition ${
                    step === t.n
                      ? "font-semibold text-[#B5654A] underline underline-offset-4"
                      : "text-[#8A8378] hover:text-[#1A1A1A]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Nội dung từng bước */}
            <div className="mt-6 space-y-4">
              {step === 1 && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                        Tên gọi chú rể
                      </label>
                      <input
                        type="text"
                        value={form.groomName}
                        onChange={(e) =>
                          setForm({ ...form, groomName: e.target.value })
                        }
                        className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                        Tên gọi cô dâu
                      </label>
                      <input
                        type="text"
                        value={form.brideName}
                        onChange={(e) =>
                          setForm({ ...form, brideName: e.target.value })
                        }
                        className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                        Họ tên đầy đủ chú rể
                      </label>
                      <input
                        type="text"
                        value={form.groomFullName}
                        onChange={(e) =>
                          setForm({ ...form, groomFullName: e.target.value })
                        }
                        className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                        Họ tên đầy đủ cô dâu
                      </label>
                      <input
                        type="text"
                        value={form.brideFullName}
                        onChange={(e) =>
                          setForm({ ...form, brideFullName: e.target.value })
                        }
                        className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                        Ngày dương lịch
                      </label>
                      <input
                        type="text"
                        value={form.solarDate}
                        onChange={(e) =>
                          setForm({ ...form, solarDate: e.target.value })
                        }
                        className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                        Ngày âm lịch
                      </label>
                      <input
                        type="text"
                        value={form.lunarDate}
                        onChange={(e) =>
                          setForm({ ...form, lunarDate: e.target.value })
                        }
                        className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                        Giờ tổ chức
                      </label>
                      <input
                        type="text"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                        Nghi thức
                      </label>
                      <input
                        type="text"
                        value={form.ceremonyType}
                        onChange={(e) =>
                          setForm({ ...form, ceremonyType: e.target.value })
                        }
                        className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                      Nhà trai
                    </label>
                    <input
                      type="text"
                      value={form.groomParents}
                      onChange={(e) =>
                        setForm({ ...form, groomParents: e.target.value })
                      }
                      className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                      Nhà gái
                    </label>
                    <input
                      type="text"
                      value={form.brideParents}
                      onChange={(e) =>
                        setForm({ ...form, brideParents: e.target.value })
                      }
                      className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                      Lời mời
                    </label>
                    <textarea
                      rows={3}
                      value={form.invitationText}
                      onChange={(e) =>
                        setForm({ ...form, invitationText: e.target.value })
                      }
                      className="mt-1 w-full border border-[#1A1A1A]/20 bg-white/60 p-2.5 text-sm focus:border-[#B5654A] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div>
                    <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                      Bảng màu chất giấy
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {PALETTES.map((p, idx) => (
                        <button
                          key={p.name}
                          type="button"
                          onClick={() => setForm({ ...form, paletteIndex: idx })}
                          className={`flex cursor-pointer items-center gap-3 border p-2.5 text-left text-xs transition ${
                            form.paletteIndex === idx
                              ? "border-[#1A1A1A] bg-[#EAE3D5]/70 font-medium"
                              : "border-[#1A1A1A]/15"
                          }`}
                        >
                          <span
                            className="h-5 w-5 border border-[#1A1A1A]/20"
                            style={{ backgroundColor: p.bg }}
                          />
                          <span>{p.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2">
                    <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                      Kiểu chữ tiêu đề
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, fontStyle: "serif" })}
                        className={`cursor-pointer border py-2.5 font-serif text-base ${
                          form.fontStyle === "serif"
                            ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#F7F3EC]"
                            : "border-[#1A1A1A]/20"
                        }`}
                      >
                        Playfair Editorial
                      </button>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, fontStyle: "sans" })}
                        className={`cursor-pointer border py-2.5 font-sans text-sm ${
                          form.fontStyle === "sans"
                            ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#F7F3EC]"
                            : "border-[#1A1A1A]/20"
                        }`}
                      >
                        Be Vietnam Hiện đại
                      </button>
                    </div>
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <div>
                    <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                      Địa điểm tổ chức
                    </label>
                    <input
                      type="text"
                      value={form.venue}
                      onChange={(e) => setForm({ ...form, venue: e.target.value })}
                      className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.12em] text-[#8A8378] uppercase">
                      Link bản đồ (Google Maps)
                    </label>
                    <input
                      type="text"
                      value={form.mapUrl}
                      onChange={(e) =>
                        setForm({ ...form, mapUrl: e.target.value })
                      }
                      className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Điều hướng bước & Chuyển sang Chặng 4 (Quyết) */}
            <div className="mt-8 flex items-center justify-between border-t border-[#1A1A1A]/15 pt-5">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((step - 1) as 1 | 2 | 3 | 4)}
                  className="cursor-pointer text-xs tracking-[0.12em] uppercase hover:text-[#B5654A]"
                >
                  ← Bước trước
                </button>
              ) : (
                <Link
                  href="/bo-suu-tap"
                  className="text-xs tracking-[0.12em] text-[#8A8378] uppercase hover:text-[#1A1A1A]"
                >
                  ← Đổi mẫu
                </Link>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((step + 1) as 1 | 2 | 3 | 4)}
                  className="cursor-pointer bg-[#1A1A1A] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A]"
                >
                  Bước tiếp theo →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => saveDraft(`/xem-thu/${params.id}`)}
                  className="cursor-pointer bg-[#B5654A] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition hover:bg-[#1A1A1A]"
                >
                  Hoàn tất &amp; Xem thử
                </button>
              )}
            </div>
          </div>

          {/* CỘT PHẢI: Bản thiệp xem thử trực tiếp + Watermark XEM THỬ */}
          <div className="lg:col-span-7">
            <div
              className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden border border-[#1A1A1A]/10 p-8 md:p-12"
              style={{ backgroundColor: palette.bg }}
            >
              {/* Watermark chéo XEM THỬ trước khi thanh toán */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="-rotate-12 select-none font-serif text-6xl tracking-[0.3em] text-[#1A1A1A]/[0.08] uppercase md:text-7xl">
                  XEM THỬ
                </span>
              </div>

              <div
                className="relative z-10 w-full max-w-[420px] border border-[#1A1A1A]/15 px-8 py-10 text-center shadow-sm"
                style={{ backgroundColor: palette.card, color: palette.text }}
              >
                <p className="text-[10px] tracking-[0.22em] opacity-65 uppercase">
                  {form.ceremonyType}
                </p>
                <p className="mt-3 text-[11px] opacity-75">
                  {form.groomFullName} &amp; {form.brideFullName}
                </p>
                <h2 className={`mt-5 text-4xl leading-snug ${fontClass}`}>
                  {form.groomName} <span className="italic">&amp;</span> {form.brideName}
                </h2>
                <div
                  className="mx-auto my-5 h-[1px] w-12"
                  style={{ backgroundColor: palette.accent }}
                />
                <p className="text-xs tracking-[0.16em] uppercase">
                  {form.time} · {form.solarDate}
                </p>
                <p className="mt-1 text-[11px] opacity-70">Âm lịch: {form.lunarDate}</p>
                <p className="mt-5 text-xs leading-relaxed opacity-85">
                  {form.invitationText}
                </p>
                <p className="mt-5 border-t border-current/15 pt-4 text-[11px] opacity-80">
                  {form.venue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}