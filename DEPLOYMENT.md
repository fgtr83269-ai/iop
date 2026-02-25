# دليل النشر والإطلاق

## خيارات النشر

### 1. النشر على Vercel (الموصى به)

#### الخطوة 1: إعداد Git Repository
```bash
git init
git add .
git commit -m "Initial commit"
```

#### الخطوة 2: رفع على GitHub
```bash
git remote add origin https://github.com/your-username/alnahi-store.git
git push -u origin main
```

#### الخطوة 3: النشر على Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. تسجيل الدخول بـ GitHub
3. انقر "New Project"
4. اختر Repository الخاص بك
5. في Environment Variables أضف:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. انقر "Deploy"

### 2. النشر على Netlify

#### الخطوة 1: بناء المشروع
```bash
npm run build
```

#### الخطوة 2: رفع المجلد `dist/`
1. اذهب إلى [netlify.com](https://netlify.com)
2. اسحب وأفلت مجلد `dist/`
3. انتظر اكتمال النشر

أو قم بربط GitHub:
1. انقر "Connect to Git"
2. اختر Repository
3. أضف متغيرات البيئة
4. انقر "Deploy"

### 3. النشر على Hosting تقليدي

#### الخطوة 1: بناء المشروع
```bash
npm run build
```

#### الخطوة 2: رفع ملفات `dist/`
- استخدم FTP أو File Manager في لوحة التحكم
- ارفع محتوى مجلد `dist/` إلى المجلد العام

#### الخطوة 3: إعدادات الخادم
تأكد من وجود ملف `_redirects` أو `.htaccess` لتوجيه جميع الطلبات إلى `index.html`:

**ملف `_redirects` (Netlify):**
```
/*    /index.html   200
```

**ملف `.htaccess` (Apache):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## قبل النشر - Checklist

- [ ] اختبر جميع الصفحات على الجوال والكمبيوتر
- [ ] تحقق من جميع الروابط
- [ ] اختبر السلة والدفع
- [ ] تحقق من سرعة التحميل
- [ ] اختبر محرك البحث
- [ ] أضف متغيرات البيئة
- [ ] عطّل وضع التطوير (dev mode)
- [ ] اختبر RLS في Supabase
- [ ] تحقق من CORS settings
- [ ] حدّث شهادات SSL/HTTPS

## تحسينات الأداء

### 1. ضغط الصور
استخدم أدوات مثل:
- [TinyPNG](https://tinypng.com)
- [ImageOptim](https://imageoptim.com)

### 2. Lazy Loading
```javascript
<img loading="lazy" src="image.jpg" alt="description" />
```

### 3. Code Splitting
يتم بشكل تلقائي في Vite.

### 4. Caching
Vercel وNetlify يتعاملان مع Caching تلقائياً.

## مراقبة الأداء

### استخدم Google PageSpeed Insights
https://pagespeed.web.dev/

### استخدم GTmetrix
https://gtmetrix.com/

### Lighthouse في Chrome DevTools
- افتح DevTools (F12)
- اذهب إلى Lighthouse
- انقر "Analyze"

## الأمان قبل النشر

### 1. حماية المتغيرات
```bash
# لا تضع API keys في الكود مباشرة
# استخدم ملفات .env
```

### 2. تفعيل HTTPS
- جميع الخوادم الحديثة توفر HTTPS مجاني
- اختبر على https://testssl.sh/

### 3. تحديث المكتبات
```bash
npm update
npm audit fix
```

### 4. Content Security Policy
أضف في `index.html`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline';">
```

## المراقبة بعد النشر

### 1. استخدام Sentry للأخطاء
```bash
npm install @sentry/react
```

### 2. Google Analytics
أضف إلى `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### 3. Uptime Monitoring
استخدم خدمات مثل:
- [UptimeRobot](https://uptimerobot.com/)
- [Pingdom](https://www.pingdom.com/)
- [Better Uptime](https://betterstack.io/)

## استكشاف مشاكل شائعة

### مشكلة: صفحات غير محملة بعد النشر
- تأكد من ملف `.htaccess` أو `_redirects`
- أعد بناء المشروع

### مشكلة: API requests تفشل
- تحقق من متغيرات البيئة
- تأكد من CORS في Supabase
- افتح Console وتابع الأخطاء

### مشكلة: الصور لا تظهر
- تحقق من مسار الصور
- استخدم رابط كامل بدلاً من نسبي

### مشكلة: بطء الأداء
- قلّل حجم الصور
- استخدم CDN للصور
- فعّل caching

## Continuous Deployment (CI/CD)

### GitHub Actions

أنشئ ملف `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## نصائح النشر

1. **النسخ الاحتياطية**: احفظ نسخة من `dist/` محلياً
2. **اختبار الإنتاج**: ارجع دائماً من Production قبل الإصدار
3. **تحديث البرامج**: أبقِ المكتبات محدثة
4. **المراقبة**: راقب أخطاء المستخدمين
5. **التواصل**: أخبر المستخدمين عن الصيانة المخططة

## قائمة المتحققين النهائية

- [ ] البناء بدون أخطاء
- [ ] اختبار العاملين
- [ ] الأداء جيد
- [ ] الأمان كافي
- [ ] متغيرات البيئة صحيحة
- [ ] النسخة الاحتياطية موجودة
- [ ] المراقبة فعالة
- [ ] الدعم متاح
- [ ] التوثيق محدثة
