import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '@/lib/constants';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src={IMAGES.logoWhite} alt="Aryacakra" className="h-8 mb-5 brightness-0 invert" />
            <p className="text-sm text-white/60 leading-relaxed mb-5">
              PT Aryacakra Inovasi Elektrik — Authorized Strategic Partner Trend Micro untuk Indonesia.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://instagram.com/aryacakra.id" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/10 hover:bg-primary transition-all text-white/70 hover:text-white">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Produk */}
          <div>
            <h4 className="font-semibold text-sm mb-5">Produk</h4>
            <ul className="space-y-3">
              {['Maximum Security (1 Tahun)', 'Maximum Security (2 Tahun)'].map((item) => (
                <li key={item}>
                  <Link to="/produk" className="text-sm text-white/60 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Perusahaan */}
          <div>
            <h4 className="font-semibold text-sm mb-5">Perusahaan</h4>
            <ul className="space-y-3">
              {[
                { label: 'Tentang Kami', path: '/tentang-kami' },
                { label: 'Dukungan', path: '/dukungan' },
                { label: 'Berita', path: '/berita' },
                { label: 'Temukan Toko', path: '/store-finder' },
              ].map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-sm text-white/60 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-semibold text-sm mb-5">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60">Jakarta Selatan, DKI Jakarta, Indonesia</span>
              </li>
              <li>
                <a href="tel:+62215678900" className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  +62 21 567 8900
                </a>
              </li>
              <li>
                <a href="mailto:info@aryacakra.id" className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  info@aryacakra.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © 2026 PT Aryacakra Inovasi Elektrik. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/30">AUTHORIZED STRATEGIC PARTNER</span>
            <img src={IMAGES.trendMicroHorizontal} alt="Trend Micro" className="h-4 opacity-40 brightness-0 invert" />
          </div>
        </div>
      </div>
    </footer>
  );
}