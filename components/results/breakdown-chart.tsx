'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { PRICING_DATA } from '@/lib/pricing';

interface BreakdownChartProps {
  toolsData: Array<{
    tool: string;
    monthlySpend: number;
  }>;
}

export function BreakdownChart({ toolsData }: BreakdownChartProps) {
  const colors = [
    '#8B5CF6', // purple
    '#3B82F6', // blue
    '#06B6D4', // cyan
    '#10B981', // green
    '#F59E0B', // amber
    '#EF4444', // red
    '#EC4899', // pink
    '#6366F1', // indigo
  ];

  const chartData = toolsData.map((item) => {
    const toolData = PRICING_DATA[item.tool];
    return {
      name: toolData?.name || item.tool,
      value: item.monthlySpend,
    };
  });

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-6">
      <div className="h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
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
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Breakdown Table */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Spending Breakdown</h3>
        <div className="space-y-2">
          {chartData.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colors[index % colors.length] }}
                />
                <span className="text-foreground">{item.name}</span>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">
                  ${item.value.toFixed(2)}
                </p>
                <p className="text-xs text-foreground/60">
                  {((item.value / total) * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
