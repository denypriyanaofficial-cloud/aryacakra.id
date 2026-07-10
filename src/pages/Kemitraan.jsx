import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, TrendingUp, Award, Headphones, Package, Users } from 'lucide-react';
import { IMAGES } from '@/lib/constants';
import RevealWrapper from '@/components/shared/RevealWrapper';
import SectionLabel from '@/components/shared/SectionLabel';

const benefits = [
  { icon: Package, title: 'Harga Distributor Resmi', desc: 'Akses harga khusus reseller untuk seluruh produk Trend Micro.' },
  { icon: TrendingUp, title: 'Margin Kompetitif', desc: 'Struktur margin yang mendukung pertumbuhan bisnis Anda.' },
  { icon: Headphones, title: 'Dukungan Teknis Penuh', desc: 'Tim teknis kami siap membantu Anda dan pelanggan Anda.' },
  { icon: Award, title: 'Sertifikasi Resmi', desc: 'Dapatkan sertifikat sebagai reseller resmi Trend Micro.' },
  { icon: Users, title: 'Pelatihan Berkelanjutan', desc: 'Program pelatihan produk dan penjualan berkala.' },
  { icon: CheckCircle, title: 'Materi Pemasaran', desc: 'Akses materi promosi dan dukungan marketing dari Aryacakra.' },
];

const steps = [
  { step: '01', title: 'Hubungi Kami', desc: 'Isi formulir atau hubungi tim kemitraan kami.' },
  { step: '02', title: 'Konsultasi', desc: 'Diskusi kebutuhan dan struktur kemitraan.' },
  { step: '03', title: 'Onboarding', desc: 'Pelatihan produk, akses sistem, dan materi pemasaran.' },
  { step: '04', title: 'Mulai Berjualan', desc: 'Anda resmi menjadi mitra reseller Aryacakra.' },
];

export default function Kemitraan() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-accent/5 rounded-full blur-[120px] -translate-y-1/4" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <SectionLabel number="—" text="Kemitraan" />
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight mb-6 max-w-3xl">
              Bergabung dengan jaringan{' '}
              <span className="text-muted-foreground/60">mitra Aryacakra</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-8">
              Kembangkan bisnis teknologi keamanan Anda bersama distributor resmi Trend Micro di Indonesia.
            </p>
            <Link
              to="/#contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold text-sm rounded-xl hover:bg-primary/90 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
            >
              Daftar Sekarang
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </RevealWrapper>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <SectionLabel number="01" text="Keuntungan Mitra" />
            <h2 className="font-heading font-bold text-3xl lg:text-4xl tracking-tight mb-12 max-w-2xl">
              Mengapa menjadi mitra Aryacakra?
            </h2>
          </RevealWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <RevealWrapper key={benefit.title} delay={i * 0.08}>
                <div className="group p-8 rounded-2xl border border-border/60 bg-card/30 hover:bg-secondary/30 hover:border-border transition-all duration-400 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-base mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 lg:py-24 bg-card/50 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <SectionLabel number="02" text="Proses Kemitraan" />
            <h2 className="font-heading font-bold text-3xl lg:text-4xl tracking-tight mb-16">
              Cara bergabung
            </h2>
          </RevealWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, i) => (
              <RevealWrapper key={item.step} delay={i * 0.15}>
                <div className="relative">
                  <span className="block font-heading font-bold text-5xl text-primary/15 mb-4">{item.step}</span>
                  <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-4 w-8">
                      <ArrowRight className="w-4 h-4 text-border" />
                    </div>
                  )}
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealWrapper>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
              Siap untuk berkembang bersama?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-10">
              Hubungi tim kemitraan kami untuk memulai perjalanan Anda sebagai mitra resmi Aryacakra.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold text-sm rounded-xl hover:bg-primary/90 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
              >
                Hubungi Kami
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/produk"
                className="inline-flex items-center gap-2 px-8 py-4 border border-border text-sm font-heading font-semibold rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
              >
                Lihat Produk
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </>
  );
}