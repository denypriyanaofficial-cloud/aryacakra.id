import React from 'react';
import { Phone, Mail } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="w-full bg-foreground text-white py-2 px-4 relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-body">
        <div className="flex items-center gap-6">
          <a href="tel:+62215678900" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <Phone className="w-3 h-3" />
            <span>+62 21 567 8900</span>
          </a>
          <a href="mailto:info@aryacakra.id" className="hidden sm:flex items-center gap-1.5 hover:text-primary transition-colors">
            <Mail className="w-3 h-3" />
            <span>info@aryacakra.id</span>
          </a>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/50">Authorized Strategic Partner Trend Micro · Indonesia</span>
        </div>
      </div>
    </div>
  );
}