import Link from "next/link";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";

export default async function CollectionPage({
  searchParams,
}: {
  searchParams: Promise<{ phongCach?: string }>;
}) {
  const { phongCach } = await searchParams;

  let query = supabase
    .from("templates")
    .select("id, slug, name, code_no, style_tag, description, template_versions(base_price)")
    .eq("status", "published")
    .order("created_at", { ascending: true });

  if (phongCach && phongCach !== "tat-ca") {
    query = query.eq("style_tag", phongCach);
  }

  const { data: templates } = await query;
  const list = templates || [];

  const filters = [
    { label: "Tất cả", value: "tat-ca" },
    { label: "Tạp chí cưới", value: "tap-chi-cuoi" },
    { label: "Giấy và mực", value: "giay-va-muc" },
    { label: "Á Đông đương đại", value: "a-dong-duong-dai" },
  ];

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        {/* Header Bộ sưu tập */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#1A1A1A]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-[#8A8378] uppercase">
              TRANG CHỦ / BỘ SƯU TẬP
            </p>
            <h1 className="mt-2 font-serif text-5xl md:text-6xl">Thiệp cưới</h1>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#1A1A1A]/75">
            Mỗi mẫu do nhà thiết kế tuyển chọn. Bấm vào mẫu bất kỳ để thử với tên của hai bạn.
          </p>
        </div>

        {/* Thanh bộ lọc phong cách */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1A1A]/15 py-4">
          <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.12em] uppercase">
            <span className="text-[#8A8378]">Phong cách:</span>
            {filters.map((f) => {
              const active = (phongCach || "tat-ca") === f.value;
              return (
                <Link
                  key={f.value}
                  href={f.value === "tat-ca" ? "/bo-suu-tap" : `/bo-suu-tap?phongCach=${f.value}`}
                  className={`px-3 py-1.5 transition ${
                    active
                      ? "bg-[#1A1A1A] text-[#F7F3EC]"
                      : "hover:bg-[#EAE3D5]"
                  }`}
                >
                  {f.label}
                </Link>
              );
            })}
          </div>
          <span className="text-[11px] tracking-[0.14em] text-[#8A8378] uppercase">
            Hiển thị {list.length} mẫu
          </span>
        </div>

        {/* Lưới danh sách mẫu */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
          {list.map((tpl, idx) => {
            const price = tpl.template_versions?.[0]?.base_price || 299000;
            return (
              <Link
                key={tpl.id}
                href={`/mau/${tpl.slug}`}
                className={`group block ${idx === 0 ? "md:col-span-6" : "md:col-span-4"}`}
              >
                <div className="flex aspect-[4/5] w-full items-center justify-center border border-[#1A1A1A]/10 bg-[#EAE3D5] p-8 transition group-hover:border-[#B5654A]">
                  <div className="flex h-3/4 w-3/4 flex-col items-center justify-center bg-white p-6 text-center shadow-xs transition duration-300 group-hover:scale-[1.02]">
                    <span className="text-[9px] tracking-[0.2em] text-[#8A8378] uppercase">
                      TRÂN TRỌNG KÍNH MỜI
                    </span>
                    <span className="mt-4 font-serif text-2xl">Minh &amp; Lan</span>
                    <span className="mt-3 text-[10px] tracking-[0.15em] text-[#8A8378]">
                      25 . 12 . 2026
                    </span>
                  </div>
                </div>
                <div className="mt-3.5 flex items-baseline justify-between">
                  <div>
                    <h2 className="font-serif text-2xl transition group-hover:text-[#B5654A]">
                      {tpl.name}
                    </h2>
                    <p className="mt-1 text-[11px] tracking-[0.14em] text-[#8A8378] uppercase">
                      {tpl.code_no}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#B5654A]">
                    Từ {price.toLocaleString("vi-VN")} đ
                  </span>
                </div>
              </Link>
            );
          })}

          {/* Thẻ biên tập chọn */}
          <div className="flex flex-col justify-between border border-[#1A1A1A]/20 bg-white/60 p-7 md:col-span-2">
            <div>
              <span className="text-[10px] tracking-[0.18em] text-[#B5654A] uppercase">
                BIÊN TẬP CHỌN
              </span>
              <h3 className="mt-3 font-serif text-2xl leading-snug">
                Sáu mẫu cho một lễ cưới <span className="italic">mùa đông</span>
              </h3>
            </div>
            <Link
              href="/cam-hung"
              className="mt-6 inline-block border-b border-[#1A1A1A] pb-0.5 text-[11px] font-medium tracking-[0.14em] uppercase hover:border-[#B5654A] hover:text-[#B5654A]"
            >
              Đọc tiếp
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}