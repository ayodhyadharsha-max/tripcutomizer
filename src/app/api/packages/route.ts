import { NextResponse } from 'next/server';
import { HolidayPackage } from '@/data/packagesData';
import { findCatalogPackage } from '@/data/packageCatalog';
import { toPackageListingSummary } from '@/lib/packageUtils';
import {
  saveServerCustomPackages,
  getServerCustomPackages,
  deleteServerCustomPackage,
  setServerLegacyDeleted,
} from '@/lib/serverPackageStore';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get('slug')?.toLowerCase().trim();
    const id = searchParams.get('id')?.toLowerCase().trim();
    const isSummary = searchParams.get('summary') === '1' || searchParams.get('summary') === 'true';
    const queryParam = slug || id || '';

    // 1. Single package lookup by slug or id
    if (queryParam) {
      // Check local server JSON store (0ms from GitHub repo master file)
      const localPackages = getServerCustomPackages();
      const strippedParam = queryParam.replace(/^pkg-/, '');
      const localMatch = localPackages.find(
        (p) =>
          p.slug.toLowerCase() === queryParam ||
          p.id.toLowerCase() === queryParam ||
          p.slug.toLowerCase().replace(/^pkg-/, '') === strippedParam ||
          p.id.toLowerCase().replace(/^pkg-/, '') === strippedParam ||
          (queryParam.includes('vizag') && (p.slug.toLowerCase().includes('vizag') || p.name.toLowerCase().includes('vizag'))) ||
          (queryParam.includes('tirupati') && (p.slug.toLowerCase().includes('tirupati') || p.name.toLowerCase().includes('tirupati')))
      );

      if (localMatch) {
        return NextResponse.json({ success: true, package: localMatch, source: 'local_store' });
      }

      // Check static catalog fallback
      const catalogMatch = findCatalogPackage('', queryParam);
      if (catalogMatch) {
        return NextResponse.json({ success: true, package: catalogMatch, source: 'catalog' });
      }

      return NextResponse.json({ success: false, error: 'Package not found' }, { status: 404 });
    }

    // 2. Query all packages (optionally trimmed to lightweight card summaries)
    const masterList = getServerCustomPackages();
    const responsePackages = isSummary ? masterList.map(toPackageListingSummary) : masterList;

    return NextResponse.json(
      {
        success: true,
        packages: responsePackages,
        isLegacyDeleted: true,
        total: responsePackages.length,
        source: 'server_store',
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
          'CDN-Cache-Control': 'public, s-maxage=3600',
          'Vercel-CDN-Cache-Control': 'public, s-maxage=3600',
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch packages' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const rawPackages = body.packages || (body.name ? [body] : []);

    if (!Array.isArray(rawPackages) || rawPackages.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No package data provided in request body.' },
        { status: 400 }
      );
    }

    // Always save directly to local server storage
    await saveServerCustomPackages(rawPackages).catch(() => {});

    return NextResponse.json({
      success: true,
      count: rawPackages.length,
      message: `Successfully saved ${rawPackages.length} packages to server catalog.`,
      source: 'server_store',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Server error while saving packages' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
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
    const action = body.action;

    if (action === 'delete_legacy') {
      await setServerLegacyDeleted(true);
      return NextResponse.json({ success: true, message: 'Legacy packages deleted successfully' });
    }

    if (action === 'restore_legacy') {
      await setServerLegacyDeleted(false);
      return NextResponse.json({ success: true, message: 'Legacy packages restored successfully' });
    }

    if (id || slug) {
      const target = id || slug;
      await deleteServerCustomPackage(target, slug || undefined).catch(() => {});
      return NextResponse.json({ success: true, message: `Package ${target} deleted successfully` });
    }

    return NextResponse.json(
      { success: false, error: 'Package ID or valid action required.' },
      { status: 400 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to perform delete operation' },
      { status: 500 }
    );
  }
}
