'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Search, Plus, Edit2, Globe, CheckCircle2, Star, Trash2, RefreshCw } from 'lucide-react';

interface DestinationCMSItem {
  id: string;
  slug: string;
  name: string;
  category: 'INTERNATIONAL' | 'DOMESTIC';
  tagline: string;
  packagesCount: number;
  featured: boolean;
  seoStatus: 'OPTIMIZED' | 'NEEDS_REVIEW';
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  lastUpdated: string;
}

export default function AdminDestinationsPage() {
  const [destinations, setDestinations] = useState<DestinationCMSItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editItem, setEditItem] = useState<DestinationCMSItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Edit SEO modal fields
  const [metaTitleInput, setMetaTitleInput] = useState('');
  const [metaDescInput, setMetaDescInput] = useState('');
  const [canonicalInput, setCanonicalInput] = useState('');

  // Add modal fields
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newCategory, setNewCategory] = useState<'INTERNATIONAL' | 'DOMESTIC'>('DOMESTIC');
  const [newTagline, setNewTagline] = useState('');

  const loadDestinations = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/destinations', { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success && Array.isArray(data.destinations)) {
        setDestinations(data.destinations);
        setErrorMsg(null);
      } else {
        setErrorMsg(data.error || 'Failed to load destinations');
      }
    } catch {
      setErrorMsg('Network error loading destinations');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDestinations();
    const handler = () => loadDestinations();
    window.addEventListener('admin_refresh', handler);
    return () => window.removeEventListener('admin_refresh', handler);
  }, []);

  const toggleFeatured = async (item: DestinationCMSItem) => {
    const nextFeatured = !item.featured;
    setDestinations((prev) =>
      prev.map((d) => (d.id === item.id ? { ...d, featured: nextFeatured } : d))
    );
    const res = await fetch('/api/admin/destinations', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: item.id, featured: nextFeatured }),
    });
    if (!res.ok) loadDestinations();
  };

  const openEditSeo = (item: DestinationCMSItem) => {
    setEditItem(item);
    setMetaTitleInput(item.metaTitle || `${item.name} Tour Packages 2026 | Trip Customizer`);
    setMetaDescInput(item.metaDescription || item.tagline);
    setCanonicalInput(item.canonicalUrl || `https://www.tripcustomizer.com/destinations/${item.slug}`);
  };

  const handleSaveSeo = async () => {
    if (!editItem) return;
    const res = await fetch('/api/admin/destinations', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: editItem.id,
        metaTitle: metaTitleInput,
        metaDescription: metaDescInput,
        tagline: metaDescInput,
        canonicalUrl: canonicalInput,
        seoStatus: 'OPTIMIZED',
      }),
    });
    if (res.ok) {
      setEditItem(null);
      await loadDestinations();
    } else {
      const d = await res.json().catch(() => ({}));
      setErrorMsg(d.error || 'Failed to save SEO metadata');
    }
  };

  const handleCreateDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const res = await fetch('/api/admin/destinations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newName.trim(),
        slug: (newSlug || newName).trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
        category: newCategory,
        tagline: newTagline.trim(),
        featured: true,
      }),
    });
    if (res.ok) {
      setShowAddModal(false);
      setNewName('');
      setNewSlug('');
      setNewTagline('');
      await loadDestinations();
    } else {
      const d = await res.json().catch(() => ({}));
      setErrorMsg(d.error || 'Failed to create destination');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this destination entry?')) return;
    const res = await fetch(`/api/admin/destinations?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setDestinations((prev) => prev.filter((d) => d.id !== id));
    }
  };

  const filtered = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <MapPin className="w-6 h-6 text-brand-600" />
            Destination SEO &amp; Content Management Engine
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage master destination landing pages, schema metadata, canonical URLs, and featured hero badges in Supabase.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadDestinations}
            className="px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-brand-700 shadow-md shadow-brand-500/20"
          >
            <Plus className="w-4 h-4" /> Add Destination Page
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl text-xs font-bold">
          ⚠️ {errorMsg}
        </div>
      )}

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search Destination Name or Slug..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-semibold">
          Active SEO Pages: <span className="font-black text-slate-900">{destinations.length}</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Destination Name &amp; Slug</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Tagline Summary</th>
                <th className="py-3.5 px-4">Featured Hero</th>
                <th className="py-3.5 px-4">SEO Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 font-semibold">
                    {isLoading ? 'Loading destinations from Supabase...' : 'No destinations found.'}
                  </td>
                </tr>
              ) : (
                filtered.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-extrabold text-slate-900 block text-sm">{d.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">/destinations/{d.slug}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-slate-100 border border-slate-200 rounded px-2 py-0.5 text-[10px] font-bold text-slate-800">
                        {d.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs text-slate-600 font-medium line-clamp-1">
                      {d.tagline}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => toggleFeatured(d)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 transition-colors ${
                          d.featured
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        <Star className={`w-3 h-3 ${d.featured ? 'fill-amber-500 text-amber-500' : ''}`} />
                        {d.featured ? 'Featured' : 'Standard'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          d.seoStatus === 'OPTIMIZED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" /> {d.seoStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <a
                        href={`/destinations/${d.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-slate-600 hover:text-brand-600 hover:bg-slate-100 rounded-lg inline-block transition-colors"
                        title="Preview Page"
                      >
                        <Globe className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => openEditSeo(d)}
                        className="p-1.5 text-slate-600 hover:text-emerald-600 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Edit SEO Meta"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(d.id)}
                        className="p-1.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Delete Destination"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Destination Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateDestination} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-base text-slate-900">Add Destination CMS Entry</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-slate-400 font-bold">✕</button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Destination Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Rajasthan"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">URL Slug</label>
                  <input
                    type="text"
                    placeholder="e.g. rajasthan"
                    value={newSlug}
                    onChange={(e) => setNewSlug(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                  >
                    <option value="DOMESTIC">DOMESTIC</option>
                    <option value="INTERNATIONAL">INTERNATIONAL</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Tagline / Meta Description</label>
                <textarea
                  rows={3}
                  value={newTagline}
                  onChange={(e) => setNewTagline(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t">
              <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-xs font-bold bg-brand-600 text-white hover:bg-brand-700 rounded-xl">
                Save Destination
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit SEO Modal */}
      {editItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">SEO &amp; Metadata CMS Editor</h3>
                <p className="text-xs text-slate-500">Destination: {editItem.name}</p>
              </div>
              <button onClick={() => setEditItem(null)} className="text-slate-400 font-bold text-lg">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Meta Title Tag</label>
                <input
                  type="text"
                  value={metaTitleInput}
                  onChange={(e) => setMetaTitleInput(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Meta Description</label>
                <textarea
                  rows={3}
                  value={metaDescInput}
                  onChange={(e) => setMetaDescInput(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Canonical URL</label>
                <input
                  type="text"
                  value={canonicalInput}
                  onChange={(e) => setCanonicalInput(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg font-mono text-[11px]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t">
              <button onClick={() => setEditItem(null)} className="px-4 py-2 text-slate-600 font-bold text-xs hover:bg-slate-100 rounded-xl">
                Cancel
              </button>
              <button
                onClick={handleSaveSeo}
                className="px-4 py-2 bg-brand-600 text-white font-bold text-xs hover:bg-brand-700 rounded-xl"
              >
                Save SEO Metadata
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
