import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { AuditForm } from '@/components/audit-form';

export const metadata = {
  title: 'AI Spend Audit - Analyze Your Costs',
  description: 'Add your AI tools and get detailed spending analysis and recommendations.',
};

export default function AuditPage() {
  return (
    <main className="bg-background min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 py-20 px-4 sm:px-6 lg:px-8 pt-32">
        <AuditForm />
      </div>
      <Footer />
    </main>
  );
}
