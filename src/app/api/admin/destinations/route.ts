import { NextResponse } from 'next/server';
import { getAdminSessionFromRequest, verifyAdminRequest } from '@/lib/security/adminAuth';
import { sanitizeInput } from '@/lib/security/sanitizer';
import { getSupabaseAdminClient } from '@/lib/supabaseServer';
import { getRequestIp, recordAuditLog } from '@/lib/security/auditLog';

export const dynamic = 'force-dynamic';

function mapDestinationRow(row: any) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    tagline: row.tagline || '',
    packagesCount: Number(row.packages_count) || 0,
    featured: Boolean(row.featured),
    seoStatus: row.seo_status || 'OPTIMIZED',
    metaTitle: row.meta_title || '',
    metaDescription: row.meta_description || '',
    canonicalUrl: row.canonical_url || `https://www.tripcustomizer.com/destinations/${row.slug}`,
    heroImage: row.hero_image || `/destinations/${row.slug}.jpg`,
    lastUpdated: row.updated_at ? String(row.updated_at).split('T')[0] : '',
  };
}

export async function GET(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .order('featured', { ascending: false })
    .order('name', { ascending: true });

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { success: true, destinations: (data || []).map(mapDestinationRow) },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const body = await req.json().catch(() => ({}));
  const name = sanitizeInput(String(body.name || '')).slice(0, 80);
  const slug = sanitizeInput(String(body.slug || name))
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  if (!name || !slug) {
    return NextResponse.json({ success: false, error: 'Name and slug are required' }, { status: 400 });
  }

  const category = body.category === 'DOMESTIC' ? 'DOMESTIC' : 'INTERNATIONAL';
  const id = sanitizeInput(String(body.id || `DEST-${Date.now().toString().slice(-5)}`)).slice(0, 40);

  const { data, error } = await supabase
    .from('destinations')
    .upsert(
      {
        id,
        slug,
        name,
        category,
        tagline: sanitizeInput(String(body.tagline || '')).slice(0, 300),
        packages_count: Math.max(0, Number(body.packagesCount) || 0),
        featured: Boolean(body.featured),
        seo_status: body.seoStatus === 'NEEDS_REVIEW' ? 'NEEDS_REVIEW' : 'OPTIMIZED',
        meta_title: sanitizeInput(String(body.metaTitle || `${name} Tour Packages 2026 | Trip Customizer`)).slice(0, 160),
        meta_description: sanitizeInput(String(body.metaDescription || body.tagline || '')).slice(0, 320),
        canonical_url: sanitizeInput(String(body.canonicalUrl || `https://www.tripcustomizer.com/destinations/${slug}`)).slice(0, 240),
        hero_image: sanitizeInput(String(body.heroImage || `/destinations/${slug}.jpg`)).slice(0, 240),
      },
      { onConflict: 'id' }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Saved destination ${name} (${slug})`,
    entity: 'destinations',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true, destination: mapDestinationRow(data) });
}

export async function PATCH(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const body = await req.json().catch(() => ({}));
  const id = sanitizeInput(String(body.id || ''));
  if (!id) {
    return NextResponse.json({ success: false, error: 'Destination id is required' }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (typeof body.featured === 'boolean') updates.featured = body.featured;
  if (typeof body.name === 'string') updates.name = sanitizeInput(body.name).slice(0, 80);
  if (typeof body.tagline === 'string') updates.tagline = sanitizeInput(body.tagline).slice(0, 300);
  if (typeof body.metaTitle === 'string') updates.meta_title = sanitizeInput(body.metaTitle).slice(0, 160);
  if (typeof body.metaDescription === 'string') updates.meta_description = sanitizeInput(body.metaDescription).slice(0, 320);
  if (typeof body.canonicalUrl === 'string') updates.canonical_url = sanitizeInput(body.canonicalUrl).slice(0, 240);
  if (body.seoStatus === 'OPTIMIZED' || body.seoStatus === 'NEEDS_REVIEW') {
    updates.seo_status = body.seoStatus;
  }

  const { data, error } = await supabase
    .from('destinations')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Updated destination ${data?.name || id}`,
    entity: 'destinations',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true, destination: mapDestinationRow(data) });
}

export async function DELETE(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Database unavailable' }, { status: 500 });
  }

  const { searchParams } = new URL(req.url);
  const id = sanitizeInput(searchParams.get('id') || '');
  if (!id) {
    return NextResponse.json({ success: false, error: 'Destination id is required' }, { status: 400 });
  }

  const { error } = await supabase.from('destinations').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Deleted destination ${id}`,
    entity: 'destinations',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true });
}
