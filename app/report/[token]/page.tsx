'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Share2, Download, Copy } from 'lucide-react';
import { SummaryCards } from '@/components/results/summary-cards';
import { RecommendationCards } from '@/components/results/recommendation-cards';

export default function PublicReportPage({
  params,
}: {
  params: { token: string };
}) {
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // In a real app, fetch the report from the database using the token
    // For demo, we'll use sample data
    setLoading(false);
    setError('Demo mode: Report endpoint not implemented');
  }, [params.token]);

  if (loading) {
    return (
      <main className="bg-background min-h-screen flex items-center justify-center">
        <Navbar />
        <div className="text-center pt-32">
          <div className="inline-block">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 border-4 border-white/20 border-t-purple-500 rounded-full"
            />
          </div>
          <p className="mt-4 text-foreground/60">Loading report...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="bg-background min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              {error}
            </h1>
            <p className="text-foreground/70 mb-6">
              This feature will be available soon with database integration.
            </p>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    // TODO: Implement PDF export
    alert('PDF export will be available soon');
  };

  return (
    <main className="bg-background min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 py-20 px-4 sm:px-6 lg:px-8 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-4">Shared Audit Report</h1>
            <p className="text-xl text-foreground/70 mb-6">
              This is a shared snapshot of an AI Spend Audit. The information
              here can be viewed and shared publicly.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handleShare}
                className="bg-gradient-to-r from-green-400 to-green-500 hover:from-green-600 hover:to-green-600 text-white border-0"
              >
                <Share2 className="w-4 h-4 mr-2" />
                {copied ? 'Copied!' : 'Copy Link'}
              </Button>
              <Button
                onClick={handleDownload}
                variant="outline"
                className="border-white/20 text-foreground hover:bg-white/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>

          {/* Sample Report Data */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-xl border border-white/10 text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Report Coming Soon
            </h2>
            <p className="text-foreground/70">
              Share your audit results with team members using a unique,
              publicly shareable link. The shared report includes all recommendations
              and charts without requiring a login.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                title: 'Secure Sharing',
                desc: 'Share with a unique token URL',
                icon: '🔐',
              },
              {
                title: 'Public Reports',
                desc: 'View recommendations without login',
                icon: '📊',
              },
              {
                title: 'Expiring Links',
                desc: 'Reports expire after 30 days',
                icon: '⏰',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-xl border border-white/10 text-center"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground/70">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      <Footer />
    </main>
  );
}
