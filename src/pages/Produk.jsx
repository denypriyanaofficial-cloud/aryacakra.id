import React from 'react';
import { Check, Shield, Clock } from 'lucide-react';
import { IMAGES } from '@/lib/constants';
import RevealWrapper from '@/components/shared/RevealWrapper';
import { motion } from 'framer-motion';

const products = [
  {
    name: 'Trend Micro Maximum Security',
    duration: 'Lisensi 1 Tahun',
    tagline: 'Perlindungan lengkap untuk PC, Mac & perangkat mobile.',
    features: [
      'Perlindungan antivirus, malware & ransomware',
      'Mengamankan PC dan Mac',
      'Mengamankan perangkat mobile (Android & iOS)',
      'Menjaga anak-anak tetap aman saat online',
      'Dukungan teknis 24x7',
      'Update otomatis setiap saat',
    ],
    highlighted: false,
    buyUrl: 'https://shop.id.trendmicro.apac.com',
  },
  {
    name: 'Trend Micro Maximum Security',
    duration: 'Lisensi 2 Tahun',
    tagline: 'Perlindungan terlengkap dengan nilai lebih hemat jangka panjang.',
    features: [
      'Semua fitur Lisensi 1 Tahun',
      'Hemat lebih banyak dengan paket 2 tahun',
      'Perlindungan antivirus, malware & ransomware',
      'Mengamankan PC, Mac & perangkat mobile',
      'Menjaga anak-anak tetap aman saat online',
      'Dukungan teknis 24x7',
    ],
    highlighted: true,
    buyUrl: 'https://shop.id.trendmicro.apac.com',
  },
];

export default function Produk() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at 70% 20%, hsl(24,95%,52%,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
              <Shield className="w-3.5 h-3.5" /> Produk
            </div>
            <h1 className="font-heading font-bold tracking-tight text-foreground mb-5 max-w-3xl mx-auto"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
              Solusi Keamanan Digital{' '}
              <span className="text-primary">Terpercaya</span>
            </h1>
            <p className="text-base text-muted-foreground max-w-xl mx-auto mb-8">
              Pilih durasi perlindungan yang sesuai kebutuhan Anda. Semua paket menggunakan lisensi resmi Trend Micro asli.
            </p>
            <img src={IMAGES.awards} alt="Awards" className="h-8 mx-auto opacity-60" />
          </RevealWrapper>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((product, i) => (
              <RevealWrapper key={product.duration} delay={i * 0.12}>
                <div className={`relative rounded-2xl border p-8 flex flex-col h-full transition-all duration-300 hover:shadow-xl ${
                  product.highlighted
                    ? 'border-primary bg-white shadow-lg shadow-primary/10'
                    : 'border-border bg-white hover:border-primary/40'
                }`}>
                  {product.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-block bg-primary text-white text-xs font-semibold px-4 py-1 rounded-full shadow-md">
                        NILAI TERBAIK
                      </span>
                    </div>
                  )}

                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <img src={IMAGES.productBox} alt={product.name} className="w-16 h-16 object-contain flex-shrink-0" />
                    <div>
                      <p className="text-[10px] font-semibold text-muted-foreground tracking-wider uppercase mb-1">TREND MICRO™</p>
                      <h3 className="font-heading font-bold text-lg text-foreground leading-tight">{product.name}</h3>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <Clock className="w-3.5 h-3.5 text-primary" />
                        <span className="text-sm font-semibold text-primary">{product.duration}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-6">{product.tagline}</p>

                  <ul className="space-y-2.5 mb-8 flex-1">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={product.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 rounded-xl font-semibold text-sm text-center transition-all duration-200 hover:shadow-md block ${
                      product.highlighted
                        ? 'bg-primary text-white hover:bg-primary/90 hover:shadow-primary/20'
                        : 'border border-border text-foreground hover:border-primary hover:bg-primary/5'
                    }`}
                  >
                    Beli Sekarang
                  </a>
                </div>
              </RevealWrapper>
            ))}
          </div>

          {/* Trust note */}
          <RevealWrapper delay={0.3}>
            <div className="mt-10 text-center">
              <p className="text-xs text-muted-foreground mb-4">
                ✓ Lisensi 100% Resmi &nbsp;·&nbsp; ✓ Garansi Asli &nbsp;·&nbsp; ✓ Dukungan Teknis
              </p>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-14 border-t border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <img src={IMAGES.trendMicroHorizontal} alt="Trend Micro" className="h-7 grayscale opacity-50" />
            <div className="w-px h-6 bg-border hidden sm:block" />
            <img src={IMAGES.awards} alt="Awards" className="h-7 grayscale opacity-50" />
            <div className="w-px h-6 bg-border hidden sm:block" />
            <p className="text-xs text-muted-foreground font-medium tracking-wide">AUTHORIZED STRATEGIC PARTNER · INDONESIA</p>
          </div>
        </div>
      </section>
    </>
  );
}