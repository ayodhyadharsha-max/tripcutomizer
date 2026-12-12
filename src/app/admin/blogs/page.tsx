'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Search, Globe, Trash2, RefreshCw } from 'lucide-react';

interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  excerpt?: string;
  publishDate: string;
  status: 'PUBLISHED' | 'DRAFT';
  views: number;
  readTime: string;
}

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogPostItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newCategory, setNewCategory] = useState('Destination Guide');
  const [newAuthor, setNewAuthor] = useState('Trip Customizer Editorial');
  const [newExcerpt, setNewExcerpt] = useState('');

  const loadBlogs = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/blogs', { cache: 'no-store' });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success && Array.isArray(data.blogs)) {
        setBlogs(data.blogs);
        setErrorMsg(null);
      } else {
        setErrorMsg(data.error || 'Failed to load blogs');
      }
    } catch {
      setErrorMsg('Network error loading blogs');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
    const handler = () => loadBlogs();
    window.addEventListener('admin_refresh', handler);
    return () => window.removeEventListener('admin_refresh', handler);
  }, []);

  const toggleStatus = async (blog: BlogPostItem) => {
    const nextStatus = blog.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    setBlogs((prev) => prev.map((b) => (b.id === blog.id ? { ...b, status: nextStatus } : b)));
    const res = await fetch('/api/admin/blogs', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: blog.id, status: nextStatus }),
    });
    if (!res.ok) loadBlogs();
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const res = await fetch('/api/admin/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle.trim(),
        slug: (newSlug || newTitle).trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
        category: newCategory,
        author: newAuthor,
        excerpt: newExcerpt,
        status: 'PUBLISHED',
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      setShowCreateModal(false);
      setNewTitle('');
      setNewSlug('');
      setNewExcerpt('');
      await loadBlogs();
    } else {
      setErrorMsg(data.error || 'Failed to create blog post');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this blog record?')) return;
    const res = await fetch(`/api/admin/blogs?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    }
  };

  const filtered = blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalViews = blogs.reduce((sum, b) => sum + (b.views || 0), 0);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-brand-600" />
            Travel Blog &amp; SEO Editorial CMS Pipeline
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage SEO-optimized travel guides and editorial articles persisted in Supabase.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadBlogs}
            className="px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-brand-700 shadow-md shadow-brand-500/20"
          >
            <Plus className="w-4 h-4" /> Create New Article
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
            placeholder="Search Title or Category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div className="text-xs text-slate-500 font-semibold">
          Total Views: <span className="font-black text-slate-900">{totalViews.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Article Title &amp; Slug</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Author</th>
                <th className="py-3.5 px-4">Publish Date</th>
                <th className="py-3.5 px-4">Views</th>
                <th className="py-3.5 px-4">Publish State</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 font-semibold">
                    {isLoading ? 'Loading blogs from Supabase...' : 'No blog articles found.'}
                  </td>
                </tr>
              ) : (
                filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block max-w-md line-clamp-1">{b.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">/blog/{b.slug}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-slate-100 border border-slate-200 rounded px-2 py-0.5 text-[10px] font-bold text-slate-800">
                        {b.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">{b.author}</td>
                    <td className="py-3.5 px-4 text-slate-500">{b.publishDate}</td>
                    <td className="py-3.5 px-4 font-black text-slate-900">{b.views.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => toggleStatus(b)}
                        className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full transition-colors ${
                          b.status === 'PUBLISHED'
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                        }`}
                      >
                        {b.status}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-1">
                      <a
                        href={`/blog/${b.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-slate-600 hover:text-brand-600 hover:bg-slate-100 rounded-lg inline-block transition-colors"
                        title="View Article Live"
                      >
                        <Globe className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="p-1.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Delete Article"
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

      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreateBlog} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-base text-slate-900">Create Blog CMS Entry</h3>
              <button type="button" onClick={() => setShowCreateModal(false)} className="text-slate-400 font-bold">✕</button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Article Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Best Honeymoon Places in Kerala 2027"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Slug</label>
                  <input
                    type="text"
                    placeholder="auto-generated-from-title"
                    value={newSlug}
                    onChange={(e) => setNewSlug(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Author</label>
                <input
                  type="text"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Summary / Excerpt</label>
                <textarea
                  rows={3}
                  value={newExcerpt}
                  onChange={(e) => setNewExcerpt(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg font-medium"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t">
              <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-xs font-bold bg-brand-600 text-white hover:bg-brand-700 rounded-xl">
                Publish Article
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
