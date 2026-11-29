"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const CORPORATE_USE_CASES = [
  {
    code: "01",
    title: "Lễ kỷ niệm & Tiệc tri ân đối tác",
    detail:
      "Thiệp mời mang dấu ấn nhận diện thương hiệu, trình bày trang nhã và dễ dàng gửi tới khách mời VIP qua liên kết cá nhân hóa.",
  },
  {
    code: "02",
    title: "Hội nghị, ra mắt sản phẩm & Workshop",
    detail:
      "Hiển thị rõ thời gian, địa điểm, lịch trình chương trình, bản đồ chỉ đường và ghi nhận xác nhận tham dự tập trung.",
  },
  {
    code: "03",
    title: "Sự kiện nội bộ & Gắn kết đội ngũ",
    detail:
      "Triển khai nhanh nhiều mẫu theo từng chi nhánh hoặc phòng ban với chi phí tối ưu cho số lượng lớn.",
  },
];

export default function EnterprisePage() {
  const [orgName, setOrgName] = useState("");
  const [guestCount, setGuestCount] = useState("100 – 300 khách");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleRequestQuote(e: React.FormEvent) {
    e.preventDefault();
    if (!orgName.trim() || !email.trim()) return;
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[#1A1A1A]/15 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#8A8378] uppercase">
              GIẢI PHÁP CHO DOANH NGHIỆP &amp; SỰ KIỆN
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">
              Thiệp mời <span className="italic">chỉn chu</span> cho mọi sự kiện thương hiệu
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#1A1A1A]/75">
              Oh Moments hỗ trợ doanh nghiệp và đơn vị tổ chức sự kiện phát hành thiệp mời trực tuyến đồng bộ nhận diện, theo dõi phản hồi khách mời và xuất file in ấn khi cần.
            </p>
          </div>

          <div className="flex flex-col justify-between border border-[#1A1A1A]/15 bg-white/75 p-6 lg:col-span-5">
            <div>
              <p className="text-[10px] tracking-[0.18em] text-[#8A8378] uppercase">
                NĂNG LỰC TRIỂN KHAI
              </p>
              <p className="mt-2 font-serif text-3xl">Đồng bộ · Nhanh gọn · Theo dõi rõ ràng</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#1A1A1A]/10 pt-4 text-xs">
              <span className="text-[#8A8378]">Cần xem mẫu thực tế?</span>
              <Link
                href="/bo-suu-tap?loai=doanh-nghiep"
                className="font-medium underline underline-offset-4 hover:text-[#B5654A]"
              >
                Xem mẫu doanh nghiệp →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {CORPORATE_USE_CASES.map((item) => (
            <div
              key={item.code}
              className="border border-[#1A1A1A]/15 bg-white/70 p-7"
            >
              <span className="text-xs tracking-[0.18em] text-[#B5654A]">
                MỤC {item.code}
              </span>
              <h2 className="mt-3 font-serif text-2xl">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/75">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 border border-[#1A1A1A]/15 bg-white p-7 md:p-10">
          <div className="max-w-xl">
            <p className="text-[10px] font-medium tracking-[0.18em] text-[#8A8378] uppercase">
              YÊU CẦU BÁO GIÁ DOANH NGHIỆP
            </p>
            <h3 className="mt-2 font-serif text-3xl">Nhận phương án triển khai cho sự kiện</h3>
          </div>

          {sent ? (
            <div className="mt-6 border border-[#1A1A1A]/15 bg-[#F7F3EC] p-5 text-sm">
              Đã ghi nhận yêu cầu cho <strong>{orgName}</strong> ({guestCount}). Chúng mình sẽ phản hồi qua <strong>{email}</strong> sớm nhất.
              <button
                type="button"
                onClick={() => setSent(false)}
                className="ml-4 cursor-pointer underline"
              >
                Tạo yêu cầu khác
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleRequestQuote}
              className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 md:items-end"
            >
              <div>
                <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                  Tên doanh nghiệp / Đơn vị *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Tên công ty hoặc ban tổ chức"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-2 text-sm focus:border-[#B5654A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                  Quy mô khách mời dự kiến
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="mt-1 w-full border border-[#1A1A1A]/20 bg-[#F7F3EC] px-3 py-2 text-sm"
                >
                  <option value="Dưới 100 khách">Dưới 100 khách</option>
                  <option value="100 – 300 khách">100 – 300 khách</option>
                  <option value="300 – 1.000 khách">300 – 1.000 khách</option>
                  <option value="Trên 1.000 khách">Trên 1.000 khách</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                  Email liên hệ *
                </label>
                <input
                  type="email"
                  required
                  placeholder="ten@doanhnghiep.vn"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-2 text-sm focus:border-[#B5654A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer bg-[#1A1A1A] px-6 py-3 text-xs font-medium tracking-[0.15em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A]"
              >
                Gửi yêu cầu
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}