import type { Metadata } from "next";
import ToastProvider from "@/components/ui/ToastProvider";
import { Nunito, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fridge Manager",
  description: "冷蔵庫の食材とレシピを管理するアプリ",
};

const zenKaku = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-zen-kaku",
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3W6A=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={`${zenKaku.variable} ${nunito.variable}`}>
        <ToastProvider />
        <div className="relative min-h-screen bg-[url('/images/dish.jpg')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-blue-100/60" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
