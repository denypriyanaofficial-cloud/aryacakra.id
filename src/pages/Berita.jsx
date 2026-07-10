import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import RevealWrapper from '@/components/shared/RevealWrapper';

const articles = [
  {
    title: 'Aryacakra Resmi Menjadi Authorized Strategic Partner Trend Micro di Indonesia',
    excerpt: 'PT Aryacakra Inovasi Elektrik mengumumkan kemitraan resmi dengan Trend Micro untuk distribusi produk keamanan siber di seluruh Indonesia.',
    date: '15 Apr 2026',
    category: 'Perusahaan',
    bgColor: 'bg-primary/8',
    featured: true,
  },
  {
    title: 'Panduan Lengkap: Melindungi Data Bisnis dari Serangan Ransomware',
    excerpt: 'Pelajari langkah-langkah penting untuk melindungi data bisnis Anda dari ancaman ransomware yang semakin canggih.',
    date: '10 Apr 2026',
    category: 'Edukasi',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Tips Keamanan Online untuk Keluarga di Era Digital',
    excerpt: 'Bagaimana menjaga keamanan digital seluruh anggota keluarga, dari anak-anak hingga orang tua.',
    date: '28 Mar 2026',
    category: 'Edukasi',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Aryacakra Hadir di 18 Wilayah di Indonesia',
    excerpt: 'Jaringan distribusi kami kini menjangkau lebih dari 18 wilayah untuk melayani kebutuhan keamanan siber Indonesia.',
    date: '20 Mar 2026',
    category: 'Perusahaan',
    bgColor: 'bg-orange-50',
  },
  {
    title: 'Mengenal Phishing: Ancaman Tersembunyi di Balik Email Anda',
    excerpt: 'Waspadai serangan phishing yang semakin canggih. Pelajari cara mengenali dan menghindarinya.',
    date: '12 Mar 2026',
    category: 'Edukasi',
    bgColor: 'bg-purple-50',
  },
  {
    title: 'Trend Micro Maximum Security: Fitur Terbaru 2026',
    excerpt: 'Mengenal fitur-fitur terbaru yang hadir di Trend Micro Maximum Security edisi 2026.',
    date: '05 Mar 2026',
    category: 'Produk',
    bgColor: 'bg-secondary',
  },
];

export default function Berita() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at 70% 20%, hsl(24,95%,52%,0.1) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
              Berita
            </div>
            <h1 className="font-heading font-bold tracking-tight text-foreground mb-5 max-w-3xl"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
              Berita & <span className="text-primary">Wawasan</span>
            </h1>
            <p className="text-base text-muted-foreground max-w-lg">
              Informasi terkini seputar keamanan siber, produk, dan perkembangan Aryacakra.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Featured */}
      <section className="py-10 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="group grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className={`aspect-[16/10] ${featured.bgColor} flex items-center justify-center relative`}>
                <span className="text-xs font-medium text-muted-foreground tracking-widest">FEATURED</span>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Calendar className="w-3 h-3" />
                  <span>{featured.date}</span>
                  <span>·</span>
                  <span className="text-primary font-medium">{featured.category}</span>
                </div>
                <h2 className="font-heading font-bold text-xl lg:text-2xl text-foreground mb-4 group-hover:text-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{featured.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Baca selengkapnya <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Article grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((article, i) => (
              <RevealWrapper key={article.title} delay={i * 0.1}>
                <div className="group cursor-pointer rounded-2xl border border-border bg-white hover:border-primary/30 hover:shadow-md transition-all duration-300 overflow-hidden">
                  <div className={`aspect-[16/9] ${article.bgColor} flex items-center justify-center`}>
                    <span className="text-xs font-medium text-muted-foreground tracking-wider">{article.category}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <Calendar className="w-3 h-3" />
                      <span>{article.date}</span>
                      <span>·</span>
                      <span className="text-primary font-medium">{article.category}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-sm text-foreground leading-snug mb-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{article.excerpt}</p>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}