import { useState } from 'react';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import { Logo } from './Logo';
import { navLinks, companyInfo } from '@/data/content';
import { useScrolled, useHashRoute, type Route } from '@/hooks/useUi';

export function Header() {
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);
  const [route, navigate] = useHashRoute();

  const go = (path: Route) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-md shadow-navy-900/5 backdrop-blur-md'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      {/* Top utility bar */}
      <div className="hidden bg-navy-900 text-white lg:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <span className="flex items-center gap-2 text-sky-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            24/7 Emergency Service Available
          </span>
          <div className="flex items-center gap-6 text-navy-100">
            <span>{companyInfo.email}</span>
            <a href={companyInfo.phoneHref} className="flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-sky-300">
              <Phone className="h-3.5 w-3.5" />
              {companyInfo.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-page">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <button onClick={() => go('/')} className="shrink-0">
            <Logo />
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => go(link.path as Route)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  route === link.path
                    ? 'text-sky-600'
                    : 'text-navy-700 hover:bg-sky-50 hover:text-sky-600'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={companyInfo.phoneHref}
              className="flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-sky-600"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                <Phone className="h-4 w-4" />
              </span>
              {companyInfo.phone}
            </a>
            <button onClick={() => go('/contact')} className="btn-primary">
              <CalendarCheck className="h-4 w-4" />
              Book Now
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-navy-800 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-steel-100 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => go(link.path as Route)}
                className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                  route === link.path
                    ? 'bg-sky-50 text-sky-600'
                    : 'text-navy-700 hover:bg-navy-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-steel-100 pt-3">
              <a href={companyInfo.phoneHref} className="btn-outline">
                <Phone className="h-4 w-4" />
                {companyInfo.phone}
              </a>
              <button onClick={() => go('/contact')} className="btn-primary">
                <CalendarCheck className="h-4 w-4" />
                Book a Repair
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
