import Link from "next/link";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";

export default async function HomePage() {
  // Lấy danh sách mẫu đã xuất bản từ Supabase
  const { data: templates } = await supabase
    .from("templates")
    .select("id, slug, name, code_no, style_tag, description")
    .eq("status", "published")
    .order("created_at", { ascending: true });

  const featuredTemplates = templates && templates.length > 0 ? templates : [];

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* 1. HERO SECTION — Tạp chí cưới */}
        <section className="grid grid-cols-1 gap-10 border-b border-[#1A1A1A]/15 py-14 md:grid-cols-12 md:py-20">
          <div className="flex flex-col justify-center md:col-span-6">
            <p className="mb-4 text-[11px] font-medium tracking-[0.2em] text-[#8A8378] uppercase">
              SỐ ĐẶC BIỆT · MÙA CƯỚI 2026
            </p>
            <h1 className="font-serif text-5xl leading-[1.08] font-normal tracking-tight md:text-7xl">
              Lời mời
              <br />
              đầu tiên
              <br />
              <span className="italic">của ngày ấy</span>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#1A1A1A]/80 md:text-base">
              Chọn một mẫu thiệp được tuyển chọn, điền tên hai bạn và xem thử ngay trước khi quyết định.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/bo-suu-tap"
                className="bg-[#1A1A1A] px-6 py-3.5 text-xs font-medium tracking-[0.15em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A]"
              >
                Xem bộ sưu tập
              </Link>
              <Link
                href="/mau/lang"
                className="border-b border-[#1A1A1A] pb-1 text-xs font-medium tracking-[0.15em] uppercase transition hover:border-[#B5654A] hover:text-[#B5654A]"
              >
                Thử với tên của bạn
              </Link>
            </div>
          </div>

          {/* Khung ảnh bìa tỉ lệ 4:5 theo nguyên tắc Frame 04 */}
          <div className="md:col-span-6">
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-[#1A1A1A]/10 bg-[#EAE3D5] p-8 text-center">
              <div className="w-full max-w-[280px] border border-[#1A1A1A]/10 bg-white px-8 py-14 shadow-sm">
                <p className="text-[10px] tracking-[0.22em] text-[#8A8378] uppercase">
                  TRÂN TRỌNG KÍNH MỜI
                </p>
                <p className="mt-6 font-serif text-3xl leading-snug">
                  Minh <span className="italic">&amp;</span> Lan
                </p>
                <div className="mx-auto my-5 h-[1px] w-10 bg-[#1A1A1A]/30" />
                <p className="text-xs tracking-[0.18em] text-[#8A8378]">25 . 12 . 2026</p>
              </div>
            </div>
            <p className="mt-2.5 text-right text-[11px] tracking-[0.14em] text-[#8A8378] uppercase">
              MẪU SỐ 12 “LẶNG” · BỞI OART STUDIO
            </p>
          </div>
        </section>

        {/* 2. BỐN NHÁNH DỊP SỬ DỤNG */}
        <section className="grid grid-cols-2 border-b border-[#1A1A1A]/15 md:grid-cols-4">
          {[
            { no: "01", title: "Thiệp cưới", href: "/bo-suu-tap?loai=thiep-cuoi" },
            { no: "02", title: "Tốt nghiệp", href: "/bo-suu-tap?loai=tot-nghiep" },
            { no: "03", title: "Sinh nhật", href: "/bo-suu-tap?loai=sinh-nhat" },
            { no: "04", title: "Doanh nghiệp", href: "/doanh-nghiep" },
          ].map((item, idx) => (
            <Link
              key={item.no}
              href={item.href}
              className={`group p-6 transition hover:bg-[#EAE3D5]/50 md:p-8 ${
                idx < 3 ? "border-r border-[#1A1A1A]/15" : ""
              }`}
            >
              <span className="block text-[11px] tracking-[0.15em] text-[#8A8378]">
                {item.no}
              </span>
              <span className="mt-2 block font-serif text-2xl transition group-hover:text-[#B5654A]">
                {item.title}
              </span>
            </Link>
          ))}
        </section>

        {/* 3. TUYỂN CHỌN CỦA BIÊN TẬP (Lưới bất đối xứng từ Supabase) */}
        <section className="border-b border-[#1A1A1A]/15 py-16 md:py-20">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Tuyển chọn
              <br />
              <span className="italic">của biên tập</span>
            </h2>
            <Link
              href="/bo-suu-tap"
              className="border-b border-[#1A1A1A] pb-1 text-xs font-medium tracking-[0.15em] uppercase transition hover:border-[#B5654A] hover:text-[#B5654A]"
            >
              Xem tất cả
            </Link>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
            {featuredTemplates.map((tpl, index) => {
              // Bố cục bất đối xứng: mẫu đầu 5 cột, mẫu hai 4 cột, mẫu ba 3 cột
              const colSpan =
                index === 0
                  ? "md:col-span-5"
                  : index === 1
                  ? "md:col-span-4 md:mt-10"
                  : "md:col-span-3 md:mt-4";

              return (
                <Link
                  key={tpl.id}
                  href={`/mau/${tpl.slug}`}
                  className={`group block ${colSpan}`}
                >
                  <div className="flex aspect-[4/5] w-full items-center justify-center border border-[#1A1A1A]/10 bg-[#EAE3D5] p-6 transition duration-300 group-hover:border-[#B5654A]">
                    <div className="flex h-3/4 w-3/4 flex-col items-center justify-center bg-white p-5 text-center shadow-xs transition duration-300 group-hover:scale-[1.02]">
                      <span className="text-[9px] tracking-[0.2em] text-[#8A8378] uppercase">
                        LỄ THÀNH HÔN
                      </span>
                      <span className="mt-3 font-serif text-xl">{tpl.name}</span>
                      <span className="mt-2 text-[10px] text-[#8A8378]">25 . 12 . 2026</span>
                    </div>
                  </div>
                  <div className="mt-3.5">
                    <h3 className="font-serif text-2xl transition group-hover:text-[#B5654A]">
                      {tpl.name}
                    </h3>
                    <p className="mt-1 text-[11px] tracking-[0.14em] text-[#8A8378] uppercase">
                      {tpl.code_no || "MẪU TUYỂN CHỌN"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 4. QUY TRÌNH 3 BƯỚC */}
        <section className="grid grid-cols-1 gap-10 py-16 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "Chọn mẫu",
              desc: "Lọc theo phong cách, màu, hoặc để biên tập gợi ý.",
            },
            {
              step: "2",
              title: "Điền tên, xem thử",
              desc: "Thấy thiệp của chính mình trước khi trả tiền.",
            },
            {
              step: "3",
              title: "Gửi cho khách mời",
              desc: "File in, link thiệp online và theo dõi phản hồi.",
            },
          ].map((s) => (
            <div key={s.step}>
              <span className="font-serif text-4xl text-[#B5654A]">{s.step}</span>
              <h3 className="mt-3 font-serif text-xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1A1A1A]/75">{s.desc}</p>
            </div>
          ))}
        </section>
      </main>

      {/* 5. BANNER DỊCH VỤ TRỌN GÓI */}
      <section className="bg-[#1A1A1A] text-[#F7F3EC]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center md:px-10">
          <h2 className="font-serif text-3xl leading-snug md:text-4xl">
            Muốn một tấm thiệp
            <br />
            <span className="italic">chỉ riêng mình?</span>
          </h2>
          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-[#F7F3EC]/80">
              Đặt thiết kế và chụp ảnh trọn gói theo câu chuyện của hai bạn.
            </p>
            <Link
              href="/dich-vu-tron-goi"
              className="mt-5 inline-block border border-[#F7F3EC]/40 px-5 py-2.5 text-xs font-medium tracking-[0.15em] uppercase transition hover:border-[#B5654A] hover:bg-[#B5654A]"
            >
              Gửi brief
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#1A1A1A]/10 py-8 text-xs text-[#8A8378]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-10">
          <span>OH MOMENTS · BY OART STUDIO</span>
          <div className="flex gap-6 tracking-[0.1em] uppercase">
            <Link href="/bang-gia" className="hover:text-[#1A1A1A]">
              Bảng giá
            </Link>
            <Link href="/cau-hoi-thuong-gap" className="hover:text-[#1A1A1A]">
              Câu hỏi thường gặp
            </Link>
            <Link href="/chinh-sach" className="hover:text-[#1A1A1A]">
              Chính sách
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}