import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "まどりLABO - AI間取り作成＆ハウスメーカー比較",
  description: "3分でAIがあなたの理想の間取りを作成。複数のハウスメーカーに一括見積もり依頼ができます。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
