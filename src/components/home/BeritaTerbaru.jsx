import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import RevealWrapper from '@/components/shared/RevealWrapper';

const articles = [
  { title: 'Aryacakra Resmi Menjadi Authorized Strategic Partner Trend Micro di Indonesia', date: '15 Apr 2026', category: 'Perusahaan', color: 'bg-primary/10' },
  { title: 'Panduan Lengkap: Melindungi Data Bisnis dari Serangan Ransomware', date: '10 Apr 2026', category: 'Edukasi', color: 'bg-blue-50' },
  { title: 'Tips Keamanan Online untuk Keluarga di Era Digital', date: '28 Mar 2026', category: 'Edukasi', color: 'bg-green-50' },
];

export default function BeritaTerbaru() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealWrapper>
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
                Berita Terbaru
              </div>
              <h2 className="font-heading font-bold tracking-tight text-foreground max-w-xl"
                style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}>
                Berita & Wawasan{' '}
                <span className="text-primary">terkini</span>
              </h2>
            </div>
            <Link to="/berita"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Lihat Semua <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealWrapper>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <RevealWrapper key={a.title} delay={i * 0.1}>
              <div className="group cursor-pointer rounded-2xl border border-border bg-white hover:border-primary/30 hover:shadow-md transition-all duration-300 overflow-hidden">
                <div className={`h-40 ${a.color} flex items-center justify-center`}>
                  <span className="text-xs font-medium text-muted-foreground tracking-wider">{a.category}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Calendar className="w-3 h-3" />
                    <span>{a.date}</span>
                    <span>·</span>
                    <span className="text-primary font-medium">{a.category}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-sm text-foreground leading-snug group-hover:text-primary transition-colors">
                    {a.title}
                  </h3>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link to="/berita" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Lihat Semua Berita <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}