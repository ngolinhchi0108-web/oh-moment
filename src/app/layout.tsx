import type { Metadata } from "next";
import { Playfair_Display, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["vietnamese", "latin"],
  variable: "--font-serif",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oh Moments — Lời mời đầu tiên của ngày ấy",
  description: "Thiệp cưới, thiệp sự kiện và ấn phẩm thiết kế phong cách Editorial",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${playfair.variable} ${beVietnam.variable}`}>
      <body className="bg-[#F7F3EC] text-[#1A1A1A] font-sans antialiased selection:bg-[#B5654A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
