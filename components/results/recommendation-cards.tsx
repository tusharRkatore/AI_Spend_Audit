'use client';

import { Recommendation } from '@/lib/types';
import { PRICING_DATA } from '@/lib/pricing';
import { motion } from 'framer-motion';
import { TrendingDown, ArrowRight, Lightbulb } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface RecommendationCardsProps {
  recommendations: Recommendation[];
}

export function RecommendationCards({
  recommendations,
}: RecommendationCardsProps) {
  if (recommendations.length === 0) {
    return (
      <div className="text-center py-12">
        <Lightbulb className="w-12 h-12 text-foreground/40 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Already Optimized!
        </h3>
        <p className="text-foreground/60">
          Your AI spending is well-optimized. Keep monitoring for new tools and pricing changes.
        </p>
      </div>
    );
  }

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

  const getTypeColor = (type: Recommendation['type']) => {
    switch (type) {
      case 'downgrade':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'switch_tool':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'consolidate':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getTypeLabel = (type: Recommendation['type']) => {
    switch (type) {
      case 'downgrade':
        return 'Downgrade';
      case 'switch_tool':
        return 'Switch Tool';
      case 'consolidate':
        return 'Consolidate';
      default:
        return 'Recommendation';
    }
  };

  return (
    <motion.div
      className="space-y-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {recommendations.map((rec, index) => {
        const toolData = PRICING_DATA[rec.currentTool];
        const recommendedToolData = rec.recommendedTool
          ? PRICING_DATA[rec.recommendedTool]
          : null;

        return (
          <motion.div
            key={index}
            variants={cardVariants}
            className="glass p-6 rounded-xl border border-white/10 hover-glow group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3 flex-1">
                <span className="text-3xl">{toolData?.logo}</span>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {rec.recommendation}
                  </h3>
                  <p className="text-sm text-foreground/60">
                    {toolData?.name}
                  </p>
                </div>
              </div>
              <Badge className={`${getTypeColor(rec.type)} border`}>
                {getTypeLabel(rec.type)}
              </Badge>
            </div>

            {/* Current vs Recommended */}
            <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-t border-b border-white/10">
              <div>
                <p className="text-xs text-foreground/60 mb-1">Current Cost</p>
                <p className="text-lg font-semibold text-foreground">
                  ${rec.currentCost.toFixed(2)}
                </p>
                <p className="text-xs text-foreground/50">{rec.currentPlan}</p>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRight className="w-5 h-5 text-foreground/40" />
              </div>

              <div>
                <p className="text-xs text-foreground/60 mb-1">Optimized Cost</p>
                <p className="text-lg font-semibold text-green-400">
                  ${rec.recommendedCost.toFixed(2)}
                </p>
                <p className="text-xs text-foreground/50">{rec.recommendedPlan}</p>
              </div>
            </div>

            {/* Savings */}
            <div className="flex items-center justify-between mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <div className="flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-green-400" />
                <span className="text-sm font-semibold text-green-400">
                  Monthly Savings
                </span>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-400">
                  ${rec.monthlySavings.toFixed(2)}
                </p>
                <p className="text-xs text-foreground/60">
                  ${rec.annualSavings.toFixed(2)}/year
                </p>
              </div>
            </div>

            {/* Reasoning */}
            <p className="text-sm text-foreground/70 leading-relaxed">
              {rec.reasoning}
            </p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
