'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SummaryCards } from '@/components/results/summary-cards';
import { RecommendationCards } from '@/components/results/recommendation-cards';
import { LeadCaptureForm } from '@/components/lead-capture-form';
import { ChartsSection } from '@/components/results/charts-section';
import { storage } from '@/lib/storage';
import { analyzeSpending } from '@/lib/audit-engine';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Share2, Download, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ResultsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<any[]>([]);

  useEffect(() => {
    const data = storage.getFormData();

    if (!data || data.length === 0) {
      setError('No audit data found. Please start a new audit.');
      setLoading(false);
      return;
    }

    try {
      setFormData(data);
      const analysis = analyzeSpending(data);
      setResults(analysis);
      storage.saveResults(analysis);
      setLoading(false);
    } catch (err) {
      setError('Error analyzing your data. Please try again.');
      console.error(err);
      setLoading(false);
    }
  }, []);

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
          <p className="mt-4 text-foreground/60">Analyzing your spending...</p>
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
            <h1 className="text-2xl font-bold text-foreground mb-4">{error}</h1>
            <Link href="/audit">
              <Button className="bg-gradient-to-r from-green-400 to-green-500 hover:from-green-600 hover:to-green-600 text-white border-0">
                Start New Audit
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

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
            <Link href="/audit">
              <Button
                variant="ghost"
                className="mb-6 text-foreground/70 hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>

            <h1 className="text-5xl font-bold mb-4">
              Your Audit Results
            </h1>
            <p className="text-xl text-foreground/70">
              {results?.summary}
            </p>
          </div>

          {/* Summary Cards */}
          <div className="mb-16">
            <SummaryCards
              totalCurrentSpend={results?.totalCurrentSpend}
              totalRecommendedSpend={results?.totalRecommendedSpend}
              monthlySavings={results?.totalMonthlySavings}
              annualSavings={results?.totalAnnualSavings}
            />
          </div>

          {/* Charts Section */}
          <div className="mb-12">
            <ChartsSection
              toolsData={formData}
              recommendations={results?.recommendations || []}
            />
          </div>

          {/* Recommendations Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-foreground">
                Personalized Recommendations
              </h2>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="border-white/20 text-foreground hover:bg-white/10"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button
                  variant="outline"
                  className="border-white/20 text-foreground hover:bg-white/10"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>

            {results?.isOptimized ? (
              <RecommendationCards recommendations={[]} />
            ) : (
              <RecommendationCards
                recommendations={results?.recommendations || []}
              />
            )}
          </div>

          {/* Email Capture Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <LeadCaptureForm />
            </div>
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-xl border border-white/10 h-full"
              >
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  What Happens Next?
                </h3>
                <ul className="space-y-4">
                  <li className="flex gap-4">
                    <span className="text-2xl flex-shrink-0">📊</span>
                    <div>
                      <p className="font-semibold text-foreground">
                        Detailed Email Summary
                      </p>
                      <p className="text-sm text-foreground/70">
                        Get an AI-generated analysis of your results and implementation roadmap.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-2xl flex-shrink-0">💡</span>
                    <div>
                      <p className="font-semibold text-foreground">
                        Implementation Guide
                      </p>
                      <p className="text-sm text-foreground/70">
                        Step-by-step instructions for implementing each recommendation.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-2xl flex-shrink-0">📈</span>
                    <div>
                      <p className="font-semibold text-foreground">
                        Tracking Dashboard
                      </p>
                      <p className="text-sm text-foreground/70">
                        Monitor your savings over time as you implement changes.
                      </p>
                    </div>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </main>
  );
}
