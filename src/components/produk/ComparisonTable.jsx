import React from 'react';
import { motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import RevealWrapper from '@/components/shared/RevealWrapper';
import SectionLabel from '@/components/shared/SectionLabel';

const PLANS = [
  {
    id: 'maximum',
    name: 'Maximum Security',
    badge: null,
    tagline: 'Keamanan komprehensif dan perlindungan antivirus',
    devices: '1–5 Perangkat',
    term: '1 Tahun',
    highlighted: false,
  },
  {
    id: 'maximum_plus',
    name: 'Maximum Security Plus',
    badge: null,
    tagline: 'Keamanan Maksimum yang dilengkapi dengan VPN dan CleanerPro',
    devices: '2–10 Perangkat',
    term: '1–2 Tahun',
    highlighted: false,
  },
  {
    id: 'suite_pro',
    name: 'Security Suite Pro',
    badge: 'LUAR BIASA',
    tagline: 'Perangkat lunak keamanan tepercaya dengan perlindungan VPN/WiFi yang aman & perlindungan pencuri identitas',
    devices: '3–5 Perangkat',
    term: '1 Tahun',
    highlighted: false,
  },
  {
    id: 'suite_pro_plus',
    name: 'Security Suite Pro Plus',
    badge: 'TERBAIK',
    tagline: 'Antivirus multi-perangkat canggih, perangkat lunak anti-penipuan, VPN, dan perlindungan pencurian identitas',
    devices: '3–5 Perangkat',
    term: '1 Tahun',
    highlighted: true,
  },
];

const FEATURE_GROUPS = [
  {
    group: 'Spesifikasi',
    rows: [
      { label: 'Perangkat yang dilindungi',   values: ['1–5 Perangkat', '2–10 Perangkat', '3–5 Perangkat', '3–5 Perangkat'], type: 'text' },
      { label: 'Termin berlangganan',         values: ['1 Tahun', '1–2 Tahun', '1 Tahun', '1 Tahun'],                       type: 'text' },
      { label: 'Platform',                    values: ['PC & Mac', 'Multi-OS', 'Multi-OS', 'Multi-OS'],                      type: 'text' },
    ],
  },
  {
    group: 'Fitur Teratas',
    rows: [
      { label: 'Mengamankan PC dan Mac',                                    values: [true,  true,  true,  true],  type: 'check' },
      { label: 'Mengamankan perangkat Seluler (Android & iOS)',             values: [false, true,  true,  true],  type: 'check' },
      { label: 'Perlindungan antivirus, malware, ransomware, dan spyware',  values: [true,  true,  true,  true],  type: 'check' },
      { label: 'Menjaga anak-anak tetap aman saat online',                  values: [true,  true,  true,  true],  type: 'check' },
      { label: 'Melindungi email web dari penipuan dan serangan phishing',  values: [false, true,  true,  true],  type: 'check' },
      { label: 'Mengamankan perbankan dan belanja online',                  values: [false, true,  true,  true],  type: 'check' },
      { label: 'Mengamankan privasi di media sosial',                       values: [false, true,  true,  true],  type: 'check' },
      { label: 'Notifikasi saat bermain game (Do Not Disturb)',             values: [false, true,  true,  true],  type: 'check' },
      { label: 'BARU! Melindungi aplikasi AI dari manipulasi',              values: [false, true,  true,  true],  type: 'check' },
    ],
  },
  {
    group: 'Juga Termasuk',
    rows: [
      { label: 'VPN Aman untuk melindungi privasi Anda',                                      values: [false, true,  true,  true],  type: 'check' },
      { label: 'Perlindungan identitas & pengelola kata sandi',                               values: [false, true,  true,  true],  type: 'check' },
      { label: 'Anti-track & Ad blocker untuk menghentikan pihak ketiga',                     values: [false, true,  true,  true],  type: 'check' },
      { label: 'Anti-penipuan AI (deteksi pemalsuan, link spam & situs berbahaya)',           values: [false, false, false, true],  type: 'check' },
    ],
  },
];

function Cell({ value, type, highlighted }) {
  if (type === 'text') {
    return (
      <span className={`font-mono text-xs font-semibold ${highlighted ? 'text-primary' : 'text-foreground/80'}`}>
        {value}
      </span>
    );
  }
  if (value === true) {
    return (
      <div className="flex justify-center">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: highlighted ? 'hsl(var(--primary)/0.2)' : 'hsl(var(--secondary))' }}
        >
          <Check className="w-3.5 h-3.5 text-primary" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-center">
      <Minus className="w-4 h-4 text-muted-foreground/25" />
    </div>
  );
}

export default function ComparisonTable() {
  return (
    <section className="py-16 lg:py-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealWrapper>
          <SectionLabel number="—" text="Perbandingan Produk" />
          <h2 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight mb-3">
            Pilih yang terbaik untuk Anda
          </h2>
          <p className="text-muted-foreground text-base mb-10 max-w-xl">
            Bandingkan paket Trend Micro dan temukan perlindungan yang sesuai kebutuhan Anda.
          </p>
        </RevealWrapper>

        <RevealWrapper delay={0.15}>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <div className="min-w-[760px]">

              {/* Plan header row */}
              <div className="grid border-b border-border" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr' }}>
                <div className="p-5 bg-secondary/30 flex items-end">
                  <span className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase">Fitur</span>
                </div>

                {PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative p-5 flex flex-col gap-2 border-l border-border ${
                      plan.highlighted ? 'bg-primary/5' : 'bg-card/60'
                    }`}
                  >
                    {plan.highlighted && (
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
                    )}
                    {plan.badge && (
                      <span className={`inline-block text-[8px] font-mono tracking-widest px-2 py-0.5 rounded-full w-fit border ${
                        plan.highlighted
                          ? 'text-primary bg-primary/15 border-primary/30'
                          : 'text-accent bg-accent/10 border-accent/30'
                      }`}>
                        {plan.badge}
                      </span>
                    )}
                    <div>
                      <p className="text-[9px] font-mono text-muted-foreground tracking-widest mb-1">TREND MICRO™</p>
                      <h3 className="font-heading font-bold text-sm leading-tight text-foreground">
                        {plan.name}
                      </h3>
                    </div>
                    <p className="text-[9px] font-mono text-muted-foreground/50 leading-relaxed">
                      {plan.tagline}
                    </p>
                    <a
                      href="https://shop.id.trendmicro.apac.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-1 w-full py-2 rounded-xl font-heading font-semibold text-[11px] text-center transition-all duration-300 hover:scale-[1.02] block ${
                        plan.highlighted
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25'
                          : 'border border-border hover:border-primary/50 hover:bg-primary/5'
                      }`}
                    >
                      Beli Sekarang
                    </a>
                  </div>
                ))}
              </div>

              {/* Feature groups */}
              {FEATURE_GROUPS.map((group, gIdx) => (
                <div key={group.group}>
                  {/* Group label */}
                  <div
                    className="grid border-b border-border/60 bg-secondary/20"
                    style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr' }}
                  >
                    <div className="px-5 py-2.5">
                      <span className="text-[9px] font-mono tracking-widest text-muted-foreground/60 uppercase">
                        {group.group}
                      </span>
                    </div>
                    {PLANS.map((plan) => (
                      <div key={plan.id} className={`border-l border-border/40 ${plan.highlighted ? 'bg-primary/[0.03]' : ''}`} />
                    ))}
                  </div>

                  {/* Rows */}
                  {group.rows.map((feature, rowIdx) => (
                    <motion.div
                      key={feature.label}
                      className={`grid border-b border-border/40 last:border-0 transition-colors hover:bg-secondary/20 ${
                        rowIdx % 2 === 0 ? 'bg-transparent' : 'bg-secondary/10'
                      }`}
                      style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr' }}
                      initial={{ opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: (gIdx * 9 + rowIdx) * 0.02 }}
                    >
                      <div className="px-5 py-3.5 flex items-center">
                        <span className="text-sm text-muted-foreground leading-snug">{feature.label}</span>
                      </div>
                      {PLANS.map((plan, colIdx) => (
                        <div
                          key={plan.id}
                          className={`px-4 py-3.5 flex items-center justify-center border-l border-border/30 ${
                            plan.highlighted ? 'bg-primary/[0.03]' : ''
                          }`}
                        >
                          <Cell value={feature.values[colIdx]} type={feature.type} highlighted={plan.highlighted} />
                        </div>
                      ))}
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </RevealWrapper>

        <p className="text-xs font-mono text-muted-foreground/35 mt-4 text-center tracking-wider">
          * Semua paket tersedia melalui distributor resmi Aryacakra Inovasi Elektrik
        </p>
      </div>
    </section>
  );
}