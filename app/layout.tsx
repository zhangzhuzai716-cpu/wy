import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "绒光宠物洗护 | 温柔、透明、可预约的宠物护理店",
  description: "绒光宠物洗护提供犬猫洗澡、造型修剪、深层护理、除毛护理与会员预约服务。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
