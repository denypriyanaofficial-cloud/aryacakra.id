import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const CITIES = [
  { id: 'medan',      name: 'Medan',      top: '30%', left: '15%' },
  { id: 'pekanbaru',  name: 'Pekanbaru',  top: '40%', left: '20%' },
  { id: 'palembang',  name: 'Palembang',  top: '55%', left: '25%' },
  { id: 'jakarta',    name: 'Jakarta',    top: '75%', left: '32%' },
  { id: 'bandung',    name: 'Bandung',    top: '78%', left: '34%' },
  { id: 'semarang',   name: 'Semarang',   top: '76%', left: '40%' },
  { id: 'yogyakarta', name: 'Yogyakarta', top: '80%', left: '42%' },
  { id: 'surabaya',   name: 'Surabaya',   top: '78%', left: '46%' },
  { id: 'denpasar',   name: 'Denpasar',   top: '82%', left: '52%' },
  { id: 'pontianak',  name: 'Pontianak',  top: '50%', left: '38%' },
  { id: 'balikpapan', name: 'Balikpapan', top: '55%', left: '50%' },
  { id: 'tarakan',    name: 'Tarakan',    top: '35%', left: '52%' },
  { id: 'makassar',   name: 'Makassar',   top: '68%', left: '60%' },
  { id: 'manado',     name: 'Manado',     top: '35%', left: '68%' },
  { id: 'kendari',    name: 'Kendari',    top: '65%', left: '65%' },
  { id: 'ambon',      name: 'Ambon',      top: '60%', left: '78%' },
  { id: 'sorong',     name: 'Sorong',     top: '45%', left: '85%' },
  { id: 'jayapura',   name: 'Jayapura',   top: '50%', left: '92%' },
];

const CONNECTIONS = [
  ['medan','pekanbaru'],['pekanbaru','palembang'],['palembang','jakarta'],
  ['jakarta','bandung'],['jakarta','semarang'],['semarang','surabaya'],
  ['surabaya','denpasar'],['jakarta','pontianak'],['pontianak','balikpapan'],
  ['balikpapan','tarakan'],['balikpapan','makassar'],['tarakan','manado'],
  ['makassar','kendari'],['manado','ambon'],['ambon','sorong'],['sorong','jayapura'],
];

const BIG = { jakarta: true, surabaya: true };

function CityNode({ city, delay, inView }) {
  const [hovered, setHovered] = useState(false);
  const big = BIG[city.id];
  const size = big ? 8 : 5;

  return (
    <div
      className="absolute"
      style={{ top: city.top, left: city.left, transform: 'translate(-50%,-50%)', zIndex: 10 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && (
        <div className="absolute z-20 px-2 py-1 rounded text-[9px] font-medium whitespace-nowrap bg-white border border-border shadow-md text-foreground"
          style={{ bottom: '160%', left: '50%', transform: 'translateX(-50%)' }}>
          {city.name}
        </div>
      )}
      <motion.div
        className="rounded-full cursor-pointer"
        style={{
          width: size, height: size,
          background: hovered ? 'hsl(24,95%,52%)' : 'hsl(24,95%,52%)',
          boxShadow: hovered ? '0 0 12px hsl(24,95%,52%)' : `0 0 ${size}px hsl(24,95%,52%,0.5)`,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ width: size * 2.5, height: size * 2.5, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'hsl(24,95%,52%,0.15)' }}
        animate={{ scale: [1, 2], opacity: [0.4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut', delay: delay * 0.5 }}
      />
    </div>
  );
}

function NetworkLines({ inView }) {
  const cityMap = Object.fromEntries(CITIES.map(c => [c.id, { x: parseFloat(c.left), y: parseFloat(c.top) }]));
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
      {CONNECTIONS.map(([a, b], i) => {
        const from = cityMap[a]; const to = cityMap[b];
        if (!from || !to) return null;
        const len = Math.hypot(to.x - from.x, to.y - from.y) * 12;
        return (
          <motion.line key={`${a}-${b}`}
            x1={`${from.x}%`} y1={`${from.y}%`} x2={`${to.x}%`} y2={`${to.y}%`}
            stroke="hsl(24,95%,52%)" strokeWidth="0.8" strokeOpacity={0}
            strokeDasharray={len} strokeDashoffset={len}
            animate={inView ? { strokeOpacity: 0.2, strokeDashoffset: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.5 + i * 0.04 }}
          />
        );
      })}
    </svg>
  );
}

export default function IndonesiaCoverageMap() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        >
          Jaringan Perlindungan
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.h2
            className="font-heading font-bold tracking-tight text-foreground max-w-xl"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Melindungi Indonesia,{' '}
            <span className="text-primary">dari Sabang sampai Merauke</span>
          </motion.h2>
          <div className="flex items-center gap-6">
            {[{ v: '18+', l: 'Kota Aktif' }, { v: '24/7', l: 'Pemantauan' }].map((s) => (
              <div key={s.l} className="text-right">
                <p className="font-heading font-bold text-xl text-foreground">{s.v}</p>
                <p className="text-xs text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Map Canvas */}
        <motion.div
          className="relative w-full rounded-2xl overflow-hidden border border-border bg-secondary/30"
          style={{ height: 'clamp(280px, 42vw, 480px)' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Dot grid */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, hsl(220,14%,80%) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            opacity: 0.5,
          }} />

          <NetworkLines inView={inView} />

          {CITIES.map((city, i) => (
            <CityNode key={city.id} city={city} delay={0.5 + i * 0.05} inView={inView} />
          ))}

          <div className="absolute top-4 left-5 text-[9px] font-medium text-muted-foreground tracking-wider">INDONESIA · NETWORK COVERAGE</div>
          <div className="absolute bottom-4 right-5 text-[9px] font-medium text-muted-foreground tracking-wider">ARYACAKRA INOVASI ELEKTRIK</div>
        </motion.div>

        {/* Stat strip */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { v: '18+', l: 'Wilayah Aktif' },
            { v: '24/7', l: 'Pemantauan Real-time' },
            { v: '10.000+', l: 'Pengguna Terlindungi' },
            { v: '250 Juta+', l: 'Ancaman Diblokir / Hari' },
          ].map((s, i) => (
            <motion.div key={s.l}
              className="pl-4 border-l-2 border-primary/30"
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.2 + i * 0.1 }}
            >
              <p className="font-heading font-bold text-xl text-foreground">{s.v}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}