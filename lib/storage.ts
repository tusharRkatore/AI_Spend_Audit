import { AuditFormData } from './types';

const AUDIT_FORM_KEY = 'ai-spend-audit-form';
const AUDIT_RESULTS_KEY = 'ai-spend-audit-results';

export const storage = {
  // Save audit form data
  saveFormData: (data: AuditFormData[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(AUDIT_FORM_KEY, JSON.stringify(data));
    }
  },

  // Get audit form data
  getFormData: (): AuditFormData[] => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(AUDIT_FORM_KEY);
      return data ? JSON.parse(data) : [];
    }
    return [];
  },

  // Clear form data
  clearFormData: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUDIT_FORM_KEY);
    }
  },

  // Save audit results
  saveResults: (data: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(AUDIT_RESULTS_KEY, JSON.stringify(data));
    }
  },

  // Get audit results
  getResults: () => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(AUDIT_RESULTS_KEY);
      return data ? JSON.parse(data) : null;
    }
    return null;
  },

  // Clear results
  clearResults: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUDIT_RESULTS_KEY);
    }
  },
};
