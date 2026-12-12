'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Shield, Activity, RefreshCw, CheckCircle2 } from 'lucide-react';

interface AuditLogItem {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  entity: string;
  entityId: string;
  ipAddress: string;
  status: 'SUCCESS' | 'DENIED' | 'FLAGGED';
}

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<'LOGS' | 'SECURITY'>('LOGS');
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [currentAdmin, setCurrentAdmin] = useState<{ email: string; role: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadAuditLogs = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/audit-logs', { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setLogs(Array.isArray(data.logs) ? data.logs : []);
        setCurrentAdmin(data.currentAdmin || null);
        setErrorMsg(null);
      } else {
        setErrorMsg(data.error || 'Failed to load audit logs');
      }
    } catch {
      setErrorMsg('Network error loading audit logs');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAuditLogs();
    const handler = () => loadAuditLogs();
    window.addEventListener('admin_refresh', handler);
    return () => window.removeEventListener('admin_refresh', handler);
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-brand-600" />
            Security Status &amp; Real-Time Audit Logs
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Inspect live Supabase audit trail logs for logins, bookings, leads, and CMS edits.
          </p>
        </div>
        <button
          onClick={loadAuditLogs}
          className="px-3.5 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Audit Logs
        </button>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl text-xs font-bold">
          ⚠️ {errorMsg}
        </div>
      )}

      <div className="flex border-b border-slate-200 gap-6 text-xs font-bold">
        <button
          onClick={() => setActiveTab('LOGS')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'LOGS' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Activity className="w-4 h-4" /> Real-time Audit Trail Logs ({logs.length})
        </button>
        <button
          onClick={() => setActiveTab('SECURITY')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'SECURITY' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Shield className="w-4 h-4" /> Active Session &amp; Guardrails
        </button>
      </div>

      {activeTab === 'LOGS' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Timestamp</th>
                  <th className="py-3.5 px-4">Admin Account</th>
                  <th className="py-3.5 px-4">Action Performed</th>
                  <th className="py-3.5 px-4">Entity</th>
                  <th className="py-3.5 px-4">IP Address</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400 font-semibold">
                      {isLoading ? 'Loading live audit logs from Supabase...' : 'No audit events recorded yet.'}
                    </td>
                  </tr>
                ) : (
                  logs.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-4 text-slate-500 font-mono">
                        {new Date(l.timestamp).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900">{l.user}</td>
                      <td className="py-3.5 px-4 font-medium text-slate-800">{l.action}</td>
                      <td className="py-3.5 px-4">
                        <span className="bg-slate-100 border border-slate-200 rounded px-2 py-0.5 text-[10px] font-bold">
                          {l.entity}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">{l.ipAddress}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                            l.status === 'SUCCESS'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800 border border-rose-300'
                          }`}
                        >
                          {l.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'SECURITY' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-black text-slate-900 text-sm">Current Admin Session</h3>
            <div className="text-xs space-y-1.5 text-slate-700">
              <p>Email: <strong className="text-slate-900">{currentAdmin?.email || 'Authenticated Admin'}</strong></p>
              <p>Role: <strong className="text-brand-700">{currentAdmin?.role || 'SUPER_ADMIN'}</strong></p>
              <p>Token Storage: <strong className="text-emerald-700">HttpOnly HMAC-SHA256 Cookie</strong></p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-black text-slate-900 text-sm">Active Security Guardrails</h3>
            <ul className="text-xs space-y-2 text-slate-700">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Supabase RLS locked on PII tables (server-side service role only)</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Admin auth required on Packages POST/DELETE, Bookings, Leads, CMS</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Razorpay HMAC-SHA256 verification persists bookings directly to DB</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
