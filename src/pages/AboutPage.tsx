import { Target, Heart, Zap, ShieldCheck, Award, Users, ArrowRight, Check } from 'lucide-react';
import { useHashRoute, useScrollReveal } from '@/hooks/useUi';
import { teamMembers, stats, companyInfo } from '@/data/content';
import { PageHeader, SectionHeading, CtaBanner } from '@/components/Section';

export function AboutPage() {
  useScrollReveal();
  const [, navigate] = useHashRoute();

  const values = [
    { icon: Zap, title: 'Speed', desc: 'When your cooling fails, every minute counts. We respond fast — day or night.' },
    { icon: Heart, title: 'Honesty', desc: 'Upfront pricing, no hidden fees. You approve the cost before we start any work.' },
    { icon: ShieldCheck, title: 'Reliability', desc: 'We get it right the first time. If something isn\'t right, we make it right.' },
  ];

  const certifications = [
    'EPA Section 608 Certification',
    'NATE Certified Technicians',
    'Factory-Trained on All Major Brands',
    'Fully Insured & Bonded',
    'Licensed HVAC Contractor — State #HVAC-2011-4471',
    'OSHA Safety Compliant',
  ];

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Keeping the Community Cool Since 2011"
        subtitle="CoolWave Technologies started with one van and a simple promise: show up fast, fix it right, and treat people honestly. Fifteen years later, that promise still drives everything we do."
        current="About"
        heroImage="https://images.pexels.com/photos/5463577/pexels-photo-5463577.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      {/* Story */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal relative">
              <div className="overflow-hidden rounded-3xl shadow-xl">
                <img
                  src="https://images.pexels.com/photos/5463577/pexels-photo-5463577.jpeg?auto=compress&cs=tinysrgb&h=700&w=900"
                  alt="CoolWave technicians servicing a rooftop HVAC unit"
                  className="h-[420px] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-navy-900 px-6 py-5 text-white shadow-xl sm:block">
                <p className="text-3xl font-extrabold text-sky-400">15+</p>
                <p className="text-sm text-navy-200">Years of Service</p>
              </div>
            </div>

            <div className="reveal">
              <SectionHeading
                eyebrow="Our Story"
                title="From One Van to the Metro's Trusted Cooling Team"
              />
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-navy-600">
                <p>
                  In 2011, founder Marcus Reid loaded a single van with tools and a mission: give people
                  honest, fast cooling repair when they needed it most. No call centers, no upselling —
                  just a technician who showed up and fixed the problem.
                </p>
                <p>
                  Word spread. One van became a fleet. Today, CoolWave Technologies fields a team of
                  certified technicians across the metro area, servicing everything from a studio
                  apartment's wall unit to a warehouse's rooftop HVAC system.
                </p>
                <p>
                  But the core hasn't changed. We still answer the phone 24/7. We still give upfront
                  pricing. And we still stand behind every repair with a 90-day warranty. That's the
                  CoolWave way.
                </p>
              </div>
              <button onClick={() => navigate('/contact')} className="btn-primary mt-6">
                Work With Us
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission + Stats */}
      <section className="section bg-navy-50">
        <div className="container-page">
          <div className="reveal mx-auto max-w-3xl text-center">
            <span className="eyebrow justify-center">Our Mission</span>
            <p className="mt-4 text-2xl font-semibold leading-relaxed text-navy-800 sm:text-3xl">
              To be the cooling repair company that people actually recommend to their neighbors —
              by showing up fast, charging fairly, and fixing it right the first time.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="reveal rounded-2xl border border-steel-100 bg-white p-6 text-center shadow-sm"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <p className="text-3xl font-extrabold text-sky-600 sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-navy-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              center
              eyebrow="What Drives Us"
              title="Our Core Values"
              subtitle="Three principles guide every service call, every repair, and every customer interaction."
            />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className="reveal card card-hover p-8 text-center"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 text-sky-600">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-navy-50">
        <div className="container-page">
          <div className="reveal">
            <SectionHeading
              center
              eyebrow="Meet the Team"
              title="Certified Technicians You Can Trust"
              subtitle="Every member of our team is EPA-certified, factory-trained, and background-checked."
            />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((m, i) => (
              <div
                key={i}
                className="reveal card card-hover overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={m.image}
                    alt={`${m.name} — ${m.role} at CoolWave Technologies`}
                    className="h-72 w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-navy-900">{m.name}</h3>
                  <p className="text-sm font-semibold text-sky-600">{m.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-navy-600">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="reveal">
              <SectionHeading
                eyebrow="Credentials"
                title="Licensed, Certified & Insured"
                subtitle="We hold ourselves to the highest professional standards — so you can trust the work, not just the promise."
              />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {certifications.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-navy-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-4 w-4" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal grid grid-cols-2 gap-4">
              {[
                { icon: Award, label: 'Best HVAC Service 2025', sub: 'Metro City Awards' },
                { icon: Users, label: '2,400+ Reviews', sub: 'Average 4.9 stars' },
                { icon: ShieldCheck, label: '100% Insured', sub: 'Full liability coverage' },
                { icon: Target, label: '98% First-Visit Fix Rate', sub: 'Get it right, fast' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="rounded-2xl border border-steel-100 bg-navy-50 p-6 text-center"
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <Icon className="mx-auto h-8 w-8 text-sky-600" />
                    <p className="mt-3 text-sm font-bold text-navy-900">{item.label}</p>
                    <p className="mt-0.5 text-xs text-navy-500">{item.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner>
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Ready to Experience the CoolWave Difference?</h2>
            <p className="mt-1 text-sky-100">Book a service call today and see why thousands of neighbors trust us.</p>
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
