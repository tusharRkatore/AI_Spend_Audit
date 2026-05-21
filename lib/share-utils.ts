import { SITE_URL } from './constants';

/**
 * Generate a unique token for sharing audit results
 */
export function generateShareToken(): string {
  return Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);
}

/**
 * Get the public share URL for an audit
 */
export function getShareUrl(token: string): string {
  return `${SITE_URL}/report/${token}`;
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    return false;
  }
}

/**
 * Get data suitable for public sharing (removes sensitive info)
 */
export function getPublicAuditData(auditData: any) {
  // Remove email, personal data, etc.
  const { recommendations, totalMonthlySavings, totalAnnualSavings, ...publicData } =
    auditData;

  return {
    ...publicData,
    // Only include key recommendations
    recommendations: recommendations?.slice(0, 3) || [],
    sharingMessage:
      'This is a shared audit report showing AI spending recommendations',
  };
}

/**
 * Generate a downloadable CSV of audit results
 */
export function generateAuditCSV(
  auditData: any,
  toolsData: any[]
): string {
  let csv = 'AI Spend Audit Report\n\n';
  csv += 'Summary\n';
  csv += `Total Current Spend,${auditData.totalCurrentSpend}\n`;
  csv += `Total Recommended Spend,${auditData.totalRecommendedSpend}\n`;
  csv += `Monthly Savings,${auditData.totalMonthlySavings}\n`;
  csv += `Annual Savings,${auditData.totalAnnualSavings}\n\n`;

  csv += 'Tools\n';
  csv += 'Tool,Plan Type,Monthly Spend,Team Size,Seats\n';
  toolsData.forEach((tool) => {
    csv += `${tool.tool},${tool.planType},${tool.monthlySpend},${tool.teamSize},${tool.seats}\n`;
  });

  csv += '\nRecommendations\n';
  csv += 'Type,Current Tool,Current Cost,Recommendation,Recommended Cost,Monthly Savings,Annual Savings\n';
  auditData.recommendations?.forEach((rec: any) => {
    csv += `${rec.type},${rec.currentTool},${rec.currentCost},${rec.recommendation},${rec.recommendedCost},${rec.monthlySavings},${rec.annualSavings}\n`;
  });

  return csv;
}

/**
 * Download CSV file
 */
export function downloadCSV(csv: string, filename: string = 'audit-report.csv') {
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}
