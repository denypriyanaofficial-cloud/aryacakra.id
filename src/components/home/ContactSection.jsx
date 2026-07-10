import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import RevealWrapper from '@/components/shared/RevealWrapper';
import { base44 } from '@/api/base44Client';
import { IMAGES } from '@/lib/constants';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.integrations.Core.SendEmail({
      to: 'info@aryacakra.id',
      subject: `Pesan dari ${form.name} — ${form.company}`,
      body: `Nama: ${form.name}\nEmail: ${form.email}\nPerusahaan: ${form.company}\n\n${form.message}`,
    }).catch(() => {});
    setLoading(false);
    setSent(true);
    setForm({ name: '', email: '', company: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Info */}
          <RevealWrapper direction="left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
              Hubungi Kami
            </div>
            <h2 className="font-heading font-bold tracking-tight text-foreground mb-4"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', lineHeight: 1.2 }}>
              Ada pertanyaan? <span className="text-primary">Kami siap membantu</span>
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-10">
              Tim kami siap membantu Anda memilih solusi keamanan yang tepat untuk kebutuhan personal maupun bisnis Anda.
            </p>

            <ul className="space-y-5">
              {[
                { icon: MapPin, label: 'Kantor', value: 'Jakarta Selatan, DKI Jakarta, Indonesia' },
                { icon: Phone, label: 'Telepon', value: '+62 21 567 8900', href: 'tel:+62215678900' },
                { icon: Mail, label: 'Email', value: 'info@aryacakra.id', href: 'mailto:info@aryacakra.id' },
              ].map((c) => (
                <li key={c.label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <c.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">{c.value}</a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{c.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 pt-8 border-t border-border flex items-center gap-4">
              <span className="text-xs text-muted-foreground">Authorized Strategic Partner</span>
              <img src={IMAGES.trendMicroHorizontal} alt="Trend Micro" className="h-5 grayscale opacity-50" />
            </div>
          </RevealWrapper>

          {/* Form */}
          <RevealWrapper direction="right" delay={0.15}>
            <div className="bg-white rounded-2xl border border-border p-8">
              {sent ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2">Pesan Terkirim!</h3>
                  <p className="text-sm text-muted-foreground">Tim kami akan menghubungi Anda segera.</p>
                  <button onClick={() => setSent(false)} className="mt-5 text-sm text-primary font-medium hover:underline">
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { key: 'name', label: 'Nama', placeholder: 'Nama lengkap' },
                      { key: 'email', label: 'Email', placeholder: 'email@anda.com', type: 'email' },
                    ].map((f) => (
                      <div key={f.key}>
                        <label className="block text-xs font-medium text-foreground mb-1.5">{f.label}</label>
                        <input
                          type={f.type || 'text'}
                          placeholder={f.placeholder}
                          value={form[f.key]}
                          onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                          required
                          className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Perusahaan</label>
                    <input
                      placeholder="Nama perusahaan (opsional)"
                      value={form.company}
                      onChange={e => setForm({ ...form, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Pesan</label>
                    <textarea
                      rows={4}
                      placeholder="Ceritakan kebutuhan Anda..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      required
                      className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-md hover:shadow-primary/20 disabled:opacity-60"
                  >
                    {loading ? 'Mengirim...' : (<><Send className="w-4 h-4" /> Kirim Pesan</>)}
                  </button>
                </form>
              )}
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}