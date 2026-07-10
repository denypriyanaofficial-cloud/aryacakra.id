import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const WIDTH = 400;
const HEIGHT = 300;
const CX = WIDTH / 2;
const CY = HEIGHT / 2;
const SHIELD_R = 54;

function randomEdgePos() {
  const side = Math.floor(Math.random() * 4);
  switch (side) {
    case 0: return { x: Math.random() * WIDTH, y: -10 };
    case 1: return { x: WIDTH + 10, y: Math.random() * HEIGHT };
    case 2: return { x: Math.random() * WIDTH, y: HEIGHT + 10 };
    default: return { x: -10, y: Math.random() * HEIGHT };
  }
}

let particleId = 0;

export default function ThreatDeflection() {
  const [particles, setParticles] = useState([]);
  const [deflectCount, setDeflectCount] = useState(0);
  const [glowing, setGlowing] = useState(false);
  const intervalRef = useRef(null);

  const spawnParticle = useCallback(() => {
    const id = particleId++;
    const start = randomEdgePos();
    const color = Math.random() > 0.5 ? 'hsl(var(--primary))' : 'hsl(38,72%,52%)';
    setParticles(prev => [...prev, { id, start, color, state: 'flying' }]);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(spawnParticle, 620);
    return () => clearInterval(intervalRef.current);
  }, [spawnParticle]);

  const handleDeflect = useCallback((id) => {
    setDeflectCount(c => c + 1);
    setGlowing(true);
    setTimeout(() => setGlowing(false), 400);
    setParticles(prev => prev.filter(p => p.id !== id));
  }, []);

  // Prune stale particles
  useEffect(() => {
    const id = setInterval(() => {
      setParticles(prev => prev.slice(-16));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative rounded-2xl border border-border/60 bg-card/60 overflow-hidden"
        style={{ width: WIDTH, height: HEIGHT, maxWidth: '100%' }}
      >
        {/* Shield glow background */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: SHIELD_R * 4,
            height: SHIELD_R * 4,
            left: CX - SHIELD_R * 2,
            top: CY - SHIELD_R * 2,
            background: 'radial-gradient(circle, hsl(var(--primary)/0.18) 0%, transparent 70%)',
          }}
          animate={{ opacity: glowing ? 1 : 0.5, scale: glowing ? 1.2 : 1 }}
          transition={{ duration: 0.25 }}
        />

        {/* Ambient pulse rings */}
        {[1, 2, 3].map(i => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-primary/20 pointer-events-none"
            style={{
              width: SHIELD_R * 2 * i,
              height: SHIELD_R * 2 * i,
              left: CX - SHIELD_R * i,
              top: CY - SHIELD_R * i,
            }}
            animate={{ opacity: [0.3, 0.06, 0.3] }}
            transition={{ duration: 3, delay: i * 0.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}

        {/* Particles */}
        {particles.map(p => (
          <Particle
            key={p.id}
            particle={p}
            cx={CX} cy={CY}
            shieldR={SHIELD_R}
            onDeflect={() => handleDeflect(p.id)}
          />
        ))}

        {/* Shield icon */}
        <div
          className="absolute flex items-center justify-center rounded-full border-2 z-10"
          style={{
            width: SHIELD_R * 2,
            height: SHIELD_R * 2,
            left: CX - SHIELD_R,
            top: CY - SHIELD_R,
            borderColor: glowing ? 'hsl(var(--primary))' : 'hsl(var(--primary)/0.5)',
            background: glowing
              ? 'hsl(var(--primary)/0.2)'
              : 'hsl(var(--card))',
            transition: 'all 0.2s',
            boxShadow: glowing ? '0 0 32px hsl(var(--primary)/0.5)' : 'none',
          }}
        >
          <ShieldCheck
            className="transition-all duration-200"
            style={{
              width: 32, height: 32,
              color: glowing ? 'hsl(var(--primary))' : 'hsl(var(--primary)/0.7)',
            }}
          />
        </div>
      </div>

      {/* Counter */}
      <div className="mt-4 text-center">
        <p className="text-xs font-mono text-muted-foreground tracking-widest mb-1">ANCAMAN DIBLOKIR</p>
        <p className="font-heading font-bold text-2xl text-primary tabular-nums">{deflectCount.toLocaleString('id-ID')}</p>
      </div>
    </div>
  );
}

function Particle({ particle, cx, cy, shieldR, onDeflect }) {
  const hasDeflected = useRef(false);

  const dx = cx - particle.start.x;
  const dy = cy - particle.start.y;
  const dist = Math.hypot(dx, dy);
  const ratio = (dist - shieldR - 6) / dist;
  const hitX = particle.start.x + dx * ratio;
  const hitY = particle.start.y + dy * ratio;
  const travelTime = dist / 280;

  const angle = Math.atan2(dy, dx) + (Math.PI / 2) * (particle.id % 2 === 0 ? 1 : -1);
  const deflectX = hitX + Math.cos(angle) * 80;
  const deflectY = hitY + Math.sin(angle) * 80;

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: 7, height: 7,
        background: particle.color,
        boxShadow: `0 0 8px ${particle.color}`,
        top: 0, left: 0,
      }}
      initial={{ x: particle.start.x - 3.5, y: particle.start.y - 3.5, opacity: 1 }}
      animate={{
        x: [particle.start.x - 3.5, hitX - 3.5, deflectX - 3.5],
        y: [particle.start.y - 3.5, hitY - 3.5, deflectY - 3.5],
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: travelTime + 0.4,
        times: [0, travelTime / (travelTime + 0.4), 1],
        ease: 'linear',
      }}
      onAnimationComplete={() => {
        if (!hasDeflected.current) {
          hasDeflected.current = true;
          onDeflect();
        }
      }}
    />
  );
}