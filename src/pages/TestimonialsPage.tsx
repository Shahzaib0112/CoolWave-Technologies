import { Quote, ArrowRight } from 'lucide-react';
import { useHashRoute, useScrollReveal } from '@/hooks/useUi';
import { testimonials } from '@/data/content';
import { PageHeader, CtaBanner } from '@/components/Section';
import { StarRating } from '@/components/StarRating';

export function TestimonialsPage() {
  useScrollReveal();
  const [, navigate] = useHashRoute();

  const avgRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1);

  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="What Our Customers Say"
        subtitle="Over 2,400 reviews and a 4.9-star average. Here's what your neighbors say about working with CoolWave."
        current="Testimonials"
        heroImage="https://images.pexels.com/photos/38788452/pexels-photo-38788452.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      {/* Rating summary */}
      <section className="border-b border-steel-100 bg-white py-10">
        <div className="container-page">
          <div className="reveal flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-10">
            <div className="text-center">
              <p className="text-5xl font-extrabold text-navy-900">{avgRating}</p>
              <StarRating rating={5} className="mt-1 justify-center" />
              <p className="mt-1 text-sm text-navy-500">Average Rating</p>
            </div>
            <div className="hidden h-16 w-px bg-steel-200 sm:block" />
            <div className="text-center">
              <p className="text-5xl font-extrabold text-navy-900">2,400+</p>
              <p className="mt-1 text-sm text-navy-500">Total Reviews</p>
            </div>
            <div className="hidden h-16 w-px bg-steel-200 sm:block" />
            <div className="text-center">
              <p className="text-5xl font-extrabold text-navy-900">98%</p>
              <p className="mt-1 text-sm text-navy-500">Would Recommend</p>
            </div>
          </div>
        </div>
      </section>

      {/* Review grid */}
      <section className="section bg-navy-50">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="reveal card card-hover relative p-6"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <Quote className="absolute right-5 top-5 h-10 w-10 text-sky-100" />
                <StarRating rating={t.rating} />
                <p className="mt-4 text-sm leading-relaxed text-navy-700">"{t.text}"</p>
                <div className="mt-5 flex items-center gap-3 border-t border-steel-100 pt-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-sky-600 text-sm font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-900">{t.name}</p>
                    <p className="text-xs text-navy-500">{t.location}</p>
                    <span className="mt-0.5 inline-block rounded-full bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-600">
                      {t.service}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner>
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Join 12,000+ Satisfied Customers</h2>
            <p className="mt-1 text-sky-100">Book your repair today and experience the CoolWave difference.</p>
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
