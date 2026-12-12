-- =========================================================
-- ⚡ SUPABASE SQL SCHEMA FOR TRIP CUSTOMIZER (PRODUCTION)
-- Safe & idempotent: uses IF NOT EXISTS and ADD COLUMN IF NOT EXISTS
-- =========================================================

-- Helper trigger for automatic updated_at timestamps (fixed search_path for security)
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$;

-- 1. CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS public.customers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    city TEXT,
    address TEXT,
    saved_travelers JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_customers_phone ON public.customers(phone);
CREATE INDEX IF NOT EXISTS idx_customers_email ON public.customers(email);
CREATE INDEX IF NOT EXISTS idx_customers_updated ON public.customers(updated_at DESC);

-- 2. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
    id TEXT PRIMARY KEY,
    reference_no TEXT NOT NULL UNIQUE,
    user_id TEXT REFERENCES public.customers(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    package_name TEXT NOT NULL,
    destination TEXT NOT NULL,
    travel_dates TEXT NOT NULL,
    travelers_count INTEGER DEFAULT 1,
    hotel_category TEXT,
    base_price NUMERIC(12, 2) DEFAULT 0,
    gst_amount NUMERIC(12, 2) DEFAULT 0,
    discount_amount NUMERIC(12, 2) DEFAULT 0,
    coupon_applied TEXT,
    payment_method TEXT,
    transaction_id TEXT,
    razorpay_order_id TEXT,
    razorpay_payment_id TEXT,
    special_requests TEXT,
    total_amount NUMERIC(12, 2) DEFAULT 0,
    status TEXT DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Completed', 'Cancelled')),
    payment_status TEXT DEFAULT 'Pending' CHECK (payment_status IN ('Paid', 'Partial', 'Pending')),
    passengers_list JSONB DEFAULT '[]'::jsonb,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.bookings
    ADD COLUMN IF NOT EXISTS razorpay_order_id TEXT,
    ADD COLUMN IF NOT EXISTS razorpay_payment_id TEXT;

CREATE INDEX IF NOT EXISTS idx_bookings_ref ON public.bookings(reference_no);
CREATE INDEX IF NOT EXISTS idx_bookings_phone ON public.bookings(customer_phone);
CREATE INDEX IF NOT EXISTS idx_bookings_email ON public.bookings(customer_email);
CREATE INDEX IF NOT EXISTS idx_bookings_created ON public.bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_rzp_order ON public.bookings(razorpay_order_id);

-- 3. LEADS (CUSTOM TRIP INQUIRIES) TABLE
CREATE TABLE IF NOT EXISTS public.leads (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    destination TEXT NOT NULL,
    budget TEXT,
    travel_dates TEXT,
    travelers_count INTEGER DEFAULT 1,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Converted', 'Closed')),
    source TEXT DEFAULT 'Website',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.leads
    ADD COLUMN IF NOT EXISTS notes TEXT,
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL;

CREATE INDEX IF NOT EXISTS idx_leads_phone ON public.leads(phone);
CREATE INDEX IF NOT EXISTS idx_leads_created ON public.leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads(status);

-- 4. PACKAGES TABLE (SINGLE SOURCE OF TRUTH)
CREATE TABLE IF NOT EXISTS public.packages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    destination TEXT NOT NULL,
    destination_slug TEXT NOT NULL,
    state TEXT,
    state_slug TEXT,
    covered_states JSONB DEFAULT '[]'::jsonb NOT NULL,
    covered_state_slugs JSONB DEFAULT '[]'::jsonb NOT NULL,
    covered_cities JSONB DEFAULT '[]'::jsonb NOT NULL,
    city_slugs JSONB DEFAULT '[]'::jsonb NOT NULL,
    entry_city TEXT,
    exit_city TEXT,
    country TEXT DEFAULT 'India' NOT NULL,
    region TEXT DEFAULT 'India' NOT NULL,
    is_international BOOLEAN DEFAULT FALSE NOT NULL,
    duration_days INTEGER DEFAULT 3 NOT NULL,
    duration_nights INTEGER DEFAULT 2 NOT NULL,
    starting_price NUMERIC(12, 2) DEFAULT 9999 NOT NULL,
    discount_price NUMERIC(12, 2),
    rating NUMERIC(3, 2) DEFAULT 4.8 NOT NULL,
    reviews_count INTEGER DEFAULT 120 NOT NULL,
    hero_image TEXT,
    gallery JSONB DEFAULT '[]'::jsonb NOT NULL,
    highlights JSONB DEFAULT '[]'::jsonb NOT NULL,
    inclusions JSONB DEFAULT '[]'::jsonb NOT NULL,
    exclusions JSONB DEFAULT '[]'::jsonb NOT NULL,
    itinerary JSONB DEFAULT '[]'::jsonb NOT NULL,
    hotels JSONB DEFAULT '[]'::jsonb NOT NULL,
    faqs JSONB DEFAULT '[]'::jsonb NOT NULL,
    theme TEXT DEFAULT 'Holiday Explorer',
    hotel_category TEXT DEFAULT '4-Star Deluxe',
    meal_plan TEXT DEFAULT 'Breakfast Included',
    flights_included BOOLEAN DEFAULT FALSE NOT NULL,
    transfers_included BOOLEAN DEFAULT TRUE NOT NULL,
    departure_city TEXT DEFAULT 'Flexible Origin',
    batch_source TEXT DEFAULT 'mmt_sync' NOT NULL,
    user_edited BOOLEAN DEFAULT FALSE NOT NULL,
    is_deleted BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_packages_slug ON public.packages(slug);
CREATE INDEX IF NOT EXISTS idx_packages_dest_slug ON public.packages(destination_slug);
CREATE INDEX IF NOT EXISTS idx_packages_state_slug ON public.packages(state_slug);
CREATE INDEX IF NOT EXISTS idx_packages_batch_source ON public.packages(batch_source);
CREATE INDEX IF NOT EXISTS idx_packages_is_deleted ON public.packages(is_deleted);
CREATE INDEX IF NOT EXISTS idx_packages_updated ON public.packages(updated_at DESC);

-- 5. DESTINATIONS CMS TABLE
CREATE TABLE IF NOT EXISTS public.destinations (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('INTERNATIONAL', 'DOMESTIC')),
    tagline TEXT DEFAULT '' NOT NULL,
    packages_count INTEGER DEFAULT 0 NOT NULL,
    featured BOOLEAN DEFAULT FALSE NOT NULL,
    seo_status TEXT DEFAULT 'OPTIMIZED' CHECK (seo_status IN ('OPTIMIZED', 'NEEDS_REVIEW')),
    meta_title TEXT,
    meta_description TEXT,
    canonical_url TEXT,
    hero_image TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_destinations_slug ON public.destinations(slug);
CREATE INDEX IF NOT EXISTS idx_destinations_featured ON public.destinations(featured);

-- 6. PROMO COUPONS TABLE
CREATE TABLE IF NOT EXISTS public.coupons (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    discount_type TEXT NOT NULL CHECK (discount_type IN ('PERCENTAGE', 'FLAT')),
    discount_value NUMERIC(10, 2) NOT NULL,
    min_booking_value NUMERIC(12, 2) DEFAULT 0 NOT NULL,
    product_scope TEXT DEFAULT 'All Products' NOT NULL,
    valid_until DATE DEFAULT '2027-12-31',
    status TEXT DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'EXPIRED', 'DISABLED')),
    usage_count INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_coupons_code ON public.coupons(code);
CREATE INDEX IF NOT EXISTS idx_coupons_status ON public.coupons(status);

-- 7. BLOGS CMS TABLE
CREATE TABLE IF NOT EXISTS public.blogs (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'Destination Guide' NOT NULL,
    author TEXT DEFAULT 'Trip Customizer Editorial' NOT NULL,
    excerpt TEXT,
    content TEXT,
    cover_image TEXT,
    publish_date DATE DEFAULT CURRENT_DATE,
    status TEXT DEFAULT 'PUBLISHED' CHECK (status IN ('PUBLISHED', 'DRAFT')),
    views INTEGER DEFAULT 0 NOT NULL,
    read_time TEXT DEFAULT '5 min' NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_blogs_slug ON public.blogs(slug);
CREATE INDEX IF NOT EXISTS idx_blogs_status ON public.blogs(status);

-- 8. AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id TEXT PRIMARY KEY,
    actor_email TEXT NOT NULL,
    action TEXT NOT NULL,
    entity TEXT NOT NULL,
    entity_id TEXT,
    details JSONB DEFAULT '{}'::jsonb,
    ip_address TEXT,
    status TEXT DEFAULT 'SUCCESS' CHECK (status IN ('SUCCESS', 'DENIED', 'FLAGGED')),
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_actor ON public.audit_logs(actor_email);

-- Updated-at triggers
DROP TRIGGER IF EXISTS trg_customers_updated_at ON public.customers;
CREATE TRIGGER trg_customers_updated_at BEFORE UPDATE ON public.customers
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_bookings_updated_at ON public.bookings;
CREATE TRIGGER trg_bookings_updated_at BEFORE UPDATE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_leads_updated_at ON public.leads;
CREATE TRIGGER trg_leads_updated_at BEFORE UPDATE ON public.leads
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_packages_updated_at ON public.packages;
CREATE TRIGGER trg_packages_updated_at BEFORE UPDATE ON public.packages
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_destinations_updated_at ON public.destinations;
CREATE TRIGGER trg_destinations_updated_at BEFORE UPDATE ON public.destinations
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_coupons_updated_at ON public.coupons;
CREATE TRIGGER trg_coupons_updated_at BEFORE UPDATE ON public.coupons
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_blogs_updated_at ON public.blogs;
CREATE TRIGGER trg_blogs_updated_at BEFORE UPDATE ON public.blogs
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- =========================================================
-- 🔒 ROW LEVEL SECURITY (RLS) POLICIES
-- Sensitive PII tables (customers, bookings, leads, audit_logs, coupons)
-- are accessed strictly server-side via SUPABASE_SERVICE_ROLE_KEY.
-- =========================================================
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Remove insecure legacy wildcard policies
DROP POLICY IF EXISTS "Allow public insert and read for customers" ON public.customers;
DROP POLICY IF EXISTS "Allow public insert and read for bookings" ON public.bookings;
DROP POLICY IF EXISTS "Allow public insert and read for leads" ON public.leads;
DROP POLICY IF EXISTS "Allow public read on packages" ON public.packages;
DROP POLICY IF EXISTS "Allow public write on packages" ON public.packages;

-- Public read-only catalog/content policies (writes only via service_role on server)
DROP POLICY IF EXISTS "Public read active packages" ON public.packages;
CREATE POLICY "Public read active packages" ON public.packages
    FOR SELECT TO anon, authenticated
    USING (is_deleted = FALSE);

DROP POLICY IF EXISTS "Public read destinations" ON public.destinations;
CREATE POLICY "Public read destinations" ON public.destinations
    FOR SELECT TO anon, authenticated
    USING (TRUE);

DROP POLICY IF EXISTS "Public read published blogs" ON public.blogs;
CREATE POLICY "Public read published blogs" ON public.blogs
    FOR SELECT TO anon, authenticated
    USING (status = 'PUBLISHED');
