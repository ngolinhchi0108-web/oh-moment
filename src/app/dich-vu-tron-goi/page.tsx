"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const PACKAGES = [
  {
    id: "full-editorial",
    tag: "TRỌN GÓI TIÊU CHUẨN",
    title: "Thiệp Cưới Biên Tập Trọn Gói",
    price: "1.890.000 đ",
    timeline: "Bàn giao bản nháp đầu tiên trong 48 giờ",
    summary:
      "Đồng bộ từ thiệp mời trực tuyến, bản xem trước chung cho hai bạn, danh sách khách mời đến file in chất lượng cao.",
    deliverables: [
      "Biên tập lời mời, lịch trình lễ ăn hỏi — thành hôn — báo hỷ",
      "Thiết lập link thiệp riêng cho từng nhóm khách mời",
      "File PDF chuẩn in ấn + hướng dẫn chọn định lượng giấy",
      "Chỉnh sửa không giới hạn bố cục & thông tin trước khi chốt",
    ],
  },
  {
    id: "bespoke-studio",
    tag: "CAO CẤP · ĐỒNG BỘ SỰ KIỆN",
    title: "Bộ Ấn Phẩm & Trải Nghiệm Riêng",
    price: "3.490.000 đ",
    timeline: "Làm việc trực tiếp cùng đội ngũ thiết kế",
    summary:
      "Dành cho tiệc cưới cần bản sắc riêng sâu hơn: minh họa kỷ niệm, sơ đồ bàn tiệc, menu và thiệp cảm ơn đồng bộ.",
    deliverables: [
      "Thiết kế thiệp mời online + thiệp cảm ơn + thực đơn bàn tiệc",
      "Tùy biến bảng màu, font chữ và họa tiết riêng theo câu chuyện cặp đôi",
      "Hỗ trợ cập nhật giờ giấc, địa điểm & phản hồi khách mời sát ngày cưới",
      "Bàn giao trọn bộ file gốc & bản xuất bản online",
    ],
  },
];

export default function FullServicePage() {
  const [selectedId, setSelectedId] = useState(PACKAGES[0].id);
  const [coupleName, setCoupleName] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activePackage =
    PACKAGES.find((p) => p.id === selectedId) || PACKAGES[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!coupleName.trim() || !contactInfo.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        <div className="max-w-2xl border-b border-[#1A1A1A]/15 pb-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#8A8378] uppercase">
            DỊCH VỤ TRỌN GÓI · OH MOMENTS
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">
            Để chúng tôi lo <span className="italic">trọn vẹn</span> từng chi tiết
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/75">
            Phù hợp khi hai bạn bận chuẩn bị tiệc cưới và muốn có người đồng hành biên tập, căn chỉnh từng dòng chữ.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {PACKAGES.map((pkg) => {
              const isSelected = pkg.id === selectedId;
              return (
                <div
                  key={pkg.id}
                  onClick={() => {
                    setSelectedId(pkg.id);
                    setSubmitted(false);
                  }}
                  className={`cursor-pointer border p-7 transition ${
                    isSelected
                      ? "border-[#1A1A1A] bg-white shadow-sm"
                      : "border-[#1A1A1A]/15 bg-white/65 hover:border-[#1A1A1A]/40"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-medium tracking-[0.18em] text-[#B5654A] uppercase">
                      {pkg.tag}
                    </span>
                    <span className="text-[11px] text-[#8A8378]">{pkg.timeline}</span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                    <h2 className="font-serif text-2xl md:text-3xl">{pkg.title}</h2>
                    <span className="font-serif text-2xl">{pkg.price}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/75">
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#1A1A1A]/10 pt-4 text-xs text-[#1A1A1A]/85">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#B5654A]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#1A1A1A]/15 bg-white p-7 md:p-8">
              <p className="text-[10px] font-medium tracking-[0.18em] text-[#8A8378] uppercase">
                ĐĂNG KÝ TƯ VẤN NHANH
              </p>
              <h3 className="mt-2 font-serif text-2xl">{activePackage.title}</h3>
              <p className="mt-1 text-xs text-[#B5654A]">
                Mức phí tham khảo: {activePackage.price}
              </p>

              {submitted ? (
                <div className="mt-6 border border-[#1A1A1A]/15 bg-[#F7F3EC] p-5">
                  <p className="font-serif text-xl">Đã ghi nhận thông tin của hai bạn</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#1A1A1A]/75">
                    Chúng mình đã lưu yêu cầu cho <strong>{coupleName}</strong> ({weddingDate || "chưa chốt ngày"}) theo kênh liên hệ <strong>{contactInfo}</strong>.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer border border-[#1A1A1A] px-4 py-2 text-[11px] uppercase"
                    >
                      Gửi lại thông tin
                    </button>
                    <Link
                      href="/bo-suu-tap"
                      className="bg-[#1A1A1A] px-4 py-2 text-[11px] text-[#F7F3EC] uppercase hover:bg-[#B5654A]"
                    >
                      Xem mẫu có sẵn →
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                      Tên cô dâu &amp; chú rể *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Minh & Lan"
                      value={coupleName}
                      onChange={(e) => setCoupleName(e.target.value)}
                      className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-2 text-sm focus:border-[#B5654A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                      Ngày dự kiến tổ chức
                    </label>
                    <input
                      type="text"
                      placeholder="Ví dụ: 25 . 12 . 2026"
                      value={weddingDate}
                      onChange={(e) => setWeddingDate(e.target.value)}
                      className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-2 text-sm focus:border-[#B5654A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                      Zalo / Số điện thoại / Email *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nhập thông tin để đội ngũ liên hệ"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      className="mt-1 w-full border-b border-[#1A1A1A]/30 bg-transparent py-2 text-sm focus:border-[#B5654A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-4 w-full cursor-pointer bg-[#1A1A1A] py-3.5 text-xs font-medium tracking-[0.15em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A]"
                  >
                    Gửi yêu cầu tư vấn
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}