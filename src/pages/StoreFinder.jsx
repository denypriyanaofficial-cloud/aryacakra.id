import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Globe, Search, ExternalLink, MessageCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import RevealWrapper from '@/components/shared/RevealWrapper';

const CITY_FILTERS = ['Semua', 'Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi', 'Lampung'];

function StoreCard({ store, isSelected, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`relative p-5 rounded-2xl border cursor-pointer transition-all duration-200 hover:-translate-y-0.5 ${
        isSelected
          ? 'border-primary bg-white shadow-lg shadow-primary/10'
          : 'border-border bg-white hover:border-primary/30 hover:shadow-sm'
      }`}
    >
      {isSelected && <div className="absolute top-0 left-6 right-6 h-0.5 bg-primary rounded-full" />}

      <div className="mb-3">
        <p className="font-semibold text-sm text-foreground">{store.name}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{store.city} · {store.province}</p>
      </div>

      <div className="space-y-1.5">
        {store.address && (
          <div className="flex items-start gap-2">
            <MapPin className="w-3 h-3 text-muted-foreground mt-0.5 shrink-0" />
            <p className="text-xs text-muted-foreground leading-snug">{store.address}</p>
          </div>
        )}
        {store.phone && (
          <div className="flex items-center gap-2">
            <Phone className="w-3 h-3 text-muted-foreground shrink-0" />
            <a href={`tel:${store.phone}`} onClick={e => e.stopPropagation()}
              className="text-xs text-muted-foreground hover:text-primary transition-colors">{store.phone}</a>
          </div>
        )}
        {store.website && (
          <div className="flex items-center gap-2">
            <Globe className="w-3 h-3 text-muted-foreground shrink-0" />
            <a href={store.website} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
              className="text-xs text-primary hover:text-primary/70 flex items-center gap-1 transition-colors">
              Kunjungi <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        )}
        {store.whatsapp_url && (
          <a
            href={store.whatsapp_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="mt-3 flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Chat via WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

function IndonesiaMap({ stores, selected, onSelect }) {
  const toPos = (lat, lng) => ({
    x: ((lng - 95) / (141 - 95)) * 100,
    y: ((6 - lat) / (6 - (-11))) * 100,
  });

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-border bg-secondary/30" style={{ aspectRatio: '2.4/1' }}>
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle, hsl(220,14%,80%) 1px, transparent 1px)',
        backgroundSize: '20px 20px', opacity: 0.6,
      }} />

      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {stores.filter(s => s.lat && s.lng).map((s) =>
          stores.filter(t => t.lat && t.lng && t.id !== s.id).slice(0, 2).map((t) => {
            const from = toPos(s.lat, s.lng);
            const to = toPos(t.lat, t.lng);
            return (
              <line key={`${s.id}-${t.id}`}
                x1={`${from.x}%`} y1={`${from.y}%`} x2={`${to.x}%`} y2={`${to.y}%`}
                stroke="hsl(24,95%,52%)" strokeOpacity="0.15" strokeWidth="0.7"
              />
            );
          })
        )}
      </svg>

      {stores.filter(s => s.lat && s.lng).map(store => {
        const pos = toPos(store.lat, store.lng);
        const isSel = selected?.id === store.id;
        return (
          <button
            key={store.id}
            className="absolute z-10"
            style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%,-50%)' }}
            onClick={() => onSelect(store?.id === selected?.id ? null : store)}
          >
            <motion.div className="w-3.5 h-3.5 rounded-full bg-primary border-2 border-white shadow-md"
              animate={{ scale: isSel ? 1.5 : 1, boxShadow: isSel ? '0 0 12px hsl(24,95%,52%)' : '0 1px 4px rgba(0,0,0,0.2)' }}
              transition={{ duration: 0.2 }}
            />
            <motion.div className="absolute rounded-full pointer-events-none"
              style={{ width: 24, height: 24, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'hsl(24,95%,52%,0.2)' }}
              animate={{ scale: [1, 2], opacity: [0.4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: store.id * 0.3 }}
            />
          </button>
        );
      })}

      <div className="absolute top-3 left-4 text-[9px] font-medium text-muted-foreground tracking-wider">
        STORE NETWORK · {stores.length} LOKASI
      </div>
    </div>
  );
}

export default function StoreFinder() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [stores, setStores] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Semua');

  useEffect(() => {
    base44.entities.StoreLocation.filter({ is_active: true })
      .then(data => { if (data?.length) setStores(data); })
      .catch(() => {});
  }, []);

  const filtered = stores.filter(s => {
    const q = search.toLowerCase();
    const matchSearch = !q || s.name?.toLowerCase().includes(q) || s.city?.toLowerCase().includes(q) || s.province?.toLowerCase().includes(q);
    const matchCity = typeFilter === 'Semua' || s.city?.toLowerCase().includes(typeFilter.toLowerCase()) || s.province?.toLowerCase().includes(typeFilter.toLowerCase());
    return matchSearch && matchCity;
  });

  return (
    <div ref={ref} className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at 70% 20%, hsl(24,95%,52%,0.1) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
              Temukan Toko
            </div>
            <h1 className="font-heading font-bold tracking-tight text-foreground mb-5 max-w-2xl"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>
              Jaringan Mitra &{' '}
              <span className="text-primary">Toko Resmi</span>
            </h1>
            <p className="text-base text-muted-foreground max-w-lg">
              Temukan reseller dan mitra resmi Trend Micro di kota Anda, atau beli langsung melalui toko online kami.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="pb-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">

          {/* Map */}
          <motion.div className="mb-8"
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <IndonesiaMap stores={filtered} selected={selected} onSelect={setSelected} />
          </motion.div>

          {/* Search & filter */}
          <motion.div className="flex flex-col gap-3 mb-6"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Cari nama toko..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {CITY_FILTERS.map(t => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    typeFilter === t
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white border border-border text-muted-foreground hover:border-primary/40'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Store cards */}
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}>
            {filtered.map(store => (
              <StoreCard
                key={store.id || store.name}
                store={store}
                isSelected={selected?.id === store.id}
                onClick={() => setSelected(store?.id === selected?.id ? null : store)}
              />
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full text-center py-16 text-muted-foreground text-sm">
                Tidak ada hasil ditemukan.
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}