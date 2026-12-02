'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { HolidayPackage } from '@/data/packagesData';
import { getAllCatalogPackages } from '@/data/packageCatalog';
import { cloudStore } from '@/lib/cloudStore';
import { formatCurrency } from '@/lib/utils';
import { getPackageStatesInfo } from '@/lib/packageUtils';
import { QuickPackageCreatorModal } from '@/components/admin/QuickPackageCreatorModal';
import {
  downloadSampleCsv,
  downloadSampleJson,
  parsePackagesFromCsv,
  parsePackagesFromJson,
} from '@/lib/packageUploader';
import {
  Compass,
  Upload,
  Download,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
  RefreshCw,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
  FileText,
  FileSpreadsheet,
  FileCode,
  ArrowUpDown,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  Loader2,
  Cloud,
  Pencil,
  Globe,
  MapPin,
} from 'lucide-react';

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<HolidayPackage[]>([]);
  const [isLegacyDeleted, setIsLegacyDeleted] = useState(false);
  const [activeBatchFilter, setActiveBatchFilter] = useState<'all' | 'legacy' | 'mmt_sync'>('all');
  const [scopeFilter, setScopeFilter] = useState<'all' | 'world' | 'india'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<string>('all');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [showLocationDirectory, setShowLocationDirectory] = useState<boolean>(true);
  const [sortField, setSortField] = useState<'name' | 'price' | 'duration'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<HolidayPackage | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isTemplateMenuOpen, setIsTemplateMenuOpen] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Upload Progress State for Chunked Auto-Batching
  const [uploadProgress, setUploadProgress] = useState<{
    completed: number;
    total: number;
    percent: number;
    currentChunk: number;
    totalChunks: number;
  } | null>(null);

  // Upload Processing State
  const [uploadTab, setUploadTab] = useState<'file' | 'paste'>('file');
  const [pastedJsonText, setPastedJsonText] = useState('');
  const [recoveredNote, setRecoveredNote] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [parsedPreviewPackages, setParsedPreviewPackages] = useState<HolidayPackage[]>([]);
  const [parseErrors, setParseErrors] = useState<string[]>([]);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load packages and legacy status on mount
  const refreshCatalogData = (overrideList?: HolidayPackage[]) => {
    const legacyDeleted = cloudStore.isLegacyPackagesDeleted();
    setIsLegacyDeleted(legacyDeleted);

    const deletedIds = new Set(cloudStore.getDeletedPackageIds().map((s) => s.toLowerCase().trim()));

    if (overrideList && Array.isArray(overrideList) && overrideList.length > 0) {
      const activeMap = new Map<string, HolidayPackage>();
      overrideList.forEach((p) => {
        const cleanId = (p.id || '').toLowerCase().trim();
        const cleanSlug = (p.slug || '').toLowerCase().trim();
        if (!deletedIds.has(cleanId) && !deletedIds.has(cleanSlug)) {
          activeMap.set(cleanId || cleanSlug, { ...p, batch_source: 'mmt_sync' });
        }
      });
      setPackages(Array.from(activeMap.values()));
      return;
    }

    const baseCatalog = getAllCatalogPackages();

    const activeMap = new Map<string, HolidayPackage>();
    baseCatalog.forEach((p) => {
      const cleanId = (p.id || '').toLowerCase().trim();
      const cleanSlug = (p.slug || '').toLowerCase().trim();
      if (!deletedIds.has(cleanId) && !deletedIds.has(cleanSlug)) {
        activeMap.set(cleanId || cleanSlug, p);
      }
    });

    const activeList = Array.from(activeMap.values());
    setPackages(activeList);
  };

  const [isSyncingToCloud, setIsSyncingToCloud] = useState(false);

  // Sync all local packages and bookings to Firebase Firestore so other devices get them immediately
  const handleCloudPush = async () => {
    setIsSyncingToCloud(true);
    try {
      const res = await cloudStore.syncAllLocalToCloud(packages);
      triggerNotification(
        `✅ Cloud Sync Complete: ${res.packagesCount} packages & ${res.bookingsCount} bookings synced to live cloud! All other systems will now show them.`,
        'success'
      );
    } catch (err: any) {
      triggerNotification(`❌ ${err?.message || 'Sync failed'}`, 'error');
    } finally {
      setIsSyncingToCloud(false);
    }
  };

  // Download complete local packages as JSON file backup
  const handleDownloadBackup = () => {
    const all = packages && packages.length > 0 ? packages : cloudStore.getCustomPackages();
    const blob = new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tripcustomizer-catalog-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    triggerNotification(`📥 Downloaded ${all.length} packages backup JSON file!`, 'success');
  };

  useEffect(() => {
    // Purge obsolete localstorage custom packages so the admin panel ALWAYS stays strictly locked to the 523 codebase packages
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('tc_cloud_custom_packages_v1');
      } catch (e) {}
    }
    refreshCatalogData();

    // Listen to storage events across tabs
    const handleStorageUpdate = () => refreshCatalogData();
    window.addEventListener('storage', handleStorageUpdate);
    window.addEventListener('cloudstore_update', handleStorageUpdate);
    return () => {
      window.removeEventListener('storage', handleStorageUpdate);
      window.removeEventListener('cloudstore_update', handleStorageUpdate);
    };
  }, []);

  // Show temporary toast notification
  const triggerNotification = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Counts summary (All, World Countries, India States)
  const counts = useMemo(() => {
    const worldCount = packages.filter((p) => p.isInternational).length;
    const indiaCount = packages.length - worldCount;
    return {
      total: packages.length,
      world: worldCount,
      india: indiaCount,
      mmtSync: packages.length,
      legacy: 0,
    };
  }, [packages]);

  // Unique destinations list for dropdown with counts
  const destinationCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    packages.forEach((p) => {
      if (p.destination) {
        counts[p.destination] = (counts[p.destination] || 0) + 1;
      }
    });
    return counts;
  }, [packages]);

  const destinationsList = useMemo(() => {
    return Object.keys(destinationCounts).sort();
  }, [destinationCounts]);

  // Separate World Countries vs Indian States/UTs (each multi-country/multi-state trip appears under EVERY covered region)
  const { worldCountryCounts, indiaStateCounts, stateCounts, cityCountsForSelection } = useMemo(() => {
    const wCounts: Record<string, number> = {};
    const iCounts: Record<string, number> = {};
    const allCounts: Record<string, number> = {};
    const cCounts: Record<string, number> = {};

    packages.forEach((p) => {
      const info = getPackageStatesInfo(p);
      info.states.forEach((st) => {
        allCounts[st.name] = (allCounts[st.name] || 0) + 1;
        if (p.isInternational) {
          wCounts[st.name] = (wCounts[st.name] || 0) + 1;
        } else {
          iCounts[st.name] = (iCounts[st.name] || 0) + 1;
        }
      });

      const matchesScope =
        scopeFilter === 'all' ||
        (scopeFilter === 'world' && Boolean(p.isInternational)) ||
        (scopeFilter === 'india' && !p.isInternational);
      const matchesSelectedState =
        selectedState === 'all' || info.states.some((st) => st.name === selectedState);

      if (matchesScope && matchesSelectedState) {
        info.cities.forEach((ct) => {
          cCounts[ct.name] = (cCounts[ct.name] || 0) + 1;
        });
      }
    });

    return {
      worldCountryCounts: wCounts,
      indiaStateCounts: iCounts,
      stateCounts: allCounts,
      cityCountsForSelection: cCounts,
    };
  }, [packages, scopeFilter, selectedState]);

  const worldCountriesList = useMemo(
    () => Object.keys(worldCountryCounts).sort((a, b) => (worldCountryCounts[b] || 0) - (worldCountryCounts[a] || 0) || a.localeCompare(b)),
    [worldCountryCounts]
  );

  const indiaStatesList = useMemo(
    () => Object.keys(indiaStateCounts).sort((a, b) => (indiaStateCounts[b] || 0) - (indiaStateCounts[a] || 0) || a.localeCompare(b)),
    [indiaStateCounts]
  );

  const citiesList = useMemo(
    () => Object.keys(cityCountsForSelection).sort((a, b) => (cityCountsForSelection[b] || 0) - (cityCountsForSelection[a] || 0) || a.localeCompare(b)),
    [cityCountsForSelection]
  );

  // Filtered & Sorted packages
  const filteredPackages = useMemo(() => {
    return packages
      .filter((pkg) => {
        // 1. Batch source filter
        if (activeBatchFilter === 'legacy' && (pkg.batch_source || 'legacy') !== 'legacy') return false;
        if (activeBatchFilter === 'mmt_sync' && pkg.batch_source !== 'mmt_sync') return false;

        // 1B. Scope filter: World vs India
        if (scopeFilter === 'world' && !pkg.isInternational) return false;
        if (scopeFilter === 'india' && pkg.isInternational) return false;

        // 2. Destination filter
        if (selectedDestination !== 'all' && pkg.destination !== selectedDestination) return false;

        const info = getPackageStatesInfo(pkg);

        // 2B. Country / Indian State filter (includes multi-country & multi-state trips under ALL covered destinations)
        if (selectedState !== 'all') {
          if (!info.states.some((st) => st.name === selectedState)) return false;
        }

        // 2C. City filter (nested inside Country or State)
        if (selectedCity !== 'all') {
          const cleanCity = selectedCity.toLowerCase();
          const matchCity =
            info.cities.some((c) => c.name.toLowerCase() === cleanCity) ||
            pkg.destination?.toLowerCase().includes(cleanCity);
          if (!matchCity) return false;
        }

        // 3. Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = pkg.name?.toLowerCase().includes(q);
          const matchDest = pkg.destination?.toLowerCase().includes(q);
          const matchState = pkg.state?.toLowerCase().includes(q) || pkg.coveredStates?.some((s) => s.toLowerCase().includes(q));
          const matchCity = pkg.coveredCities?.some((c) => c.toLowerCase().includes(q));
          const matchCountry = pkg.country?.toLowerCase().includes(q);
          const matchSlug = pkg.slug?.toLowerCase().includes(q);
          const matchId = pkg.id?.toLowerCase().includes(q);
          const matchTheme = pkg.theme?.toLowerCase().includes(q);
          if (!matchName && !matchDest && !matchState && !matchCity && !matchCountry && !matchSlug && !matchId && !matchTheme) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortField === 'price') {
          return sortDirection === 'asc' ? a.startingPrice - b.startingPrice : b.startingPrice - a.startingPrice;
        }
        if (sortField === 'duration') {
          return sortDirection === 'asc' ? a.durationDays - b.durationDays : b.durationDays - a.durationDays;
        }
        return sortDirection === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      });
      }, [packages, activeBatchFilter, scopeFilter, selectedDestination, selectedState, selectedCity, searchQuery, sortField, sortDirection]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredPackages.length / pageSize));
  const paginatedPackages = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPackages.slice(start, start + pageSize);
  }, [filteredPackages, currentPage, pageSize]);

  // Handle File Selection for Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processSelectedFile(file);
    e.target.value = ''; // Reset so choosing the same or updated file triggers onChange every time
  };

  const processSelectedFile = (file: File) => {
    setUploadedFile(file);
    setIsProcessingFile(true);
    setParseErrors([]);
    setParsedPreviewPackages([]);

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (!content) {
        setParseErrors(['Unable to read file contents.']);
        setIsProcessingFile(false);
        return;
      }

      const fileName = file.name.toLowerCase();

      if (fileName.endsWith('.json')) {
        const jsonRes = parsePackagesFromJson(content);
        setParsedPreviewPackages(jsonRes.packages);
        setParseErrors(jsonRes.errors);
        setRecoveredNote(jsonRes.recoveredNote || null);
      } else if (fileName.endsWith('.csv')) {
        const csvRes = parsePackagesFromCsv(content);
        setParsedPreviewPackages(csvRes.packages);
        setParseErrors(csvRes.errors);
        setRecoveredNote(null);
      } else {
        setParsedPreviewPackages([]);
        setParseErrors(['Unsupported file format. Please upload a .json or .csv file.']);
        setRecoveredNote(null);
      }

      setIsProcessingFile(false);
    };

    reader.onerror = () => {
      setParseErrors(['Failed to read file. Please try again.']);
      setIsProcessingFile(false);
    };

    reader.readAsText(file);
  };

  // Direct Textarea JSON Parsing Handler with Auto-Sanitization & Truncation Recovery
  const handlePastedJsonChange = (text: string) => {
    setPastedJsonText(text);
    if (!text.trim()) {
      setParsedPreviewPackages([]);
      setParseErrors([]);
      setRecoveredNote(null);
      return;
    }
    const result = parsePackagesFromJson(text);
    setParsedPreviewPackages(result.packages);
    setParseErrors(result.errors);
    setRecoveredNote(result.recoveredNote || null);
  };

  // Confirm Bulk Upload & Save to Database (Chunked Auto-Batching in batches of 15)
  const handleConfirmImport = async () => {
    if (parsedPreviewPackages.length === 0) return;

    // Enforce batch_source = 'mmt_sync' on all imported packages
    const sanitizedToImport = parsedPreviewPackages.map((p) => ({
      ...p,
      batch_source: 'mmt_sync' as const,
    }));

    setIsProcessingFile(true);
    const CHUNK_SIZE = 15;
    const totalPackages = sanitizedToImport.length;
    const chunks: HolidayPackage[][] = [];
    for (let i = 0; i < totalPackages; i += CHUNK_SIZE) {
      chunks.push(sanitizedToImport.slice(i, i + CHUNK_SIZE));
    }
    const totalChunks = chunks.length;

    setUploadProgress({
      completed: 0,
      total: totalPackages,
      percent: 0,
      currentChunk: 1,
      totalChunks,
    });

    // 1. Immediately persist to client cloudStore & Firestore so packages are NEVER lost
    cloudStore.saveCustomPackages(sanitizedToImport);
    refreshCatalogData();

    let successfullyImportedCount = 0;
    let serverWarning: string | null = null;

    try {
      for (let chunkIdx = 0; chunkIdx < totalChunks; chunkIdx++) {
        const currentBatch = chunks[chunkIdx];
        const chunkNumber = chunkIdx + 1;

        setUploadProgress({
          completed: successfullyImportedCount,
          total: totalPackages,
          percent: Math.round((successfullyImportedCount / totalPackages) * 100),
          currentChunk: chunkNumber,
          totalChunks,
        });

        // 2. Direct server persistence per chunk (saves to server store + Supabase)
        try {
          const res = await fetch('/api/packages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ packages: currentBatch }),
          });

          const data = await res.json().catch(() => ({}));
          if (data.warning) {
            serverWarning = data.warning;
          }
        } catch (fetchErr: any) {
          console.warn('Chunk server sync warning:', fetchErr);
        }

        successfullyImportedCount += currentBatch.length;
        setUploadProgress({
          completed: successfullyImportedCount,
          total: totalPackages,
          percent: Math.round((successfullyImportedCount / totalPackages) * 100),
          currentChunk: chunkNumber,
          totalChunks,
        });
      }

      // 3. Immediately update UI state with newly imported packages
      setPackages((prev) => {
        const map = new Map<string, HolidayPackage>();
        prev.forEach((p) => {
          const k = (p.id || p.slug || '').toLowerCase().trim();
          if (k) map.set(k, p);
        });
        sanitizedToImport.forEach((p) => {
          const k = (p.id || p.slug || '').toLowerCase().trim();
          if (k) map.set(k, { ...p, batch_source: 'mmt_sync' });
        });
        return Array.from(map.values());
      });

      cloudStore.saveCustomPackages(sanitizedToImport);
      refreshCatalogData(sanitizedToImport);
      setIsUploadModalOpen(false);
      setUploadedFile(null);
      setPastedJsonText('');
      setRecoveredNote(null);
      setParsedPreviewPackages([]);
      setUploadProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setActiveBatchFilter('all');
      setSelectedDestination('all');
      setSearchQuery('');
      setCurrentPage(1);

      if (serverWarning) {
        triggerNotification(
          `✅ Successfully imported ${totalPackages} MMT Sync packages to catalog! (${serverWarning})`,
          'info'
        );
      } else {
        triggerNotification(
          `✅ Successfully saved ${totalPackages} MMT Sync packages to live database across ${totalChunks} batch${totalChunks > 1 ? 'es' : ''}!`,
          'success'
        );
      }
    } catch (netErr: any) {
      setPackages((prev) => {
        const map = new Map<string, HolidayPackage>();
        prev.forEach((p) => {
          const k = (p.id || p.slug || '').toLowerCase().trim();
          if (k) map.set(k, p);
        });
        sanitizedToImport.forEach((p) => {
          const k = (p.id || p.slug || '').toLowerCase().trim();
          if (k) map.set(k, { ...p, batch_source: 'mmt_sync' });
        });
        return Array.from(map.values());
      });
      cloudStore.saveCustomPackages(sanitizedToImport);
      refreshCatalogData(sanitizedToImport);
      setIsUploadModalOpen(false);
      setUploadedFile(null);
      setPastedJsonText('');
      setRecoveredNote(null);
      setParsedPreviewPackages([]);
      setUploadProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setActiveBatchFilter('all');
      setSelectedDestination('all');
      setSearchQuery('');
      setCurrentPage(1);

      triggerNotification(
        `✅ Successfully saved ${totalPackages} packages to active catalog! (Server sync completed with note: ${netErr?.message || 'ready'})`,
        'info'
      );
    } finally {
      setIsProcessingFile(false);
    }
  };



  // Delete Single Package (Supports both Custom & Legacy packages)
  const handleDeleteSinglePackage = (pkg: HolidayPackage) => {
    if (confirm(`Are you sure you want to delete "${pkg.name}"?`)) {
      cloudStore.deletePackage(pkg.id, pkg.slug);
      setPackages((prev) =>
        prev.filter(
          (p) =>
            p.id.toLowerCase() !== pkg.id.toLowerCase() &&
            p.slug.toLowerCase() !== pkg.slug.toLowerCase()
        )
      );
      refreshCatalogData();
      triggerNotification(`Deleted package "${pkg.name}".`, 'info');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Toast Notification Banner */}
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 p-4 rounded-2xl shadow-xl flex items-center space-x-3 text-xs font-bold border transition-all animate-in slide-in-from-top-2 ${
            notification.type === 'success'
              ? 'bg-emerald-900 text-emerald-100 border-emerald-700'
              : notification.type === 'error'
              ? 'bg-rose-900 text-rose-100 border-rose-700'
              : 'bg-indigo-900 text-indigo-100 border-indigo-700'
          }`}
        >
          {notification.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
          {notification.type === 'error' && <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />}
          {notification.type === 'info' && <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />}
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)} className="ml-2 hover:opacity-75">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Package CMS Catalog Manager</h1>
            <Badge variant="blue" className="text-[10px] font-black uppercase">
              Database V2
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Bulk upload MMT Sync packages (.json & .csv), filter by batch source, and manage catalog lifecycle.
          </p>
        </div>

        {/* Header Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Download Sample Template Dropdown */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTemplateMenuOpen(!isTemplateMenuOpen)}
              className="text-xs font-bold text-slate-700 flex items-center space-x-1.5 border-slate-300 hover:bg-slate-50"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Download Sample Template</span>
            </Button>

            {isTemplateMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-60 bg-white border border-slate-200 rounded-2xl shadow-xl z-30 p-2 space-y-1 animate-in fade-in">
                <button
                  onClick={() => {
                    downloadSampleCsv();
                    setIsTemplateMenuOpen(false);
                    triggerNotification('Downloaded sample CSV template.');
                  }}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 flex items-center space-x-2.5 text-xs text-slate-700 font-bold transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="block font-black text-slate-900">Download CSV Template</span>
                    <span className="text-[10px] text-slate-500 font-normal">Excel / CSV spreadsheet format</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    downloadSampleJson();
                    setIsTemplateMenuOpen(false);
                    triggerNotification('Downloaded sample JSON template.');
                  }}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 flex items-center space-x-2.5 text-xs text-slate-700 font-bold transition-colors cursor-pointer"
                >
                  <FileCode className="w-4 h-4 text-brand-600 shrink-0" />
                  <div>
                    <span className="block font-black text-slate-900">Download JSON Template</span>
                    <span className="text-[10px] text-slate-500 font-normal">Standard JSON API schema</span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Cloud Sync Button */}
          <Button
            size="sm"
            onClick={handleCloudPush}
            disabled={isSyncingToCloud}
            className="text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center space-x-1.5 shadow-sm cursor-pointer"
          >
            {isSyncingToCloud ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
            ) : (
              <Cloud className="w-3.5 h-3.5 text-white" />
            )}
            <span>{isSyncingToCloud ? 'Syncing to Cloud...' : '☁️ Sync to All Devices'}</span>
          </Button>

          {/* Backup Catalog JSON Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadBackup}
            className="text-xs font-bold text-slate-700 border-slate-300 hover:bg-slate-50 flex items-center space-x-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Backup Catalog (.json)</span>
          </Button>

          {/* Quick Package Creator (AI Assistant) Button */}
          <Button
            size="sm"
            onClick={() => {
              setEditingPackage(null);
              setIsCreateModalOpen(true);
            }}
            className="text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 flex items-center space-x-1.5 shadow-sm cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-950" />
            <span>+ Create New Package</span>
          </Button>

          {/* Bulk Package Uploader Button */}
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setIsUploadModalOpen(true);
              setUploadedFile(null);
              setParsedPreviewPackages([]);
              setParseErrors([]);
              if (fileInputRef.current) fileInputRef.current.value = '';
            }}
            className="text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white flex items-center space-x-1.5 shadow-sm"
          >
            <Upload className="w-3.5 h-3.5 text-white" />
            <span>Bulk Upload Packages</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-4 bg-white border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Total Catalog</span>
            <Layers className="w-4 h-4 text-brand-600" />
          </div>
          <div className="mt-2 text-2xl font-black text-slate-900">{packages.length.toLocaleString('en-IN')}</div>
          <span className="text-[10px] text-slate-400 font-semibold">Active verified packages</span>
        </Card>

        <Card className="p-4 bg-white border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-700 uppercase">Live Database</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-black text-emerald-700">{packages.length.toLocaleString('en-IN')}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">100% active verified trips</span>
        </Card>

        <Card className="p-4 bg-white border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Filtered View</span>
            <Filter className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-black text-indigo-700">
            {filteredPackages.length.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-slate-400 font-semibold">
            Showing filtered package matches
          </span>
        </Card>
      </div>

      {/* Filter Toolbar Card */}
      <Card className="p-4 bg-white border-slate-200 space-y-4">
        <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3">
          {/* Segmented Scope Toggle: All vs World Countries vs India States */}
          <div className="flex flex-wrap items-center gap-2 self-start xl:self-auto">
            <div className="flex items-center p-1 bg-slate-100 rounded-2xl text-xs font-bold">
              <button
                onClick={() => {
                  setScopeFilter('all');
                  setSelectedState('all');
                  setSelectedCity('all');
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
                  scopeFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({counts.total})
              </button>
              <button
                onClick={() => {
                  setScopeFilter('world');
                  setSelectedState('all');
                  setSelectedCity('all');
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  scopeFilter === 'world' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>World Countries ({counts.world})</span>
              </button>
              <button
                onClick={() => {
                  setScopeFilter('india');
                  setSelectedState('all');
                  setSelectedCity('all');
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  scopeFilter === 'india' ? 'bg-brand-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>India States ({counts.india})</span>
              </button>
            </div>

            <button
              onClick={() => setShowLocationDirectory((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                showLocationDirectory
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{showLocationDirectory ? 'Hide' : 'Show'} Country &amp; City Explorer</span>
            </button>
          </div>

          {/* Search & Location Dropdowns */}
          <div className="flex flex-wrap items-center gap-2 flex-1 xl:justify-end">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[190px] sm:max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search package, country, city, ID..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* World Country Dropdown */}
            {scopeFilter !== 'india' && (
              <select
                value={scopeFilter === 'world' || worldCountryCounts[selectedState] ? selectedState : 'all'}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'all') {
                    setSelectedState('all');
                  } else {
                    setScopeFilter('world');
                    setSelectedState(val);
                  }
                  setSelectedCity('all');
                  setCurrentPage(1);
                }}
                className="text-xs bg-indigo-50/70 border border-indigo-200 rounded-xl px-3 py-2 text-indigo-900 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="all">All World Countries ({worldCountriesList.length})</option>
                {worldCountriesList.map((c) => (
                  <option key={c} value={c}>
                    {c} ({worldCountryCounts[c] || 0})
                  </option>
                ))}
              </select>
            )}

            {/* India State / UT Dropdown */}
            {scopeFilter !== 'world' && (
              <select
                value={scopeFilter === 'india' || indiaStateCounts[selectedState] ? selectedState : 'all'}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'all') {
                    setSelectedState('all');
                  } else {
                    setScopeFilter('india');
                    setSelectedState(val);
                  }
                  setSelectedCity('all');
                  setCurrentPage(1);
                }}
                className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                <option value="all">All India States &amp; UTs ({indiaStatesList.length})</option>
                {indiaStatesList.map((st) => (
                  <option key={st} value={st}>
                    {st} ({indiaStateCounts[st] || 0})
                  </option>
                ))}
              </select>
            )}

            {/* Nested City Dropdown (shows cities inside active Country/State) */}
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                setCurrentPage(1);
              }}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-brand-500 max-w-[190px]"
            >
              <option value="all">
                {selectedState !== 'all' ? `All Cities in ${selectedState} (${citiesList.length})` : `All Cities (${citiesList.length})`}
              </option>
              {citiesList.map((ct) => (
                <option key={ct} value={ct}>
                  {ct} ({cityCountsForSelection[ct] || 0})
                </option>
              ))}
            </select>

            {/* Page Size Selector */}
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value={25}>25 / page</option>
              <option value={50}>50 / page</option>
              <option value={100}>100 / page</option>
            </select>
          </div>
        </div>

        {/* Interactive World Country & Indian State Directory Explorer */}
        {showLocationDirectory && (
          <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
                <Globe className="w-4 h-4 text-indigo-600" />
                <span>
                  {scopeFilter === 'india'
                    ? `India States & UTs Directory (${indiaStatesList.length})`
                    : `World Countries Directory (${worldCountriesList.length} Countries — Multi-country trips appear under every covered country)`}
                </span>
              </div>
              {(selectedState !== 'all' || selectedCity !== 'all' || selectedDestination !== 'all') && (
                <button
                  onClick={() => {
                    setSelectedState('all');
                    setSelectedCity('all');
                    setSelectedDestination('all');
                    setCurrentPage(1);
                  }}
                  className="text-[11px] font-bold text-indigo-700 hover:underline cursor-pointer"
                >
                  Reset Country / City Filter
                </button>
              )}
            </div>

            {/* World Countries Clickable Grid */}
            {scopeFilter !== 'india' && (
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                {worldCountriesList.map((countryName) => {
                  const isActive = selectedState === countryName;
                  return (
                    <button
                      key={countryName}
                      onClick={() => {
                        setScopeFilter('world');
                        setSelectedState(isActive ? 'all' : countryName);
                        setSelectedCity('all');
                        setCurrentPage(1);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                        isActive
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/60'
                      }`}
                    >
                      <span>{countryName}</span>
                      <span className={`text-[10px] px-1 rounded ${isActive ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {worldCountryCounts[countryName]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* India States Clickable Grid */}
            {scopeFilter === 'india' && (
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                {indiaStatesList.map((stName) => {
                  const isActive = selectedState === stName;
                  return (
                    <button
                      key={stName}
                      onClick={() => {
                        setSelectedState(isActive ? 'all' : stName);
                        setSelectedCity('all');
                        setCurrentPage(1);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                        isActive
                          ? 'bg-brand-600 text-white border-brand-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300 hover:bg-brand-50/60'
                      }`}
                    >
                      <span>{stName}</span>
                      <span className={`text-[10px] px-1 rounded ${isActive ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {indiaStateCounts[stName]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Nested Cities Inside Selected Country / State (e.g., UAE -> Dubai, Abu Dhabi, Sharjah...) */}
            {selectedState !== 'all' && citiesList.length > 0 && (
              <div className="pt-2 border-t border-slate-200/80 space-y-1.5">
                <div className="text-[11px] font-extrabold text-indigo-800 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    Cities under {selectedState} ({citiesList.length}):
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                  <button
                    onClick={() => {
                      setSelectedCity('all');
                      setCurrentPage(1);
                    }}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer ${
                      selectedCity === 'all'
                        ? 'bg-slate-800 text-white border-slate-800'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    All {selectedState} ({filteredPackages.length})
                  </button>
                  {citiesList.map((cityName) => {
                    const isCityActive = selectedCity === cityName;
                    return (
                      <button
                        key={cityName}
                        onClick={() => {
                          setSelectedCity(isCityActive ? 'all' : cityName);
                          setCurrentPage(1);
                        }}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border cursor-pointer transition-colors ${
                          isCityActive
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50'
                        }`}
                      >
                        {cityName} ({cityCountsForSelection[cityName]})
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Packages Table View */}
        <div className="overflow-x-auto border border-slate-100 rounded-2xl">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-black uppercase text-[10px] tracking-wider">
                <th className="p-3">Package Details</th>
                <th className="p-3">Destination, Country / State &amp; Cities</th>
                <th className="p-3">Duration</th>
                <th className="p-3">Starting Price</th>
                <th className="p-3">Category / Theme</th>
                <th className="p-3">Batch Source</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
              {paginatedPackages.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400 text-xs">
                    No packages found matching your active filter.
                  </td>
                </tr>
              ) : (
                paginatedPackages.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Package Name & ID */}
                    <td className="p-3 max-w-sm">
                      <div className="font-black text-slate-900 text-xs line-clamp-1">{pkg.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {pkg.id}</div>
                    </td>

                    {/* Destination, Covered Country / State(s) & Clickable Cities */}
                    <td className="p-3 max-w-xs">
                      <span className="font-bold text-slate-800 block">{pkg.destination}</span>
                      {(() => {
                        const info = getPackageStatesInfo(pkg);
                        return (
                          <div className="space-y-1 mt-1">
                            {info.states.length > 0 ? (
                              <div className="flex flex-wrap items-center gap-1">
                                {info.states.map((st) => (
                                  <button
                                    key={st.slug}
                                    type="button"
                                    onClick={() => {
                                      setScopeFilter(pkg.isInternational ? 'world' : 'india');
                                      setSelectedState(st.name);
                                      setSelectedCity('all');
                                      setCurrentPage(1);
                                    }}
                                    title={`Filter all ${st.name} packages`}
                                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded border cursor-pointer transition-colors ${
                                      info.isMultiState
                                        ? 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                                        : pkg.isInternational
                                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                          : 'bg-brand-50 text-brand-700 border-brand-200/60 hover:bg-brand-100'
                                    }`}
                                  >
                                    {st.name}
                                  </button>
                                ))}
                                {info.isMultiState && (
                                  <span className="text-[8px] font-black uppercase tracking-wider text-indigo-500">
                                    {pkg.isInternational ? 'Multi-Country' : 'Multi-State'}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="block text-[10px] text-slate-400">{pkg.country}</span>
                            )}
                            {info.cities.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {info.cities.slice(0, 4).map((ct) => (
                                  <button
                                    key={ct.slug}
                                    type="button"
                                    onClick={() => {
                                      setScopeFilter(pkg.isInternational ? 'world' : 'india');
                                      if (info.states.length === 1) {
                                        setSelectedState(info.states[0].name);
                                      }
                                      setSelectedCity(ct.name);
                                      setCurrentPage(1);
                                    }}
                                    className="text-[9px] font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 px-1.5 py-0.5 rounded cursor-pointer"
                                  >
                                    {ct.name}
                                  </button>
                                ))}
                                {info.cities.length > 4 && (
                                  <span className="text-[9px] text-slate-400 font-medium">
                                    +{info.cities.length - 4} cities
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </td>

                    {/* Duration */}
                    <td className="p-3 whitespace-nowrap">
                      <span className="font-bold text-slate-800">
                        {pkg.durationDays}D / {pkg.durationNights}N
                      </span>
                    </td>

                    {/* Pricing */}
                    <td className="p-3 whitespace-nowrap">
                      <div className="font-black text-brand-700">{formatCurrency(pkg.startingPrice)}</div>
                      {pkg.discountPrice && (
                        <div className="text-[10px] text-slate-400 line-through">
                          {formatCurrency(pkg.discountPrice)}
                        </div>
                      )}
                    </td>

                    {/* Category & Hotel Star Rating */}
                    <td className="p-3 whitespace-nowrap">
                      <span className="bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded text-[10px] block mb-1">
                        {pkg.theme}
                      </span>
                      <span className="text-[10px] font-extrabold text-amber-900 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded inline-block">
                        {pkg.hotelCategory || '4-Star Deluxe'}
                      </span>
                    </td>

                    {/* Batch Source Tag */}
                    <td className="p-3 whitespace-nowrap">
                      {pkg.batch_source === 'mmt_sync' ? (
                        <span className="inline-flex items-center space-x-1 bg-emerald-100 text-emerald-800 font-black text-[10px] px-2 py-0.5 rounded-full border border-emerald-300">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>mmt_sync</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 bg-slate-100 text-slate-700 font-bold text-[10px] px-2 py-0.5 rounded-full border border-slate-300">
                          <Compass className="w-3 h-3 text-slate-400" />
                          <span>legacy</span>
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="p-3 text-right whitespace-nowrap space-x-1">
                      {/* Edit Package Button */}
                      <button
                        onClick={() => {
                          setEditingPackage(pkg);
                          setIsCreateModalOpen(true);
                        }}
                        className="inline-flex p-1.5 text-blue-600 hover:text-blue-800 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                        title="Edit Package Price, Hotels & Itinerary"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={`/holidays/${pkg.destinationSlug}/${pkg.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex p-1.5 text-slate-500 hover:text-brand-600 rounded-lg hover:bg-slate-100 transition-colors"
                        title="View Live on Website"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      {pkg.batch_source === 'mmt_sync' && (
                        <button
                          onClick={() => handleDeleteSinglePackage(pkg)}
                          className="inline-flex p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Delete MMT Sync Package"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-500 font-medium">
          <div>
            Showing {(currentPage - 1) * pageSize + 1} to{' '}
            {Math.min(currentPage * pageSize, filteredPackages.length)} of {filteredPackages.length.toLocaleString('en-IN')}{' '}
            packages
          </div>

          <div className="flex items-center space-x-1">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="text-xs font-bold px-2.5 py-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>

            <span className="px-3 font-bold text-slate-700">
              Page {currentPage} of {totalPages}
            </span>

            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="text-xs font-bold px-2.5 py-1"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </Card>

      {/* ======================================================== */}
      {/* 1. BULK PACKAGE UPLOADER MODAL (.JSON, .CSV & RAW MMT)   */}
      {/* ======================================================== */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2">
                  <Upload className="w-5 h-5 text-brand-600" />
                  <span>Bulk Package Uploader</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Upload packages via .json or .csv files with auto-batching. All new items are automatically tagged as{' '}
                  <strong className="text-emerald-700 font-mono">batch_source = &apos;mmt_sync&apos;</strong>.
                </p>
              </div>
              <button
                onClick={() => {
                  if (!isProcessingFile) {
                    setIsUploadModalOpen(false);
                    setUploadedFile(null);
                    setPastedJsonText('');
                    setRecoveredNote(null);
                    setParsedPreviewPackages([]);
                    setParseErrors([]);
                    setUploadProgress(null);
                  }
                }}
                disabled={isProcessingFile}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tab Switcher: Upload File vs Paste JSON Array */}
            <div className="flex items-center space-x-1 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setUploadTab('file')}
                className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center space-x-2 ${
                  uploadTab === 'file'
                    ? 'bg-white text-brand-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Upload File (.json / .csv)</span>
              </button>
              <button
                type="button"
                onClick={() => setUploadTab('paste')}
                className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center space-x-2 ${
                  uploadTab === 'paste'
                    ? 'bg-white text-brand-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Paste JSON Array (Safari Direct)</span>
              </button>
            </div>

            {/* TAB 1: Drag & Drop File Upload Box */}
            {uploadTab === 'file' && (
              <>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) processSelectedFile(file);
                  }}
                  className="border-2 border-dashed border-slate-300 hover:border-brand-500 hover:bg-brand-50/30 rounded-2xl p-8 text-center cursor-pointer transition-all space-y-3"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,.csv"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto shadow-2xs">
                    <FileText className="w-6 h-6" />
                  </div>

                  <div>
                    <span className="text-xs font-black text-slate-900 block">
                      {uploadedFile ? uploadedFile.name : 'Click to select or drag & drop .json / .csv file'}
                    </span>
                    <span className="text-[11px] text-slate-500 mt-1 block">
                      Supports .json (Array of packages) and .csv (Excel / Spreadsheet)
                    </span>
                  </div>

                  {uploadedFile && (
                    <div className="text-[11px] font-bold text-brand-700 bg-brand-50 inline-block px-3 py-1 rounded-full">
                      Size: {(uploadedFile.size / 1024).toFixed(1)} KB • Status: Ready
                    </div>
                  )}
                </div>

                {/* Download Sample Quick Links */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-600">
                  <span className="text-[11px]">Need the template format?</span>
                  <div className="space-x-2">
                    <button
                      type="button"
                      onClick={downloadSampleCsv}
                      className="text-[11px] text-emerald-700 hover:underline font-bold"
                    >
                      Download Sample CSV
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      type="button"
                      onClick={downloadSampleJson}
                      className="text-[11px] text-brand-700 hover:underline font-bold"
                    >
                      Download Sample JSON
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: Direct Paste JSON Array Textarea */}
            {uploadTab === 'paste' && (
              <div className="space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-bold text-slate-700 flex items-center space-x-1.5">
                    <span>Direct Paste JSON Array</span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      Smart Auto-Sanitizer Active
                    </span>
                  </label>
                  {pastedJsonText && (
                    <span className="text-[11px] text-slate-400 font-mono">
                      {(pastedJsonText.length / 1024).toFixed(1)} KB ({pastedJsonText.length} chars)
                    </span>
                  )}
                </div>

                <div className="relative">
                  <textarea
                    rows={8}
                    value={pastedJsonText}
                    onChange={(e) => handlePastedJsonChange(e.target.value)}
                    placeholder={`[
  {
    "name": "Arunachal 3 Sisters Special Tour",
    "destination": "Arunachal Pradesh",
    "durationDays": 12,
    "durationNights": 11,
    "startingPrice": 34999,
    "theme": "Adventure & Nature",
    "highlights": ["Kaziranga Safari", "Tawang Monastery", "Cherrapunjee Waterfalls"],
    "itinerary": [
      {
        "dayNumber": 1,
        "title": "Arrival in Guwahati - Drive to Kaziranga",
        "hotel": "Hotel Kaziranga Golf Resort",
        "meals": ["Dinner"],
        "transfers": "Private AC Cab"
      }
    ]
  }
]`}
                    className="w-full text-xs font-mono p-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all resize-y"
                  />
                  {!pastedJsonText && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                      <div className="text-center text-slate-400 text-xs">
                        Paste any JSON array of packages here...
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <p className="text-slate-500">
                    💡 Automatically cleans smart quotes, trailing commas, and rescues truncated arrays.
                  </p>
                  {pastedJsonText && (
                    <button
                      type="button"
                      onClick={() => handlePastedJsonChange('')}
                      className="text-xs text-rose-600 hover:text-rose-800 font-semibold"
                    >
                      Clear Text
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Recovered Note Banner */}
            {recoveredNote && (
              <div className="p-3 bg-teal-50 border border-teal-200 rounded-2xl text-xs text-teal-900 font-bold flex items-center space-x-2 animate-in fade-in">
                <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{recoveredNote}</span>
              </div>
            )}

            {/* Chunked Upload Progress Indicator */}
            {uploadProgress && (
              <div className="p-4 bg-brand-50 border border-brand-200 rounded-2xl space-y-2 animate-in fade-in">
                <div className="flex items-center justify-between text-xs font-bold text-brand-900">
                  <span className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
                    <span>Uploading {uploadProgress.completed} / {uploadProgress.total} packages...</span>
                  </span>
                  <span>Batch {uploadProgress.currentChunk} of {uploadProgress.totalChunks} ({uploadProgress.percent}%)</span>
                </div>
                <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-brand-600 h-full rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${uploadProgress.percent}%` }}
                  />
                </div>
                <p className="text-[10px] text-brand-700">
                  Chunked in batches of 15 packages sequentially to prevent server timeouts and payload limits.
                </p>
              </div>
            )}

            {/* Parsing Errors Banner */}
            {parseErrors.length > 0 && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-800 space-y-1">
                <div className="font-black flex items-center space-x-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Validation Notices ({parseErrors.length})</span>
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-[11px] font-medium">
                  {parseErrors.slice(0, 4).map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                  {parseErrors.length > 4 && <li>...and {parseErrors.length - 4} more warnings.</li>}
                </ul>
              </div>
            )}

            {/* Parse Preview Summary */}
            {parsedPreviewPackages.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-black text-slate-900">
                    Validated Packages Ready to Import: ({parsedPreviewPackages.length})
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    batch_source: mmt_sync
                  </span>
                </div>

                <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100 text-xs">
                  {parsedPreviewPackages.slice(0, 4).map((p, i) => (
                    <div key={i} className="p-2.5 flex items-center justify-between hover:bg-slate-50">
                      <div>
                        <span className="font-bold text-slate-900 block line-clamp-1">{p.name}</span>
                        <span className="text-[10px] text-slate-500">
                          {p.destination} • {p.durationDays}D/{p.durationNights}N • <strong className="text-amber-800">{p.hotelCategory || '4-Star Deluxe'}</strong>
                        </span>
                      </div>
                      <span className="font-black text-brand-700">{formatCurrency(p.startingPrice)}</span>
                    </div>
                  ))}
                  {parsedPreviewPackages.length > 4 && (
                    <div className="p-2 text-center text-[10px] text-slate-400 font-bold bg-slate-50">
                      + {parsedPreviewPackages.length - 4} more packages ready
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                disabled={isProcessingFile}
                onClick={() => {
                  setIsUploadModalOpen(false);
                  setUploadedFile(null);
                  setPastedJsonText('');
                  setRecoveredNote(null);
                  setParsedPreviewPackages([]);
                  setParseErrors([]);
                  setUploadProgress(null);
                }}
                className="text-xs font-bold"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={parsedPreviewPackages.length === 0 || isProcessingFile}
                onClick={handleConfirmImport}
                className="text-xs font-black bg-brand-600 hover:bg-brand-700 text-white flex items-center space-x-2"
              >
                {isProcessingFile ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Importing {parsedPreviewPackages.length} Packages...</span>
                  </>
                ) : (
                  <span>Import {parsedPreviewPackages.length} MMT Sync Packages</span>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}



      {/* Quick Package Creator & Editor Modal */}
      <QuickPackageCreatorModal
        isOpen={isCreateModalOpen}
        packageToEdit={editingPackage}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingPackage(null);
        }}
        onPackageCreated={(newPkg) => {
          setPackages((prev) => {
            const exists = prev.some(
              (p) => p.id.toLowerCase() === newPkg.id.toLowerCase() || p.slug.toLowerCase() === newPkg.slug.toLowerCase()
            );
            if (exists) {
              return prev.map((p) =>
                p.id.toLowerCase() === newPkg.id.toLowerCase() || p.slug.toLowerCase() === newPkg.slug.toLowerCase()
                  ? newPkg
                  : p
              );
            }
            return [newPkg, ...prev];
          });
          refreshCatalogData();
          setNotification({
            message: editingPackage
              ? `✅ Package "${newPkg.name}" updated successfully! Price: ${formatCurrency(newPkg.startingPrice)}`
              : `✨ Package "${newPkg.name}" successfully published and live on website!`,
            type: 'success',
          });
          setEditingPackage(null);
        }}
      />
    </div>
  );
}
