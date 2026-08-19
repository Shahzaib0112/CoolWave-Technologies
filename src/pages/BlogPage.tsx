import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { useHashRoute, useScrollReveal } from '@/hooks/useUi';
import { blogPosts } from '@/data/content';
import { PageHeader, CtaBanner } from '@/components/Section';

export function BlogPage() {
  useScrollReveal();
  const [, navigate] = useHashRoute();
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHeader
        eyebrow="Blog & Tips"
        title="Cooling Tips, Tricks & Troubleshooting"
        subtitle="Practical advice from our technicians to help you keep your AC and refrigerator running efficiently — and know when to call for help."
        current="Blog"
        heroImage="https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="section bg-white">
        <div className="container-page">
          {/* Featured post */}
          <div className="reveal mb-12 grid items-center gap-8 rounded-3xl border border-steel-100 bg-navy-50 p-6 lg:grid-cols-2 lg:p-8">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 lg:h-80"
                loading="lazy"
              />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-3 py-1 text-xs font-semibold text-white">
                  <Tag className="h-3 w-3" />
                  {featured.category}
                </span>
                <span className="text-xs font-semibold text-sky-600">Featured Post</span>
              </div>
              <h2 className="mt-4 text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{featured.excerpt}</p>
              <div className="mt-4 flex items-center gap-4 text-xs text-navy-500">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {featured.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {featured.readTime}
                </span>
              </div>
              <button onClick={() => navigate('/contact')} className="btn-primary mt-6">
                Read Article
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Post grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <div
                key={post.slug}
                className="reveal card card-hover overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-sky-600 backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-navy-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-navy-900">{post.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{post.excerpt}</p>
                  <button
                    onClick={() => navigate('/contact')}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700"
                  >
                    Read more
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner>
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Have a Question About Your AC or Fridge?</h2>
            <p className="mt-1 text-sky-100">Skip the troubleshooting and let a certified technician handle it.</p>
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
