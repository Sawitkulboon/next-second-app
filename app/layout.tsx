import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "SAU Product SALE",
  description: "เว็บไซต์สําหรับการขายสินค้าของนักศึกษา มหาวิทยาลัยเอเชียอาคเนย์",
  keywords: ["mobile", "laptop", "tablet", "smartphone", "notebook", "pc", "computer", "notebooks", "smartphones"],
  authors: [{ name: "Sawit DTI", url: "https://sawit.com" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${kanit.className}`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
