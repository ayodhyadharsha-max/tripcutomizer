import { NextResponse } from 'next/server';
import { getAdminSessionFromRequest, verifyAdminRequest } from '@/lib/security/adminAuth';
import { checkRateLimit, sanitizeInput } from '@/lib/security/sanitizer';
import { getSupabaseAdminClient, withTimeout } from '@/lib/supabaseServer';
import { getRequestIp, recordAuditLog } from '@/lib/security/auditLog';

export const dynamic = 'force-dynamic';

export interface ServerLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  destination: string;
  budget?: string;
  travelDates?: string;
  travelersCount?: number;
  status: 'New' | 'Contacted' | 'Converted' | 'Closed';
  createdAt: string;
  source?: string;
  notes?: string;
}

function mapLeadRow(row: any): ServerLead {
  return {
    id: row.id,
    name: row.name || 'Valued Client',
    phone: row.phone || '',
    email: row.email || '',
    destination: row.destination || 'Selected Destination',
    budget: row.budget || '',
    travelDates: row.travel_dates || '',
    travelersCount: Number(row.travelers_count) || 1,
    status: row.status || 'New',
    createdAt: row.created_at || new Date().toISOString(),
    source: row.source || 'Website',
    notes: row.notes || '',
  };
}

/**
 * GET /api/leads
 * Secured: Requires valid Admin authentication session.
 */
export async function GET(req: Request) {
  const isAdmin = verifyAdminRequest(req);
  if (!isAdmin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized: Admin authentication required to access leads data' },
      { status: 401 }
    );
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: 'Database configuration missing (SUPABASE_SERVICE_ROLE_KEY).' },
      { status: 500 }
    );
  }

  const { data, error } = await withTimeout(
    supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500),
    10000
  );

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { success: true, leads: (data || []).map(mapLeadRow) },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

/**
 * POST /api/leads
 * Public inquiry submission with rate limiting and input sanitization.
 */
export async function POST(req: Request) {
  try {
    const clientIp = getRequestIp(req);
    const rateCheck = checkRateLimit(`lead_submit_${clientIp}`, 10, 60000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many inquiries submitted. Please wait a minute.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const safeName = sanitizeInput(String(body.name || 'Valued Client')).slice(0, 100);
    const safePhone = sanitizeInput(String(body.phone || '')).replace(/[^0-9+\s-]/g, '').slice(0, 20);
    const safeEmail = sanitizeInput(String(body.email || '')).slice(0, 100);
    const safeDestination = sanitizeInput(String(body.destination || 'Selected Destination')).slice(0, 150);
    const safeBudget = sanitizeInput(String(body.budget || '')).slice(0, 60);
    const safeTravelDates = sanitizeInput(String(body.travelDates || '')).slice(0, 80);
    const safeSource = sanitizeInput(String(body.source || 'Website Lead Form')).slice(0, 60);
    const travelersCount = Math.min(Math.max(Number(body.travelersCount) || 1, 1), 50);

    if (!safePhone && !safeEmail) {
      return NextResponse.json(
        { success: false, error: 'Phone or email is required' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { success: false, error: 'Database service unavailable on server.' },
        { status: 503 }
      );
    }

    const leadId = body.id
      ? sanitizeInput(String(body.id)).slice(0, 50)
      : `lead-${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    const validStatuses = ['New', 'Contacted', 'Converted', 'Closed'];
    const leadStatus = validStatuses.includes(body.status) ? body.status : 'New';

    const { data: savedRow, error } = await withTimeout(
      supabase
        .from('leads')
        .upsert(
          {
            id: leadId,
            name: safeName,
            phone: safePhone || 'Not Provided',
            email: safeEmail || null,
            destination: safeDestination,
            budget: safeBudget || null,
            travel_dates: safeTravelDates || null,
            travelers_count: travelersCount,
            status: leadStatus,
            source: safeSource,
          },
          { onConflict: 'id' }
        )
        .select()
        .single(),
      10000
    );

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const newLead = mapLeadRow(savedRow);

    try {
      const apiKey =
        process.env.WEB3FORMS_ACCESS_KEY ||
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
        '';
      if (apiKey) {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: apiKey,
            subject: `⚡ INSTANT CUSTOMER TRIP ENQUIRY: ${newLead.name} - ${newLead.destination}`,
            from_name: 'Trip Customizer Platform Alert',
            to_email: 'tripcustomizer@gmail.com',
            customer_name: newLead.name,
            phone_number: newLead.phone,
            email_address: newLead.email || 'Not Provided',
            destination: newLead.destination,
            budget: newLead.budget || 'Custom Quote Requested',
            travel_dates: newLead.travelDates || 'Flexible',
            travelers_count: newLead.travelersCount || 1,
            lead_source: newLead.source || 'Website Lead Form',
            submitted_at: newLead.createdAt,
          }),
        });
      }
    } catch {}

    return NextResponse.json({ success: true, lead: newLead });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}

/**
 * PATCH /api/leads
 * Secured: Requires Admin authentication to update lead status.
 */
export async function PATCH(req: Request) {
  const isAdmin = verifyAdminRequest(req);
  if (!isAdmin) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized: Admin authentication required to update lead' },
      { status: 401 }
    );
  }

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: 'Database service unavailable on server.' },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { id, status, notes } = body;
    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'id and status are required' }, { status: 400 });
    }

    const validStatuses = ['New', 'Contacted', 'Converted', 'Closed'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ success: false, error: 'Invalid status' }, { status: 400 });
    }

    const patchData: Record<string, unknown> = { status };
    if (typeof notes === 'string') {
      patchData.notes = sanitizeInput(notes).slice(0, 500);
    }

    const { data: updatedRow, error } = await withTimeout(
      supabase.from('leads').update(patchData).eq('id', id).select().single(),
      10000
    );

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const admin = getAdminSessionFromRequest(req);
    await recordAuditLog({
      actorEmail: admin?.email || 'admin',
      action: `Updated lead ${updatedRow?.name || id} to ${status}`,
      entity: 'leads',
      entityId: id,
      ipAddress: getRequestIp(req),
    });

    return NextResponse.json(
      { success: true, lead: mapLeadRow(updatedRow) },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
