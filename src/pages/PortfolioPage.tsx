import { useState } from 'react';
import { Camera, ArrowRight } from 'lucide-react';
import { useHashRoute, useScrollReveal } from '@/hooks/useUi';
import { portfolioItems } from '@/data/content';
import { PageHeader, CtaBanner } from '@/components/Section';

export function PortfolioPage() {
  useScrollReveal();
  const [, navigate] = useHashRoute();
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(portfolioItems.map((p) => p.category)))];
  const filtered = filter === 'All' ? portfolioItems : portfolioItems.filter((p) => p.category === filter);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Our Work in Action"
        subtitle="From emergency repairs to full installations, here's a look at the projects our technicians handle every day."
        current="Portfolio"
        heroImage="https://images.pexels.com/photos/7347538/pexels-photo-7347538.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="section bg-white">
        <div className="container-page">
          {/* Filter tabs */}
          <div className="reveal mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  filter === cat
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30'
                    : 'bg-navy-50 text-navy-700 hover:bg-sky-50 hover:text-sky-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <div
                key={item.title}
                className="reveal group relative overflow-hidden rounded-2xl shadow-lg"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <img
                  src={item.image}
                  alt={`${item.title} — CoolWave Technologies portfolio`}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    <Camera className="h-3 w-3" />
                    {item.category}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-navy-200 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After highlight */}
      <section className="section bg-navy-50">
        <div className="container-page">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Before & After</span>
            <h2 className="mt-3 text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Real Results, Real Repairs
            </h2>
            <p className="mt-3 text-navy-600">
              Every repair starts with a thorough diagnosis and ends with a unit running like new.
              Here's what that transformation looks like.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                before: 'https://images.pexels.com/photos/3964341/pexels-photo-3964341.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                after: 'https://images.pexels.com/photos/38788452/pexels-photo-38788452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                title: 'Condenser Unit Restoration',
              },
              {
                before: 'https://images.pexels.com/photos/19741052/pexels-photo-19741052.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                after: 'https://images.pexels.com/photos/6316067/pexels-photo-6316067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
                title: 'AC Unit Replacement & Install',
              },
            ].map((item, i) => (
              <div key={i} className="reveal card overflow-hidden p-4" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="relative overflow-hidden rounded-xl">
                      <img src={item.before} alt={`Before: ${item.title}`} className="h-48 w-full object-cover" loading="lazy" />
                      <span className="absolute left-3 top-3 rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">Before</span>
                    </div>
                  </div>
                  <div>
                    <div className="relative overflow-hidden rounded-xl">
                      <img src={item.after} alt={`After: ${item.title}`} className="h-48 w-full object-cover" loading="lazy" />
                      <span className="absolute left-3 top-3 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white">After</span>
                    </div>
                  </div>
                </div>
                <h3 className="mt-4 text-center text-sm font-bold text-navy-900">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner>
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Need a Repair Like These?</h2>
            <p className="mt-1 text-sky-100">Book a visit and let our team add your success story to the gallery.</p>
          </div>
          <button onClick={() => navigate('/contact')} className="btn bg-white text-sky-700 shadow-lg hover:bg-sky-50">
            Book a Repair
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </CtaBanner>
    </>
  );
}
