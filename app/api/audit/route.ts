import { NextRequest, NextResponse } from 'next/server';
import { analyzeSpending } from '@/lib/audit-engine';

// In-memory storage for demo (replace with database in production)
const audits: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.tools || !Array.isArray(body.tools) || body.tools.length === 0) {
      return NextResponse.json(
        { error: 'Invalid tools data' },
        { status: 400 }
      );
    }

    // Analyze spending
    const analysis = analyzeSpending(body.tools);

    // Store audit
    const audit = {
      id: Date.now().toString(),
      tools: body.tools,
      analysis,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
    };

    audits.push(audit);

    console.log('[v0] Audit created:', audit.id);

    return NextResponse.json(
      {
        message: 'Audit analyzed successfully',
        auditId: audit.id,
        analysis,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error processing audit:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const auditId = request.nextUrl.searchParams.get('id');

  if (auditId) {
    const audit = audits.find((a) => a.id === auditId);
    if (!audit) {
      return NextResponse.json(
        { error: 'Audit not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(audit);
  }

  return NextResponse.json({
    totalAudits: audits.length,
    audits,
  });
}
