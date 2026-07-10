import React from 'react';
import { IMAGES } from '@/lib/constants';
import RevealWrapper from '@/components/shared/RevealWrapper';
import { Target, Eye, Shield, Globe, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/lib/useScrollReveal';

const misi = [
  { icon: Shield, text: 'Menyediakan solusi keamanan siber terdepan bagi konsumen dan bisnis Indonesia.' },
  { icon: Globe, text: 'Memperluas akses teknologi smart-living di seluruh nusantara.' },
  { icon: Users, text: 'Membangun jaringan mitra yang kuat untuk distribusi berkelanjutan.' },
  { icon: Zap, text: 'Berinovasi tanpa henti dalam integrasi teknologi dan layanan pelanggan.' },
];

const stats = [
  { v: '20+', l: 'Authorized Strategic Partner' },
  { v: '10K+', l: 'Lisensi Terjual' },
  { v: '18+', l: 'Wilayah' },
  { v: '30+', l: 'Tahun Keahlian TM' },
];

export default function TentangKami() {
  const [quoteRef, quoteVisible] = useScrollReveal(0.2);

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at 70% 20%, hsl(24,95%,52%,0.1) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
              Tentang Kami
            </div>
            <h1 className="font-heading font-bold tracking-tight text-foreground mb-5 max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
              Membangun Indonesia yang{' '}
              <span className="text-primary">lebih aman</span> dan terhubung
            </h1>
            <p className="text-base text-muted-foreground max-w-xl">
              PT Aryacakra Inovasi Elektrik adalah perusahaan teknologi Indonesia dengan visi untuk menghadirkan gaya hidup modern melalui inovasi yang mudah diakses.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Gambaran Umum */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <RevealWrapper>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
                Gambaran Umum
              </div>
              <h2 className="font-heading font-bold text-2xl lg:text-3xl tracking-tight text-foreground mb-6">
                Dari keamanan siber menuju smart-living
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Didirikan dengan misi untuk menjembatani teknologi global dengan kebutuhan pasar Indonesia, Aryacakra telah membangun reputasi sebagai mitra distribusi terpercaya untuk produk keamanan siber kelas dunia.
                </p>
                <p>
                  Sebagai Authorized Strategic Partner resmi Trend Micro — pemimpin global keamanan siber selama lebih dari 30 tahun — kami menghadirkan perlindungan terbaik untuk konsumen, keluarga, dan bisnis di seluruh Indonesia.
                </p>
                <p>
                  Namun visi kami tidak berhenti pada keamanan. Aryacakra bergerak menuju integrasi smart-home dan electronic terhubung, membangun ekosistem teknologi yang membuat kehidupan sehari-hari lebih nyaman dan aman.
                </p>
              </div>
            </RevealWrapper>

            <RevealWrapper delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s, i) => (
                  <div key={s.l} className={`p-6 rounded-2xl border border-border bg-white ${i % 2 === 0 ? 'border-primary/20' : ''}`}>
                    <span className="block font-heading font-bold text-3xl text-primary mb-1">{s.v}</span>
                    <span className="text-xs text-muted-foreground">{s.l}</span>
                  </div>
                ))}
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <RevealWrapper>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
                Visi
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-xl text-foreground mb-3">Visi Kami</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Menjadi perusahaan teknologi terdepan di Indonesia yang memberdayakan masyarakat melalui solusi keamanan siber dan gaya hidup terhubung yang inovatif.
                  </p>
                </div>
              </div>
            </RevealWrapper>

            <RevealWrapper delay={0.2}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
                Misi
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-xl text-foreground mb-4">Misi Kami</h2>
                  <ul className="space-y-3">
                    {misi.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <item.icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground leading-relaxed">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Team Photo */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
              Tim Kami
            </div>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl tracking-tight text-foreground mb-10">
              Perpaduan energi muda dan{' '}
              <span className="text-primary">keahlian berpengalaman</span>
            </h2>
          </RevealWrapper>
          <RevealWrapper delay={0.2}>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src={IMAGES.teamPhoto} alt="Tim Aryacakra" className="w-full aspect-[16/9] object-cover" />
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center">TIM ARYACAKRA · 2026</p>
          </RevealWrapper>
        </div>
      </section>

      {/* Executive Quote */}
      <section ref={quoteRef} className="py-20 lg:py-28 bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -24 }}
              animate={quoteVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="relative max-w-xs mx-auto lg:mx-0">
                <img src={IMAGES.steveYee} alt="Mr. Steve Yee"
                  className="w-full aspect-[3/4] object-cover object-top rounded-2xl bg-white/5" />
                <div className="absolute -bottom-4 -right-4 bg-primary rounded-xl px-4 py-3 shadow-lg">
                  <p className="text-xs text-white/80">General Manager</p>
                  <p className="font-semibold text-sm text-white">Aryacakra</p>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-3">
              <motion.blockquote
                className="font-heading text-lg lg:text-xl font-light leading-relaxed text-white/90 mb-8"
                initial={{ opacity: 0, y: 16 }}
                animate={quoteVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <span className="text-primary text-5xl leading-none">&ldquo;</span><br />
                Merupakan suatu kehormatan untuk memimpin tim yang dinamis dan mumpuni seperti Aryacakra. Kami adalah perpaduan unik antara para profesional muda yang energik dan para ahli berpengalaman di bidang distribusi dan pengembangan bisnis.
              </motion.blockquote>
              <motion.div
                initial={{ opacity: 0 }}
                animate={quoteVisible ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="w-12 h-px bg-primary mb-4" />
                <p className="font-semibold text-white">Mr. Steve Yee</p>
                <p className="text-xs text-white/50 mt-1 tracking-wider">GENERAL MANAGER · PT ARYACAKRA INOVASI ELEKTRIK</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}