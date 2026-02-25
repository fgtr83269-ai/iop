# المتطلبات التقنية والملاحظات المهمة

## المتطلبات النظام

### الحد الأدنى
- Node.js 14+
- npm 6+ أو yarn 1.22+
- متصفح حديث (Chrome, Firefox, Safari, Edge)

### الموصى به
- Node.js 18+
- npm 8+
- متصفح غير متقادم

## المكتبات المستخدمة

```json
{
  "react": "^18.2.0",                    // مكتبة الواجهة
  "react-dom": "^18.2.0",                // DOM rendering
  "react-router-dom": "^6.20.0",         // التوجيه
  "@supabase/supabase-js": "^2.38.0",   // قاعدة البيانات
  "tailwindcss": "^3.4.0",               // التصميم
  "axios": "^1.6.0"                      // HTTP requests
}
```

## نموذج البيانات

### 1. جدول Users
```
id: UUID (Primary Key)
full_name: TEXT (Required)
phone: TEXT (Unique, Required)
role: TEXT (user | admin)
created_at: TIMESTAMP
```

### 2. جدول Products
```
id: UUID (Primary Key)
title: TEXT (Required)
description: TEXT
price: DECIMAL (≥0)
quantity: INTEGER (≥0)
image: TEXT (URL)
category: TEXT (games | subscriptions | programming)
is_featured: BOOLEAN
created_at: TIMESTAMP
```

### 3. جدول Orders
```
id: UUID (Primary Key)
user_id: UUID (Foreign Key → users.id)
total: DECIMAL (≥0)
status: TEXT (new | reviewing | completed | canceled)
receipt_image: TEXT (URL)
created_at: TIMESTAMP
```

### 4. جدول Settings
```
id: UUID (Primary Key)
store_name: TEXT
store_description: TEXT
store_logo: TEXT
bank_name: TEXT
bank_account: TEXT
bank_iban: TEXT
primary_color: TEXT
secondary_color: TEXT
updated_at: TIMESTAMP
```

### 5. جدول Banners
```
id: UUID (Primary Key)
title: TEXT
description: TEXT
image: TEXT (Required)
order_num: INTEGER
active: BOOLEAN
created_at: TIMESTAMP
```

## هيكل المشروع

```
alnahi-store/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # شريط التنقل
│   │   ├── Navbar.css
│   │   ├── Footer.jsx          # التذييل
│   │   ├── Footer.css
│   │   ├── ProductCard.jsx     # بطاقة المنتج
│   │   └── ProductCard.css
│   │
│   ├── pages/
│   │   ├── Login.jsx           # تسجيل الدخول
│   │   ├── Login.css
│   │   ├── Home.jsx            # الصفحة الرئيسية
│   │   ├── Home.css
│   │   ├── Products.jsx        # قائمة المنتجات
│   │   ├── Products.css
│   │   ├── Cart.jsx            # السلة
│   │   ├── Cart.css
│   │   ├── Checkout.jsx        # الدفع
│   │   ├── Checkout.css
│   │   ├── Dashboard.jsx       # لوحة التحكم
│   │   ├── Dashboard.css
│   │   ├── AdminSettings.jsx   # الإعدادات
│   │   └── AdminSettings.css
│   │
│   ├── services/
│   │   └── supabase.js         # اتصالات قاعدة البيانات
│   │
│   ├── App.jsx                 # المكون الرئيسي
│   ├── App.css
│   ├── index.css               # الأنماط العامة
│   └── main.jsx                # نقطة الدخول
│
├── public/                      # ملفات ثابتة
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── QUICKSTART.md
├── SUPABASE_SETUP.md
├── CUSTOMIZATION.md
└── DEPLOYMENT.md
```

## تدفق البيانات

```
User Login
    ↓
Check/Create User in Supabase
    ↓
Save userId to localStorage
    ↓
Display Home Page
    ↓
Browse Products (getProducts)
    ↓
Add to Cart (localStorage)
    ↓
Checkout → Create Order (createOrder)
    ↓
Payment Confirmation
    ↓
Order Status: "reviewing"
    ↓
Admin Updates Status
```

## الميزات المتقدمة

### 1. جلسات المستخدم
يتم حفظ معرف المستخدم في localStorage:
```javascript
localStorage.setItem('userId', user.id)
localStorage.setItem('userPhone', phone)
```

### 2. سلة التسوق
يتم حفظ السلة في localStorage:
```javascript
localStorage.setItem('cart', JSON.stringify(items))
```

### 3. Row Level Security
- فقط الأدمن يمكنهم إضافة منتجات
- المستخدمون يرون طلباتهم فقط
- صور عرض (Banners) مرئية للجميع

### 4. الاستجابة (Responsive)
استخدام Tailwind CSS Grid:
```css
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))
```

## الأداء والتحسينات

### تحسينات Vite
- Fast HMR (Hot Module Replacement)
- Code splitting تلقائي
- Tree shaking

### Lazy Loading
الصور تحمل بـ `onError` fallback

### Caching
- localStorage للسلة والمستخدم
- HTTP caching للصور

## الأمان

### ✅ ما تم تنفيذه
- ANON KEY فقط في الواجهة الأمامية
- عدم حفظ كلمات المرور
- RLS على جميع الجداول

### ⚠️ ملاحظات هامة
- **لا تضع SECRET KEY في الكود**
- فعّل HTTPS في الإنتاج
- استخدم Content Security Policy
- قم بتحديث المكتبات بانتظام

## الاختبار

### اختبار محلي
```bash
npm run dev
# الذهاب إلى http://localhost:3000
```

### اختبار الإنتاج
```bash
npm run build
npm run preview
```

### أدوات الاختبار الموصى بها
- React DevTools
- Supabase Studio
- Chrome DevTools
- Lighthouse

## استكشاف الأخطاء

### خطأ CORS
```javascript
// تأكد من إضافة origin في Supabase CORS settings
```

### خطأ الاتصال
```javascript
// تحقق من صحة SUPABASE_URL و SUPABASE_ANON_KEY
```

### خطأ الصفحات
```javascript
// تأكد من وجود ملف _redirects/htaccess عند النشر
```

## قائمة المراجعة للمطورين

- [ ] تشغيل `npm install`
- [ ] إعداد متغيرات البيئة
- [ ] إنشاء جداول Supabase
- [ ] اختبار التسجيل
- [ ] اختبار القراءة من المنتجات
- [ ] اختبار الكتابة (طلب جديد)
- [ ] اختبار RLS
- [ ] اختبار الجوال
- [ ] اختبار الأداء
- [ ] اختبار الأمان

## التطوير المستقبلي

### المميزات الممكنة
1. نظام تقييمات المنتجات
2. نظام كوبونات الخصم
3. تتبع الطلبيات بالوقت الفعلي
4. نظام الإشعارات
5. تطبيق جوال native
6. نظام التوصيات الذكي
7. تحليلات متقدمة
8. الدفع الإلكتروني المباشر

## الدعم والموارد

- [Supabase Docs](https://supabase.com/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vitejs.dev)

## الملاحظات الأخيرة

- المشروع جاهز للإنتاج
- التصميم متوافق مع جميع الأجهزة
- جميع الملفات منظمة واضحة
- التوثيق شامل وسهل الفهم
- يمكن توسيعها بسهولة

**تم بناء هذا المشروع بناءً على أفضل الممارسات في تطوير تطبيقات React الحديثة.**
