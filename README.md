# AI Spend Audit Tool - SaaS Application

A modern, production-ready SaaS application that helps teams analyze their AI tool spending and identify cost-saving opportunities. Built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

### Core Features
- **Multi-Tool Analysis** - Audit spending across 8+ AI tools (ChatGPT, Claude, Cursor, GitHub Copilot, Gemini, OpenAI API, Anthropic API, Perplexity)
- **Smart Recommendations** - AI-powered suggestions to reduce costs by up to 60%
- **Detailed Insights** - Understand spending patterns with visual breakdowns
- **Interactive Forms** - React Hook Form with Zod validation for safe data handling
- **Real-time Analysis** - Get audit results in seconds
- **No Account Required** - Start auditing immediately without signup
- **Shareable Reports** - Generate unique URLs to share results with team members
- **Responsive Design** - Mobile-first approach with Tailwind CSS

### Technical Features
- Server-side rendering with Next.js 16 (App Router)
- TypeScript for type safety
- Framer Motion animations for smooth UX
- Recharts for data visualization (pie charts, bar charts)
- shadcn/ui components for consistent design
- localStorage persistence for form data
- Rate limiting support
- Email capture integration ready
- Glassmorphism design system

## Tech Stack

### Frontend
- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **API**: Next.js API Routes
- **Database**: (Supabase ready - currently using in-memory storage)
- **Authentication**: (Ready for Supabase Auth)

### Infrastructure
- **Hosting**: Vercel
- **CI/CD**: GitHub Actions (ready)
- **Monitoring**: (Sentry ready)

## Project Structure

```
app/
├── api/
│   ├── audit/route.ts          # Audit analysis API
│   ├── leads/route.ts          # Lead capture API
│   └── reports/route.ts        # Public report API
├── audit/page.tsx              # Audit form page
├── results/page.tsx            # Results dashboard page
├── report/[token]/page.tsx      # Public shareable report
├── layout.tsx                  # Root layout
├── page.tsx                    # Landing page
└── globals.css                 # Global styles with glassmorphism

components/
├── navbar.tsx                  # Navigation bar
├── footer.tsx                  # Footer
├── audit-form.tsx             # Main audit input form
├── lead-capture-form.tsx      # Email capture form
├── landing/
│   ├── hero.tsx               # Hero section
│   ├── features.tsx           # Features section
│   └── faq.tsx                # FAQ section
└── results/
    ├── summary-cards.tsx      # Summary statistics cards
    ├── recommendation-cards.tsx # Recommendation display
    ├── breakdown-chart.tsx    # Pie chart visualization
    ├── comparison-chart.tsx   # Before/after bar chart
    └── charts-section.tsx     # Chart tab container

lib/
├── constants.ts               # App constants and data
├── types.ts                   # TypeScript type definitions
├── form-schema.ts            # Zod validation schemas
├── pricing.ts                # Pricing data for all tools
├── storage.ts                # localStorage utilities
├── audit-engine.ts           # Core audit logic
├── share-utils.ts            # Sharing & export utilities
└── supabase.ts               # (Supabase client - ready)
```

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd ai-spend-audit

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:3000`

## Usage

### 1. Landing Page (`/`)
- Overview of the audit tool
- Feature highlights
- FAQ section
- CTA to start audit

### 2. Audit Form (`/audit`)
- Add multiple AI tools
- Enter current spending
- Select plan types
- Specify team information
- Form validation and error handling

### 3. Results Dashboard (`/results`)
- Summary statistics (current, optimized, savings)
- Interactive charts (spending breakdown, before/after comparison)
- Detailed recommendations with reasoning
- Email capture form
- Share and download options

### 4. Shareable Reports (`/report/[token]`)
- Public view of audit results
- Share via URL
- Download as CSV

## Key Components

### Audit Engine (`lib/audit-engine.ts`)
The core logic that analyzes spending and generates recommendations:
- Detects overspending on individual plans
- Suggests team plan consolidation
- Recommends downgrading high-cost plans
- Suggests alternative tools
- Calculates monthly and annual savings

### Forms
- **AuditForm**: Multi-step form for adding AI tools
- **LeadCaptureForm**: Email signup for detailed summary
- Both use React Hook Form + Zod for validation

### Charts
- **BreakdownChart**: Pie chart showing tool distribution
- **ComparisonChart**: Bar chart comparing current vs. optimized
- Both use Recharts for responsive visualization

## API Endpoints

### POST `/api/audit`
Submit tools for analysis
```json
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
```

### POST `/api/leads`
Capture lead information
```json
{
  "email": "user@example.com",
  "company": "TechCorp",
  "role": "cto",
  "teamSize": 5,
  "auditId": "optional-id"
}
```

### GET `/api/reports?token=xxxxx`
Fetch public report by token

## Customization

### Adding New AI Tools
Edit `lib/pricing.ts`:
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

### Customizing Recommendations
Edit `lib/audit-engine.ts` to add new recommendation logic:
```typescript
function suggestAlternatives(tool: AuditFormData): Recommendation[] {
  // Your custom logic here
}
```

### Styling
Global styles in `app/globals.css` with design tokens in Tailwind config:
- Color scheme: Dark theme with purple/blue accents
- Animation utilities: fade-in, slide-up, scale-in
- Glassmorphism effects

## Database Integration (Supabase Ready)

The app is ready to integrate with Supabase. To enable:

1. Set environment variables:
```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_key
```

2. Create tables in Supabase:
```sql
-- Audits table
CREATE TABLE audits (
  id UUID PRIMARY KEY,
  user_id UUID,
  form_data JSONB,
  analysis JSONB,
  savings_amount DECIMAL,
  created_at TIMESTAMP
);

-- Leads table
CREATE TABLE leads (
  id UUID PRIMARY KEY,
  email VARCHAR,
  company VARCHAR,
  role VARCHAR,
  team_size INT,
  audit_id UUID,
  created_at TIMESTAMP
);

-- Shared reports table
CREATE TABLE shared_reports (
  id UUID PRIMARY KEY,
  audit_id UUID,
  token VARCHAR UNIQUE,
  public_data JSONB,
  expires_at TIMESTAMP,
  created_at TIMESTAMP
);
```

3. Uncomment Supabase integration in `lib/supabase.ts`

## Performance Optimization

- Image optimization with Next.js Image
- Code splitting via dynamic imports
- Memoization of expensive calculations
- localStorage caching for form state
- CSS-in-JS optimization with Tailwind
- Production build optimization

Target Lighthouse scores:
- Performance: ≥85
- Accessibility: ≥90
- Best Practices: ≥90
- SEO: ≥90

## Testing

Run tests (when implemented):
```bash
pnpm test
```

Current test structure ready in `__tests__/`:
- `audit-engine.test.ts` - Core logic tests
- `form-validation.test.ts` - Form validation tests
- `share-utils.test.ts` - Utility function tests

## Deployment

### Vercel (Recommended)
```bash
pnpm install -g vercel
vercel
```

### Environment Variables
Set these in your hosting environment:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
NEXT_PUBLIC_SITE_URL=... # For share links
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT

## Support

For issues or questions:
- Open an issue on GitHub
- Check the FAQ section on the landing page
- Email support@aispendaudit.com

## Roadmap

### Phase 1: Foundation ✓
- Landing page
- Audit form
- Results dashboard
- Recommendation engine

### Phase 2: Enhancements (Next)
- Supabase integration
- Email summaries
- User accounts
- Saved audit history

### Phase 3: Advanced
- AI-generated insights
- Competitor benchmarking
- Integration with billing APIs
- Team collaboration features

### Phase 4: Monetization
- Freemium pricing model
- Detailed export reports
- API access
- Enterprise support

## Architecture Notes

This app follows Next.js best practices:
- Server Components for data fetching
- Client Components for interactivity
- API Routes for backend logic
- Proper error handling and loading states
- Responsive design throughout

All data is processed client-side by default (using localStorage) for privacy. Production deployment will use Supabase for data persistence while maintaining user privacy.

---

Built with ❤️ for the AI-powered era.
