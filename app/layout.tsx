import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = {
  title: "企業匹克球活動｜Team Building",
  description: "企業專屬匹克球 Team Building 活動提案",
  robots: { index: false, follow: false }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}
