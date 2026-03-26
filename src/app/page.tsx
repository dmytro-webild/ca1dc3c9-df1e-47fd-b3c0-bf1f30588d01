"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Bell, Calendar, CheckCircle, CreditCard, DollarSign, FileText, HelpCircle, History, Settings, ShieldCheck, Target, Users, Wallet, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Beranda",
          id: "beranda",
        },
        {
          name: "Fitur",
          id: "fitur",
        },
        {
          name: "Statistik",
          id: "statistik",
        },
        {
          name: "Testimoni",
          id: "testimoni",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Kontak",
          id: "kontak",
        },
      ]}
      brandName="Keuangan TITL 2"
      bottomLeftText="Kelola Keuangan Kelas Anda"
      bottomRightText="support@keuangan-titl2.id"
      topBarClassName="flex items-center space-x-2"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "plain",
      }}
      title="Kelola Keuangan Kelas dengan Mudah dan Transparan"
      description="Aplikasi 'Keuangan TITL 2' membantu Anda mengelola tabungan siswa, uang kas mingguan, dan pengeluaran secara efisien. Lihat laporan, lacak transaksi, dan berikan akses dashboard untuk setiap siswa."
      tag="Baru!"
      tagIcon={Zap}
      buttons={[
        {
          text: "Mulai Sekarang",
          href: "#fitur",
        },
        {
          text: "Lihat Demo",
          href: "#demo",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BTU7H38Zbe3PO097DVpO1WXqJi/a-clean-modern-financial-dashboard-inter-1774512459009-a5af5b6a.png"
      imageAlt="Dashboard aplikasi Keuangan TITL 2"
      mediaAnimation="entrance-slide"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Kelola Tabungan Siswa",
          description: "Input dan lacak tabungan individu setiap siswa dengan mudah. Riwayat transaksi lengkap tersedia untuk transparansi.",
          bentoComponent: "3d-task-list",
          items: [
            {
              icon: DollarSign,
              label: "Input Tabungan",
              time: "Mingguan",
            },
            {
              icon: Wallet,
              label: "Lacak Saldo",
              time: "Real-time",
            },
            {
              icon: History,
              label: "Riwayat Transaksi",
              time: "Otomatis",
            },
          ],
          cardTitle: "Tabungan Siswa",
        },
        {
          title: "Pengumpulan Uang Kas Mingguan",
          description: "Catat pengumpulan uang kas kelas setiap minggu dengan cepat. Laporan detail membantu Anda memantau target.",
          bentoComponent: "icon-info-cards",
          items: [
            {
              icon: Calendar,
              label: "Jadwal Teratur",
              value: "Setiap Minggu",
            },
            {
              icon: CheckCircle,
              label: "Status Lunas",
              value: "Otomatis",
            },
            {
              icon: Target,
              label: "Target Pencapaian",
              value: "Mudah",
            },
          ],
        },
        {
          title: "Laporan Pengeluaran Akurat",
          description: "Buat dan pantau laporan pengeluaran kelas dengan kategori yang jelas. Semua transaksi tercatat dan dapat diakses.",
          bentoComponent: "animated-bar-chart",
        },
        {
          title: "Dashboard Siswa Interaktif",
          description: "Setiap siswa memiliki dashboard pribadi untuk melihat tabungan, kontribusi kas, dan riwayat transaksi mereka.",
          bentoComponent: "globe",
        },
        {
          title: "Notifikasi Real-time",
          description: "Dapatkan peringatan instan mengenai status kas, pengumpulan yang belum tercapai, atau pengeluaran baru.",
          bentoComponent: "phone",
          statusIcon: "Wifi",
          alertIcon: "Bell",
          alertTitle: "Peringatan Kas",
          alertMessage: "Pengumpulan kas minggu ini belum mencapai target.",
          apps: [
            {
              name: "Kas",
              icon: Wallet,
            },
            {
              name: "Tabungan",
              icon: PiggyBank,
            },
            {
              name: "Pengeluaran",
              icon: CreditCard,
            },
            {
              name: "Laporan",
              icon: FileText,
            },
            {
              name: "Siswa",
              icon: Users,
            },
            {
              name: "Notifikasi",
              icon: Bell,
            },
            {
              name: "Pengaturan",
              icon: Settings,
            },
            {
              name: "Bantuan",
              icon: HelpCircle,
            },
          ],
        },
        {
          title: "Keamanan Data Terjamin",
          description: "Data keuangan kelas Anda aman bersama kami, dilindungi dengan enkripsi dan sistem keamanan terkini.",
          bentoComponent: "reveal-icon",
          icon: ShieldCheck,
        },
      ]}
      title="Fitur Unggulan Keuangan Kelas Anda"
      description="Selesaikan masalah pengelolaan uang kas kelas dengan fitur-fitur canggih kami, dirancang untuk efisiensi dan transparansi."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "total-savings",
          value: "Rp 5.000.000",
          title: "Total Tabungan Siswa",
          items: [
            "Terdata",
            "Aman",
            "Tumbuh",
          ],
        },
        {
          id: "weekly-cash",
          value: "Rp 250.000",
          title: "Kas Terkumpul Mingguan",
          items: [
            "Target 100%",
            "Teratur",
            "Mudah",
          ],
        },
        {
          id: "total-expenses",
          value: "Rp 1.200.000",
          title: "Total Pengeluaran",
          items: [
            "Terlaporkan",
            "Transparan",
            "Terkontrol",
          ],
        },
      ]}
      title="Statistik Keuangan Kelas TITL 2"
      description="Lihat perkembangan keuangan kelas Anda secara real-time. Data diperbarui setiap minggu untuk memastikan akurasi."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Rina Sari",
          role: "Ketua Kelas",
          company: "TITL 2",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BTU7H38Zbe3PO097DVpO1WXqJi/a-smiling-high-school-student-in-a-class-1774512457955-1ea7f42b.png",
        },
        {
          id: "2",
          name: "Bapak Anton",
          role: "Wali Kelas",
          company: "SMK Teknologi",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BTU7H38Zbe3PO097DVpO1WXqJi/a-friendly-female-teacher-in-a-modern-cl-1774512458600-590f4930.png",
        },
        {
          id: "3",
          name: "Dewi K.",
          role: "Bendahara Kelas",
          company: "TITL 2",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BTU7H38Zbe3PO097DVpO1WXqJi/a-diligent-male-student-perhaps-reviewin-1774512460684-f1cd0a6c.png",
        },
        {
          id: "4",
          name: "Ibu Lia",
          role: "Guru BK",
          company: "SMK Teknologi",
          rating: 4,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BTU7H38Zbe3PO097DVpO1WXqJi/a-supportive-school-administrator-or-par-1774512457182-5bf6981e.png",
        },
      ]}
      kpiItems={[
        {
          id: "1",
          label: "Mudah Digunakan",
          value: "100%",
        },
        {
          id: "2",
          label: "Transparansi",
          value: "99%",
        },
        {
          id: "3",
          label: "Efisiensi Waktu",
          value: "80%",
        },
      ]}
      title="Apa Kata Mereka?"
      description="Dengar langsung pengalaman pengguna yang telah merasakan manfaat dari aplikasi Keuangan TITL 2."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Bagaimana cara kerja sistem tabungan siswa?",
          content: "Siswa dapat menyetorkan tabungan melalui bendahara kelas, yang kemudian akan diinput ke dalam aplikasi. Setiap siswa memiliki riwayat tabungan pribadi yang dapat diakses.",
        },
        {
          id: "2",
          title: "Apakah data keuangan dapat diakses oleh semua siswa?",
          content: "Setiap siswa hanya dapat mengakses dashboard pribadi mereka untuk melihat data tabungan dan kontribusi kas. Laporan keseluruhan hanya dapat diakses oleh admin (bendahara/wali kelas).",
        },
        {
          id: "3",
          title: "Bagaimana jika ada kesalahan dalam input data?",
          content: "Admin dapat dengan mudah mengedit atau mengoreksi data yang salah melalui antarmuka aplikasi. Semua perubahan akan tercatat dalam riwayat audit.",
        },
      ]}
      title="Pertanyaan Umum"
      description="Temukan jawaban atas pertanyaan paling sering diajukan mengenai aplikasi Keuangan TITL 2."
      faqsAnimation="entrance-slide"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Siap mengelola keuangan kelas Anda dengan lebih baik? Hubungi kami untuk informasi lebih lanjut atau dukungan!"
      buttons={[
        {
          text: "Hubungi Kami",
          href: "mailto:support@keuangan-titl2.id",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Fitur",
          items: [
            {
              label: "Tabungan Siswa",
              href: "#fitur",
            },
            {
              label: "Kas Mingguan",
              href: "#fitur",
            },
            {
              label: "Pengeluaran",
              href: "#fitur",
            },
            {
              label: "Dashboard Siswa",
              href: "#fitur",
            },
          ],
        },
        {
          title: "Bantuan",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Kontak",
              href: "#kontak",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Kebijakan Privasi",
              href: "#",
            },
            {
              label: "Syarat & Ketentuan",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Keuangan TITL 2"
      copyrightText="© 2024 Keuangan TITL 2. Semua Hak Dilindungi."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
