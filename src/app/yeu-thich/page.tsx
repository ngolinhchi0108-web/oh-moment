"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

type SavedSample = {
  slug: string;
  code: string;
  name: string;
  style: string;
  previewNames: string;
  previewDate: string;
  bg: string;
};

const DEFAULT_SAMPLES: SavedSample[] = [
  {
    slug: "lang",
    code: "MẪU SỐ 12",
    name: "Lặng",
    style: "Tối giản · Vỏ ngà & Mực đen",
    previewNames: "Minh & Lan",
    previewDate: "25 . 12 . 2026",
    bg: "#EAE3D5",
  },
  {
    slug: "suong",
    code: "MẪU SỐ 08",
    name: "Sương",
    style: "Thơ mộng · Giấy mỹ thuật",
    previewNames: "Khôi & Thảo",
    previewDate: "14 . 11 . 2026",
    bg: "#E6DFD3",
  },
];

export default function FavoritesPage() {
  const [items, setItems] = useState<SavedSample[]>([]);

  useEffect(() => {
    const raw = window.localStorage.getItem("oh_moments_favorites");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
          return;
        }
      } catch {}
    }
    setItems(DEFAULT_SAMPLES);
    window.localStorage.setItem(
      "oh_moments_favorites",
      JSON.stringify(DEFAULT_SAMPLES)
    );
  }, []);

  function handleRemove(slug: string) {
    const next = items.filter((item) => item.slug !== slug);
    setItems(next);
    window.localStorage.setItem("oh_moments_favorites", JSON.stringify(next));
  }

  function handleRestoreDefaults() {
    setItems(DEFAULT_SAMPLES);
    window.localStorage.setItem(
      "oh_moments_favorites",
      JSON.stringify(DEFAULT_SAMPLES)
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A]/15 pb-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#8A8378] uppercase">
              DANH SÁCH ĐÃ LƯU · ({items.length})
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">
              Những mẫu thiệp <span className="italic">yêu thích</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1A1A1A]/75">
              Lưu lại các mẫu hai bạn ưng ý để so sánh bố cục và thử tên trước khi chốt.
            </p>
          </div>

          <Link
            href="/bo-suu-tap"
            className="border border-[#1A1A1A] px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition hover:bg-[#1A1A1A] hover:text-[#F7F3EC]"
          >
            + Khám phá thêm mẫu
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="mt-12 border border-[#1A1A1A]/15 bg-white/75 p-10 text-center">
            <p className="font-serif text-2xl">Chưa có mẫu nào trong mục yêu thích</p>
            <p className="mt-2 text-xs text-[#8A8378]">
              Bạn có thể quay lại bộ sưu tập hoặc khôi phục gợi ý từ biên tập viên.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={handleRestoreDefaults}
                className="cursor-pointer border border-[#1A1A1A]/30 px-4 py-2 text-xs uppercase hover:border-[#1A1A1A]"
              >
                Hiện mẫu gợi ý
              </button>
              <Link
                href="/bo-suu-tap"
                className="bg-[#1A1A1A] px-5 py-2 text-xs text-[#F7F3EC] uppercase hover:bg-[#B5654A]"
              >
                Xem bộ sưu tập
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {items.map((sample) => (
              <div
                key={sample.slug}
                className="border border-[#1A1A1A]/15 bg-white/80 p-6"
              >
                <div
                  className="flex aspect-[16/10] items-center justify-center border border-[#1A1A1A]/10 p-6"
                  style={{ backgroundColor: sample.bg }}
                >
                  <div className="w-full max-w-[260px] border border-[#1A1A1A]/15 bg-white px-6 py-7 text-center shadow-sm">
                    <p className="text-[9px] tracking-[0.2em] text-[#8A8378] uppercase">
                      TRÂN TRỌNG KÍNH MỜI
                    </p>
                    <p className="mt-3 font-serif text-2xl">{sample.previewNames}</p>
                    <div className="mx-auto my-3 h-[1px] w-8 bg-[#B5654A]" />
                    <p className="text-[10px] tracking-[0.16em] text-[#8A8378]">
                      {sample.previewDate}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.16em] text-[#8A8378] uppercase">
                      {sample.code} · {sample.style}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl">Mẫu “{sample.name}”</h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemove(sample.slug)}
                    className="cursor-pointer text-[11px] tracking-[0.12em] text-[#8A8378] uppercase underline hover:text-[#B5654A]"
                  >
                    Bỏ lưu
                  </button>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#1A1A1A]/10 pt-5">
                  <Link
                    href={`/mau/${sample.slug}`}
                    className="flex-1 bg-[#1A1A1A] py-3 text-center text-xs font-medium tracking-[0.14em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A]"
                  >
                    Thử với tên của bạn →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}