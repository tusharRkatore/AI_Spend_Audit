'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BreakdownChart } from './breakdown-chart';
import { ComparisonChart } from './comparison-chart';
import { Button } from '@/components/ui/button';
import { AuditFormData, Recommendation } from '@/lib/types';

interface ChartsSectionProps {
  toolsData: AuditFormData[];
  recommendations: Recommendation[];
}

export function ChartsSection({
  toolsData,
  recommendations,
}: ChartsSectionProps) {
  const [activeTab, setActiveTab] = useState<'breakdown' | 'comparison'>(
    'breakdown'
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="glass p-6 sm:p-8 rounded-xl border border-white/10"
    >
      {/* Tab Buttons */}
      <div className="flex gap-3 mb-8 border-b border-white/10 pb-4">
        <Button
          onClick={() => setActiveTab('breakdown')}
          variant={activeTab === 'breakdown' ? 'default' : 'outline'}
          className={`${
            activeTab === 'breakdown'
              ? 'bg-gradient-to-r from-green-400 to-green-500 text-white border-0'
              : 'border-white/20 text-foreground hover:bg-white/5'
          }`}
        >
          Spending Breakdown
        </Button>
        <Button
          onClick={() => setActiveTab('comparison')}
          variant={activeTab === 'comparison' ? 'default' : 'outline'}
          className={`${
            activeTab === 'comparison'
              ? 'bg-gradient-to-r from-green-400 to-green-500 text-white border-0'
              : 'border-white/20 text-foreground hover:bg-white/5'
          }`}
        >
          Before & After
        </Button>
      </div>

      {/* Chart Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'breakdown' && <BreakdownChart toolsData={toolsData} />}
        {activeTab === 'comparison' && (
          <ComparisonChart
            toolsData={toolsData}
            recommendations={recommendations}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
