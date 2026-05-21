import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for demo (replace with database in production)
const leads: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate email
    if (!body.email || !body.email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Store lead
    const lead = {
      id: Date.now().toString(),
      email: body.email,
      company: body.company || null,
      role: body.role || null,
      teamSize: body.teamSize || null,
      auditId: body.auditId || null,
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    // TODO: Send email via Resend API
    console.log('[v0] New lead captured:', lead.email);

    return NextResponse.json(
      {
        message: 'Lead saved successfully',
        leadId: lead.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error processing lead:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // For demo purposes - return count of leads
  return NextResponse.json({
    totalLeads: leads.length,
    leads: leads,
  });
}
