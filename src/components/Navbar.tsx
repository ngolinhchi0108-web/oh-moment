import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1A1A1A]/10 bg-[#F7F3EC]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 md:px-10">
        {/* Logo */}
        <Link
          href="/"
          className="border border-[#1A1A1A] px-3 py-1 font-serif text-sm tracking-[0.2em] uppercase transition hover:bg-[#1A1A1A] hover:text-[#F7F3EC]"
        >
          OH MOMENTS
        </Link>

        {/* Menu chính theo Sitemap Frame 05 */}
        <nav className="hidden items-center gap-7 text-xs font-medium tracking-[0.12em] uppercase md:flex">
          <Link href="/bo-suu-tap" className="transition hover:text-[#B5654A]">
            Bộ sưu tập
          </Link>
          <Link href="/cam-hung" className="transition hover:text-[#B5654A]">
            Cảm hứng
          </Link>
          <Link href="/dich-vu-tron-goi" className="transition hover:text-[#B5654A]">
            Dịch vụ trọn gói
          </Link>
          <Link href="/doanh-nghiep" className="transition hover:text-[#B5654A]">
            Doanh nghiệp
          </Link>
          <Link href="/bang-gia" className="transition hover:text-[#B5654A]">
            Bảng giá
          </Link>
        </nav>

        {/* Yêu thích & Tài khoản */}
        <div className="flex items-center gap-5 text-xs font-medium tracking-[0.12em] uppercase">
          <Link href="/yeu-thich" className="transition hover:text-[#B5654A]">
            Yêu thích (0)
          </Link>
          <Link
            href="/dang-nhap"
            className="border-b border-[#1A1A1A] pb-0.5 transition hover:border-[#B5654A] hover:text-[#B5654A]"
          >
            Đăng nhập
          </Link>
        </div>
      </div>
    </header>
  );
}