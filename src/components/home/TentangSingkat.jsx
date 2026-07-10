import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '@/lib/constants';
import RevealWrapper from '@/components/shared/RevealWrapper';

export default function TentangSingkat() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Photo */}
          <RevealWrapper direction="left">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={IMAGES.teamPhoto}
                  alt="Tim Aryacakra"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-white rounded-xl px-5 py-4 shadow-lg">
                <p className="font-heading font-bold text-2xl">2026</p>
                <p className="text-xs text-white/80">Tim Aryacakra</p>
              </div>
            </div>
          </RevealWrapper>

          {/* Content */}
          <RevealWrapper direction="right" delay={0.15}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
              Tentang Kami
            </div>

            <h2 className="font-heading font-bold tracking-tight text-foreground mb-5"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}>
              Membangun Indonesia yang{' '}
              <span className="text-primary">lebih aman</span> dan terhubung
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
              PT Aryacakra Inovasi Elektrik adalah perusahaan teknologi Indonesia yang membangun gaya hidup modern dan terhubung melalui teknologi yang mudah diakses. Sebagai Authorized Strategic Partner resmi Trend Micro, kami menghadirkan solusi keamanan siber kelas dunia ke seluruh nusantara.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
              Dengan tim yang dinamis dan visi untuk masa depan digital Indonesia, kami terus berinovasi dalam keamanan dan teknologi smart-living.
            </p>

            <Link
              to="/tentang-kami"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Pelajari kisah kami
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}