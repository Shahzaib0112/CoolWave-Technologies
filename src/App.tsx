import { useHashRoute, useScrollReveal, type Route } from '@/hooks/useUi';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingButtons } from '@/components/FloatingButtons';
import { HomePage } from '@/pages/HomePage';
import { ServicesPage } from '@/pages/ServicesPage';
import { AboutPage } from '@/pages/AboutPage';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { TestimonialsPage } from '@/pages/TestimonialsPage';
import { BlogPage } from '@/pages/BlogPage';
import { FaqPage } from '@/pages/FaqPage';
import { ContactPage } from '@/pages/ContactPage';

const routes: Record<Route, React.ReactNode> = {
  '/': <HomePage />,
  '/services': <ServicesPage />,
  '/about': <AboutPage />,
  '/portfolio': <PortfolioPage />,
  '/testimonials': <TestimonialsPage />,
  '/blog': <BlogPage />,
  '/faq': <FaqPage />,
  '/contact': <ContactPage />,
};

function App() {
  const [route] = useHashRoute();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{routes[route] ?? <HomePage />}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;
