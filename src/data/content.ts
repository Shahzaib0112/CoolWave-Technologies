import {
  Wind,
  Snowflake,
  Wrench,
  Refrigerator,
  Gauge,
  Building2,
  Siren,
  type LucideIcon,
} from 'lucide-react';

export type ServiceCategory = 'Residential' | 'Commercial';

export interface Service {
  slug: string;
  title: string;
  icon: LucideIcon;
  shortDesc: string;
  description: string;
  features: string[];
  category: ServiceCategory[];
  image: string;
}

export const services: Service[] = [
  {
    slug: 'ac-repair',
    title: 'AC Repair',
    icon: Wind,
    shortDesc: 'Fast diagnosis and repair for all AC brands and models.',
    description:
      'From mysterious noises to weak airflow, our certified technicians diagnose and fix any air conditioner problem — often on the same visit. We service every major brand and carry common parts in our vans.',
    features: ['Compressor & fan motor repair', 'Refrigerant leak detection', 'Thermostat calibration', 'All brands serviced'],
    category: ['Residential', 'Commercial'],
    image: 'https://images.pexels.com/photos/7347538/pexels-photo-7347538.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'ac-installation',
    title: 'AC Installation',
    icon: Snowflake,
    shortDesc: 'Professional installation sized right for your space.',
    description:
      'A properly installed AC runs quieter, lasts longer, and costs less to operate. We size your unit to the room, seal every joint, and test performance before we leave.',
    features: ['Load calculation & sizing', 'Split & window units', 'Ducted systems', 'Clean, tidy installation'],
    category: ['Residential', 'Commercial'],
    image: 'https://images.pexels.com/photos/38788452/pexels-photo-38788452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'ac-maintenance',
    title: 'AC Maintenance & Servicing',
    icon: Wrench,
    shortDesc: 'Keep your cooling running efficiently all year round.',
    description:
      'Annual servicing prevents breakdowns, cuts energy bills, and extends the life of your unit. Our full-service clean covers filters, coils, fins, and drain lines.',
    features: ['Deep coil & filter cleaning', 'Drage line clearing', 'Performance tune-up', 'Annual service plans'],
    category: ['Residential', 'Commercial'],
    image: 'https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'refrigerator-repair',
    title: 'Refrigerator Repair',
    icon: Refrigerator,
    shortDesc: 'Cooling issues, leaks, and noise — fixed fast.',
    description:
      'A failing fridge can spoil hundreds of dollars of food. We respond quickly to cooling problems, frost build-up, water leaks, and compressor faults across single-door, double-door, and side-by-side models.',
    features: ['Compressor & gas recharge', 'Defrost system repair', 'Water dispenser fix', 'All major brands'],
    category: ['Residential', 'Commercial'],
    image: 'https://images.pexels.com/photos/8186517/pexels-photo-8186517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'gas-refilling',
    title: 'Gas Refilling',
    icon: Gauge,
    shortDesc: 'Recharge refrigerant for optimal cooling performance.',
    description:
      'Low refrigerant means weak cooling and higher bills. We find the leak, seal it, and recharge your system to manufacturer specifications — no overcharging, no shortcuts.',
    features: ['R-410A & R-32 refills', 'Leak detection & sealing', 'Pressure testing', 'Eco-friendly refrigerants'],
    category: ['Residential', 'Commercial'],
    image: 'https://images.pexels.com/photos/5463575/pexels-photo-5463575.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'commercial-hvac',
    title: 'Commercial HVAC',
    icon: Building2,
    shortDesc: 'Scalable climate solutions for offices, shops & warehouses.',
    description:
      'We keep your business comfortable and compliant. From rooftop units to ducted systems, our commercial team handles installation, maintenance contracts, and emergency callouts with minimal disruption.',
    features: ['Rooftop & ducted systems', 'Preventive maintenance contracts', 'Office & retail fit-outs', 'Priority business response'],
    category: ['Commercial'],
    image: 'https://images.pexels.com/photos/5463577/pexels-photo-5463577.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'emergency-breakdown',
    title: 'Emergency Breakdown Service',
    icon: Siren,
    shortDesc: '24/7 rapid response when your cooling stops.',
    description:
      'AC or fridge down in the middle of a heatwave? Our emergency line is staffed around the clock. We dispatch the nearest technician and aim to be on-site within hours — day or night.',
    features: ['24/7 live phone answer', 'Same-day dispatch', 'Weekends & holidays', 'No overtime surcharge'],
    category: ['Residential', 'Commercial'],
    image: 'https://images.pexels.com/photos/5463581/pexels-photo-5463581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const serviceAreas = [
  'Downtown District',
  'Riverside',
  'Oakwood Heights',
  'Maple Grove',
  'Westbrook',
  'Harbor View',
  'Sunset Hills',
  'Northgate',
  'Eastfield',
  'Lakeside',
  'Pine Valley',
  'Greenfield Park',
];

export interface Testimonial {
  name: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Mitchell',
    location: 'Downtown District',
    service: 'AC Repair',
    rating: 5,
    text: 'My AC died on the hottest day of the year. CoolWave had a technician at my door within two hours and had it running again before dinner. Absolute lifesavers.',
    initials: 'SM',
  },
  {
    name: 'James Okonkwo',
    location: 'Oakwood Heights',
    service: 'Refrigerator Repair',
    rating: 5,
    text: 'Called them in a panic because my fridge stopped cooling. They diagnosed a compressor issue on the spot and had the part replaced the same day. Honest pricing too.',
    initials: 'JO',
  },
  {
    name: 'Priya Sharma',
    location: 'Riverside',
    service: 'AC Installation',
    rating: 5,
    text: 'They helped me pick the right size unit for my apartment and installed it cleanly in a few hours. The team was professional, tidy, and explained everything.',
    initials: 'PS',
  },
  {
    name: 'Michael Chen',
    location: 'Westbrook',
    service: 'Commercial HVAC',
    rating: 5,
    text: 'We use CoolWave for our office building maintenance contract. Reliable, responsive, and they keep our energy bills down. Couldn\'t ask for a better partner.',
    initials: 'MC',
  },
  {
    name: 'Aisha Rahman',
    location: 'Maple Grove',
    service: 'Gas Refilling',
    rating: 5,
    text: 'My AC was barely cooling. They found a leak, sealed it, and recharged the gas. Now it cools like new. Fair price and no upselling.',
    initials: 'AR',
  },
  {
    name: 'David Thompson',
    location: 'Harbor View',
    service: 'AC Maintenance',
    rating: 5,
    text: 'Booked an annual service plan. They show up on schedule, do a thorough clean, and my unit has run flawlessly all summer. Worth every penny.',
    initials: 'DT',
  },
  {
    name: 'Elena Rossi',
    location: 'Sunset Hills',
    service: 'Emergency Breakdown',
    rating: 5,
    text: 'Called at 11 PM on a Sunday and someone actually answered. A technician arrived by 1 AM and fixed our restaurant\'s cold room. That\'s service.',
    initials: 'ER',
  },
  {
    name: 'Robert Williams',
    location: 'Northgate',
    service: 'AC Repair',
    rating: 4,
    text: 'Great service and quick response. Took one star off only because they were a little late, but they called ahead to let me know. Repair was perfect.',
    initials: 'RW',
  },
  {
    name: 'Fatima Al-Sayed',
    location: 'Eastfield',
    service: 'Refrigerator Repair',
    rating: 5,
    text: 'My side-by-side fridge was leaking water everywhere. They fixed the defrost system in under an hour and cleaned up after themselves. Highly recommend.',
    initials: 'FA',
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'extend-ac-lifespan',
    title: '7 Simple Ways to Extend Your AC\'s Lifespan',
    excerpt:
      'Small habits add up to years of extra cooling. Learn the maintenance routine that keeps your unit running like new — straight from our technicians.',
    date: 'Jul 28, 2026',
    category: 'Maintenance Tips',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/38788452/pexels-photo-38788452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'lower-ac-energy-bills',
    title: 'How to Lower Your AC Energy Bills This Summer',
    excerpt:
      'Your AC doesn\'t have to drain your wallet. These proven settings, thermostat habits, and quick fixes can cut cooling costs by up to 30%.',
    date: 'Jul 14, 2026',
    category: 'Energy Saving',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/6316067/pexels-photo-6316067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'fridge-not-cooling',
    title: 'Fridge Not Cooling? Here\'s What to Check First',
    excerpt:
      'Before you call for repair, run through this quick diagnostic checklist. You might fix the problem yourself — or at least know what to tell the technician.',
    date: 'Jun 30, 2026',
    category: 'Troubleshooting',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/8186517/pexels-photo-8186517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'signs-ac-needs-service',
    title: '5 Warning Signs Your AC Needs a Service Call',
    excerpt:
      'Strange sounds, weak airflow, odd smells — your AC tells you before it breaks. Catch these signs early and avoid a mid-summer breakdown.',
    date: 'Jun 15, 2026',
    category: 'Maintenance Tips',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/5463587/pexels-photo-5463587.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'How fast can you respond to an emergency call?',
    answer:
      'Our emergency line is staffed 24/7, including weekends and holidays. We dispatch the nearest available technician and aim to be on-site within 2–4 hours for most service areas.',
  },
  {
    question: 'Do you offer a warranty on repairs?',
    answer:
      'Yes. All repairs come with a 90-day workmanship warranty. If the same issue recurs within that period, we return and fix it at no additional labor charge. Parts warranties vary by manufacturer.',
  },
  {
    question: 'How much do repairs cost? Do you provide estimates?',
    answer:
      'We provide a free, upfront estimate after diagnosing the issue. You approve the price before any work begins — no hidden fees, no surprises. Diagnostic visit fees are clearly stated when you book.',
  },
  {
    question: 'Are your technicians certified and insured?',
    answer:
      'Every CoolWave technician is EPA-certified, factory-trained, and fully insured. We carry general liability and workers\' compensation coverage on every job, residential or commercial.',
  },
  {
    question: 'Which areas do you service?',
    answer:
      'We cover the greater metro area including all 12 neighborhoods listed on our service area map. If you\'re unsure whether you\'re in range, call us — we often extend coverage for emergency calls.',
  },
  {
    question: 'What brands do you service?',
    answer:
      'We service all major brands including Daikin, LG, Samsung, Carrier, Trane, Mitsubishi, Voltas, Whirlpool, GE, Bosch, and more. Our technicians stay current on the latest models.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept cash, all major credit and debit cards, bank transfers, and digital wallets. For commercial clients, we offer net-30 invoicing on approved accounts.',
  },
  {
    question: 'Do you offer maintenance contracts?',
    answer:
      'Yes. Our annual maintenance plans include scheduled service visits, priority booking, discounted repairs, and detailed performance reports. Plans are available for both residential and commercial customers.',
  },
  {
    question: 'Can you install a new AC or refrigerator?',
    answer:
      'Absolutely. We handle full installation for residential and commercial systems, including load calculation, sizing recommendations, and clean, professional setup with a warranty.',
  },
  {
    question: 'Is there an overtime or weekend surcharge?',
    answer:
      'No. We charge the same rates day or night, weekday or weekend. Emergency service is our standard — not a premium upsell.',
  },
];

export interface PortfolioItem {
  title: string;
  category: string;
  image: string;
  description: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Rooftop HVAC Unit Repair',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/5463581/pexels-photo-5463581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Full compressor and fan motor replacement on a 10-ton rooftop unit for a retail store.',
  },
  {
    title: 'Split AC Installation',
    category: 'Installation',
    image: 'https://images.pexels.com/photos/38788452/pexels-photo-38788452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Clean wall-mounted split system install in a modern apartment living room.',
  },
  {
    title: 'Refrigerator Compressor Swap',
    category: 'Repair',
    image: 'https://images.pexels.com/photos/8186517/pexels-photo-8186517.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Same-day compressor replacement on a side-by-side refrigerator — saved a full load of groceries.',
  },
  {
    title: 'Outdoor Unit Diagnostics',
    category: 'Maintenance',
    image: 'https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Annual service inspection on a residential condenser unit — coil clean and refrigerant top-up.',
  },
  {
    title: 'Gas Recharge & Leak Seal',
    category: 'Repair',
    image: 'https://images.pexels.com/photos/5463575/pexels-photo-5463575.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Manifold gauge diagnostics, leak detection, and R-410A recharge restored full cooling.',
  },
  {
    title: 'Wall-Mounted Unit Servicing',
    category: 'Maintenance',
    image: 'https://images.pexels.com/photos/7347538/pexels-photo-7347538.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Filter and coil deep-clean on a high-usage wall unit in a commercial office space.',
  },
  {
    title: 'Rooftop Team Service Call',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/5463577/pexels-photo-5463577.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Two-technician team servicing a large rooftop HVAC system at a big-box retail location.',
  },
  {
    title: 'Condenser Fan Repair',
    category: 'Repair',
    image: 'https://images.pexels.com/photos/5463587/pexels-photo-5463587.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Faulty condenser fan motor replaced on a rooftop unit — restored airflow and cooling.',
  },
];

export const teamMembers = [
  {
    name: 'Marcus Reid',
    role: 'Lead Technician & Founder',
    bio: '20+ years in HVAC. EPA-certified master technician.',
    image: 'https://images.pexels.com/photos/6720533/pexels-photo-6720533.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Diego Santos',
    role: 'Senior Refrigeration Tech',
    bio: 'Specialist in commercial cold storage and refrigeration systems.',
    image: 'https://images.pexels.com/photos/6870326/pexels-photo-6870326.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Aaron Lee',
    role: 'Installation Specialist',
    bio: 'Precision installer for split, ducted, and VRF systems.',
    image: 'https://images.pexels.com/photos/6720529/pexels-photo-6720529.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Tom Bradley',
    role: 'Field Service Engineer',
    bio: 'Diagnostics expert with a knack for the hard-to-find faults.',
    image: 'https://images.pexels.com/photos/6720523/pexels-photo-6720523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const stats = [
  { value: '15+', label: 'Years in Business' },
  { value: '12,000+', label: 'Units Repaired' },
  { value: '24/7', label: 'Emergency Service' },
  { value: '4.9★', label: 'Average Rating' },
];

export const companyInfo = {
  phone: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  whatsapp: '15551234567',
  email: 'service@coolwavetech.com',
  address: '142 Frost Avenue, Downtown District, Metro City 10001',
  hours: [
    { day: 'Monday – Friday', time: '7:00 AM – 9:00 PM' },
    { day: 'Saturday', time: '8:00 AM – 7:00 PM' },
    { day: 'Sunday', time: '9:00 AM – 5:00 PM' },
    { day: 'Emergency Service', time: '24 Hours / 7 Days', emergency: true },
  ],
};

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Blog', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];
