"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const TOPICS = ["Tất cả", "Mùa cưới 2026", "Giấy mỹ thuật", "Tiệc ngoài trời", "Tối giản"];

const STORIES = [
  {
    id: "01",
    topic: "Mùa cưới 2026",
    title: "Khi thiệp mời mang nhịp thở của một cuốn tạp chí mùa thu",
    excerpt:
      "Thay vì dồn nén toàn bộ thông tin vào một khung chữ chật chội, khoảng thở rộng và chữ serif mảnh giúp khách mời chậm lại ngay từ dòng đầu tiên.",
    slug: "lang",
    sampleName: "Minh & Lan",
    sampleDate: "25 . 12 . 2026",
  },
  {
    id: "02",
    topic: "Giấy mỹ thuật",
    title: "Cảm giác chạm vào sắc kem vỏ ngà và mực đất nung",
    excerpt:
      "Sự kết hợp giữa nền #F7F3EC ấm dịu và nét nhấn #B5654A tạo cảm giác gần gũi, giữ trọn sắc độ trang nhã cho cả bản online lẫn bản in.",
    slug: "suong",
    sampleName: "Khôi & Thảo",
    sampleDate: "14 . 11 . 2026",
  },
  {
    id: "03",
    topic: "Tiệc ngoài trời",
    title: "Tối giản lời dẫn cho những buổi tiệc sân vườn & hoàng hôn",
    excerpt:
      "Làm nổi bật mốc giờ đón khách, trang phục gợi ý và bản đồ chỉ đường rõ ràng để khách mời không mất công tìm kiếm.",
    slug: "lang",
    sampleName: "Đức & An",
    sampleDate: "05 . 12 . 2026",
  },
  {
    id: "04",
    topic: "Tối giản",
    title: "Hai họ, một ngày chung vui — trình bày sao cho đủ trang trọng?",
    excerpt:
      "Sắp xếp tên hai gia đình, ngày âm — dương lịch và lời nhắn gửi theo trật tự phân cấp rõ ràng để người lớn tuổi cũng dễ đọc.",
    slug: "suong",
    sampleName: "Huy & Vy",
    sampleDate: "20 . 12 . 2026",
  },
];

export default function InspirationPage() {
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");

  const visibleStories =
    selectedTopic === "Tất cả"
      ? STORIES
      : STORIES.filter((item) => item.topic === selectedTopic);

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        <div className="border-b border-[#1A1A1A]/15 pb-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#8A8378] uppercase">
            GÓC BIÊN TẬP · CẢM HỨNG
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">
            Gợi ý <span className="italic">cảm hứng</span> cho ngày cưới
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1A1A1A]/75">
            Khám phá cách chọn bố cục, bảng màu và lời mời phù hợp với không gian tiệc của hai bạn.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`cursor-pointer border px-4 py-1.5 text-xs tracking-[0.1em] uppercase transition ${
                  selectedTopic === topic
                    ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#F7F3EC]"
                    : "border-[#1A1A1A]/20 bg-white/60 text-[#1A1A1A] hover:border-[#1A1A1A]"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleStories.map((story) => (
            <article
              key={story.id}
              className="flex flex-col justify-between border border-[#1A1A1A]/15 bg-white/75 p-7"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-[#8A8378] uppercase">
                  <span>BÀI SỐ {story.id}</span>
                  <span>{story.topic}</span>
                </div>
                <h2 className="mt-4 font-serif text-2xl leading-snug md:text-3xl">
                  {story.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/75">
                  {story.excerpt}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#1A1A1A]/10 pt-5">
                <span className="text-xs text-[#8A8378]">
                  Gợi ý mẫu: <strong className="font-normal text-[#1A1A1A]">{story.sampleName}</strong>
                </span>
                <Link
                  href={`/mau/${story.slug}`}
                  className="bg-[#1A1A1A] px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A]"
                >
                  Thử mẫu này →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}