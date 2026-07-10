import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, User } from 'lucide-react';
import RevealWrapper from '@/components/shared/RevealWrapper';

export default function DuaJalur() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealWrapper>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
            Mulai Bersama Kami
          </div>
          <h2 className="font-heading font-bold tracking-tight text-foreground mb-14 max-w-2xl"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}>
            Perlindungan untuk{' '}
            <span className="text-primary">semua kebutuhan</span>
          </h2>
        </RevealWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Personal */}
          <RevealWrapper delay={0.1}>
            <div className="group relative p-8 lg:p-10 rounded-2xl border border-border bg-white hover:border-primary/40 hover:shadow-lg transition-all duration-300 min-h-[280px] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-[60px] -translate-y-1/4 translate-x-1/4 pointer-events-none" />
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                  Untuk Pengguna Personal
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                  Lindungi perangkat dan data pribadi Anda dengan solusi antivirus terpercaya dari Trend Micro.
                </p>
              </div>
              <Link
                to="/produk"
                className="group/link inline-flex items-center gap-2 mt-6 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Lihat Paket Personal
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </RevealWrapper>

          {/* Bisnis */}
          <RevealWrapper delay={0.2}>
            <div className="group relative p-8 lg:p-10 rounded-2xl border border-foreground bg-foreground text-white hover:border-foreground/80 hover:shadow-xl transition-all duration-300 min-h-[280px] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full blur-[60px] -translate-y-1/4 translate-x-1/4 pointer-events-none" />
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center mb-5">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">
                  Untuk Bisnis Anda
                </h3>
                <p className="text-sm text-white/70 leading-relaxed max-w-sm">
                  Lindungi tim dan aset digital perusahaan Anda dengan solusi keamanan siber enterprise grade dari Trend Micro.
                </p>
              </div>
              <Link
                to="/dukungan"
                className="group/link inline-flex items-center gap-2 mt-6 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Konsultasi Bisnis
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}