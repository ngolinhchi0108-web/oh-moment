"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";

export default function PreviewAndCheckoutPage() {
  const params = useParams<{ id: string }>();

  const [design, setDesign] = useState<any>(null);
  const [selectedPackage, setSelectedPackage] = useState<"digital" | "combo">("combo");
  const [paying, setPaying] = useState(false);
  const [paidSuccess, setPaidSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestStatus, setGuestStatus] = useState<"confirmed" | "pending">("confirmed");
  const [guests, setGuests] = useState<Array<{ id: string; name: string; status: string }>>([
    { id: "1", name: "Anh Tuấn & Chị Hoa", status: "confirmed" },
    { id: "2", name: "Chị Mai Linh", status: "pending" },
  ]);

  useEffect(() => {
    async function loadData() {
      if (!params.id) return;
      const { data } = await supabase
        .from("designs")
        .select("*")
        .eq("id", params.id)
        .single();
      if (data) {
        setDesign(data);
        if (data.status === "paid") setPaidSuccess(true);
      }
    }
    loadData();
  }, [params.id]);

  const amount = selectedPackage === "combo" ? 499000 : 299000;
  const content = design?.content || {};

  function handleCopyLink() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  async function handleCheckout() {
    if (!params.id) return;
    setPaying(true);

    const { data: orderData, error: orderError } = await supabase
      .from("orders")
      .insert({
        total: amount,
        status: "paid",
        channel: "web",
      })
      .select("id")
      .single();

    if (orderError || !orderData) {
      setPaying(false);
      alert("Không tạo được đơn hàng: " + orderError?.message);
      return;
    }

    await supabase.from("payments").insert({
      order_id: orderData.id,
      provider: "vnpay_demo",
      provider_txn_id: `OH-${Date.now()}`,
      amount,
      status: "succeeded",
    });

    await supabase
      .from("designs")
      .update({ status: "paid", updated_at: new Date().toISOString() })
      .eq("id", params.id);

    setPaying(false);
    setPaidSuccess(true);
  }

  function handleAddGuest(e: React.FormEvent) {
    e.preventDefault();
    if (!guestName.trim()) return;
    setGuests((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: guestName.trim(), status: guestStatus },
    ]);
    setGuestName("");
  }

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-6 py-10 md:px-10 md:py-14">
        {paidSuccess && (
          <div className="mb-10 border border-[#1A1A1A] bg-white p-6 md:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <span className="text-[11px] font-medium tracking-[0.18em] text-[#B5654A] uppercase">
                  ĐÃ THANH TOÁN · THIỆP ĐÃ SẴN SÀNG
                </span>
                <h2 className="mt-1 font-serif text-3xl">
                  Thiệp của {content.groomName || "Minh"} &amp; {content.brideName || "Lan"} đã mở khóa
                </h2>
                <p className="mt-1 text-xs text-[#8A8378]">
                  Watermark xem thử đã được gỡ bỏ. Bạn có thể gửi link thiệp mời trực tiếp cho từng khách.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="cursor-pointer bg-[#1A1A1A] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F7F3EC] uppercase hover:bg-[#B5654A]"
                >
                  {copied ? "Đã sao chép link" : "Sao chép link thiệp"}
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-[#1A1A1A]/15 pt-6">
              <h3 className="font-serif text-xl">Danh sách khách mời &amp; Phản hồi</h3>
              <form onSubmit={handleAddGuest} className="mt-4 flex flex-wrap gap-3">
                <input
                  type="text"
                  placeholder="Tên khách mời / gia đình..."
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="border-b border-[#1A1A1A]/30 bg-transparent px-2 py-1.5 text-sm focus:border-[#B5654A] focus:outline-none"
                />
                <select
                  value={guestStatus}
                  onChange={(e) =>
                    setGuestStatus(e.target.value as "confirmed" | "pending")
                  }
                  className="border border-[#1A1A1A]/20 bg-[#F7F3EC] px-3 py-1.5 text-xs"
                >
                  <option value="confirmed">Đã xác nhận tham dự</option>
                  <option value="pending">Chờ phản hồi</option>
                </select>
                <button
                  type="submit"
                  className="cursor-pointer border border-[#1A1A1A] px-4 py-1.5 text-xs uppercase hover:bg-[#1A1A1A] hover:text-[#F7F3EC]"
                >
                  + Thêm khách
                </button>
              </form>

              <ul className="mt-4 divide-y divide-[#1A1A1A]/10 text-sm">
                {guests.map((g) => (
                  <li key={g.id} className="flex items-center justify-between py-2.5">
                    <span>{g.name}</span>
                    <span className="text-xs uppercase tracking-[0.1em] text-[#8A8378]">
                      {g.status === "confirmed" ? "Sẽ tới dự" : "Chờ phản hồi"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden border border-[#1A1A1A]/10 bg-[#EAE3D5] p-8 md:p-12">
              {!paidSuccess && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="-rotate-12 select-none font-serif text-6xl tracking-[0.3em] text-[#1A1A1A]/[0.08] uppercase md:text-7xl">
                    XEM THỬ
                  </span>
                </div>
              )}

              <div className="relative z-10 w-full max-w-[400px] border border-[#1A1A1A]/15 bg-white px-8 py-10 text-center shadow-sm">
                <p className="text-[10px] tracking-[0.22em] text-[#8A8378] uppercase">
                  {content.ceremonyType || "THÀNH HÔN & TIỆC CƯỚI"}
                </p>
                <h1 className="mt-5 font-serif text-4xl">
                  {content.groomName || "Minh"} <span className="italic">&amp;</span>{" "}
                  {content.brideName || "Lan"}
                </h1>
                <div className="mx-auto my-5 h-[1px] w-12 bg-[#B5654A]" />
                <p className="text-xs tracking-[0.16em] uppercase">
                  {content.time || "17:30"} · {content.solarDate || "25 . 12 . 2026"}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[#1A1A1A]/80">
                  {content.invitationText ||
                    "Trân trọng kính mời tới dự bữa tiệc thân mật chung vui cùng gia đình."}
                </p>
                <p className="mt-5 border-t border-[#1A1A1A]/10 pt-4 text-[11px] text-[#8A8378]">
                  {content.venue || "Metropole Hanoi"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-[11px] tracking-[0.18em] text-[#8A8378] uppercase">
              XEM THỬ &amp; QUYẾT ĐỊNH
            </p>
            <h2 className="mt-2 font-serif text-4xl">
              Kiểm tra lần cuối trước khi gửi
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/75">
              Bạn có thể gửi link này cho vợ/chồng tương lai cùng xem và duyệt trước khi thanh toán.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopyLink}
                className="cursor-pointer border border-[#1A1A1A]/30 px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition hover:border-[#1A1A1A]"
              >
                {copied ? "Đã sao chép link xem thử" : "Copy link gửi người kia"}
              </button>
              <Link
                href={`/tuy-chinh/${params.id}`}
                className="text-xs tracking-[0.12em] text-[#8A8378] uppercase underline hover:text-[#1A1A1A]"
              >
                Sửa lại nội dung
              </Link>
            </div>

            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={() => setSelectedPackage("digital")}
                className={`flex w-full cursor-pointer items-center justify-between border p-4 text-left transition ${
                  selectedPackage === "digital"
                    ? "border-[#1A1A1A] bg-white"
                    : "border-[#1A1A1A]/15 bg-white/50"
                }`}
              >
                <div>
                  <p className="font-serif text-lg">Gói Thiệp Online</p>
                  <p className="text-xs text-[#8A8378]">
                    Link thiệp riêng, xác nhận tham dự &amp; ảnh chất lượng cao
                  </p>
                </div>
                <span className="text-sm font-medium">299.000 đ</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPackage("combo")}
                className={`flex w-full cursor-pointer items-center justify-between border p-4 text-left transition ${
                  selectedPackage === "combo"
                    ? "border-[#1A1A1A] bg-white"
                    : "border-[#1A1A1A]/15 bg-white/50"
                }`}
              >
                <div>
                  <p className="font-serif text-lg">Gói Trọn Bộ Online + In Ấn</p>
                  <p className="text-xs text-[#8A8378]">
                    File PDF chuẩn in giấy mỹ thuật + thiệp online đầy đủ
                  </p>
                </div>
                <span className="text-sm font-medium text-[#B5654A]">499.000 đ</span>
              </button>
            </div>

            {!paidSuccess && (
              <button
                type="button"
                onClick={handleCheckout}
                disabled={paying}
                className="mt-7 w-full cursor-pointer bg-[#1A1A1A] py-4 text-xs font-medium tracking-[0.16em] text-[#F7F3EC] uppercase transition hover:bg-[#B5654A] disabled:opacity-50"
              >
                {paying
                  ? "Đang xử lý đơn hàng..."
                  : `Thanh toán · ${amount.toLocaleString("vi-VN")} đ`}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}