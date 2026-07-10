import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '@/lib/constants';
import { useScrollReveal } from '@/lib/useScrollReveal';

export default function ExecutiveQuote() {
  const [ref, visible] = useScrollReveal(0.2);

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">

          {/* Portrait */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -24 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="relative max-w-xs mx-auto lg:mx-0">
              <img
                src={IMAGES.steveYee}
                alt="Mr. Steve Yee"
                className="w-full aspect-[3/4] object-cover object-top rounded-2xl bg-muted"
              />
              <div className="absolute -bottom-4 -right-4 bg-primary rounded-xl px-4 py-3 shadow-lg">
                <p className="text-xs text-white/80">General Manager</p>
                <p className="font-semibold text-sm text-white">Aryacakra</p>
              </div>
            </div>
          </motion.div>

          {/* Quote */}
          <div className="lg:col-span-3">
            <motion.p
              className="text-5xl text-primary/30 font-heading leading-none mb-4 select-none"
              initial={{ opacity: 0 }} animate={visible ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              &ldquo;
            </motion.p>
            <motion.blockquote
              className="font-heading text-lg lg:text-xl font-light leading-relaxed text-foreground/80 mb-8"
              initial={{ opacity: 0, y: 16 }} animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Merupakan suatu kehormatan untuk memimpin tim yang dinamis dan mumpuni seperti Aryacakra. Kami adalah perpaduan unik antara para profesional muda yang energik dan para ahli berpengalaman di bidang distribusi dan pengembangan bisnis.
            </motion.blockquote>
            <motion.div
              initial={{ opacity: 0 }} animate={visible ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="w-12 h-px bg-primary mb-4" />
              <p className="font-semibold text-foreground">Mr. Steve Yee</p>
              <p className="text-xs text-muted-foreground mt-1 tracking-wider">GENERAL MANAGER · PT ARYACAKRA INOVASI ELEKTRIK</p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}