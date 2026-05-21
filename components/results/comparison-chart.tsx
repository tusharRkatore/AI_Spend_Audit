'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { PRICING_DATA } from '@/lib/pricing';

interface ComparisonChartProps {
  toolsData: Array<{
    tool: string;
    monthlySpend: number;
  }>;
  recommendations: Array<{
    currentTool: string;
    currentCost: number;
    recommendedCost: number;
    recommendation: string;
  }>;
}

export function ComparisonChart({
  toolsData,
  recommendations,
}: ComparisonChartProps) {
  // Create comparison data for each tool
  const comparisonData = toolsData.map((item) => {
    const toolData = PRICING_DATA[item.tool];
    const recommendation = recommendations.find(
      (r) => r.currentTool === item.tool
    );

    return {
      name: toolData?.name || item.tool,
      current: item.monthlySpend,
      optimized: recommendation
        ? recommendation.recommendedCost
        : item.monthlySpend,
    };
  });

  return (
    <div className="space-y-6">
      <h3 className="font-semibold text-foreground text-lg">
        Current vs. Optimized Spend
      </h3>
      <div className="h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={comparisonData}
            margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }} />
            <Tooltip
              formatter={(value: number) => `$${value.toFixed(2)}`}
              contentStyle={{
                backgroundColor: 'rgba(20, 20, 40, 0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Legend />
            <Bar dataKey="current" fill="#EF4444" name="Current Spend" />
            <Bar dataKey="optimized" fill="#10B981" name="Optimized Spend" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
          <p className="text-xs text-red-400 mb-1">Current Monthly Spend</p>
          <p className="text-xl font-bold text-red-400">
            ${comparisonData.reduce((sum, item) => sum + item.current, 0).toFixed(2)}
          </p>
        </div>
        <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
          <p className="text-xs text-green-400 mb-1">Optimized Monthly Spend</p>
          <p className="text-xl font-bold text-green-400">
            ${comparisonData.reduce((sum, item) => sum + item.optimized, 0).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
