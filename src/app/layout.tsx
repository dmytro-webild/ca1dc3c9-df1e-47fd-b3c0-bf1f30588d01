import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'Keuangan TITL 2 - Aplikasi Pengelolaan Kas Kelas Terbaik',
  description: 'Kelola tabungan siswa, uang kas mingguan, dan pengeluaran kelas TITL 2 dengan mudah, transparan, dan efisien menggunakan aplikasi kami.',
  keywords: ["aplikasi keuangan kelas, kas kelas, tabungan siswa, pengelolaan uang, Keuangan TITL 2, laporan keuangan, dashboard siswa, manajemen keuangan sekolah"],
  openGraph: {
    "title": "Keuangan TITL 2 - Aplikasi Pengelolaan Kas Kelas Terbaik",
    "description": "Kelola tabungan siswa, uang kas mingguan, dan pengeluaran kelas TITL 2 dengan mudah, transparan, dan efisien menggunakan aplikasi kami.",
    "url": "https://keuangan-titl2.id",
    "siteName": "Keuangan TITL 2",
    "images": [
      {
        "url": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BTU7H38Zbe3PO097DVpO1WXqJi/a-clean-modern-financial-dashboard-inter-1774512459009-a5af5b6a.png",
        "alt": "Dashboard aplikasi Keuangan TITL 2"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Keuangan TITL 2 - Aplikasi Pengelolaan Kas Kelas Terbaik",
    "description": "Kelola tabungan siswa, uang kas mingguan, dan pengeluaran kelas TITL 2 dengan mudah, transparan, dan efisien menggunakan aplikasi kami.",
    "images": [
      "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BTU7H38Zbe3PO097DVpO1WXqJi/a-clean-modern-financial-dashboard-inter-1774512459009-a5af5b6a.png"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
