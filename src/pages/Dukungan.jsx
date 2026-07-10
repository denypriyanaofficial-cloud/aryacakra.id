import React from 'react';
import { Download, Play, Monitor, Laptop, Smartphone, Globe, Headphones } from 'lucide-react';
import RevealWrapper from '@/components/shared/RevealWrapper';

const platforms = [
  { name: 'Windows', icon: Monitor, desc: 'Windows 10/11' },
  { name: 'macOS', icon: Laptop, desc: 'macOS 12+' },
  { name: 'Android', icon: Smartphone, desc: 'Android 9+' },
  { name: 'iOS', icon: Smartphone, desc: 'iOS 15+' },
  { name: 'Chromebook', icon: Globe, desc: 'Chrome OS' },
];

const tutorials = [
  {
    title: 'Panduan Instalasi Trend Micro Security pada Windows',
    category: 'Windows',
    embedSrc: 'https://www.youtube.com/embed/M3ZPpWh-HGo?si=h8jFDc-se5jts8Uu',
  },
  {
    title: 'Panduan Instalasi Trend Micro pada MacOS',
    category: 'macOS',
    embedSrc: 'https://www.youtube.com/embed/Qe_BSq3Zwfg?si=-2lQnL75YW4BZtE6',
  },
  {
    title: 'Panduan Instalasi Trend Micro Mobile Security pada Perangkat Android',
    category: 'Android',
    embedSrc: 'https://www.youtube.com/embed/a51rUC-PpM0?si=dJJ80lZZ6Ny6PdqF',
  },
];

const supportTeam = [
  { name: 'Tim Teknis', desc: 'Bantuan instalasi dan troubleshooting', availability: 'Sen–Jum · 09:00–18:00' },
  { name: 'Tim Lisensi', desc: 'Perpanjangan dan aktivasi lisensi', availability: 'Sen–Jum · 09:00–17:00' },
  { name: 'Tim Bisnis', desc: 'Dukungan untuk klien enterprise', availability: 'Sen–Jum · 09:00–18:00' },
];

export default function Dukungan() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at 70% 20%, hsl(24,95%,52%,0.1) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
              Dukungan
            </div>
            <h1 className="font-heading font-bold tracking-tight text-foreground mb-5 max-w-2xl"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
              Kami siap{' '}
              <span className="text-primary">membantu Anda</span>
            </h1>
            <p className="text-base text-muted-foreground max-w-lg">
              Download, instalasi, tutorial, dan bantuan teknis untuk semua produk Trend Micro.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Download & Install */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
              Download & Install
            </div>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl tracking-tight text-foreground mb-12">
              Pilih platform Anda
            </h2>
          </RevealWrapper>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {platforms.map((p, i) => (
              <RevealWrapper key={p.name} delay={i * 0.08}>
                <button className="group w-full p-6 rounded-2xl border border-border bg-white hover:border-primary/40 hover:shadow-md transition-all duration-300 text-center">
                  <p.icon className="w-8 h-8 mx-auto mb-3 text-muted-foreground group-hover:text-primary transition-colors" />
                  <p className="font-semibold text-sm text-foreground mb-0.5">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.desc}</p>
                  <div className="mt-3 flex items-center justify-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download className="w-3 h-3" /> Download
                  </div>
                </button>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorials */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
              Tutorial Video
            </div>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl tracking-tight text-foreground mb-12">
              Pelajari dengan mudah
            </h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((t, i) => (
              <RevealWrapper key={t.title} delay={i * 0.1}>
                <div className="rounded-2xl overflow-hidden border border-border bg-white hover:border-primary/30 hover:shadow-md transition-all duration-300">
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={t.embedSrc}
                      title={t.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-4">
                    <span className="inline-block text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full mb-2">{t.category}</span>
                    <h4 className="font-semibold text-sm text-foreground leading-snug">{t.title}</h4>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Support Teams */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
              Tim Dukungan
            </div>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl tracking-tight text-foreground mb-12">
              Hubungi tim kami
            </h2>
          </RevealWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {supportTeam.map((team, i) => (
              <RevealWrapper key={team.name} delay={i * 0.1}>
                <div className="p-7 rounded-2xl border border-border bg-white hover:border-primary/30 hover:shadow-sm transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <Headphones className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-heading font-bold text-base text-foreground mb-2">{team.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{team.desc}</p>
                  <p className="text-xs text-muted-foreground/70">{team.availability}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}