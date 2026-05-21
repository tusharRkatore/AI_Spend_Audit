export interface AuditFormData {
  tool: string;
  planType: string;
  monthlySpend: number;
  seats: number;
  teamSize: number;
  useCase: string;
}

export interface Recommendation {
  type: 'downgrade' | 'switch_tool' | 'consolidate';
  currentTool: string;
  currentPlan: string;
  currentCost: number;
  recommendation: string;
  recommendedTool?: string;
  recommendedPlan: string;
  recommendedCost: number;
  monthlySavings: number;
  annualSavings: number;
  reasoning: string;
}

export interface AuditResult {
  id: string;
  formData: AuditFormData[];
  totalCurrentSpend: number;
  totalRecommendedSpend: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  recommendations: Recommendation[];
  summary: string;
  createdAt: Date;
  isOptimized: boolean;
}

export interface Lead {
  email: string;
  company?: string;
  role?: string;
  teamSize?: number;
  auditId?: string;
  createdAt: Date;
}

export interface SharedReport {
  id: string;
  auditId: string;
  token: string;
  publicData: Partial<AuditResult>;
  createdAt: Date;
  expiresAt?: Date;
}

export interface ToolPlan {
  name: string;
  price: number | string;
  features?: string[];
  usersIncluded?: number;
}

export interface AITool {
  id: string;
  name: string;
  logo: string;
  plans: ToolPlan[];
  description?: string;
  category?: string;
}
