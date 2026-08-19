import { Check, ArrowRight, Home, Building2 } from 'lucide-react';
import { useHashRoute, useScrollReveal, type Route } from '@/hooks/useUi';
import { services, companyInfo } from '@/data/content';
import { PageHeader, SectionHeading, CtaBanner } from '@/components/Section';

export function ServicesPage() {
  useScrollReveal();
  const [, navigate] = useHashRoute();

  const residential = services.filter((s) => s.category.includes('Residential'));
  const commercial = services.filter((s) => s.category.includes('Commercial'));

  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Professional Cooling & Refrigeration Services"
        subtitle="From quick fixes to full installations, we keep your home comfortable and your business running — backed by certified expertise and a 90-day warranty."
        current="Services"
        heroImage="https://images.pexels.com/photos/5463575/pexels-photo-5463575.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      {/* Detailed service cards */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="space-y-8">
            {services.map((s, i) => {
              const Icon = s.icon;
              const reversed = i % 2 === 1;
              return (
                <div
                  key={s.slug}
                  className="reveal grid items-center gap-8 rounded-3xl border border-steel-100 bg-white p-6 shadow-sm lg:grid-cols-2 lg:p-8"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <div className={reversed ? 'lg:order-2' : ''}>
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/30">
                        <Icon className="h-8 w-8" strokeWidth={2} />
                      </div>
                      <div>
                        <h3 className="text-xl font-extrabold text-navy-900">{s.title}</h3>
                        <div className="mt-1 flex gap-2">
                          {s.category.map((c) => (
                            <span key={c} className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-600">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-navy-600">{s.description}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-navy-700">
                          <Check className="h-4 w-4 shrink-0 text-sky-500" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button onClick={() => navigate('/contact')} className="btn-primary mt-6">
                      Book Now
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className={reversed ? 'lg:order-1' : ''}>
                    <div className="overflow-hidden rounded-2xl shadow-lg">
                      <img
                        src={s.image}
                        alt={`${s.title} — CoolWave Technologies technician at work`}
                        className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Residential vs Commercial */}
      <section className="section bg-navy-50">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              center
              eyebrow="Service Types"
              title="Residential & Commercial Solutions"
              subtitle="Whether it's one AC in your living room or a full HVAC system across your building, we have a dedicated team for the job."
            />
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Residential */}
            <div className="reveal card card-hover p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                <Home className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-navy-900">Residential Services</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                Keeping homes comfortable across the metro area. Fast, tidy, and respectful of your space.
              </p>
              <ul className="mt-5 space-y-2.5">
                {residential.map((s) => (
                  <li key={s.slug} className="flex items-center gap-2 text-sm text-navy-700">
                    <Check className="h-4 w-4 shrink-0 text-sky-500" />
                    {s.title}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/contact')} className="btn-outline mt-6">
                Book Home Service
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Commercial */}
            <div className="reveal card card-hover p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-100 text-navy-700">
                <Building2 className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-navy-900">Commercial Services</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                Minimizing downtime for offices, retail, restaurants, and warehouses with priority contracts.
              </p>
              <ul className="mt-5 space-y-2.5">
                {commercial.map((s) => (
                  <li key={s.slug} className="flex items-center gap-2 text-sm text-navy-700">
                    <Check className="h-4 w-4 shrink-0 text-navy-700" />
                    {s.title}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/contact')} className="btn-secondary mt-6">
                Request Commercial Quote
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner>
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Not Sure Which Service You Need?</h2>
            <p className="mt-1 text-sky-100">Call us and we'll help you figure it out — no obligation, no pressure.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={companyInfo.phoneHref} className="btn bg-white text-sky-700 shadow-lg hover:bg-sky-50">
              Call {companyInfo.phone}
            </a>
            <button onClick={() => navigate('/contact')} className="btn bg-navy-900 text-white shadow-lg hover:bg-navy-800">
              Book Online
            </button>
          </div>
        </div>
      </CtaBanner>
    </>
  );
}
