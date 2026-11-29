import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { verifyAdminRequest } from '@/lib/security/adminAuth';
import { checkRateLimit, sanitizeInput } from '@/lib/security/sanitizer';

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
}

// In-memory cache for runtime (initialized empty, NO hardcoded customer PII)
let memoryLeads: ServerLead[] = [];

const getDataFilePath = () => {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    try {
      fs.mkdirSync(dataDir, { recursive: true });
    } catch (e) {}
  }
  return path.join(dataDir, 'leads.json');
};

const loadLeadsFromFile = (): ServerLead[] => {
  try {
    const filePath = getDataFilePath();
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      if (content.trim()) {
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed) && parsed.length > 0) {
          memoryLeads = parsed;
          return parsed;
        }
      }
    }
  } catch (e) {
    console.warn('[API Leads] File read info:', e);
  }
  return memoryLeads;
};

const saveLeadsToFile = (leads: ServerLead[]) => {
  memoryLeads = leads;
  try {
    const filePath = getDataFilePath();
    fs.writeFileSync(filePath, JSON.stringify(leads, null, 2), 'utf-8');
  } catch (e) {
    console.warn('[API Leads] File write info:', e);
  }
};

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

  const fileLeads = loadLeadsFromFile();
  const merged = fileLeads.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return NextResponse.json({ success: true, leads: merged });
}

/**
 * POST /api/leads
 * Public inquiry submission with rate limiting and input sanitization.
 */
export async function POST(req: Request) {
  try {
    // 1. IP Rate Limiting (Prevent spam lead flooding)
    const forwardedFor = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const clientIp = forwardedFor.split(',')[0].trim();
    const rateCheck = checkRateLimit(`lead_submit_${clientIp}`, 10, 60000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many inquiries submitted. Please wait a minute.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const existing = loadLeadsFromFile();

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

    const newLead: ServerLead = {
      id: body.id ? sanitizeInput(String(body.id)).slice(0, 50) : `lead-${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: safeName,
      phone: safePhone,
      email: safeEmail,
      destination: safeDestination,
      budget: safeBudget,
      travelDates: safeTravelDates,
      travelersCount,
      status: 'New',
      createdAt: new Date().toISOString(),
      source: safeSource
    };

    const updated = [newLead, ...existing.filter(l => l.id !== newLead.id)];
    saveLeadsToFile(updated);

    // Email Notification to tripcustomizer@gmail.com via Web3Forms if configured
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
    } catch (emailErr) {
      console.warn('[API Leads POST] Email alert info:', emailErr);
    }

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

  try {
    const body = await req.json();
    const { id, status } = body;
    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'id and status are required' }, { status: 400 });
    }

    const validStatuses = ['New', 'Contacted', 'Converted', 'Closed'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ success: false, error: 'Invalid status' }, { status: 400 });
    }

    const existing = loadLeadsFromFile();
    const updated = existing.map(l => (l.id === id ? { ...l, status } : l));
    saveLeadsToFile(updated);

    return NextResponse.json({ success: true, leads: updated });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
