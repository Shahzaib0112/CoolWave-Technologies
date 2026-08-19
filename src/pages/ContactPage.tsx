import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageCircle, Siren } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useUi';
import { services, companyInfo } from '@/data/content';
import { PageHeader } from '@/components/Section';

export function ContactPage() {
  useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    appliance: '',
    datetime: '',
    message: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', phone: '', email: '', service: '', appliance: '', datetime: '', message: '' });
    }, 5000);
  };

  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
    "Hi CoolWave! I'd like to book a repair."
  )}`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Book a Repair or Get in Touch"
        subtitle="Fill out the form below and we'll confirm your appointment within the hour. For emergencies, call us right now — we're available 24/7."
        current="Contact"
        heroImage="https://images.pexels.com/photos/3021069/pexels-photo-3021069.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      {/* Emergency banner */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-100">
        <div className="container-page flex flex-col items-center gap-3 py-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Siren className="h-5 w-5" />
            </div>
            <p className="text-sm font-semibold text-navy-800">
              Emergency? Don't wait — call us now. We're available 24/7.
            </p>
          </div>
          <a href={companyInfo.phoneHref} className="btn bg-red-500 text-white shadow-lg shadow-red-500/30 hover:bg-red-600">
            <Phone className="h-4 w-4" />
            {companyInfo.phone}
          </a>
        </div>
      </div>

      <section className="section bg-white">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Booking form */}
            <div className="lg:col-span-3">
              <div className="reveal rounded-3xl border border-steel-100 bg-white p-6 shadow-lg sm:p-8">
                <h2 className="text-xl font-extrabold text-navy-900">Book a Repair</h2>
                <p className="mt-1 text-sm text-navy-600">Fields marked with * are required.</p>

                {submitted ? (
                  <div className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-emerald-50 py-12 text-center">
                    <CheckCircle2 className="h-14 w-14 text-emerald-500" />
                    <h3 className="mt-4 text-lg font-bold text-navy-900">Booking Request Sent!</h3>
                    <p className="mt-1 max-w-sm text-sm text-navy-600">
                      We've received your request and will call you within the hour to confirm your appointment.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="label" htmlFor="name">Full Name *</label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          className="input"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="label" htmlFor="phone">Phone Number *</label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className="input"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label" htmlFor="email">Email Address</label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="input"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="label" htmlFor="service">Service Needed *</label>
                        <select
                          id="service"
                          required
                          value={form.service}
                          onChange={(e) => handleChange('service', e.target.value)}
                          className="input"
                        >
                          <option value="">Select a service</option>
                          {services.map((s) => (
                            <option key={s.slug} value={s.title}>{s.title}</option>
                          ))}
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="label" htmlFor="appliance">Appliance Type</label>
                        <select
                          id="appliance"
                          value={form.appliance}
                          onChange={(e) => handleChange('appliance', e.target.value)}
                          className="input"
                        >
                          <option value="">Select appliance</option>
                          <option value="Split AC">Split AC</option>
                          <option value="Window AC">Window AC</option>
                          <option value="Central AC">Central AC</option>
                          <option value="Refrigerator">Refrigerator</option>
                          <option value="Freezer">Freezer / Cold Storage</option>
                          <option value="Commercial HVAC">Commercial HVAC</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="label" htmlFor="datetime">Preferred Date & Time</label>
                      <input
                        id="datetime"
                        type="datetime-local"
                        value={form.datetime}
                        onChange={(e) => handleChange('datetime', e.target.value)}
                        className="input"
                      />
                    </div>

                    <div>
                      <label className="label" htmlFor="message">Describe the Issue</label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        className="input resize-none"
                        placeholder="e.g. My AC stopped cooling suddenly last night. It's making a strange buzzing sound."
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full text-base">
                      <Send className="h-5 w-5" />
                      Send Booking Request
                    </button>
                    <p className="text-center text-xs text-navy-500">
                      We'll call you within the hour to confirm. No charge until work is approved.
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Contact info + hours */}
            <div className="space-y-6 lg:col-span-2">
              {/* Contact details */}
              <div className="reveal rounded-2xl border border-steel-100 bg-navy-50 p-6">
                <h3 className="text-lg font-bold text-navy-900">Contact Information</h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <a href={companyInfo.phoneHref} className="flex items-center gap-3 group">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white">
                        <Phone className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs text-navy-500">Call us</span>
                        <span className="text-sm font-bold text-navy-900 group-hover:text-sky-600">{companyInfo.phone}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-3 group">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                        <Mail className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs text-navy-500">Email us</span>
                        <span className="text-sm font-bold text-navy-900 group-hover:text-sky-600">{companyInfo.email}</span>
                      </span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs text-navy-500">Visit us</span>
                      <span className="text-sm font-bold text-navy-900">{companyInfo.address}</span>
                    </span>
                  </li>
                </ul>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-5 w-full bg-[#25D366] text-white shadow-lg shadow-emerald-500/30 hover:bg-[#1da851]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Business hours */}
              <div className="reveal rounded-2xl border border-steel-100 bg-white p-6 shadow-sm">
                <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900">
                  <Clock className="h-5 w-5 text-sky-600" />
                  Business Hours
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {companyInfo.hours.map((h) => (
                    <li
                      key={h.day}
                      className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                        h.emergency
                          ? 'bg-emerald-50 border border-emerald-200'
                          : 'bg-navy-50'
                      }`}
                    >
                      <span className={`font-semibold ${h.emergency ? 'text-emerald-700' : 'text-navy-800'}`}>
                        {h.day}
                      </span>
                      <span className={`font-bold ${h.emergency ? 'text-emerald-600' : 'text-navy-700'}`}>
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="reveal mt-10 overflow-hidden rounded-3xl border border-steel-200 shadow-lg">
            <div className="relative h-[400px] bg-gradient-to-br from-sky-100 to-navy-100">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 400" fill="none" preserveAspectRatio="xMidYMid slice">
                <rect width="800" height="400" fill="#f0f9ff" />
                {[80, 160, 240, 320, 400, 480, 560, 640, 720].map((p) => (
                  <g key={p}>
                    <line x1="0" y1={p * 0.5} x2="800" y2={p * 0.5} stroke="#bae6fd" strokeWidth="1.5" />
                    <line x1={p} y1="0" x2={p} y2="400" stroke="#bae6fd" strokeWidth="1.5" />
                  </g>
                ))}
                <line x1="0" y1="200" x2="800" y2="200" stroke="#7dd3fc" strokeWidth="5" />
                <line x1="400" y1="0" x2="400" y2="400" stroke="#7dd3fc" strokeWidth="5" />
                <path d="M0 300 Q 200 270 400 310 T 800 290" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round" opacity="0.4" />
                <rect x="480" y="60" width="80" height="60" rx="10" fill="#bae6fd" opacity="0.5" />
                <rect x="100" y="240" width="60" height="50" rx="8" fill="#bae6fd" opacity="0.4" />
              </svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-500 text-white shadow-xl shadow-sky-500/40 ring-4 ring-white">
                    <MapPin className="h-8 w-8" />
                  </div>
                  <div className="mt-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-navy-900 shadow-lg">
                    CoolWave Technologies HQ
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center justify-between gap-2 border-t border-steel-100 bg-white px-5 py-4 sm:flex-row">
              <p className="text-sm font-semibold text-navy-900">{companyInfo.address}</p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(companyInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-sky-600 hover:text-sky-700"
              >
              Get Directions →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
