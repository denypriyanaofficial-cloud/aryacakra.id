import { useLocation, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PageNotFound() {
  const location = useLocation();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        <h1 className="font-heading font-bold text-8xl text-muted-foreground/20 mb-4">404</h1>
        <div className="w-12 h-px bg-primary/50 mx-auto mb-6" />
        <h2 className="font-heading font-semibold text-xl mb-3">Halaman tidak ditemukan</h2>
        <p className="text-sm text-muted-foreground mb-8">
          Halaman <span className="font-mono text-foreground">"{location.pathname}"</span> tidak dapat ditemukan.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-heading font-semibold text-sm rounded-xl hover:bg-primary/90 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}