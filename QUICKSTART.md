# دليل البدء السريع

## التثبيت بـ 3 خطوات

### 1️⃣ التثبيت
```bash
npm install
```

### 2️⃣ إعداد البيئة
انسخ `.env.example` لـ `.env.local`:
```bash
cp .env.example .env.local
```

أضف بيانات Supabase:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### 3️⃣ التشغيل
```bash
npm run dev
```

سيفتح على `http://localhost:3000` تلقائياً!

## إعداد Supabase قبل الاستخدام

### ضروري ⚠️
1. أنشئ حساباً على [supabase.com](https://supabase.com)
2. أنشئ project جديداً
3. ادخل SQL Console وشغّل الأكواد من [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
4. انسخ URL و ANON KEY من Project Settings
5. أضفهما في `.env.local`

## اختبار التطبيق

### التسجيل
- أي رقم جوال
- رمز التحقق: `1234`
- أي اسم ثلاثي

### الدخول للـ Admin
احدّث الحساب من Supabase:
```sql
UPDATE users SET role = 'admin' WHERE phone = '966501234567';
```

## الملفات الأساسية

| الملف | الوظيفة |
|------|--------|
| `src/App.jsx` | التطبيق الرئيسي |
| `src/pages/` | الصفحات |
| `src/components/` | المكونات المعاد استخدامها |
| `src/services/supabase.js` | اتصال قاعدة البيانات |
| `tailwind.config.js` | تخصيص الألوان |
| `index.html` | الكود الأساسي |

## أوامر مهمة

```bash
# التشغيل
npm run dev

# البناء للإنتاج
npm run build

# معاينة الإنتاج
npm run preview

# التحقق من الأخطاء
npm run lint
```

## مشاكل شائعة وحلولها

### ❌ "Cannot find module @supabase"
```bash
npm install
```

### ❌ "Supabase Connection Error"
- تحقق من متغيرات البيئة
- تأكد من URL و API Key صحيحة

### ❌ "Pages not loading"
- تأكد من إنشاء الجداول بشكل صحيح
- افتح Console (F12) وتحقق الأخطاء

## التخصيص بسهولة

### تغيير اللون الرئيسي
في `tailwind.config.js`:
```javascript
'brand': '#your-color',  // مثال: '#ff6b6b'
```

### تغيير اسم المتجر
في `src/components/Navbar.jsx`:
```javascript
<h1>اسمك الجديد</h1>
```

### تغيير الخط
في `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

## الخطوات التالية

1. ✅ استكمل إعداد Supabase
2. ✅ اختبر جميع الصفحات
3. ✅ أضف بيانات اختبارية
4. ✅ خصّص الألوان والأسماء
5. ✅ انشر على Vercel أو Netlify

## للمساعدة

- 📖 اقرأ [README.md](./README.md)
- 🛠️ اقرأ [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
- 🎨 اقرأ [CUSTOMIZATION.md](./CUSTOMIZATION.md)
- 🚀 اقرأ [DEPLOYMENT.md](./DEPLOYMENT.md)

---

**هل تواجه مشكلة؟ افتح Console (F12) وتحقق الأخطاء! 🔍**
