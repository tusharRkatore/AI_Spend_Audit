'use client';

import { motion } from 'framer-motion';
import { TrendingDown, DollarSign, Calendar, Target } from 'lucide-react';

interface SummaryCardsProps {
  totalCurrentSpend: number;
  totalRecommendedSpend: number;
  monthlySavings: number;
  annualSavings: number;
}

export function SummaryCards({
  totalCurrentSpend,
  totalRecommendedSpend,
  monthlySavings,
  annualSavings,
}: SummaryCardsProps) {
  const savingsPercent = Math.round(
    (monthlySavings / totalCurrentSpend) * 100
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Current Spend */}
      <motion.div
        variants={cardVariants}
        className="glass p-6 rounded-xl border border-white/10 hover-glow"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground/70">Current Spend</h3>
          <DollarSign className="w-5 h-5 text-yellow-400" />
        </div>
        <div className="text-3xl font-bold text-foreground">
          ${totalCurrentSpend.toFixed(2)}
        </div>
        <p className="text-sm text-foreground/60 mt-2">/month</p>
      </motion.div>

      {/* Recommended Spend */}
      <motion.div
        variants={cardVariants}
        className="glass p-6 rounded-xl border border-white/10 hover-glow"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground/70">Optimized Spend</h3>
          <Target className="w-5 h-5 text-green-400" />
        </div>
        <div className="text-3xl font-bold text-foreground">
          ${totalRecommendedSpend.toFixed(2)}
        </div>
        <p className="text-sm text-foreground/60 mt-2">/month</p>
      </motion.div>

      {/* Monthly Savings */}
      <motion.div
        variants={cardVariants}
        className="glass p-6 rounded-xl border border-white/10 hover-glow"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground/70">Monthly Savings</h3>
          <TrendingDown className="w-5 h-5 text-blue-400" />
        </div>
        <div className="text-3xl font-bold text-blue-400">
          ${monthlySavings.toFixed(2)}
        </div>
        <p className="text-sm text-foreground/60 mt-2">{savingsPercent}% reduction</p>
      </motion.div>

      {/* Annual Savings */}
      <motion.div
        variants={cardVariants}
        className="glass p-6 rounded-xl border border-white/10 hover-glow"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground/70">Annual Savings</h3>
          <Calendar className="w-5 h-5 text-purple-400" />
        </div>
        <div className="text-3xl font-bold text-purple-400">
          ${annualSavings.toFixed(2)}
        </div>
        <p className="text-sm text-foreground/60 mt-2">/year</p>
      </motion.div>
    </motion.div>
  );
}
