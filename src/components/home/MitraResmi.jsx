import React, { useEffect, useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import RevealWrapper from '@/components/shared/RevealWrapper';
import { base44 } from '@/api/base44Client';

export default function MitraResmi() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    base44.entities.StoreLocation.filter({ is_active: true }, 'name', 50)
      .then(data => {
        const itGaleri = data.filter(s => s.name?.startsWith('IT GALERI')).slice(0, 6);
        if (itGaleri.length) setStores(itGaleri);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealWrapper>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
            Jaringan Kami
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <h2 className="font-heading font-bold tracking-tight text-foreground max-w-xl"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}>
              Tersedia di marketplace & partner{' '}
              <span className="text-primary">terpercaya</span>
            </h2>
          </div>
        </RevealWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stores.map((store, i) => (
            <RevealWrapper key={store.id} delay={i * 0.08}>
              <div className="group p-5 rounded-xl border border-border bg-white hover:border-primary/30 hover:shadow-sm transition-all duration-300">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-sm text-foreground leading-snug">{store.name}</h4>
                  <span className="text-[10px] font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full whitespace-nowrap ml-2 shrink-0">
                    {store.type}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>{store.city}{store.province ? `, ${store.province}` : ''}</span>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>

        <RevealWrapper delay={0.5}>
          <div className="flex justify-end mt-8">
            <Link
              to="/store-finder"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-md hover:shadow-primary/20"
            >
              Temukan Toko
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}