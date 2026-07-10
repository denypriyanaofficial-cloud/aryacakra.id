import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { IMAGES } from '@/lib/constants';
import RevealWrapper from '@/components/shared/RevealWrapper';

const products = [
  {
    name: 'Maximum Security',
    duration: 'Lisensi 1 Tahun',
    features: ['Perlindungan antivirus & malware', 'Mengamankan PC, Mac & mobile', 'Kontrol orang tua', 'Dukungan teknis 24x7'],
  },
  {
    name: 'Maximum Security',
    duration: 'Lisensi 2 Tahun',
    features: ['Semua fitur Lisensi 1 Tahun', 'Hemat lebih banyak jangka panjang', 'Aktivasi mudah & instan', 'Garansi lisensi resmi'],
    highlighted: true,
  },
];

export default function ProductShowcase() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealWrapper>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
            Produk Kami
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <h2 className="font-heading font-bold tracking-tight text-foreground max-w-xl"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}>
              Pilih perlindungan yang{' '}
              <span className="text-primary">tepat untuk Anda</span>
            </h2>
            <Link to="/produk"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Lihat detail produk <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Product image */}
          <RevealWrapper direction="left" className="lg:col-span-1">
            <div className="relative bg-secondary/50 rounded-2xl p-10 flex items-center justify-center aspect-square border border-border">
              <img src={IMAGES.productBox} alt="Trend Micro" className="w-48 drop-shadow-2xl animate-float" />
              <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-1.5 shadow border border-border">
                <p className="text-[10px] font-semibold text-muted-foreground">TREND MICRO™</p>
                <p className="text-xs font-bold text-foreground">Maximum Security</p>
              </div>
            </div>
          </RevealWrapper>

          {/* Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {products.map((p, i) => (
              <RevealWrapper key={p.duration} delay={i * 0.1}>
                <div className={`rounded-2xl border p-7 h-full flex flex-col transition-all duration-300 ${
                  p.highlighted ? 'border-primary bg-primary/5 shadow-md shadow-primary/10' : 'border-border bg-white hover:border-primary/30 hover:shadow-sm'
                }`}>
                  {p.highlighted && (
                    <span className="inline-block bg-primary text-white text-[10px] font-semibold px-3 py-0.5 rounded-full w-fit mb-4">
                      NILAI TERBAIK
                    </span>
                  )}
                  <div className="flex items-center gap-1.5 mb-2">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span className="text-sm font-bold text-primary">{p.duration}</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-5">{p.name}</h3>
                  <ul className="space-y-2 flex-1 mb-6">
                    {p.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/produk"
                    className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      p.highlighted ? 'bg-primary text-white hover:bg-primary/90' : 'border border-border text-foreground hover:border-primary hover:bg-primary/5'
                    }`}
                  >
                    Beli Sekarang
                  </Link>
                </div>
              </RevealWrapper>
            ))}

            {/* Awards strip */}
            <RevealWrapper delay={0.2} className="sm:col-span-2">
              <div className="flex items-center justify-center gap-5 p-5 rounded-xl border border-border bg-secondary/30">
                <img src={IMAGES.awards} alt="Awards" className="h-8 opacity-60" />
                <div className="w-px h-8 bg-border" />
                <img src={IMAGES.trendMicroHorizontal} alt="Trend Micro" className="h-6 opacity-50 grayscale" />
                <div className="w-px h-8 bg-border" />
                <p className="text-xs text-muted-foreground font-medium">100% Lisensi Resmi</p>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}