import { sendWeb3FormLead } from '@/lib/web3forms';
import { HolidayPackage } from '@/data/packagesData';

export interface PassengerDetail {
  name: string;
  age?: number | string;
  gender?: string;
  type?: string;
}

export interface CustomerBooking {
  id: string;
  referenceNo: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  packageName: string;
  destination: string;
  travelDates: string;
  travelersCount: number;
  hotelCategory?: string;
  basePrice?: number;
  gstAmount?: number;
  discountAmount?: number;
  couponApplied?: string;
  paymentMethod?: string;
  transactionId?: string;
  specialRequests?: string;
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  paymentStatus: 'Paid' | 'Partial' | 'Pending';
  createdAt: string;
  notes?: string;
  passengersList?: PassengerDetail[];
}

export interface CustomerLead {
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

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone: string;
  city?: string;
  address?: string;
  savedTravelers?: { name: string; age: number; gender: string }[];
  updatedAt: string;
}

export interface CoTraveller {
  id: string;
  name: string;
  age: number;
  gender: string;
  relation: string;
}

const STORAGE_KEYS = {
  BOOKINGS: 'tc_cloud_bookings_v1',
  LEADS: 'tc_cloud_leads_v1',
  PROFILES: 'tc_cloud_profiles_v1',
  CURRENT_USER: 'tc_cloud_current_user_v1',
  CO_TRAVELLERS: 'tc_cloud_co_travellers_v1',
  CUSTOM_PACKAGES: 'tc_cloud_custom_packages_v1',
  LEGACY_PACKAGES_DELETED: 'tc_cloud_legacy_deleted_v1',
  DELETED_PACKAGES: 'tc_cloud_deleted_packages_v1',
};

let inMemoryCustomPackages: HolidayPackage[] | null = null;

// IndexedDB Helper for Large Datasets (Bypasses 5MB browser localStorage limits)
const IDB_NAME = 'tc_travel_platform_db';
const IDB_STORE = 'keyval';
const IDB_VERSION = 1;

function openIdb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !window.indexedDB) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function idbGet<T>(key: string): Promise<T | null> {
  const db = await openIdb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function idbSet<T>(key: string, val: T): Promise<boolean> {
  const db = await openIdb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const req = store.put(val, key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

// Initial Seed Data
const DEFAULT_BOOKINGS: CustomerBooking[] = [];
const DEFAULT_LEADS: CustomerLead[] = [];

// Helper to safely access localStorage
const getStoredData = <T>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    console.error('Failed to read cloud storage key', key, e);
    return fallback;
  }
};

const setStoredData = <T>(key: string, data: T): void => {
  if (typeof window === 'undefined') return;
  try {
    const rawExisting = localStorage.getItem(key);
    const serializedNew = JSON.stringify(data);
    if (rawExisting === serializedNew) return;

    localStorage.setItem(key, serializedNew);
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new CustomEvent('cloudstore_update', { detail: { key, data } }));
  } catch (e: any) {
    if (e?.name === 'QuotaExceededError' || e?.code === 22 || e?.code === 1014) {
      console.warn('LocalStorage quota exceeded for key', key, '- clearing obsolete cache');
      try {
        localStorage.removeItem('tc_cloud_cache');
        localStorage.setItem(key, JSON.stringify(data));
      } catch (retryErr) {
        console.warn('Storage full, falling back to in-memory/server persistence');
      }
    } else {
      console.error('Failed to write cloud storage key', key, e);
    }
  }
};

// --- SYNC HELPERS (LOCAL STORAGE + SERVER API) ---

// 1. Sync Booking to Server API & Local Storage
const syncBookingToCloud = async (booking: CustomerBooking) => {
  if (typeof window === 'undefined') return;

  // Post to Next.js Server API
  try {
    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking),
    }).catch(() => {});
  } catch (e) {}
};

// 2. Sync Lead / Custom Inquiry to Server API
const syncLeadToCloud = async (lead: CustomerLead) => {
  if (typeof window === 'undefined') return;

  // Post to Server API
  try {
    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    }).catch(() => {});
  } catch (e) {}
};

// 3. Sync User Profile to Local Storage
const syncProfileToCloud = async (profile: UserProfile) => {
  if (typeof window === 'undefined') return;
  // Kept cleanly in local storage
};

// Fetch latest global bookings & leads from Supabase / Server API (Admin only)
// Fetch latest global bookings & leads from Server API (Admin only)
const syncFromCloud = async () => {
  if (typeof window === 'undefined') return;
  if (!window.location.pathname.startsWith('/admin')) return;

  try {
    const resBookings = await fetch('/api/bookings');
    if (resBookings.ok) {
      const data = await resBookings.json();
      if (data.success && Array.isArray(data.bookings) && data.bookings.length > 0) {
        const localBookings = getStoredData<CustomerBooking[]>(STORAGE_KEYS.BOOKINGS, []);
        const bookingMap = new Map<string, CustomerBooking>();
        localBookings.forEach((b) => bookingMap.set(b.id, b));
        (data.bookings as CustomerBooking[]).forEach((b) => bookingMap.set(b.id, b));

        const merged = Array.from(bookingMap.values()).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setStoredData(STORAGE_KEYS.BOOKINGS, merged);
      }
    }
  } catch (e) {}

  try {
    const resLeads = await fetch('/api/leads');
    if (resLeads.ok) {
      const data = await resLeads.json();
      if (data.success && Array.isArray(data.leads) && data.leads.length > 0) {
        const localLeads = getStoredData<CustomerLead[]>(STORAGE_KEYS.LEADS, []);
        const leadMap = new Map<string, CustomerLead>();
        localLeads.forEach((l) => leadMap.set(l.id, l));
        (data.leads as CustomerLead[]).forEach((l) => leadMap.set(l.id, l));

        const merged = Array.from(leadMap.values()).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setStoredData(STORAGE_KEYS.LEADS, merged);
      }
    }
  } catch (e) {}
};

// Initialize listeners
let isCloudListenerInitialized = false;

const initCloudListeners = () => {
  if (typeof window === 'undefined' || isCloudListenerInitialized) return;
  isCloudListenerInitialized = true;

  // Sync server bookings and leads if on admin route
  if (window.location.pathname.startsWith('/admin')) {
    syncFromCloud();
  }
};

const stripTitle = (name: string): string => {
  return name.replace(/^(Mr|Mrs|Ms|Dr|Master|Miss)\.?\s+/i, '').trim().toLowerCase();
};

export const cloudStore = {
  // --- BOOKINGS ---
  getBookings: (): CustomerBooking[] => {
    initCloudListeners();
    return getStoredData<CustomerBooking[]>(STORAGE_KEYS.BOOKINGS, DEFAULT_BOOKINGS);
  },

  saveBooking: (booking: Omit<CustomerBooking, 'id' | 'referenceNo' | 'createdAt'>): CustomerBooking => {
    const existing = cloudStore.getBookings();

    const total = booking.totalAmount || 0;
    const computedBase = booking.basePrice || Math.round(total / 1.05);
    const computedGst = booking.gstAmount || Math.round(total - computedBase);
    const hotelCat = booking.hotelCategory || '4-Star Premium Deluxe Hotel & Resort';
    const payMethod = booking.paymentMethod || 'Online PG (Cashfree / UPI)';
    const txnId = booking.transactionId || `CF_TXN_${Date.now()}`;

    const refNum = `TC-BK-${Math.floor(10000 + Math.random() * 90000)}`;
    const newBooking: CustomerBooking = {
      ...booking,
      id: `bk-${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      referenceNo: refNum,
      createdAt: new Date().toISOString(),
      hotelCategory: hotelCat,
      basePrice: computedBase,
      gstAmount: computedGst,
      paymentMethod: payMethod,
      transactionId: txnId,
    };

    const updated = [newBooking, ...existing];
    setStoredData(STORAGE_KEYS.BOOKINGS, updated);
    syncBookingToCloud(newBooking);

    // Instant Email Notification to tripcustomizer@gmail.com
    try {
      sendWeb3FormLead({
        subject: `🚨 NEW BOOKING CONFIRMED: ${refNum} - ${newBooking.customerName}`,
        name: newBooking.customerName,
        phone: newBooking.customerPhone,
        email: newBooking.customerEmail || 'Not Provided',
        destination: newBooking.destination,
        package_name: newBooking.packageName,
        total_amount: `₹${newBooking.totalAmount.toLocaleString('en-IN')}`,
        travelers_count: newBooking.travelersCount,
        travel_dates: newBooking.travelDates,
        hotel_category: newBooking.hotelCategory,
        payment_method: newBooking.paymentMethod,
        transaction_id: newBooking.transactionId,
        passengers_list: JSON.stringify(newBooking.passengersList || []),
        source: 'Website Checkout',
      });
    } catch (e) {}

    // Also auto-sync as CRM Lead so admin sees it in both /admin/bookings and /admin/leads
    try {
      const existingLeads = cloudStore.getLeads();
      const hasRecentLead = existingLeads.some(
        (l) => l.email?.toLowerCase() === booking.customerEmail?.toLowerCase() || l.phone === booking.customerPhone
      );
      if (!hasRecentLead) {
        cloudStore.saveLead({
          name: booking.customerName,
          phone: booking.customerPhone,
          email: booking.customerEmail,
          destination: `${booking.packageName} (${booking.destination})`,
          budget: `₹${booking.totalAmount.toLocaleString('en-IN')}`,
          travelersCount: booking.travelersCount,
          status: 'Converted',
          source: 'Confirmed Online Booking',
        });
      }
    } catch (e) {}

    return newBooking;
  },

  updateBookingStatus: (id: string, status: CustomerBooking['status']): void => {
    const existing = cloudStore.getBookings();
    const updated = existing.map((b) => (b.id === id ? { ...b, status } : b));
    setStoredData(STORAGE_KEYS.BOOKINGS, updated);
    const matched = updated.find((b) => b.id === id);
    if (matched) syncBookingToCloud(matched);

    try {
      fetch('/api/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      }).catch(() => {});
    } catch (e) {}
  },

  // --- LEADS / ENQUIRIES ---
  getLeads: (): CustomerLead[] => {
    initCloudListeners();
    return getStoredData<CustomerLead[]>(STORAGE_KEYS.LEADS, DEFAULT_LEADS);
  },

  saveLead: (lead: Omit<CustomerLead, 'id' | 'createdAt'>): CustomerLead => {
    const existing = cloudStore.getLeads();
    const newLead: CustomerLead = {
      ...lead,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newLead, ...existing];
    setStoredData(STORAGE_KEYS.LEADS, updated);
    syncLeadToCloud(newLead);

    // Instant Email Notification to tripcustomizer@gmail.com
    try {
      sendWeb3FormLead({
        subject: `⚡ NEW CUSTOMER ENQUIRY: ${newLead.name} - ${newLead.destination}`,
        name: newLead.name,
        phone: newLead.phone,
        email: newLead.email || 'Not Provided',
        destination: newLead.destination,
        budget: newLead.budget || 'Custom Quote Requested',
        travel_dates: newLead.travelDates || 'Flexible',
        travelers_count: newLead.travelersCount || 1,
        source: newLead.source || 'Website Form',
      });
    } catch (e) {}

    return newLead;
  },

  updateLeadStatus: (id: string, status: CustomerLead['status']): void => {
    const existing = cloudStore.getLeads();
    const updated = existing.map((l) => (l.id === id ? { ...l, status } : l));
    setStoredData(STORAGE_KEYS.LEADS, updated);
    const matched = updated.find((l) => l.id === id);
    if (matched) syncLeadToCloud(matched);

    try {
      fetch('/api/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      }).catch(() => {});
    } catch (e) {}
  },

  // --- USER PROFILES & PERSISTENT SESSION ---
  getUserProfile: (uid: string): UserProfile | null => {
    const profiles = getStoredData<Record<string, UserProfile>>(STORAGE_KEYS.PROFILES, {});
    return profiles[uid] || null;
  },

  saveUserProfile: (profile: UserProfile): void => {
    const profiles = getStoredData<Record<string, UserProfile>>(STORAGE_KEYS.PROFILES, {});
    profiles[profile.uid] = { ...profile, updatedAt: new Date().toISOString() };
    setStoredData(STORAGE_KEYS.PROFILES, profiles);
    syncProfileToCloud(profile);
  },

  getPersistedUser: (): UserProfile | null => {
    return getStoredData<UserProfile | null>(STORAGE_KEYS.CURRENT_USER, null);
  },

  findUserProfileByPhoneOrEmail: (input: string): UserProfile | null => {
    if (!input || !input.trim()) return null;
    const cleanInput = input.trim().toLowerCase();
    const normalizeDigits = (str: string) => str.replace(/\D/g, '').slice(-10);
    const isEmail = cleanInput.includes('@');
    const inputDigits = normalizeDigits(cleanInput);

    const profiles = getStoredData<Record<string, UserProfile>>(STORAGE_KEYS.PROFILES, {});
    for (const uid in profiles) {
      const p = profiles[uid];
      if (isEmail && p.email && p.email.toLowerCase() === cleanInput) {
        return p;
      }
      if (!isEmail && p.phone) {
        const pDigits = normalizeDigits(p.phone);
        if (inputDigits && pDigits && pDigits === inputDigits) {
          return p;
        }
      }
    }

    const bookings = cloudStore.getBookings();
    const booking = bookings.find((b) => {
      const bEmail = (b.customerEmail || '').toLowerCase();
      const bDigits = normalizeDigits(b.customerPhone || '');
      return (isEmail && bEmail === cleanInput) || (!isEmail && inputDigits && bDigits === inputDigits);
    });

    if (booking) {
      return {
        uid: `usr_${(booking.customerEmail || cleanInput).replace(/[^a-zA-Z0-9]/g, '_')}`,
        name: booking.customerName || 'Valued Traveler',
        email: booking.customerEmail || '',
        phone: booking.customerPhone || cleanInput,
        updatedAt: booking.createdAt,
      };
    }

    return null;
  },

  setPersistedUser: (user: UserProfile | null): void => {
    setStoredData(STORAGE_KEYS.CURRENT_USER, user);
    if (typeof document !== 'undefined') {
      if (user) {
        document.cookie = 'admin_token=active; path=/; max-age=864000; SameSite=Lax';
        document.cookie = 'tc_auth_token=active; path=/; max-age=864000; SameSite=Lax';
        document.cookie = 'tc_admin_session=active; path=/; max-age=864000; SameSite=Lax';
      } else {
        document.cookie = 'admin_token=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        document.cookie = 'tc_auth_token=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        document.cookie = 'tc_admin_session=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }
    }
  },

  // --- CO-TRAVELLERS PERSISTENT STORAGE ---
  getCoTravellers: (uid?: string, phone?: string, email?: string, name?: string): CoTraveller[] => {
    const rawList: CoTraveller[] = [];

    const keysToTry: string[] = [];
    if (uid) {
      keysToTry.push(`tc_cotravellers_${uid}`);
      keysToTry.push(`tc_cotravellers_${uid.replace(/[^a-zA-Z0-9]/g, '_')}`);
    }
    if (phone) {
      const cleanPhone = phone.replace(/\D/g, '');
      if (cleanPhone) keysToTry.push(`tc_cotravellers_${cleanPhone}`);
    }
    if (email) {
      keysToTry.push(`tc_cotravellers_${email.trim().toLowerCase()}`);
    }
    keysToTry.push(STORAGE_KEYS.CO_TRAVELLERS);

    keysToTry.forEach((k) => {
      const items = getStoredData<CoTraveller[]>(k, []);
      if (Array.isArray(items)) {
        rawList.push(...items);
      }
    });

    // AUTO-POPULATE: Extract co-travellers from past/active customer bookings
    const normalizeDigits = (str: string) => str.replace(/\D/g, '').slice(-10);
    const userEmailLower = (email || '').toLowerCase();
    const userPhoneDigits = normalizeDigits(phone || '');
    const userNameClean = (name || '').toLowerCase();

    const allBookings = getStoredData<CustomerBooking[]>(STORAGE_KEYS.BOOKINGS, []);
    const matchingBookings = allBookings.filter((b) => {
      const bEmail = (b.customerEmail || '').toLowerCase();
      const bPhoneDigits = normalizeDigits(b.customerPhone || '');
      return (
        (userEmailLower && bEmail === userEmailLower) ||
        (userPhoneDigits && bPhoneDigits && bPhoneDigits === userPhoneDigits) ||
        (userNameClean && userNameClean !== 'valued traveler' && b.customerName.toLowerCase() === userNameClean)
      );
    });

    matchingBookings.forEach((b) => {
      if (Array.isArray(b.passengersList)) {
        b.passengersList.forEach((p) => {
          if (p.name && p.name.trim()) {
            rawList.push({
              id: `cot_b_${p.name.replace(/\D/g, '') || Date.now()}`,
              name: p.name.trim(),
              age: typeof p.age === 'number' ? p.age : parseInt(String(p.age || '25'), 10) || 25,
              gender: p.gender || 'Male',
              relation: p.type || 'Co-Traveller',
            });
          }
        });
      }
    });

    const cleanList: CoTraveller[] = [];
    const seenBaseNames = new Set<string>();

    rawList.forEach((item) => {
      if (!item.name || !item.name.trim()) return;
      const baseName = stripTitle(item.name);
      if (!baseName) return;

      if (!seenBaseNames.has(baseName)) {
        seenBaseNames.add(baseName);
        cleanList.push(item);
      } else {
        const existingIdx = cleanList.findIndex((c) => stripTitle(c.name) === baseName);
        if (existingIdx !== -1 && item.name.length > cleanList[existingIdx].name.length) {
          cleanList[existingIdx] = item;
        }
      }
    });

    return cleanList;
  },

  saveCoTravellers: (list: CoTraveller[], uid?: string): void => {
    if (uid) {
      setStoredData(`tc_cotravellers_${uid}`, list);
      setStoredData(`tc_cotravellers_${uid.replace(/[^a-zA-Z0-9]/g, '_')}`, list);
    }
    setStoredData(STORAGE_KEYS.CO_TRAVELLERS, list);
  },

  syncPassengersToCoTravellers: (
    passengersList: Array<{ fullName: string; age?: string | number; gender?: string; relation?: string }>,
    uid?: string
  ): void => {
    if (!uid) return;
    const existing = cloudStore.getCoTravellers(uid);
    const updated = [...existing];

    passengersList.forEach((p) => {
      if (!p.fullName || !p.fullName.trim()) return;
      const rawName = p.fullName.trim();
      const baseName = stripTitle(rawName);

      const existingIdx = updated.findIndex((item) => stripTitle(item.name) === baseName);
      if (existingIdx !== -1) {
        if (rawName.length > updated[existingIdx].name.length) {
          updated[existingIdx].name = rawName;
        }
        if (p.age) {
          updated[existingIdx].age = typeof p.age === 'number' ? p.age : parseInt(String(p.age), 10) || 25;
        }
        if (p.gender) {
          updated[existingIdx].gender = p.gender;
        }
      } else {
        updated.push({
          id: `cot-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          name: rawName,
          age: typeof p.age === 'number' ? p.age : parseInt(String(p.age || '25'), 10) || 25,
          gender: p.gender || 'Male',
          relation: p.relation || 'Co-Traveller',
        });
      }
    });

    cloudStore.saveCoTravellers(updated, uid);
  },

  clearAllStoreData: (): void => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(STORAGE_KEYS.BOOKINGS);
        localStorage.removeItem(STORAGE_KEYS.LEADS);
        localStorage.removeItem(STORAGE_KEYS.PROFILES);
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        localStorage.removeItem(STORAGE_KEYS.CO_TRAVELLERS);
        localStorage.removeItem(STORAGE_KEYS.CUSTOM_PACKAGES);
        localStorage.removeItem(STORAGE_KEYS.LEGACY_PACKAGES_DELETED);
        window.dispatchEvent(new Event('storage'));
      } catch (e) {}
    }
  },

  getDeletedPackageIds: (): string[] => {
    return getStoredData<string[]>(STORAGE_KEYS.DELETED_PACKAGES, []);
  },

  initCustomPackagesFromIdb: async (): Promise<HolidayPackage[]> => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = await idbGet<HolidayPackage[]>(STORAGE_KEYS.CUSTOM_PACKAGES);
      if (saved && Array.isArray(saved) && saved.length > 0) {
        inMemoryCustomPackages = saved;
        return saved;
      }
    } catch {}
    return inMemoryCustomPackages || [];
  },

  getCustomPackages: (): HolidayPackage[] => {
    if (typeof window !== 'undefined') {
      initCloudListeners();
    }
    const list = (inMemoryCustomPackages && inMemoryCustomPackages.length > 0)
      ? inMemoryCustomPackages
      : getStoredData<HolidayPackage[]>(STORAGE_KEYS.CUSTOM_PACKAGES, []);
    const deleted = new Set(cloudStore.getDeletedPackageIds().map((s) => s.toLowerCase()));
    if (deleted.size === 0) return list;
    return list.filter(
      (p) => !deleted.has((p.id || '').toLowerCase()) && !deleted.has((p.slug || '').toLowerCase())
    );
  },

  syncCustomPackagesFromServer: async (): Promise<HolidayPackage[]> => {
    if (typeof window === 'undefined') return [];
    // Only execute on /admin routes to save Vercel Fast Origin bandwidth
    if (!window.location.pathname.startsWith('/admin')) {
      return cloudStore.getCustomPackages();
    }
    try {
      // 1. First retrieve any large local dataset stored in IndexedDB
      const idbList = await idbGet<HolidayPackage[]>(STORAGE_KEYS.CUSTOM_PACKAGES);
      if (idbList && Array.isArray(idbList) && idbList.length > 0) {
        inMemoryCustomPackages = idbList;
      }

      const res = await fetch('/api/packages?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.packages)) {
          const local = cloudStore.getCustomPackages();
          const map = new Map<string, HolidayPackage>();
          data.packages.forEach((p: HolidayPackage) => map.set(p.id.toLowerCase(), p));
          // Local packages with user edits or newer timestamps take precedence!
          local.forEach((lp) => {
            const serverPkg = map.get(lp.id.toLowerCase());
            if (!serverPkg || lp.user_edited || (lp.updated_at && (!serverPkg.updated_at || new Date(lp.updated_at).getTime() >= new Date(serverPkg.updated_at).getTime()))) {
              map.set(lp.id.toLowerCase(), lp);
            }
          });
          const merged = Array.from(map.values());
          inMemoryCustomPackages = merged;
          idbSet(STORAGE_KEYS.CUSTOM_PACKAGES, merged).catch(() => {});
          setStoredData(STORAGE_KEYS.CUSTOM_PACKAGES, merged);

          // Only accept server's legacy deleted if explicitly true; never overwrite local true with false
          if (data.isLegacyDeleted === true) {
            setStoredData(STORAGE_KEYS.LEGACY_PACKAGES_DELETED, true);
          }
          return merged;
        }
      }
    } catch {}
    return cloudStore.getCustomPackages();
  },

  saveCustomPackages: (newPackages: HolidayPackage[]): void => {
    // Un-delete if any re-saved
    const deletedList = cloudStore.getDeletedPackageIds();
    if (deletedList.length > 0) {
      const reSavedIds = new Set(
        newPackages.flatMap((p) => [p.id?.toLowerCase(), p.slug?.toLowerCase()].filter(Boolean) as string[])
      );
      const filteredDeleted = deletedList.filter((id) => !reSavedIds.has(id.toLowerCase()));
      if (filteredDeleted.length !== deletedList.length) {
        setStoredData(STORAGE_KEYS.DELETED_PACKAGES, filteredDeleted);
      }
    }

    const existing = cloudStore.getCustomPackages();
    const updated = [...existing];

    newPackages.forEach((pkg) => {
      const normalizedPkg: HolidayPackage = {
        ...pkg,
        batch_source: 'mmt_sync',
        updated_at: pkg.updated_at || new Date().toISOString(),
        user_edited: true,
      };

      const targetId = (normalizedPkg.id || '').toLowerCase();
      const targetSlug = (normalizedPkg.slug || '').toLowerCase();

      const existingIdx = updated.findIndex(
        (p) => (p.id || '').toLowerCase() === targetId || (p.slug || '').toLowerCase() === targetSlug
      );

      if (existingIdx !== -1) {
        updated[existingIdx] = normalizedPkg;
      } else {
        updated.push(normalizedPkg);
      }
    });

    inMemoryCustomPackages = updated;
    // Persist to IndexedDB (unlimited storage quota)
    idbSet(STORAGE_KEYS.CUSTOM_PACKAGES, updated).catch(() => {});
    setStoredData(STORAGE_KEYS.CUSTOM_PACKAGES, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('cloudstore_update'));
    }

    // Asynchronously persist to backend database and server store
    if (typeof window !== 'undefined') {
      try {
        fetch('/api/packages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ packages: newPackages }),
        }).catch(() => {});
      } catch {}
    }
  },

  setAllCustomPackages: (packages: HolidayPackage[]): void => {
    inMemoryCustomPackages = packages;
    idbSet(STORAGE_KEYS.CUSTOM_PACKAGES, packages).catch(() => {});
    setStoredData(STORAGE_KEYS.CUSTOM_PACKAGES, packages);
    if (typeof window !== 'undefined') {
      try {
        fetch('/api/packages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ packages }),
        }).catch(() => {});
      } catch {}
    }
  },

  deletePackage: (id: string, slug?: string): void => {
    const deletedList = cloudStore.getDeletedPackageIds();
    const toAdd = [id, slug].filter(Boolean) as string[];
    const newDeleted = Array.from(new Set([...deletedList, ...toAdd]));
    setStoredData(STORAGE_KEYS.DELETED_PACKAGES, newDeleted);

    const existing = cloudStore.getCustomPackages();
    const targetId = (id || '').toLowerCase();
    const targetSlug = (slug || '').toLowerCase();
    const updated = existing.filter(
      (p) =>
        (p.id || '').toLowerCase() !== targetId &&
        (!targetSlug || (p.slug || '').toLowerCase() !== targetSlug)
    );
    setStoredData(STORAGE_KEYS.CUSTOM_PACKAGES, updated);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('cloudstore_update'));
      try {
        fetch(`/api/packages?id=${encodeURIComponent(id)}${slug ? `&slug=${encodeURIComponent(slug)}` : ''}`, {
          method: 'DELETE',
        }).catch(() => {});
      } catch {}
    }
  },

  deleteCustomPackage: (id: string): void => {
    cloudStore.deletePackage(id);
  },

  isLegacyPackagesDeleted: (): boolean => {
    return true;
  },

  deleteLegacyPackages: (): void => {
    setStoredData(STORAGE_KEYS.LEGACY_PACKAGES_DELETED, true);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('cloudstore_update'));
    }
  },

  restoreLegacyPackages: (): void => {
    setStoredData(STORAGE_KEYS.LEGACY_PACKAGES_DELETED, true);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('cloudstore_update'));
    }
  },

  syncAllLocalToCloud: async (explicitPackages?: HolidayPackage[]): Promise<{ packagesCount: number; bookingsCount: number; leadsCount: number }> => {
    let pkgs = (explicitPackages && explicitPackages.length > 0) ? explicitPackages : cloudStore.getCustomPackages();
    if (!pkgs || pkgs.length === 0) {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_PACKAGES);
        if (raw) pkgs = JSON.parse(raw);
      } catch (e) {}
    }

    if (pkgs && pkgs.length > 0) {
      try {
        await fetch('/api/packages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ packages: pkgs }),
        });
      } catch (e) {}
    }

    const bookings = cloudStore.getBookings();
    const leads = cloudStore.getLeads();
    return { packagesCount: (pkgs || []).length, bookingsCount: bookings.length, leadsCount: leads.length };
  },
};

if (typeof window !== 'undefined') {
  try {
    localStorage.removeItem(STORAGE_KEYS.CO_TRAVELLERS);
  } catch (e) {}
}
