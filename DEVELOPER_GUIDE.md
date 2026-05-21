# Developer Guide - AI Spend Audit Tool

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

## Project Architecture

### Directory Organization

```
src/
├── app/              # Next.js app router pages
├── components/       # React components
├── lib/             # Utilities and logic
└── public/          # Static assets
```

### Component Patterns

All components follow these patterns:

```typescript
'use client';  // Client component (for interactivity)

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function MyComponent({ prop1 }: Props) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Component content */}
    </motion.div>
  );
}
```

## Key Modules

### 1. Audit Engine (`lib/audit-engine.ts`)

The core recommendation logic. Entry point:

```typescript
import { analyzeSpending } from '@/lib/audit-engine';

const result = analyzeSpending(toolsArray);
// Returns: { recommendations, totalSavings, isOptimized, ... }
```

Key functions:
- `analyzeSpending(tools)` - Main analysis function
- `suggestAlternatives(tool)` - Recommends different tools
- `generateSummary(spend, savings)` - Creates summary text

### 2. Forms (`lib/form-schema.ts`)

Validation schemas using Zod:

```typescript
import { auditFormSchema, AuditFormInput } from '@/lib/form-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

const form = useForm<AuditFormInput>({
  resolver: zodResolver(auditFormSchema),
});
```

Available schemas:
- `auditFormSchema` - Audit tool inputs
- `leadFormSchema` - Email capture

### 3. Storage (`lib/storage.ts`)

localStorage wrapper for persistence:

```typescript
import { storage } from '@/lib/storage';

storage.saveFormData(data);
const data = storage.getFormData();
storage.clearFormData();
```

### 4. Pricing Data (`lib/pricing.ts`)

All tool pricing and plan information:

```typescript
import { PRICING_DATA, getPlanPrice, getToolPlans } from '@/lib/pricing';

const tool = PRICING_DATA['chatgpt'];
const price = getPlanPrice('chatgpt', 'Plus');
const plans = getToolPlans('chatgpt');
```

### 5. Types (`lib/types.ts`)

All TypeScript interfaces:

```typescript
import {
  AuditFormData,
  Recommendation,
  AuditResult,
  Lead,
  SharedReport,
} from '@/lib/types';
```

## Component Guide

### Form Components

#### AuditForm
```tsx
<AuditForm onComplete={(data) => console.log(data)} />
```

Props:
- `onComplete?` - Callback when audit is ready

#### LeadCaptureForm
```tsx
<LeadCaptureForm auditId="optional" onSuccess={() => {}} />
```

Props:
- `auditId?` - Link to audit
- `onSuccess?` - Callback on successful submission

### Display Components

#### SummaryCards
```tsx
<SummaryCards
  totalCurrentSpend={1000}
  totalRecommendedSpend={800}
  monthlySavings={200}
  annualSavings={2400}
/>
```

#### RecommendationCards
```tsx
<RecommendationCards
  recommendations={[
    {
      type: 'downgrade',
      currentTool: 'chatgpt',
      currentPlan: 'Plus',
      currentCost: 20,
      recommendation: 'Downgrade to Free',
      recommendedPlan: 'Free',
      recommendedCost: 0,
      monthlySavings: 20,
      annualSavings: 240,
      reasoning: 'You have only 1 user...',
    },
  ]}
/>
```

#### ChartsSection
```tsx
<ChartsSection
  toolsData={formData}
  recommendations={recommendations}
/>
```

## API Integration

### Audit API
```typescript
POST /api/audit
{
  "tools": [
    {
      "tool": "chatgpt",
      "planType": "Plus",
      "monthlySpend": 20,
      "seats": 1,
      "teamSize": 5,
      "useCase": "development"
    }
  ]
}

Response:
{
  "message": "Audit analyzed successfully",
  "auditId": "123456",
  "analysis": { /* AuditResult */ }
}
```

### Leads API
```typescript
POST /api/leads
{
  "email": "user@example.com",
  "company": "TechCorp",
  "role": "cto",
  "teamSize": 5,
  "auditId": "optional-id"
}

Response:
{
  "message": "Lead saved successfully",
  "leadId": "123456"
}
```

## Styling Guide

### Using Tailwind Classes

Prefer spacing scale:
```tsx
// Good
<div className="p-4 mb-8 mt-2">

// Avoid
<div className="p-[16px] mb-[32px] mt-[8px]">
```

### Glass Effect
```tsx
<div className="glass p-6 rounded-xl border border-white/10">
  {/* Glassmorphic container */}
</div>
```

### Gradients
```tsx
<div className="bg-gradient-to-r from-purple-500 to-blue-500">
  {/* Purple to blue gradient */}
</div>

<span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
  {/* Gradient text */}
</span>
```

### Animations
```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Animated content
</motion.div>
```

## Adding a New AI Tool

1. **Add to pricing data** (`lib/pricing.ts`):
```typescript
export const PRICING_DATA: Record<string, AITool> = {
  'new-tool': {
    id: 'new-tool',
    name: 'New Tool',
    logo: '🎯',
    category: 'Category',
    plans: [
      { name: 'Free', price: 0 },
      { name: 'Pro', price: 20 },
    ],
  },
  // ...
};
```

2. **Update constants** (`lib/constants.ts`):
```typescript
export const AI_TOOLS = [
  // ... existing tools
  {
    id: 'new-tool',
    name: 'New Tool',
    logo: '🎯',
    plans: [{ name: 'Free', price: 0 }, /* ... */],
  },
];
```

3. **Add recommendation logic** (`lib/audit-engine.ts`):
```typescript
// Add custom recommendations for new tool
if (tool.tool === 'new-tool') {
  // Your logic here
}
```

## Debugging

### Enable Debug Logs
Add console logs with `[v0]` prefix:
```typescript
console.log('[v0] Analyzing spending for', tool);
```

Check browser console in DevTools.

### Check localStorage
```javascript
// In browser console
localStorage.getItem('ai-spend-audit-form')
localStorage.getItem('ai-spend-audit-results')
```

### Network Requests
Use Network tab in DevTools to inspect API calls to `/api/audit`, `/api/leads`

## Performance Tips

1. **Use React.memo for expensive components**
```typescript
export const ExpensiveChart = React.memo(ChartComponent);
```

2. **Lazy load heavy components**
```typescript
const HeavyChart = dynamic(() => import('./heavy-chart'), {
  loading: () => <Skeleton />,
});
```

3. **Optimize re-renders**
- Use `useCallback` for functions passed as props
- Use `useMemo` for expensive calculations
- Keep state close to where it's used

4. **Image optimization**
```tsx
import Image from 'next/image';

<Image src="/image.png" alt="Description" width={400} height={300} />
```

## Common Patterns

### Form with Validation
```typescript
const form = useForm<MyInput>({
  resolver: zodResolver(mySchema),
});

const onSubmit = (data: MyInput) => {
  // Handle valid data
};

<form onSubmit={form.handleSubmit(onSubmit)}>
  {/* form fields */}
  {errors.field && <p className="text-red-400">{errors.field.message}</p>}
</form>
```

### Conditional Rendering
```tsx
{results && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    {/* Content */}
  </motion.div>
)}
```

### API Call
```typescript
const response = await fetch('/api/audit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

if (response.ok) {
  const result = await response.json();
  // Use result
} else {
  // Handle error
}
```

## Testing

Create tests in `__tests__/` directory:

```typescript
import { analyzeSpending } from '@/lib/audit-engine';

describe('Audit Engine', () => {
  it('should calculate savings correctly', () => {
    const result = analyzeSpending([{
      tool: 'chatgpt',
      planType: 'Plus',
      monthlySpend: 20,
      seats: 1,
      teamSize: 1,
      useCase: 'development',
    }]);

    expect(result.recommendations.length).toBeGreaterThan(0);
  });
});
```

Run tests:
```bash
pnpm test
```

## Common Issues

### Issue: localStorage not persisting
**Solution**: Check that your browser allows localStorage. Use devtools to verify.

### Issue: Forms not validating
**Solution**: Ensure Zod schema matches form fields. Check console for validation errors.

### Issue: Charts not rendering
**Solution**: Verify Recharts is installed and has height/width defined. Check ResponsiveContainer.

### Issue: Animations not smooth
**Solution**: Check Framer Motion is imported. Use `whileInView` for scroll animations.

## Resources

- [Next.js Docs](https://nextjs.org)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Recharts](https://recharts.org)
- [shadcn/ui](https://ui.shadcn.com)

## Getting Help

1. Check the README.md for feature documentation
2. Review existing components for patterns
3. Check browser console for errors
4. Use Network tab to debug API calls
5. Review TypeScript errors for type issues

## Code Style

- Use TypeScript for type safety
- Use functional components with hooks
- Use semantic HTML
- Add ARIA labels for accessibility
- Comment complex logic
- Use meaningful variable names
- Keep functions small and focused

Happy coding!
