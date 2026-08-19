import { useState } from 'react';
import { ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useUi';
import { faqs, companyInfo } from '@/data/content';
import { PageHeader, CtaBanner } from '@/components/Section';
import { useHashRoute } from '@/hooks/useUi';

export function FaqPage() {
  useScrollReveal();
  const [, navigate] = useHashRoute();
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Answers to the questions we hear most. Don't see yours? Call us — we're happy to help."
        current="FAQ"
        heroImage="https://images.pexels.com/photos/5463587/pexels-photo-5463587.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <section className="section bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="space-y-3">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={i}
                    className="reveal overflow-hidden rounded-2xl border border-steel-100 bg-white shadow-sm transition-all"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <button
                      onClick={() => toggle(i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="flex items-center gap-3">
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                          isOpen ? 'bg-sky-500 text-white' : 'bg-sky-50 text-sky-600'
                        }`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-semibold text-navy-900 sm:text-base">{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-navy-400 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 pl-16 text-sm leading-relaxed text-navy-600 sm:px-6 sm:pl-16">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Still have questions */}
            <div className="reveal mt-12 rounded-2xl border border-sky-100 bg-sky-50 p-8 text-center">
              <h3 className="text-xl font-extrabold text-navy-900">Still Have Questions?</h3>
              <p className="mt-2 text-sm text-navy-600">
                Our team is ready to help. Call us or send a message — we typically respond within minutes.
              </p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={companyInfo.phoneHref} className="btn-primary">
                  <Phone className="h-4 w-4" />
                  Call {companyInfo.phone}
                </a>
                <button onClick={() => navigate('/contact')} className="btn-outline">
                  <MessageCircle className="h-4 w-4" />
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner>
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Ready to Book a Repair?</h2>
            <p className="mt-1 text-sky-100">Get fast, certified service with a 90-day warranty.</p>
          </div>
          <button onClick={() => navigate('/contact')} className="btn bg-white text-sky-700 shadow-lg hover:bg-sky-50">
            Book a Repair
          </button>
        </div>
      </CtaBanner>
    </>
  );
}
