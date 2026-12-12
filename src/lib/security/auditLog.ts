import { getSupabaseAdminClient } from '@/lib/supabaseServer';

export interface AuditLogInput {
  actorEmail: string;
  action: string;
  entity: string;
  entityId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  status?: 'SUCCESS' | 'DENIED' | 'FLAGGED';
}

export function getRequestIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for') || '';
  return forwarded.split(',')[0].trim() || '127.0.0.1';
}

export async function recordAuditLog(entry: AuditLogInput): Promise<void> {
  try {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return;

    const id = `LOG-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    await supabase.from('audit_logs').insert({
      id,
      actor_email: entry.actorEmail,
      action: entry.action,
      entity: entry.entity,
      entity_id: entry.entityId || null,
      details: entry.details || {},
      ip_address: entry.ipAddress || null,
      status: entry.status || 'SUCCESS',
    });
  } catch (err) {
    console.warn('[AuditLog] Failed to record audit entry:', err);
  }
}
