# دليل إعداد Supabase

## خطوات الإعداد الأساسية

### 1. إنشاء حساب Supabase وقاعدة بيانات
1. اذهب إلى [supabase.com](https://supabase.com)
2. قم بإنشاء حساب جديد
3. أنشئ مشروعاً جديداً
4. احفظ معرف المشروع وURL و ANON KEY

### 2. إعداد جداول قاعدة البيانات

افتح SQL Editor في Supabase وقم بتشغيل:

```sql
-- تفعيل UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- جدول المستخدمين
CREATE TABLE public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- جدول المنتجات
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL NOT NULL CHECK (price >= 0),
  quantity INTEGER DEFAULT 0 CHECK (quantity >= 0),
  image TEXT,
  category TEXT NOT NULL CHECK (category IN ('games', 'subscriptions', 'programming')),
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- جدول الطلبات
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  total DECIMAL NOT NULL CHECK (total >= 0),
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'completed', 'canceled')),
  receipt_image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- جدول الإعدادات
CREATE TABLE public.settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  store_name TEXT DEFAULT 'الناهي',
  store_description TEXT,
  store_logo TEXT,
  bank_name TEXT,
  bank_account TEXT,
  bank_iban TEXT,
  primary_color TEXT DEFAULT '#5b9fd8',
  secondary_color TEXT DEFAULT '#333333',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- جدول صور العرض
CREATE TABLE public.banners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  image TEXT NOT NULL,
  order_num INTEGER,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- جدول تفاصيل الطلبات (اختياري)
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id),
  quantity INTEGER NOT NULL,
  price DECIMAL NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Indexes للأداء الأفضل

```sql
-- Indexes on frequently queried columns
CREATE INDEX idx_users_phone ON public.users(phone);
CREATE INDEX idx_products_category ON public.products(category);
CREATE INDEX idx_products_featured ON public.products(is_featured);
CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_order_items_order_id ON public.order_items(order_id);
```

### 4. تفعيل Row Level Security (RLS)

```sql
-- تفعيل RLS على جميع الجداول
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- سياسات للمستخدمين
CREATE POLICY "Users can view their own data"
  ON public.users FOR SELECT
  USING (auth.uid()::text = id::text);

-- سياسات للمنتجات (جميع المستخدمين يمكنهم العرض)
CREATE POLICY "Products are public"
  ON public.products FOR SELECT
  USING (true);

CREATE POLICY "Only admins can insert products"
  ON public.products FOR INSERT
  WITH CHECK (
    (SELECT role FROM public.users WHERE id::text = auth.uid()::text) = 'admin'
  );

-- سياسات للطلبات
CREATE POLICY "Users can view their own orders"
  ON public.orders FOR SELECT
  USING (
    (SELECT id FROM public.users WHERE id = user_id AND id::text = auth.uid()::text) IS NOT NULL
  );

CREATE POLICY "Users can insert their own orders"
  ON public.orders FOR INSERT
  WITH CHECK (
    (SELECT id FROM public.users WHERE id = user_id AND id::text = auth.uid()::text) IS NOT NULL
  );

-- سياسات Banner (عام للقراءة)
CREATE POLICY "Banners are public"
  ON public.banners FOR SELECT
  USING (true);
```

### 5. إعداد Storage Buckets

في قسم Storage في Supabase Dashboard:

1. أنشئ bucket جديد باسم `product-images`
   - اجعله Public
   - حدد MIME types: image/*

2. أنشئ bucket آخر باسم `banners`
   - اجعله Public

3. أنشئ bucket آخر باسم `receipts`
   - اجعله Private أو Public حسب احتياجك

### 6. متغيرات البيئة

في ملف `.env.local`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## إدراج بيانات اختبارية

```sql
-- إدراج مستخدم أدمن (بعد تثبيت المشروع)
INSERT INTO public.users (full_name, phone, role)
VALUES ('عبدالله فهد الشمري', '966501234567', 'admin');

-- إدراج منتجات تجريبية
INSERT INTO public.products (title, description, price, quantity, category, is_featured)
VALUES
  ('لعبة الشطرنج الذكية', 'لعبة شطرنج احترافية', 199.99, 10, 'games', true),
  ('اشتراك Premium', 'اشتراك سنوي', 99.99, 50, 'subscriptions', true),
  ('دورة البرمجة', 'دورة شاملة في البرمجة', 299.99, 20, 'programming', false);

-- إدراج صور عرض
INSERT INTO public.banners (title, description, image, order_num)
VALUES
  ('عروض خاصة', 'احصل على خصومات حتى 50%', 'https://via.placeholder.com/1200x400', 1),
  ('منتجات جديدة', 'تعرف على أحدث المنتجات', 'https://via.placeholder.com/1200x400', 2);

-- إدراج الإعدادات
INSERT INTO public.settings (store_name, bank_name, bank_account, bank_iban)
VALUES (
  'الناهي',
  'عبدالله فهد الشمري',
  '469000010006086053450',
  'SA76 8000 0469 6080 1605 3450'
);
```

## الأمان والملاحظات الهامة

1. **API Keys**: احفظ ANON KEY بأمان
2. **RLS**: تأكد من تفعيل Row Level Security
3. **CORS**: أضف origin المشروع في Supabase CORS settings
4. **Rate Limiting**: فكر في تفعيل rate limiting
5. **Backups**: قم بعمل نسخ احتياطية دورية

## استكشاف الأخطاء

### خطأ "Access denied"
- تحقق من صحة ANON KEY
- تأكد من تفعيل RLS بشكل صحيح

### بطء الأداء
- أضف Indexes المهمة
- استخدم pagination في الاستعلامات

### مشاكل CORS
- اذهب إلى Project Settings > API > CORS
- أضف رابط تطبيقك
