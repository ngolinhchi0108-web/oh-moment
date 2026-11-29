import Link from "next/link";
import Navbar from "@/components/Navbar";

const PLANS = [
  {
    code: "GÓI 01",
    name: "Thiệp Online",
    price: "299.000 đ",
    desc: "Phù hợp cho cặp đôi gửi thiệp nhanh gọn qua Zalo, Messenger và lưu danh sách khách mời.",
    featured: false,
    features: [
      "Tùy chỉnh tên, ngày âm/dương lịch, địa điểm & bản đồ",
      "Link thiệp riêng không còn watermark xem thử",
      "Ghi nhận xác nhận tham dự của khách mời",
      "Chỉnh sửa nội dung linh hoạt trước ngày cưới",
    ],
  },
  {
    code: "GÓI 02 · KHUYÊN DÙNG",
    name: "Trọn Bộ Online + In Ấn",
    price: "499.000 đ",
    desc: "Đầy đủ cả trải nghiệm thiệp điện tử và file thiết kế chuẩn in giấy mỹ thuật.",
    featured: true,
    features: [
      "Toàn bộ quyền lợi của gói Thiệp Online",
      "File PDF/ảnh độ phân giải cao sẵn sàng đi in",
      "4 bảng màu chất giấy & 2 kiểu chữ biên tập",
      "Hỗ trợ căn chỉnh bố cục theo yêu cầu riêng",
    ],
  },
  {
    code: "GÓI 03",
    name: "Thiết Kế Riêng Theo Yêu Cầu",
    price: "1.290.000 đ",
    desc: "Dành cho tiệc cưới cá nhân hóa sâu, vẽ minh họa riêng hoặc đồng bộ bộ ấn phẩm ngày cưới.",
    featured: false,
    features: [
      "Định hướng phong cách riêng 1-1 cùng biên tập viên",
      "Thiết kế thiệp mời + thiệp cảm ơn / menu bàn tiệc",
      "Bàn giao đầy đủ file in ấn & liên kết thiệp online",
      "Ưu tiên hỗ trợ cập nhật lịch trình sát ngày tiệc",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        <div className="max-w-2xl border-b border-[#1A1A1A]/15 pb-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#8A8378] uppercase">
            BẢNG GIÁ MINH BẠCH
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">
            Chọn gói <span className="italic">phù hợp</span> cho ngày vui
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/75">
            Bạn có thể xem thử miễn phí với tên của hai bạn trước khi quyết định thanh toán.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.code}
              className={`flex flex-col justify-between border p-8 ${
                plan.featured
                  ? "border-[#1A1A1A] bg-white shadow-sm"
                  : "border-[#1A1A1A]/15 bg-white/70"
              }`}
            >
              <div>
                <p
                  className={`text-[10px] font-medium tracking-[0.18em] uppercase ${
                    plan.featured ? "text-[#B5654A]" : "text-[#8A8378]"
                  }`}
                >
                  {plan.code}
                </p>
                <h2 className="mt-2 font-serif text-3xl">{plan.name}</h2>
                <p className="mt-3 font-serif text-3xl text-[#1A1A1A]">{plan.price}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#1A1A1A]/75">
                  {plan.desc}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#1A1A1A]/10 pt-5 text-xs text-[#1A1A1A]/85">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="text-[#B5654A]">—</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Link
                  href="/bo-suu-tap"
                  className={`block w-full py-3.5 text-center text-xs font-medium tracking-[0.15em] uppercase transition ${
                    plan.featured
                      ? "bg-[#B5654A] text-white hover:bg-[#1A1A1A]"
                      : "border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F7F3EC]"
                  }`}
                >
                  Chọn mẫu để bắt đầu
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}