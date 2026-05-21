import { AuditFormData, Recommendation } from './types';
import { PRICING_DATA, getPlanPrice } from './pricing';

interface AnalysisResult {
  totalCurrentSpend: number;
  totalRecommendedSpend: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  recommendations: Recommendation[];
  isOptimized: boolean;
  summary: string;
}

export function analyzeSpending(tools: AuditFormData[]): AnalysisResult {
  const recommendations: Recommendation[] = [];
  let totalCurrentSpend = 0;
  let totalRecommendedSpend = 0;

  // Analyze each tool
  for (const tool of tools) {
    const currentPrice = tool.monthlySpend;
    totalCurrentSpend += currentPrice;

    const toolData = PRICING_DATA[tool.tool];
    if (!toolData) continue;

    // Check for overspending
    const currentPlan = toolData.plans.find((p) => p.name === tool.planType);
    if (!currentPlan) continue;

    // Recommendation 1: Check if team plan is better than individual
    if (
      tool.seats > 1 &&
      toolData.plans.some((p) => p.name.toLowerCase().includes('team'))
    ) {
      const teamPlan = toolData.plans.find((p) =>
        p.name.toLowerCase().includes('team')
      );
      if (
        teamPlan &&
        typeof teamPlan.price === 'number' &&
        teamPlan.price < currentPrice / tool.seats
      ) {
        const teamCost = teamPlan.price * Math.ceil(tool.seats / 3);
        const savings = currentPrice - teamCost;
        if (savings > 0) {
          recommendations.push({
            type: 'consolidate',
            currentTool: tool.tool,
            currentPlan: tool.planType,
            currentCost: currentPrice,
            recommendation: `Switch ${tool.seats} users to ${toolData.name} Team plan`,
            recommendedPlan: teamPlan.name,
            recommendedCost: teamCost,
            monthlySavings: savings,
            annualSavings: savings * 12,
            reasoning: `Team plan allows sharing across users, reducing per-user costs by ${Math.round((savings / currentPrice) * 100)}%`,
          });
        }
      }
    }

    // Recommendation 2: Downgrade if spending too much for small team
    if (tool.seats <= 2 && currentPrice > 30) {
      const basicPlan = toolData.plans.find((p) =>
        ['Plus', 'Pro', 'Claude 3 Sonnet'].includes(p.name)
      );
      if (basicPlan && typeof basicPlan.price === 'number') {
        const baseCost = basicPlan.price * tool.seats;
        const savings = currentPrice - baseCost;
        if (savings > 5) {
          recommendations.push({
            type: 'downgrade',
            currentTool: tool.tool,
            currentPlan: tool.planType,
            currentCost: currentPrice,
            recommendation: `Downgrade to ${basicPlan.name}`,
            recommendedPlan: basicPlan.name,
            recommendedCost: baseCost,
            monthlySavings: savings,
            annualSavings: savings * 12,
            reasoning: `Smaller teams rarely need enterprise features. Save ${savings.toFixed(2)}/month with ${basicPlan.name}`,
          });
        }
      }
    }

    // Recommendation 3: Consider switching tools
    const alternatives = suggestAlternatives(tool, toolData.category || '');
    recommendations.push(...alternatives);
  }

  // Calculate totals
  totalRecommendedSpend =
    totalCurrentSpend -
    recommendations.reduce((sum, r) => sum + r.monthlySavings, 0);

  const monthlySavings = Math.max(0, totalCurrentSpend - totalRecommendedSpend);
  const annualSavings = monthlySavings * 12;
  const isOptimized = monthlySavings < 50; // Less than $50/month savings means already optimized

  return {
    totalCurrentSpend,
    totalRecommendedSpend,
    totalMonthlySavings: monthlySavings,
    totalAnnualSavings: annualSavings,
    recommendations: recommendations.slice(0, 5), // Top 5 recommendations
    isOptimized,
    summary: generateSummary(
      totalCurrentSpend,
      monthlySavings,
      recommendations.length
    ),
  };
}

function suggestAlternatives(
  tool: AuditFormData,
  category: string
): Recommendation[] {
  const alternatives: Recommendation[] = [];

  // Example: If using enterprise plan, suggest cheaper alternatives
  if (
    tool.monthlySpend > 100 &&
    ['chatgpt', 'claude'].includes(tool.tool)
  ) {
    const suggestedTool = tool.tool === 'chatgpt' ? 'claude' : 'chatgpt';
    const suggestedData = PRICING_DATA[suggestedTool];
    if (suggestedData) {
      const basicPlan = suggestedData.plans[1]; // Usually a mid-tier plan
      if (basicPlan && typeof basicPlan.price === 'number') {
        const estimatedCost = basicPlan.price * tool.seats;
        const savings = Math.max(0, tool.monthlySpend - estimatedCost);

        if (savings > 20) {
          alternatives.push({
            type: 'switch_tool',
            currentTool: tool.tool,
            currentPlan: tool.planType,
            currentCost: tool.monthlySpend,
            recommendation: `Consider ${suggestedData.name} as a cheaper alternative`,
            recommendedTool: suggestedTool,
            recommendedPlan: basicPlan.name,
            recommendedCost: estimatedCost,
            monthlySavings: savings,
            annualSavings: savings * 12,
            reasoning: `${suggestedData.name} offers similar capabilities at lower cost. Test it for 2 weeks.`,
          });
        }
      }
    }
  }

  return alternatives;
}

function generateSummary(
  currentSpend: number,
  savings: number,
  recommendationCount: number
): string {
  const savingsPercent = Math.round((savings / currentSpend) * 100);

  if (savings < 50) {
    return `Your AI spending is well-optimized. Only minor adjustments could save $${savings.toFixed(2)}/month.`;
  }

  if (savingsPercent < 20) {
    return `We found ${recommendationCount} optimization opportunities. Implementing them could save $${savings.toFixed(2)}/month (${savingsPercent}%).`;
  }

  return `Significant savings opportunity found! Following ${recommendationCount} recommendations could save $${savings.toFixed(2)}/month (${savingsPercent}% reduction).`;
}
