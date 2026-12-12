import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { findCatalogPackage } from '@/data/packageCatalog';
import { toPackageListingSummary } from '@/lib/packageUtils';
import { getAdminSessionFromRequest, verifyAdminRequest } from '@/lib/security/adminAuth';
import { getRequestIp, recordAuditLog } from '@/lib/security/auditLog';
import {
  fetchAllPackagesFromSupabase,
  fetchPackageBySlugOrIdFromSupabase,
  softDeletePackageInSupabase,
  upsertPackagesToSupabase,
} from '@/lib/serverPackageStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function revalidateCatalogRoutes() {
  try {
    revalidatePath('/holidays', 'layout');
    revalidatePath('/packages', 'layout');
    revalidatePath('/honeymoon', 'layout');
    revalidatePath('/sitemap.xml');
  } catch {}
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get('slug')?.toLowerCase().trim();
    const id = searchParams.get('id')?.toLowerCase().trim();
    const isSummary = searchParams.get('summary') === '1' || searchParams.get('summary') === 'true';
    const isFresh = searchParams.get('fresh') === '1' || verifyAdminRequest(req);
    const queryParam = slug || id || '';

    // 1. Single package lookup by slug or id
    if (queryParam) {
      const dbOrServerPkg = await fetchPackageBySlugOrIdFromSupabase(queryParam);
      if (dbOrServerPkg) {
        return NextResponse.json(
          { success: true, package: dbOrServerPkg, source: 'supabase' },
          { headers: { 'Cache-Control': 'no-store' } }
        );
      }

      const catalogMatch = findCatalogPackage('', queryParam);
      if (catalogMatch) {
        return NextResponse.json(
          { success: true, package: catalogMatch, source: 'catalog_fallback' },
          { headers: { 'Cache-Control': 'no-store' } }
        );
      }

      return NextResponse.json({ success: false, error: 'Package not found' }, { status: 404 });
    }

    // 2. Query all packages
    const { packages: masterList, source, dbRowCount } = await fetchAllPackagesFromSupabase();
    const responsePackages = isSummary ? masterList.map(toPackageListingSummary) : masterList;

    const headers: Record<string, string> = isFresh
      ? { 'Cache-Control': 'no-store, no-cache, must-revalidate' }
      : {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
          'Vercel-CDN-Cache-Control': 'public, s-maxage=60',
        };

    return NextResponse.json(
      {
        success: true,
        packages: responsePackages,
        isLegacyDeleted: true,
        total: responsePackages.length,
        dbRowCount,
        source,
      },
      { headers }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch packages' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized: Admin authentication required to modify packages' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const rawPackages = body.packages || (body.name ? [body] : []);

    if (!Array.isArray(rawPackages) || rawPackages.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No package data provided in request body.' },
        { status: 400 }
      );
    }

    const result = await upsertPackagesToSupabase(rawPackages, { userEdited: true });
    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to save packages to Supabase' },
        { status: 500 }
      );
    }

    const admin = getAdminSessionFromRequest(req);
    await recordAuditLog({
      actorEmail: admin?.email || 'admin',
      action: `Upserted ${result.count} package(s)`,
      entity: 'packages',
      entityId: rawPackages.length === 1 ? rawPackages[0]?.id : undefined,
      ipAddress: getRequestIp(req),
    });

    revalidateCatalogRoutes();

    return NextResponse.json(
      {
        success: true,
        count: result.count,
        message: `Successfully saved ${result.count} package(s) to Supabase.`,
        source: 'supabase',
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Server error while saving packages' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized: Admin authentication required to delete packages' },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const queryId = searchParams.get('id')?.trim();
    const querySlug = searchParams.get('slug')?.trim();

    let body: any = {};
    try {
      body = await req.json();
    } catch {}

    const id = (body.id || queryId || '').trim();
    const slug = (body.slug || querySlug || '').trim();

    if (!id && !slug) {
      return NextResponse.json(
        { success: false, error: 'Package ID or slug is required.' },
        { status: 400 }
      );
    }

    const result = await softDeletePackageInSupabase(id || undefined, slug || undefined);
    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to delete package from Supabase' },
        { status: 500 }
      );
    }

    const admin = getAdminSessionFromRequest(req);
    await recordAuditLog({
      actorEmail: admin?.email || 'admin',
      action: `Deleted package ${id || slug}`,
      entity: 'packages',
      entityId: id || slug,
      ipAddress: getRequestIp(req),
    });

    revalidateCatalogRoutes();

    return NextResponse.json(
      { success: true, message: `Package ${id || slug} deleted successfully` },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to perform delete operation' },
      { status: 500 }
    );
  }
}
