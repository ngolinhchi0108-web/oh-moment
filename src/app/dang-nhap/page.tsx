"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";

type DraftRow = {
  id: string;
  status: string;
  updated_at: string;
  content?: {
    groomName?: string;
    brideName?: string;
    solarDate?: string;
  };
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<DraftRow[]>([]);

  useEffect(() => {
    async function init() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user?.email) setUserEmail(user.email);

      const { data: designRows } = await supabase
        .from("designs")
        .select("id, status, updated_at, content")
        .order("updated_at", { ascending: false })
        .limit(6);

      if (designRows) setDrafts(designRows as DraftRow[]);
    }
    init();
  }, []);

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSending(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/dang-nhap`,
      },
    });

    setSending(false);
    if (error) {
      setMessage("Không gửi được liên kết đăng nhập: " + error.message);
    } else {
      setMessage(
        "Đã gửi liên kết đăng nhập tới hộp thư của bạn. Hãy mở email và bấm xác nhận."
      );
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    setUserEmail(null);
  }

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* CỘT TRÁI: Đăng nhập tài khoản */}
          <div className="border border-[#1A1A1A]/15 bg-white p-8 md:p-10 lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#8A8378] uppercase">
              TÀI KHOẢN OH MOMENTS
            </p>
            <h1 className="mt-3 font-serif text-4xl">
              {userEmail ? "Không gian thiệp của bạn" : "Đăng nhập lưu bản nháp"}
            </h1>
            <p className="mt-3 text-xs leading-relaxed text-[#1A1A1A]/75">
              Đồng bộ các mẫu thiệp đang chỉnh sửa, link duyệt chung và danh sách khách mời trên mọi thiết bị.
            </p>

            {userEmail ? (
              <div className="mt-7 border border-[#1A1A1A]/15 bg-[#F7F3EC] p-5">
                <p className="text-[10px] tracking-[0.16em] text-[#8A8378] uppercase">
                  ĐANG ĐĂNG NHẬP VỚI
                </p>
                <p className="mt-1 font-serif text-xl">{userEmail}</p>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-5 cursor-pointer border border-[#1A1A1A] px-4 py-2 text-xs uppercase transition hover:bg-[#1A1A1A] hover:text-[#F7F3EC]"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <form onSubmit={handleMagicLink} className="mt-7 space-y-5">
                <div>
                  <label className="block text-[10px] tracking-[0.14em] text-[#8A8378] uppercase">
                    Địa chỉ Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="minhlan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full border-b border-[#1A1A1A]/30 bg-transparent py-2 text-sm focus:border-[#B5654A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full cursor-pointer bg-[#1A1A1A] py-3.5 text-xs font-medium tracking-[0.16em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A] disabled:opacity-50"
                >
                  {sending ? "Đang gửi liên kết..." : "Nhận link đăng nhập qua Email"}
                </button>

                {message && (
                  <p className="border border-[#1A1A1A]/15 bg-[#F7F3EC] p-3.5 text-xs leading-relaxed">
                    {message}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* CỘT PHẢI: Danh sách bản nháp gần đây từ Supabase */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/15 pb-4">
              <div>
                <p className="text-[10px] tracking-[0.18em] text-[#8A8378] uppercase">
                  BẢN NHÁP GẦN ĐÂY TRÊN HỆ THỐNG
                </p>
                <h2 className="mt-1 font-serif text-2xl">Tiếp tục chỉnh sửa thiệp</h2>
              </div>
              <Link
                href="/bo-suu-tap"
                className="text-xs tracking-[0.12em] uppercase underline hover:text-[#B5654A]"
              >
                + Tạo thiệp mới
              </Link>
            </div>

            {drafts.length === 0 ? (
              <div className="mt-6 border border-[#1A1A1A]/15 bg-white/70 p-8 text-center">
                <p className="font-serif text-xl">Chưa có bản nháp nào được lưu</p>
                <p className="mt-2 text-xs text-[#8A8378]">
                  Chọn một mẫu trong bộ sưu tập để bắt đầu tạo bản thiệp đầu tiên.
                </p>
                <Link
                  href="/bo-suu-tap"
                  className="mt-5 inline-block bg-[#1A1A1A] px-5 py-2.5 text-xs text-[#F7F3EC] uppercase hover:bg-[#B5654A]"
                >
                  Mở bộ sưu tập →
                </Link>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {drafts.map((draft) => {
                  const groom = draft.content?.groomName || "Minh";
                  const bride = draft.content?.brideName || "Lan";
                  const date = draft.content?.solarDate || "25 . 12 . 2026";
                  const isPaid = draft.status === "paid";

                  return (
                    <div
                      key={draft.id}
                      className="flex flex-wrap items-center justify-between gap-4 border border-[#1A1A1A]/15 bg-white/80 p-5"
                    >
                      <div>
                        <span
                          className={`text-[10px] font-medium tracking-[0.16em] uppercase ${
                            isPaid ? "text-[#B5654A]" : "text-[#8A8378]"
                          }`}
                        >
                          {isPaid ? "ĐÃ THANH TOÁN" : "BẢN NHÁP XEM THỬ"} · {date}
                        </span>
                        <h3 className="mt-1 font-serif text-2xl">
                          {groom} &amp; {bride}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3">
                        <Link
                          href={`/tuy-chinh/${draft.id}`}
                          className="border border-[#1A1A1A]/30 px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase hover:border-[#1A1A1A]"
                        >
                          Chỉnh sửa
                        </Link>
                        <Link
                          href={`/xem-thu/${draft.id}`}
                          className="bg-[#1A1A1A] px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F7F3EC] uppercase hover:bg-[#B5654A]"
                        >
                          Xem thử / Gửi →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}