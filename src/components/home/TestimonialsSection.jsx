import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import RevealWrapper from '@/components/shared/RevealWrapper';

const FALLBACK = [
  { name: 'Budi Santoso', company: 'PT Maju Bersama', role: 'IT Manager', quote: 'Trend Micro melalui Aryacakra memberikan perlindungan yang luar biasa. Serangan ransomware berhasil dicegah sebelum menyebar ke seluruh jaringan kami.', rating: 5, product: 'Security Suite Pro' },
  { name: 'Dewi Rahayu', company: 'Klinik Sehat Indonesia', role: 'Direktur Operasional', quote: 'Data pasien kami sangat sensitif. Dengan Security Suite Pro Plus, kami merasa aman dan tim dukungan Aryacakra selalu siap membantu 24/7.', rating: 5, product: 'Security Suite Pro Plus' },
  { name: 'Ahmad Fauzi', company: 'Toko Online Nusantara', role: 'Founder & CEO', quote: 'Sebagai e-commerce, keamanan transaksi adalah prioritas utama. Maximum Security memberikan ketenangan pikiran yang sesungguhnya.', rating: 5, product: 'Maximum Security' },
  { name: 'Sari Indah', company: 'Sekolah Bintang Harapan', role: 'Kepala Sekolah', quote: 'Fitur perlindungan anak sangat membantu kami mengawasi aktivitas digital siswa. Solusi yang tepat untuk lingkungan pendidikan modern.', rating: 5, product: 'Maximum Security' },
];

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-border'}`} />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState(FALLBACK);
  const [active, setActive] = useState(0);

  useEffect(() => {
    base44.entities.Testimonial.list('-created_date', 20)
      .then(data => { if (data?.length) setTestimonials(data); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, [testimonials.length]);

  const prev = () => setActive(a => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive(a => (a + 1) % testimonials.length);

  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealWrapper>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
            Testimoni Pelanggan
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <h2 className="font-heading font-bold tracking-tight text-foreground max-w-xl"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}>
              Dipercaya oleh ribuan{' '}
              <span className="text-primary">pelanggan Indonesia</span>
            </h2>
            <div className="flex items-center gap-2">
              <button onClick={prev} className="p-2 rounded-lg border border-border bg-white hover:border-primary hover:text-primary transition-all">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={next} className="p-2 rounded-lg border border-border bg-white hover:border-primary hover:text-primary transition-all">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </RevealWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.slice(0, 4).map((t, i) => (
            <motion.div
              key={i}
              onClick={() => setActive(i)}
              className={`p-6 rounded-2xl border cursor-pointer transition-all duration-300 ${
                active === i
                  ? 'border-primary bg-white shadow-lg shadow-primary/10'
                  : 'border-border bg-white hover:border-primary/40 hover:shadow-sm'
              }`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Stars rating={t.rating || 5} />
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-4">"{t.quote}"</p>
              <div>
                <p className="font-semibold text-sm text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role} · {t.company}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-8">
          {testimonials.slice(0, 4).map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`rounded-full transition-all ${active === i ? 'w-5 h-2 bg-primary' : 'w-2 h-2 bg-border'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}