import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import GlobeHero from '@/components/home/GlobeHero';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white flex items-start pt-4" style={{ height: 'calc(100vh - 64px)' }}>
      {/* Subtle grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(hsl(220,14%,90%) 1px, transparent 1px),' +
            'linear-gradient(90deg, hsl(220,14%,90%) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          opacity: 0.22,
        }}
      />

      {/* Soft radial gradient — right side, full height, not cut off */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 pointer-events-none"
        style={{
          width: '60vw',
          background: 'radial-gradient(ellipse at 70% 50%, hsl(24,95%,52%,0.11) 0%, hsl(24,95%,52%,0.04) 55%, transparent 80%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full" style={{ paddingTop: '16px', paddingBottom: '16px' }}>

          {/* ── LEFT: Text ── */}
          <div className="relative z-10 max-w-xl">

            {/* Badge — with top padding so it doesn't sit right under the navbar */}
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5 mt-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Authorized Strategic Partner · Trend Micro
            </motion.div>

            <motion.h1
              className="font-heading font-bold tracking-tight text-foreground mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Keamanan Digital{' '}
              <span className="text-primary">untuk Indonesia</span>{' '}
              yang Terus Bergerak
            </motion.h1>

            <motion.p
              className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Mitra strategis Anda dalam menghadirkan teknologi keamanan siber dan gaya hidup
              terhubung untuk konsumen, bisnis, dan komunitas di seluruh Indonesia.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-start gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <Link
                to="/produk"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 text-sm"
              >
                Lihat Produk
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/dukungan"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-semibold rounded-lg hover:border-primary/40 hover:bg-secondary transition-all text-sm"
              >
                Bantuan & Dukungan
              </Link>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              className="mt-8 pt-6 border-t border-border grid grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              {[
                { value: '10.000+', label: 'Pengguna Aktif' },
                { value: '18+', label: 'Wilayah Indonesia' },
                { value: '250 Juta+', label: 'Ancaman Diblokir/Hari' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-heading font-bold text-lg text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: 3D Globe ── */}
          <motion.div
            className="hidden lg:block relative"
            style={{ height: 'calc(100vh - 120px)', maxHeight: '600px' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            <GlobeHero />

            {/* Floating card — threat count, top right */}
            <motion.div
              className="absolute top-16 right-4 bg-primary text-white rounded-xl px-4 py-3 shadow-lg z-10"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <p className="text-xs opacity-80">Ancaman Diblokir</p>
              <p className="font-bold text-sm">250 Juta+ / Hari</p>
            </motion.div>

            {/* Subtle muted tag — bottom left, styled-down version of the old card */}
            <motion.div
              className="absolute bottom-16 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-border"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-medium text-muted-foreground">Powered by Trend Micro™</span>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}