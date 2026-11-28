import { db } from '@/lib/firebase';
import { collection, doc, setDoc, onSnapshot, deleteDoc } from 'firebase/firestore';
import { supabase } from '@/lib/supabase';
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
  } catch (e) {
    console.error('Failed to write cloud storage key', key, e);
  }
};

// --- SYNC HELPERS (SUPABASE + FIRESTORE + SERVER API) ---

// 1. Sync Booking to Supabase PostgreSQL & Firestore DB
const syncBookingToCloud = async (booking: CustomerBooking) => {
  if (typeof window === 'undefined') return;

  // A. Sync to Supabase PostgreSQL Table
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      await supabase.from('bookings').upsert({
        id: booking.id,
        reference_no: booking.referenceNo,
        user_id: booking.userId || null,
        customer_name: booking.customerName,
        customer_phone: booking.customerPhone,
        customer_email: booking.customerEmail || null,
        package_name: booking.packageName,
        destination: booking.destination,
        travel_dates: booking.travelDates,
        travelers_count: booking.travelersCount || 1,
        hotel_category: booking.hotelCategory || null,
        base_price: booking.basePrice || 0,
        gst_amount: booking.gstAmount || 0,
        discount_amount: booking.discountAmount || 0,
        coupon_applied: booking.couponApplied || null,
        payment_method: booking.paymentMethod || null,
        transaction_id: booking.transactionId || null,
        special_requests: booking.specialRequests || null,
        total_amount: booking.totalAmount || 0,
        status: booking.status || 'Pending',
        payment_status: booking.paymentStatus || 'Pending',
        passengers_list: booking.passengersList || [],
        notes: booking.notes || null,
        created_at: booking.createdAt,
      });
    }
  } catch (err) {
    console.warn('Supabase booking sync note:', err);
  }

  // B. Post to Next.js Server API
  try {
    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking),
    }).catch(() => {});
  } catch (e) {}

  // C. Sync to Cloud Firestore DB
  if (db) {
    try {
      await setDoc(doc(db, 'bookings', booking.id), booking, { merge: true });
    } catch (e) {
      console.warn('Firestore booking sync note:', e);
    }
  }
};

// 2. Sync Lead / Custom Inquiry to Supabase & Firestore
const syncLeadToCloud = async (lead: CustomerLead) => {
  if (typeof window === 'undefined') return;

  // A. Sync to Supabase PostgreSQL Table
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      await supabase.from('leads').upsert({
        id: lead.id,
        name: lead.name,
        phone: lead.phone,
        email: lead.email || null,
        destination: lead.destination,
        budget: lead.budget || null,
        travel_dates: lead.travelDates || null,
        travelers_count: lead.travelersCount || 1,
        status: lead.status || 'New',
        source: lead.source || 'Website',
        created_at: lead.createdAt,
      });
    }
  } catch (err) {
    console.warn('Supabase lead sync note:', err);
  }

  // B. Post to Server API
  try {
    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    }).catch(() => {});
  } catch (e) {}

  // C. Sync to Cloud Firestore
  if (db) {
    try {
      await setDoc(doc(db, 'leads', lead.id), lead, { merge: true });
    } catch (e) {
      console.warn('Firestore lead sync note:', e);
    }
  }
};

// 3. Sync User Profile to Supabase & Firestore
const syncProfileToCloud = async (profile: UserProfile) => {
  if (typeof window === 'undefined') return;

  // A. Sync to Supabase PostgreSQL 'customers' table
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
      await supabase.from('customers').upsert({
        id: profile.uid,
        name: profile.name,
        phone: profile.phone || null,
        email: profile.email || null,
        city: profile.city || null,
        address: profile.address || null,
        saved_travelers: profile.savedTravelers || [],
        updated_at: profile.updatedAt || new Date().toISOString(),
      });
    }
  } catch (err) {
    console.warn('Supabase profile sync note:', err);
  }

  // B. Sync to Cloud Firestore
  if (db) {
    try {
      await setDoc(doc(db, 'profiles', profile.uid), profile, { merge: true });
    } catch (e) {
      console.warn('Firestore profile sync note:', e);
    }
  }
};

// Fetch latest global bookings & leads from Supabase / Server API (Admin only)
const syncFromCloud = async () => {
  if (typeof window === 'undefined') return;
  // Security Hardening: Never sync global bookings or leads to regular user browsers
  if (!window.location.pathname.startsWith('/admin')) return;

  // 1. Fetch from Supabase PostgreSQL first if configured
  try {
    const { data: supaBookings, error: supaErr } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (!supaErr && Array.isArray(supaBookings) && supaBookings.length > 0) {
      const mapped: CustomerBooking[] = supaBookings.map((b: any) => ({
        id: b.id || `bk-${Date.now()}`,
        referenceNo: b.reference_no || b.referenceNo || b.ref_no || `TC-BK-${(b.id || '').slice(0, 5)}`,
        userId: b.user_id || b.userId || '',
        customerName: b.customer_name || b.customerName || b.name || b.full_name || 'Valued Traveler',
        customerPhone: b.customer_phone || b.customerPhone || b.phone || b.mobile || '',
        customerEmail: b.customer_email || b.customerEmail || b.email || '',
        packageName: b.package_name || b.packageName || b.destination || b.tour_name || 'Holiday Tour',
        destination: b.destination || 'India',
        travelDates: b.travel_dates || b.travelDates || b.dates || 'Upcoming',
        travelersCount: Number(b.travelers_count || b.travelersCount || b.pax || 1),
        hotelCategory: b.hotel_category || b.hotelCategory || '4-Star Premium Deluxe Hotel & Resort',
        basePrice: Number(b.base_price || b.basePrice || 0),
        gstAmount: Number(b.gst_amount || b.gstAmount || 0),
        discountAmount: Number(b.discount_amount || b.discountAmount || 0),
        couponApplied: b.coupon_applied || b.couponApplied || '',
        paymentMethod: b.payment_method || b.paymentMethod || 'Online PG (Cashfree / UPI)',
        transactionId: b.transaction_id || b.transactionId || '',
        specialRequests: b.special_requests || b.specialRequests || '',
        totalAmount: Number(b.total_amount || b.totalAmount || b.amount || b.price || 0),
        status: b.status || 'Confirmed',
        paymentStatus: b.payment_status || b.paymentStatus || 'Paid',
        createdAt: b.created_at || b.createdAt || new Date().toISOString(),
        notes: b.notes || '',
        passengersList: b.passengers_list || b.passengersList || [],
      }));

      const existingLocal = getStoredData<CustomerBooking[]>(STORAGE_KEYS.BOOKINGS, []);
      const bMap = new Map<string, CustomerBooking>();
      existingLocal.forEach((b) => bMap.set(b.id, b));
      mapped.forEach((b) => bMap.set(b.id, b));
      const merged = Array.from(bMap.values()).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setStoredData(STORAGE_KEYS.BOOKINGS, merged);
    }

    const { data: supaLeads, error: leadErr } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (!leadErr && Array.isArray(supaLeads) && supaLeads.length > 0) {
      const mappedLeads: CustomerLead[] = supaLeads.map((l: any) => ({
        id: l.id || `lead-${Date.now()}`,
        name: l.name || l.customer_name || l.customerName || 'Valued Client',
        phone: l.phone || l.customer_phone || l.customerPhone || l.mobile || '',
        email: l.email || l.customer_email || l.customerEmail || '',
        destination: l.destination || l.package_name || l.packageName || 'Holiday Package',
        budget: l.budget || '',
        travelDates: l.travel_dates || l.travelDates || '',
        travelersCount: Number(l.travelers_count || l.travelersCount || 1),
        status: l.status || 'New',
        source: l.source || 'Website',
        createdAt: l.created_at || l.createdAt || new Date().toISOString(),
      }));

      const existingLocalLeads = getStoredData<CustomerLead[]>(STORAGE_KEYS.LEADS, []);
      const lMap = new Map<string, CustomerLead>();
      existingLocalLeads.forEach((l) => lMap.set(l.id, l));
      mappedLeads.forEach((l) => lMap.set(l.id, l));
      const merged = Array.from(lMap.values()).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setStoredData(STORAGE_KEYS.LEADS, merged);
    }
  } catch (e) {
    console.warn('Supabase fetch info:', e);
  }

  // 2. Fetch from Next.js Server API (which queries Supabase + JSON backup on server)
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

  // Immediately pull global packages from server API (which fetches Firestore) so new devices get everything
  cloudStore.syncCustomPackagesFromServer().catch(() => {});

  // If this device has packages in local storage (such as the 339 packages in admin Chrome), automatically push them to Firestore!
  setTimeout(async () => {
    try {
      const allLocal = cloudStore.getCustomPackages();
      if (allLocal.length > 5) {
        // 1. Direct Cloud Firestore SDK sync (fast client-side)
        if (db) {
          const CHUNK = 25;
          for (let i = 0; i < allLocal.length; i += CHUNK) {
            const batch = allLocal.slice(i, i + CHUNK);
            await Promise.all(
              batch.map((p) => {
                const cleanP = JSON.parse(JSON.stringify(p));
                return setDoc(doc(db, 'packages', p.id), cleanP, { merge: true }).catch(() => {});
              })
            );
          }
        }
        // 2. Dual-write via Server REST API in chunks of 30
        const REST_CHUNK = 30;
        for (let i = 0; i < allLocal.length; i += REST_CHUNK) {
          const batch = allLocal.slice(i, i + REST_CHUNK);
          await fetch('/api/packages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ packages: batch }),
          }).catch(() => {});
        }
      }
    } catch {}
  }, 1000);

  // Sync server bookings and leads if on admin route
  if (window.location.pathname.startsWith('/admin')) {
    syncFromCloud();
    setInterval(() => {
      syncFromCloud();
    }, 4000);
  }

  if (db) {
    try {
      // 1. Settings listener (e.g. legacy packages deletion across all devices)
      onSnapshot(doc(db, 'settings', 'package_config'), (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          if (data && typeof data.isLegacyDeleted === 'boolean') {
            setStoredData(STORAGE_KEYS.LEGACY_PACKAGES_DELETED, data.isLegacyDeleted);
            window.dispatchEvent(new Event('cloudstore_update'));
          }
        }
      }, () => {});

      // 2. Global Packages listener from Cloud Firestore (runs for all visitors & admin)
      onSnapshot(collection(db, 'packages'), (snapshot) => {
        if (!snapshot.empty) {
          const deletedIds = new Set(cloudStore.getDeletedPackageIds().map((s) => s.toLowerCase().trim()));
          const cloudPkgs: HolidayPackage[] = [];
          snapshot.forEach((docSnap) => {
            const p = docSnap.data() as HolidayPackage;
            if (p && !deletedIds.has((p.id || '').toLowerCase().trim()) && !deletedIds.has((p.slug || '').toLowerCase().trim())) {
              cloudPkgs.push(p);
            }
          });

          const localPkgs = getStoredData<HolidayPackage[]>(STORAGE_KEYS.CUSTOM_PACKAGES, []);
          const pkgMap = new Map<string, HolidayPackage>();

          // Cloud packages first
          cloudPkgs.forEach((p) => {
            pkgMap.set(p.id.toLowerCase(), p);
            if (p.slug) pkgMap.set(p.slug.toLowerCase(), p);
          });

          // Local packages with user edits or newer timestamps take precedence!
          localPkgs.forEach((lp) => {
            if (deletedIds.has((lp.id || '').toLowerCase().trim()) || deletedIds.has((lp.slug || '').toLowerCase().trim())) {
              return;
            }
            const cp = pkgMap.get(lp.id.toLowerCase()) || (lp.slug ? pkgMap.get(lp.slug.toLowerCase()) : undefined);
            if (!cp) {
              pkgMap.set(lp.id.toLowerCase(), lp);
            } else {
              const lpTime = lp.updated_at ? new Date(lp.updated_at).getTime() : 0;
              const cpTime = cp.updated_at ? new Date(cp.updated_at).getTime() : 0;
              if (lp.user_edited || lpTime >= cpTime) {
                pkgMap.set(lp.id.toLowerCase(), lp);
                if (lp.slug) pkgMap.set(lp.slug.toLowerCase(), lp);
              }
            }
          });

          // Dedup by unique ID
          const dedupedMap = new Map<string, HolidayPackage>();
          Array.from(pkgMap.values()).forEach((p) => {
            if (!deletedIds.has((p.id || '').toLowerCase().trim()) && !deletedIds.has((p.slug || '').toLowerCase().trim())) {
              dedupedMap.set(p.id, p);
            }
          });

          const merged = Array.from(dedupedMap.values());
          setStoredData(STORAGE_KEYS.CUSTOM_PACKAGES, merged);
          window.dispatchEvent(new Event('cloudstore_update'));
        }
      }, () => {});

      // 3. Admin-only real-time bookings & leads listeners
      if (window.location.pathname.startsWith('/admin')) {
        onSnapshot(collection(db, 'bookings'), (snapshot) => {
          if (!snapshot.empty) {
            const cloudBookings: CustomerBooking[] = [];
            snapshot.forEach((docSnap) => {
              cloudBookings.push(docSnap.data() as CustomerBooking);
            });

            const localBookings = getStoredData<CustomerBooking[]>(STORAGE_KEYS.BOOKINGS, []);
            const bookingMap = new Map<string, CustomerBooking>();
            localBookings.forEach((b) => bookingMap.set(b.id, b));
            cloudBookings.forEach((b) => bookingMap.set(b.id, b));

            const merged = Array.from(bookingMap.values()).sort(
              (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
            setStoredData(STORAGE_KEYS.BOOKINGS, merged);
            window.dispatchEvent(new Event('cloudstore_update'));
          }
        }, () => {});

        onSnapshot(collection(db, 'leads'), (snapshot) => {
          if (!snapshot.empty) {
            const cloudLeads: CustomerLead[] = [];
            snapshot.forEach((docSnap) => {
              cloudLeads.push(docSnap.data() as CustomerLead);
            });

            const localLeads = getStoredData<CustomerLead[]>(STORAGE_KEYS.LEADS, []);
            const leadMap = new Map<string, CustomerLead>();
            localLeads.forEach((l) => leadMap.set(l.id, l));
            cloudLeads.forEach((l) => leadMap.set(l.id, l));

            const merged = Array.from(leadMap.values()).sort(
              (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
            setStoredData(STORAGE_KEYS.LEADS, merged);
            window.dispatchEvent(new Event('cloudstore_update'));
          }
        }, () => {});
      }
    } catch (e) {
      console.warn('[CloudStore] Firestore listener note:', e);
    }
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

  getCustomPackages: (): HolidayPackage[] => {
    if (typeof window !== 'undefined') {
      initCloudListeners();
    }
    const list = getStoredData<HolidayPackage[]>(STORAGE_KEYS.CUSTOM_PACKAGES, []);
    const deleted = new Set(cloudStore.getDeletedPackageIds().map((s) => s.toLowerCase()));
    if (deleted.size === 0) return list;
    return list.filter(
      (p) => !deleted.has((p.id || '').toLowerCase()) && !deleted.has((p.slug || '').toLowerCase())
    );
  },

  syncCustomPackagesFromServer: async (): Promise<HolidayPackage[]> => {
    if (typeof window === 'undefined') return [];
    try {
      const res = await fetch('/api/packages');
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

      // Sync to Cloud Firestore DB (clean undefined fields so Firestore never rejects)
      if (db) {
        try {
          const cleanDoc = JSON.parse(JSON.stringify(normalizedPkg));
          setDoc(doc(db, 'packages', normalizedPkg.id), cleanDoc, { merge: true }).catch((err) => {
            console.warn('[CloudStore] Firestore package save note:', err);
          });
        } catch (e) {
          console.warn('[CloudStore] Firestore package save error:', e);
        }
      }
    });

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

    // Delete directly from Cloud Firestore
    if (db) {
      try {
        if (id) deleteDoc(doc(db, 'packages', id)).catch(() => {});
        if (slug && slug !== id) deleteDoc(doc(db, 'packages', slug)).catch(() => {});
      } catch (e) {}
    }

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
    return getStoredData<boolean>(STORAGE_KEYS.LEGACY_PACKAGES_DELETED, false);
  },

  deleteLegacyPackages: (): void => {
    setStoredData(STORAGE_KEYS.LEGACY_PACKAGES_DELETED, true);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('cloudstore_update'));
    }

    // Persist to Cloud Firestore settings so all devices know legacy is deleted
    if (db) {
      try {
        setDoc(doc(db, 'settings', 'package_config'), { isLegacyDeleted: true, updatedAt: new Date().toISOString() }, { merge: true }).catch(() => {});
      } catch (e) {}
    }

    if (typeof window !== 'undefined') {
      try {
        fetch('/api/packages', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'delete_legacy' }),
        }).catch(() => {});
      } catch {}
    }
  },

  restoreLegacyPackages: (): void => {
    setStoredData(STORAGE_KEYS.LEGACY_PACKAGES_DELETED, false);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('cloudstore_update'));
    }

    if (db) {
      try {
        setDoc(doc(db, 'settings', 'package_config'), { isLegacyDeleted: false, updatedAt: new Date().toISOString() }, { merge: true }).catch(() => {});
      } catch (e) {}
    }

    if (typeof window !== 'undefined') {
      try {
        fetch('/api/packages', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'restore_legacy' }),
        }).catch(() => {});
      } catch {}
    }
  },

  syncAllLocalToCloud: async (explicitPackages?: HolidayPackage[]): Promise<{ packagesCount: number; bookingsCount: number; leadsCount: number }> => {
    if (typeof window === 'undefined' || !db) {
      return { packagesCount: 0, bookingsCount: 0, leadsCount: 0 };
    }
    let pkgs = (explicitPackages && explicitPackages.length > 0) ? explicitPackages : cloudStore.getCustomPackages();
    if (!pkgs || pkgs.length === 0) {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_PACKAGES);
        if (raw) pkgs = JSON.parse(raw);
      } catch (e) {}
    }

    if (!pkgs || pkgs.length === 0) {
      console.warn('[CloudStore] syncAllLocalToCloud skipped: 0 packages found locally to sync.');
      return { packagesCount: 0, bookingsCount: 0, leadsCount: 0 };
    }
    const bookings = cloudStore.getBookings();
    const leads = cloudStore.getLeads();
    const isLegacyDel = cloudStore.isLegacyPackagesDeleted();

    // 1. Verify Firestore access with settings document first
    try {
      await setDoc(
        doc(db, 'settings', 'package_config'),
        {
          isLegacyDeleted: isLegacyDel,
          totalPackages: pkgs.length,
          totalBookings: bookings.length,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    } catch (permErr: any) {
      console.error('[CloudStore] Firestore settings sync failed:', permErr);
      throw new Error(
        `Firebase Error (${permErr?.code || 'permission-denied'}): ${permErr?.message || 'Access blocked. Check Firestore security rules in Firebase Console.'}`
      );
    }

    // 2. Batch Sync Packages (in chunks of 25 for maximum performance)
    const PKG_CHUNK = 25;
    for (let i = 0; i < pkgs.length; i += PKG_CHUNK) {
      const chunk = pkgs.slice(i, i + PKG_CHUNK);
      // Dual-write: Direct client Firestore SDK + Server REST API
      await Promise.all([
        ...chunk.map((p) => {
          const cleanP = JSON.parse(JSON.stringify(p));
          return setDoc(doc(db, 'packages', p.id), cleanP, { merge: true }).catch((err) => {
            console.warn(`[CloudStore] Failed to sync package ${p.id}:`, err);
          });
        }),
        fetch('/api/packages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ packages: chunk }),
        }).catch(() => null),
      ]);
    }

    // 3. Batch Sync Bookings
    const BK_CHUNK = 25;
    for (let i = 0; i < bookings.length; i += BK_CHUNK) {
      const chunk = bookings.slice(i, i + BK_CHUNK);
      await Promise.all(
        chunk.map((b) => setDoc(doc(db, 'bookings', b.id), b, { merge: true }).catch((err) => {
          console.warn(`[CloudStore] Failed to sync booking ${b.id}:`, err);
        }))
      );
    }

    // 4. Batch Sync Leads
    const LD_CHUNK = 25;
    for (let i = 0; i < leads.length; i += LD_CHUNK) {
      const chunk = leads.slice(i, i + LD_CHUNK);
      await Promise.all(
        chunk.map((l) => setDoc(doc(db, 'leads', l.id), l, { merge: true }).catch((err) => {
          console.warn(`[CloudStore] Failed to sync lead ${l.id}:`, err);
        }))
      );
    }

    return { packagesCount: pkgs.length, bookingsCount: bookings.length, leadsCount: leads.length };
  },
};

if (typeof window !== 'undefined') {
  try {
    localStorage.removeItem(STORAGE_KEYS.CO_TRAVELLERS);
  } catch (e) {}
}
