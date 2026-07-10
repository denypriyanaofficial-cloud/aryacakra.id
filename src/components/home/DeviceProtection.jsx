import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Laptop, Smartphone, Tablet, Monitor, ShieldCheck, Wifi } from 'lucide-react';

const DEVICES = [
  {
    id: 'laptop',
    Icon: Laptop,
    label: 'Windows & Mac',
    sublabel: 'Laptop & Notebook',
    color: 'hsl(var(--primary))',
    features: ['Anti-malware', 'Web Guard', 'Ransomware Shield'],
  },
  {
    id: 'smartphone',
    Icon: Smartphone,
    label: 'Android & iOS',
    sublabel: 'Smartphone',
    color: 'hsl(38,72%,52%)',
    features: ['Mobile Security', 'Privacy Scanner', 'Safe Browsing'],
  },
  {
    id: 'tablet',
    Icon: Tablet,
    label: 'iPad & Tablet',
    sublabel: 'Semua Platform',
    color: 'hsl(var(--primary))',
    features: ['Content Filter', 'Parental Control', 'App Protection'],
  },
  {
    id: 'monitor',
    Icon: Monitor,
    label: 'Desktop',
    sublabel: 'Windows & Mac',
    color: 'hsl(38,72%,52%)',
    features: ['Full Scan', 'Firewall Boost', 'Data Theft Prevention'],
  },
];

function DeviceCard({ device, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative flex flex-col items-center group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Card */}
      <motion.div
        className="relative w-full rounded-2xl border p-6 flex flex-col items-center gap-4 transition-all duration-300"
        style={{
          background: hovered ? `hsl(var(--card))` : 'hsl(var(--card)/0.6)',
          borderColor: hovered ? device.color : 'hsl(var(--border)/0.6)',
          boxShadow: hovered ? `0 0 32px ${device.color}25, 0 8px 32px hsl(0,0%,0%,0.3)` : 'none',
        }}
        animate={{ scale: hovered ? 1.02 : 1 }}
        transition={{ duration: 0.2 }}
      >
        {/* Orbiting shield arc */}
        <div className="relative flex items-center justify-center" style={{ width: 96, height: 96 }}>
          <svg width="96" height="96" className="absolute inset-0" viewBox="0 0 96 96">
            <motion.circle
              cx="48" cy="48" r="42"
              fill="none"
              stroke={device.color}
              strokeWidth={hovered ? 2 : 1.2}
              strokeDasharray={hovered ? `264` : `170 94`}
              strokeLinecap="round"
              strokeOpacity={hovered ? 0.85 : 0.4}
              animate={{ rotate: 360 }}
              transition={{ duration: 8 + index * 3, repeat: Infinity, ease: 'linear' }}
              style={{ filter: hovered ? `drop-shadow(0 0 5px ${device.color})` : 'none' }}
            />
            <motion.circle
              cx="48" cy="48" r="34"
              fill="none"
              stroke={device.color}
              strokeWidth="0.6"
              strokeDasharray="40 174"
              strokeLinecap="round"
              strokeOpacity={0.25}
              animate={{ rotate: -360 }}
              transition={{ duration: 12 + index * 2, repeat: Infinity, ease: 'linear' }}
            />
          </svg>

          {/* Icon container */}
          <motion.div
            className="relative z-10 flex items-center justify-center rounded-2xl border"
            style={{
              width: 64, height: 64,
              background: hovered ? `${device.color}15` : 'hsl(var(--secondary))',
              borderColor: hovered ? device.color : 'hsl(var(--border))',
            }}
            animate={{ scale: hovered ? 1.08 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <device.Icon
              style={{
                width: 28, height: 28,
                color: hovered ? device.color : 'hsl(var(--foreground)/0.7)',
                transition: 'color 0.2s',
              }}
            />
          </motion.div>
        </div>

        {/* Labels */}
        <div className="text-center">
          <p className="font-heading font-semibold text-sm text-foreground">{device.label}</p>
          <p className="text-xs font-mono text-muted-foreground mt-0.5" style={{ letterSpacing: '0.08em' }}>{device.sublabel}</p>
        </div>

        {/* Features list — visible on hover */}
        <motion.div
          className="w-full space-y-1.5 overflow-hidden"
          animate={{ height: hovered ? 'auto' : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          {device.features.map(f => (
            <div key={f} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: device.color }} />
              <span className="text-xs text-muted-foreground font-body">{f}</span>
            </div>
          ))}
        </motion.div>

        {/* Connection line to center (visual only, decorative) */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px"
          style={{ background: `linear-gradient(to bottom, transparent, ${device.color}40)`, height: 24, bottom: -24 }}
          animate={{ opacity: hovered ? 1 : 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function DeviceProtection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <div ref={ref} className="w-full py-8 px-4 sm:px-8 lg:px-16">
      {/* Central node */}
      <div className="flex justify-center mb-8">
        <motion.div
          className="relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Pulse rings */}
          {[1, 2, 3].map(i => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-primary/20"
              style={{ width: i * 32, height: i * 32 }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.1, 0.4] }}
              transition={{ duration: 2.5, delay: i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
          <div
            className="relative z-10 flex flex-col items-center justify-center gap-1 rounded-2xl border border-primary/40 px-5 py-3"
            style={{ background: 'hsl(var(--primary)/0.1)', boxShadow: '0 0 24px hsl(var(--primary)/0.2)' }}
          >
            <ShieldCheck className="w-6 h-6 text-primary" />
            <span className="text-xs font-mono text-primary tracking-widest" style={{ fontSize: '8px', letterSpacing: '0.2em' }}>
              TREND MICRO
            </span>
            <div className="flex items-center gap-1">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-primary"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              <span className="font-mono text-muted-foreground" style={{ fontSize: '7px', letterSpacing: '0.15em' }}>
                CLOUD PROTECTION
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Device grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {DEVICES.map((device, i) => (
          <DeviceCard key={device.id} device={device} index={i} inView={inView} />
        ))}
      </div>

      {/* Bottom label */}
      <motion.p
        className="text-center text-xs font-mono text-muted-foreground mt-6"
        style={{ letterSpacing: '0.15em' }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 0.5 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        PERLINDUNGAN MULTI-PLATFORM · SATU LISENSI, SEMUA PERANGKAT
      </motion.p>
    </div>
  );
}