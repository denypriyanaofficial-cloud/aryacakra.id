import React from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/lib/useScrollReveal';
import { IMAGES } from '@/lib/constants';

const stats = [
  { value: '10.000+', label: 'Pengguna Terlindungi' },
  { value: '18+', label: 'Wilayah Aktif' },
  { value: '250 Juta+', label: 'Ancaman Diblokir / Hari' },
  { value: '30+', label: 'Tahun Keahlian Trend Micro' },
];

export default function TrustStrip() {
  const [ref, visible] = useScrollReveal(0.1);

  return (
    <section ref={ref} className="border-y border-border bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-10 flex-1">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <p className="font-heading font-bold text-2xl text-foreground">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Logo strip */}
          <motion.div
            className="flex items-center gap-4 border-l border-border pl-8"
            initial={{ opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="text-xs text-muted-foreground whitespace-nowrap">Powered by</span>
            <img src={IMAGES.trendMicroHorizontal} alt="Trend Micro" className="h-6 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}