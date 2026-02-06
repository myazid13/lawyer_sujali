"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Users,
  Award,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: "⚖️",
      title: "Hukum Pidana",
      description:
        "Konsultasi dan representasi dalam kasus-kasus pidana dengan pengalaman bertahun-tahun",
    },
    {
      icon: "📋",
      title: "Hukum Perdata",
      description:
        "Penanganan permasalahan sipil termasuk kontrak, kemitraan, dan sengketa komersial",
    },
    {
      icon: "🏛️",
      title: "PTUN",
      description:
        "Spesialisasi dalam kasus peradilan tata usaha negara dan sengketa administratif",
    },
    {
      icon: "📖",
      title: "Islamic Law",
      description:
        "Konsultasi dalam masalah hukum Islam termasuk keluarga, waris, dan transaksi syariah",
    },
    {
      icon: "🤝",
      title: "Business Law",
      description:
        "Layanan legal untuk bisnis meliputi kontrak, perizinan, dan compliance",
    },
    {
      icon: "✅",
      title: "Konsultasi Umum",
      description:
        "Konsultasi hukum umum untuk semua kebutuhan legal perorangan dan korporat",
    },
  ];

  const credentials = [
    { label: "NO SK", value: "012/SK-PMBI/VII/2025" },
    { label: "NIA", value: "25.25.012" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-primary">KANTOR HUKUM</h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-center gap-8">
                <Link
                  href="#layanan"
                  className="text-sm hover:text-primary transition"
                >
                  Layanan
                </Link>
                <Link
                  href="#tentang"
                  className="text-sm hover:text-primary transition"
                >
                  Tentang
                </Link>
                <Link
                  href="#kontak"
                  className="text-sm hover:text-primary transition"
                >
                  Kontak
                </Link>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md hover:bg-accent/10"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-border">
              <Link
                href="#layanan"
                className="block px-3 py-2 text-sm hover:text-primary"
              >
                Layanan
              </Link>
              <Link
                href="#tentang"
                className="block px-3 py-2 text-sm hover:text-primary"
              >
                Tentang
              </Link>
              <Link
                href="#kontak"
                className="block px-3 py-2 text-sm hover:text-primary"
              >
                Kontak
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[600px] bg-gradient-to-br from-primary via-primary to-accent/40 text-white flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Solusi Hukum Terpercaya
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90 text-balance max-w-3xl mx-auto">
            Membantu Anda menyelesaikan masalah hukum dengan profesional dan
            berpengalaman
          </p>
          <Link
            href="#kontak"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Konsultasi Gratis <ChevronRight size={20} />
          </Link>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="bg-card border-b border-border py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {credentials.map((cred) => (
              <div key={cred.label} className="text-center">
                <p className="text-sm text-muted-foreground mb-1">
                  {cred.label}
                </p>
                <p className="font-semibold text-primary">{cred.value}</p>
              </div>
            ))}
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Pendidikan</p>
              <p className="font-semibold text-primary">S.H, M.H</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-1">Pengalaman</p>
              <p className="font-semibold text-primary">Bertahun-tahun</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Layanan Kami</h3>
            <p className="text-lg text-muted-foreground">
              Kami menyediakan layanan hukum komprehensif untuk semua kebutuhan
              Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-accent transition-all"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h4 className="text-xl font-semibold mb-3 group-hover:text-primary transition">
                  {service.title}
                </h4>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-card border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold mb-6">Tentang Kami</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Sujali, S.H, M.H Associates General adalah firma hukum yang
                  berdedikasi untuk memberikan layanan legal berkualitas tinggi
                  kepada klien perorangan dan korporat.
                </p>
                <p>
                  Dengan tim profesional yang berpengalaman, kami siap membantu
                  Anda dalam berbagai bidang hukum termasuk pidana, perdata,
                  PTUN, hukum Islam, dan bisnis.
                </p>
                <p>
                  Kepercayaan klien adalah prioritas utama kami, dan kami
                  berkomitmen untuk memberikan solusi hukum yang efektif dan
                  efisien.
                </p>
              </div>

              <div className="mt-8 flex gap-6">
                <div className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">
                      Profesional Bersertifikat
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Advokat berpengalaman dan tersertifikasi
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Briefcase className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Solusi Komprehensif</h4>
                    <p className="text-sm text-muted-foreground">
                      Layanan hukum lengkap dan terintegrasi
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-8 border border-primary/20">
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Partner Hukum Anda
                  </p>
                  <h4 className="text-2xl font-bold text-primary">
                    Sujali, S.H, M.H
                  </h4>
                </div>
                <div className="border-t border-border pt-6">
                  <p className="font-semibold mb-2">Spesialisasi:</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      Hukum Pidana
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      Hukum Perdata
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      PTUN
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      Islamic Law
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      Business Law
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Hubungi Kami</h3>
            <p className="text-lg text-muted-foreground">
              Silakan menghubungi kami untuk konsultasi hukum gratis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Phone */}
            <div className="bg-card border border-border rounded-xl p-8 text-center">
              <div className="flex justify-center mb-4">
                {/* JANGAN membungkus div ini dengan tag <a> lagi */}
                <Phone className="w-8 h-8 text-accent" />
              </div>

              <h4 className="text-lg font-semibold mb-4">Telepon</h4>

              <div className="space-y-2">
                <p>
                  {/* Tag <a> berdiri sendiri di dalam <p> */}
                  <a
                    href="https://wa.me/628113000068"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    0811 3000 068
                  </a>
                </p>
                <p>
                  <a
                    href="https://wa.me/6281231581525"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    0812 3158 1525
                  </a>
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-card border border-border rounded-xl p-8 text-center">
              <div className="flex justify-center mb-4">
                {/* Gunakan link terpisah untuk Icon */}
                <a href="mailto:sujali7205@gmail.com" className="inline-block">
                  <Mail className="w-8 h-8 text-accent hover:opacity-80 transition-opacity" />
                </a>
              </div>
              <h4 className="text-lg font-semibold mb-4">Email</h4>
              {/* Link untuk Teks Email */}
              <a
                href="mailto:sujali7205@gmail.com"
                className="text-primary hover:underline text-sm"
              >
                sujali7205@gmail.com
              </a>
            </div>

            {/* Address */}
            <div className="bg-card border border-border rounded-xl p-8 text-center">
              <div className="flex justify-center mb-4">
                {/* Link hanya membungkus Icon */}
                <a
                  href="https://maps.app.goo.gl/DwhwtHnuRPK2rVMu6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform duration-200"
                  title="Lihat di Google Maps"
                >
                  <MapPin className="w-8 h-8 text-accent cursor-pointer" />
                </a>
              </div>

              <h4 className="text-lg font-semibold mb-4">Alamat Kantor</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ds Trutup, Dsn Talun <br />
                RT 05/RW 02, Kec Plumpang <br />
                Kab Tuban, Jawa Timur
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-8 md:p-12 max-w-2xl mx-auto">
            <h4 className="text-2xl font-bold mb-8 text-center">
              Form Konsultasi
            </h4>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Subjek Konsultasi"
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
              <textarea
                placeholder="Deskripsi Masalah Hukum Anda..."
                rows={5}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Kirim Konsultasi
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground border-t border-primary/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h5 className="text-lg font-bold mb-4">Kantor Hukum</h5>
              <p className="text-sm opacity-80">
                Firma hukum profesional siap membantu semua kebutuhan hukum Anda
                dengan dedikasi penuh.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Layanan Utama</h5>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Hukum Pidana</li>
                <li>Hukum Perdata</li>
                <li>PTUN</li>
                <li>Islamic Law & Business Law</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Kontak Cepat</h5>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="tel:08113000068" className="hover:opacity-100">
                    0811 3000 068
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:sujali7205@gmail.com"
                    className="hover:opacity-100"
                  >
                    sujali7205@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary/20 pt-8 text-center text-sm opacity-80">
            <p>
              &copy; {new Date().getFullYear()} Sujali, S.H, M.H Associates
              General. Hak Cipta Dilindungi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
