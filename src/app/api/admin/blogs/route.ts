import { NextResponse } from 'next/server';
import { getAdminSessionFromRequest, verifyAdminRequest } from '@/lib/security/adminAuth';
import { sanitizeInput } from '@/lib/security/sanitizer';
import { getSupabaseAdminClient } from '@/lib/supabaseServer';
import { getRequestIp, recordAuditLog } from '@/lib/security/auditLog';

export const dynamic = 'force-dynamic';

function mapBlogRow(row: any) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category || 'Destination Guide',
    author: row.author || 'Trip Customizer Editorial',
    excerpt: row.excerpt || '',
    content: row.content || '',
    publishDate: row.publish_date || new Date().toISOString().split('T')[0],
    status: row.status || 'PUBLISHED',
    views: Number(row.views) || 0,
    readTime: row.read_time || '5 min',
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
    .from('blogs')
    .select('*')
    .order('publish_date', { ascending: false });

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    { success: true, blogs: (data || []).map(mapBlogRow) },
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
  const title = sanitizeInput(String(body.title || '')).slice(0, 180);
  const slug = sanitizeInput(String(body.slug || title))
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160);

  if (!title || !slug) {
    return NextResponse.json({ success: false, error: 'Title and slug are required' }, { status: 400 });
  }

  const id = sanitizeInput(String(body.id || `BLOG-${Date.now().toString().slice(-5)}`)).slice(0, 40);
  const { data, error } = await supabase
    .from('blogs')
    .upsert(
      {
        id,
        slug,
        title,
        category: sanitizeInput(String(body.category || 'Destination Guide')).slice(0, 80),
        author: sanitizeInput(String(body.author || 'Trip Customizer Editorial')).slice(0, 80),
        excerpt: sanitizeInput(String(body.excerpt || '')).slice(0, 400),
        content: sanitizeInput(String(body.content || '')).slice(0, 20000),
        publish_date: sanitizeInput(String(body.publishDate || new Date().toISOString().split('T')[0])).slice(0, 20),
        status: body.status === 'DRAFT' ? 'DRAFT' : 'PUBLISHED',
        read_time: sanitizeInput(String(body.readTime || '5 min')).slice(0, 20),
      },
      { onConflict: 'slug' }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Saved blog post "${title}"`,
    entity: 'blogs',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true, blog: mapBlogRow(data) });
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
  const status = body.status;
  if (!id || !['PUBLISHED', 'DRAFT'].includes(status)) {
    return NextResponse.json({ success: false, error: 'Valid id and status are required' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('blogs')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Set blog ${data?.title || id} status to ${status}`,
    entity: 'blogs',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true, blog: mapBlogRow(data) });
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
    return NextResponse.json({ success: false, error: 'Blog id is required' }, { status: 400 });
  }

  const { error } = await supabase.from('blogs').delete().eq('id', id);
  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const admin = getAdminSessionFromRequest(req);
  await recordAuditLog({
    actorEmail: admin?.email || 'admin',
    action: `Deleted blog ${id}`,
    entity: 'blogs',
    entityId: id,
    ipAddress: getRequestIp(req),
  });

  return NextResponse.json({ success: true });
}
