import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { FAQSection } from '@/components/landing/faq';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="bg-background">
      <Navbar />
      <Hero />
      <Features />
      <FAQSection />
      <Footer />
    </main>
  );
}
