import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin, Send, Snowflake } from 'lucide-react';
import { Logo } from './Logo';
import { navLinks, companyInfo, serviceAreas, services } from '@/data/content';
import { useHashRoute, type Route } from '@/hooks/useUi';

export function Footer() {
  const [, navigate] = useHashRoute();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      {/* Wave decoration */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/50 to-transparent" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-sky-600/10 blur-3xl" />

      <div className="container-page relative py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-300">
              Fast, reliable, and certified air conditioning and refrigerator repair — available
              24/7 for emergencies. Keeping your world cool since 2011.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6">
              <label className="mb-2 block text-sm font-semibold text-white">
                Get maintenance tips & offers
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full rounded-lg border border-navy-700 bg-navy-900 px-4 py-2.5 text-sm text-white placeholder-navy-400 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
                <button type="submit" className="btn-primary shrink-0 px-4">
                  <Send className="h-4 w-4" />
                </button>
              </div>
              {subscribed && (
                <p className="mt-2 text-xs font-medium text-emerald-400">
                  You're subscribed! Check your inbox.
                </p>
              )}
            </form>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Pages</h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate(link.path as Route)}
                    className="text-navy-300 transition-colors hover:text-sky-400"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <button
                    onClick={() => navigate('/services')}
                    className="text-left text-navy-300 transition-colors hover:text-sky-400"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={companyInfo.phoneHref} className="flex items-start gap-3 text-navy-300 transition-colors hover:text-sky-400">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${companyInfo.email}`} className="flex items-start gap-3 text-navy-300 transition-colors hover:text-sky-400">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-navy-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                {companyInfo.address}
              </li>
              <li className="flex items-start gap-3 text-navy-300">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                <span>
                  Mon–Sat: 7AM–9PM
                  <br />
                  <span className="font-semibold text-emerald-400">Emergency: 24/7</span>
                </span>
              </li>
            </ul>

            <div className="mt-5 flex gap-2.5">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-navy-300 transition-all hover:bg-sky-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Service areas strip */}
        <div className="mt-10 border-t border-navy-800 pt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sky-500">
            Service Areas
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-navy-400">
            {serviceAreas.map((area) => (
              <span key={area} className="flex items-center gap-1">
                <Snowflake className="h-3 w-3 text-sky-600" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-400 sm:flex-row">
          <p>© {new Date().getFullYear()} CoolWave Technologies. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" onClick={(e) => e.preventDefault()} className="transition-colors hover:text-sky-400">Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="transition-colors hover:text-sky-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
