import { Phone, CalendarCheck, Siren, ShieldCheck, Clock, BadgeCheck, Wrench, MapPin, ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useHashRoute, useScrollReveal, type Route } from '@/hooks/useUi';
import { services, testimonials, stats, serviceAreas, companyInfo } from '@/data/content';
import { SectionHeading, CtaBanner } from '@/components/Section';
import { StarRating } from '@/components/StarRating';

export function HomePage() {
  useScrollReveal();
  const [, navigate] = useHashRoute();
  const heroImg = 'https://images.pexels.com/photos/7347538/pexels-photo-7347538.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200';

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-navy-900">
        {/* Background image */}
        <img
          src="https://images.pexels.com/photos/5463581/pexels-photo-5463581.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/70 via-navy-900/50 to-sky-900/40" />

        {/* Decorative waves */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
          <svg className="absolute -top-10 right-0 w-[60%]" viewBox="0 0 600 600" fill="none">
            <circle cx="300" cy="300" r="200" stroke="#7dd3fc" strokeWidth="2" />
            <circle cx="300" cy="300" r="150" stroke="#7dd3fc" strokeWidth="2" />
            <circle cx="300" cy="300" r="100" stroke="#7dd3fc" strokeWidth="2" />
          </svg>
        </div>

        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/20 px-4 py-1.5 text-xs font-semibold text-sky-200 ring-1 ring-sky-400/30 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              24/7 Emergency Repair Service
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Fast, Reliable <span className="text-sky-400">AC & Refrigerator</span> Repair You Can Trust
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-100">
              Certified technicians, same-day service, and a warranty on every repair. When your cooling
              stops, we're already on the way.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate('/contact')} className="btn-primary text-base">
                <CalendarCheck className="h-5 w-5" />
                Book a Repair
              </button>
              <a href={companyInfo.phoneHref} className="btn-secondary text-base">
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-navy-100">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-sky-400" /> 90-Day Warranty
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-sky-400" /> Same-Day Service
              </span>
              <span className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-sky-400" /> Certified Technicians
              </span>
            </div>
          </div>

          {/* Hero image */}
          <div className="reveal relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/15">
              <img
                src={heroImg}
                alt="Certified HVAC technician repairing an outdoor air conditioner unit"
                className="h-[400px] w-full object-cover sm:h-[500px]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 via-transparent to-transparent" />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-steel-100 bg-white p-5 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <Wrench className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-navy-900">12,000+</p>
                  <p className="text-xs text-navy-500">Units Repaired</p>
                </div>
              </div>
            </div>

            {/* Floating rating card */}
            <div className="absolute -right-4 -top-4 hidden rounded-2xl border border-steel-100 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-2">
                <StarRating rating={5} />
                <span className="text-sm font-bold text-navy-900">4.9</span>
              </div>
              <p className="mt-1 text-xs text-navy-500">2,400+ reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              center
              eyebrow="What We Do"
              title="Complete Cooling & Refrigeration Services"
              subtitle="From a single wall unit to a full commercial system, our certified team handles it all — installation, maintenance, and emergency repair."
            />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.slug}
                  className="reveal card card-hover group p-6"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 text-sky-600 transition-colors group-hover:from-sky-500 group-hover:to-sky-600 group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={2} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.shortDesc}</p>
                  <button
                    onClick={() => navigate('/services')}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section bg-navy-50">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal">
              <SectionHeading
                eyebrow="Why CoolWave"
                title="The Trusted Name in Cooling Repair"
                subtitle="We've built our reputation on speed, honesty, and getting it right the first time. Here's what sets us apart."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Clock, title: 'Same-Day Service', desc: 'Most repairs completed on the first visit.' },
                  { icon: BadgeCheck, title: 'Certified Technicians', desc: 'EPA-certified, factory-trained, insured.' },
                  { icon: ShieldCheck, title: 'Warranty on Repairs', desc: '90-day workmanship guarantee on every job.' },
                  { icon: Wrench, title: '15+ Years Experience', desc: 'Every brand, every model, every fault.' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="reveal flex gap-3 rounded-xl border border-steel-100 bg-white p-4"
                      style={{ transitionDelay: `${i * 80}ms` }}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-navy-900">{item.title}</h4>
                        <p className="mt-0.5 text-xs text-navy-600">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stats grid */}
            <div className="reveal grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-center shadow-lg"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <p className="text-3xl font-extrabold text-sky-400 sm:text-4xl">{stat.value}</p>
                  <p className="mt-1 text-sm text-navy-200">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              center
              eyebrow="Simple Process"
              title="How It Works"
              subtitle="Getting your cooling back online takes four simple steps — from booking to warranty follow-up."
            />
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {[
              { step: '01', title: 'Book', desc: 'Call us or book online. Pick a time that works for you — same-day available.', icon: CalendarCheck },
              { step: '02', title: 'Diagnose', desc: 'Our technician arrives, inspects the issue, and gives you an upfront quote.', icon: Wrench },
              { step: '03', title: 'Repair', desc: 'We fix it on the spot with genuine parts. Most repairs done in one visit.', icon: ShieldCheck },
              { step: '04', title: 'Warranty', desc: 'We follow up to make sure everything runs perfectly. 90-day warranty included.', icon: BadgeCheck },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="reveal relative text-center"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {i < 3 && (
                    <div className="absolute top-8 left-[55%] hidden h-px w-[80%] bg-gradient-to-r from-sky-200 to-transparent md:block" />
                  )}
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/30">
                    <Icon className="h-7 w-7" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREAS ── */}
      <section className="section bg-navy-50">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal">
              <SectionHeading
                eyebrow="Coverage"
                title="Service Areas We Cover"
                subtitle="We serve the greater metro area with fast response times. If you're nearby, we're on the way."
              />
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {serviceAreas.map((area, i) => (
                  <div
                    key={area}
                    className="reveal flex items-center gap-2 rounded-lg border border-steel-100 bg-white px-3 py-2.5 text-sm text-navy-700"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-sky-500" />
                    {area}
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/contact')} className="btn-outline mt-8">
                Check if we cover your area
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Map placeholder */}
            <div className="reveal relative overflow-hidden rounded-3xl border border-steel-200 bg-white shadow-lg">
              <div className="relative h-[400px] bg-gradient-to-br from-sky-100 to-navy-100">
                {/* Stylized map */}
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" fill="none" preserveAspectRatio="xMidYMid slice">
                  <rect width="400" height="400" fill="#f0f9ff" />
                  {/* Grid streets */}
                  {[80, 160, 240, 320].map((p) => (
                    <g key={p}>
                      <line x1="0" y1={p} x2="400" y2={p} stroke="#bae6fd" strokeWidth="1.5" />
                      <line x1={p} y1="0" x2={p} y2="400" stroke="#bae6fd" strokeWidth="1.5" />
                    </g>
                  ))}
                  {/* Main roads */}
                  <line x1="0" y1="200" x2="400" y2="200" stroke="#7dd3fc" strokeWidth="4" />
                  <line x1="200" y1="0" x2="200" y2="400" stroke="#7dd3fc" strokeWidth="4" />
                  {/* River */}
                  <path d="M0 280 Q 100 260 200 290 T 400 270" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" opacity="0.4" />
                  {/* Park */}
                  <rect x="240" y="80" width="60" height="50" rx="8" fill="#bae6fd" opacity="0.5" />
                </svg>
                {/* Center pin */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-500 text-white shadow-xl shadow-sky-500/40 ring-4 ring-white">
                      <MapPin className="h-7 w-7" />
                    </div>
                    <div className="mt-2 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-navy-900 shadow-lg">
                      CoolWave HQ
                    </div>
                  </div>
                </div>
                {/* Coverage radius */}
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-sky-400/40" />
              </div>
              <div className="flex items-center justify-between border-t border-steel-100 bg-white px-5 py-4">
                <div>
                  <p className="text-sm font-bold text-navy-900">Metro City & Surrounding Areas</p>
                  <p className="text-xs text-navy-500">12 neighborhoods covered</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                  Now Serving
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS CAROUSEL ── */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              center
              eyebrow="Customer Stories"
              title="What Our Customers Say"
              subtitle="Real reviews from real neighbors who trusted CoolWave when their cooling stopped."
            />
          </div>

          <TestimonialCarousel />

          <div className="reveal mt-10 text-center">
            <button onClick={() => navigate('/testimonials')} className="btn-outline">
              Read all reviews
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── EMERGENCY CTA ── */}
      <CtaBanner>
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <Siren className="h-8 w-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                AC Breakdown? We're Here 24/7
              </h2>
              <p className="mt-1 text-sky-100">
                Don't sweat it. Call now and we'll dispatch a technician right away.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={companyInfo.phoneHref} className="btn bg-white text-sky-700 shadow-lg hover:bg-sky-50">
              <Phone className="h-5 w-5" />
              {companyInfo.phone}
            </a>
            <button onClick={() => navigate('/contact')} className="btn bg-navy-900 text-white shadow-lg hover:bg-navy-800">
              <CalendarCheck className="h-5 w-5" />
              Book Online
            </button>
          </div>
        </div>
      </CtaBanner>
    </>
  );
}

/* ── Inline carousel component ── */
import { useState } from 'react';

function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const visible = 3;
  const maxIndex = Math.max(0, testimonials.length - visible);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(maxIndex, i + 1));

  return (
    <div className="reveal mt-12">
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className="shrink-0 px-3" style={{ width: `${100 / visible}%` }}>
              <div className="card p-6">
                <StarRating rating={t.rating} />
                <p className="mt-3 text-sm leading-relaxed text-navy-700">"{t.text}"</p>
                <div className="mt-5 flex items-center gap-3 border-t border-steel-100 pt-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-sky-600 text-sm font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-900">{t.name}</p>
                    <p className="text-xs text-navy-500">{t.location} · {t.service}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={prev}
          disabled={index === 0}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-steel-200 text-navy-700 transition-colors hover:border-sky-400 hover:text-sky-600 disabled:opacity-40"
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-1.5">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-6 bg-sky-500' : 'w-2 bg-steel-300'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          disabled={index >= maxIndex}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-steel-200 text-navy-700 transition-colors hover:border-sky-400 hover:text-sky-600 disabled:opacity-40"
          aria-label="Next"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
