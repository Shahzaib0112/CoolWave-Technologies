import { type ReactNode } from 'react';
import { useHashRoute, type Route } from '@/hooks/useUi';
import { ChevronRight } from 'lucide-react';

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  current,
  heroImage,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  current: string;
  heroImage: string;
}) {
  const [, navigate] = useHashRoute();
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-20 lg:py-24">
      {/* Background image */}
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="lazy"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900/70 via-navy-900/40 to-sky-900/50" />

      {/* Decorative waves */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 200" fill="none" preserveAspectRatio="none">
          <path d="M0 100 Q 360 20 720 100 T 1440 100 V200 H0 Z" fill="rgba(56,189,248,0.15)" />
          <path d="M0 140 Q 360 60 720 140 T 1440 140 V200 H0 Z" fill="rgba(56,189,248,0.1)" />
        </svg>
      </div>
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-sky-600/15 blur-3xl" />

      <div className="container-page relative">
        <nav className="mb-4 flex items-center gap-2 text-sm text-navy-300">
          <button onClick={() => navigate('/')} className="transition-colors hover:text-sky-400">
            Home
          </button>
          <ChevronRight className="h-4 w-4 text-navy-500" />
          <span className="text-sky-400">{current}</span>
        </nav>
        <span className="eyebrow text-sky-400">{eyebrow}</span>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-200 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-3 text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-navy-600 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

export function CtaBanner({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 to-sky-700 px-6 py-12 shadow-xl shadow-sky-500/20 sm:px-12 lg:px-16">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-navy-900/10 blur-2xl" />
          <div className="relative">{children}</div>
        </div>
      </div>
    </section>
  );
}
