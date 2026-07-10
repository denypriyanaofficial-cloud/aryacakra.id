import React from 'react';
import { Shield, Bug, Lock, CreditCard, Users, Award } from 'lucide-react';
import RevealWrapper from '@/components/shared/RevealWrapper';

const benefits = [
  { icon: Shield, title: 'Perlindungan Multi OS', desc: 'Windows, Mac, Android, iOS, Chromebook — semua terlindungi.' },
  { icon: Bug, title: 'Anti Malware & Phishing', desc: 'Deteksi dan blokir ancaman secara real-time sebelum mengenai Anda.' },
  { icon: Lock, title: 'Anti Ransomware', desc: 'Lindungi data penting Anda dari serangan enkripsi berbahaya.' },
  { icon: CreditCard, title: 'Keamanan Perbankan', desc: 'Transaksi online aman dari pencurian data dan keylogger.' },
  { icon: Users, title: 'Kontrol Orang Tua', desc: 'Pantau dan batasi aktivitas online anak-anak Anda.' },
  { icon: Award, title: '30+ Tahun Keahlian', desc: 'Pemimpin keamanan siber global yang dipercaya jutaan pengguna.' },
];

export default function WhyTrendMicro() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealWrapper>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
            Mengapa Trend Micro
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <h2 className="font-heading font-bold tracking-tight text-foreground max-w-xl"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}>
              Dipercaya oleh jutaan pengguna{' '}
              <span className="text-primary">di seluruh dunia</span>
            </h2>
            <p className="text-sm text-muted-foreground max-w-xs">
              Trend Micro telah menjadi pemimpin dalam keamanan siber selama lebih dari tiga dekade.
            </p>
          </div>
        </RevealWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((benefit, i) => (
            <RevealWrapper key={benefit.title} delay={i * 0.08}>
              <div className="group p-6 rounded-2xl border border-border bg-white hover:border-primary/30 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-sm text-foreground mb-2">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{benefit.desc}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}