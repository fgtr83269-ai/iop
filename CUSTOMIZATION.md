# توثيق التخصيص والألوان

## تغيير الألوان الأساسية

جميع الألوان معرّفة في الملفات الآتية:

### 1. tailwind.config.js
```javascript
colors: {
  'primary': '#ffffff',      // أبيض
  'secondary': '#f5f5f5',    // رمادي فاتح
  'accent': '#333333',       // أسود
  'light': '#e8e8e8',        // رمادي إضافي
  'brand': '#5b9fd8',        // أزرق فاتح (اللون الرئيسي)
}
```

### 2. src/index.css
يمكنك تغيير متغيرات CSS في هذا الملف.

## تخصيص اللون الرئيسي

للتغيير من الأزرق (#5b9fd8) إلى لون آخر:

1. افتح `tailwind.config.js`
2. غيّر قيمة `brand`:
```javascript
'brand': '#your-color-code',  // مثال: '#ff6b6b'
```

3. افتح `src/index.css` وغيّر جميع instances من `#5b9fd8`
4. أعد تشغيل الخادم

## الألوان الموصى بها (Color Palettes)

### Option 1: أبيض + رمادي (الحالي)
- Primary: #ffffff
- Secondary: #f5f5f5
- Accent: #333333
- Brand: #5b9fd8

### Option 2: أسود + رمادي + ذهبي
- Primary: #1a1a1a
- Secondary: #2a2a2a
- Accent: #ffffff
- Brand: #d4af37

### Option 3: أبيض + أزرق بحري
- Primary: #ffffff
- Secondary: #f0f4f8
- Accent: #003d5c
- Brand: #0066cc

### Option 4: أبيض + أحمر
- Primary: #ffffff
- Secondary: #f5f5f5
- Accent: #333333
- Brand: #e74c3c

## تغيير الخط

### تغيير الخط العربية
افتح `index.html` وعدّل:
```html
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700&display=swap" rel="stylesheet">
```

الخطوط العربية البديلة:
- Almarai
- Changa
- Dosis
- El Messiri
- Kufi
- Markazi Text
- Yakhdoodjscript

### مثال:
```html
<link href="https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700&display=swap" rel="stylesheet">
```

ثم عدّل `tailwind.config.js`:
```javascript
fontFamily: {
  'arabic': ['Almarai', 'sans-serif'],
}
```

## تغيير اسم المتجر والشعار

1. اذهب إلى لوحة التحكم
2. ادخل إلى الإعدادات
3. غيّر اسم المتجر والشعار

أو قم بتعديل مباشرة في:
- `src/components/Navbar.jsx` - غيّر الاسم في Logo
- أضف صورة الشعار إلى `public/` والرجع إليها

## تغيير حجم البنر والعناصر

في `src/pages/Home.css`:
```css
.banner-section {
  height: 400px;  /* غيّر هنا */
}
```

## تخصيص نص الترحيب والرسائل

جميع الرسائل موجودة في الملفات `*.jsx`:
- `src/pages/Login.jsx` - رسائل التسجيل
- `src/pages/Home.jsx` - رسائل الصفحة الرئيسية
- `src/components/Footer.jsx` - نصوص التذييل

## تغيير الأيقونات والرموز

استخدم أيقونات Unicode بدلاً من مكتبات خارجية:

| الرمز | الوصف |
|------|-------|
| 🛒 | السلة |
| 🎮 | الألعاب |
| 📱 | الجوال |
| 💻 | الكمبيوتر |
| ❮ | سهم يسار |
| ❯ | سهم يمين |

## تخصيص الأزرار والعناصر

### تغيير أنماط الأزرار
في `src/index.css`:
```css
.btn-primary {
  @apply px-6 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition;
}
```

### تغيير ظل (Shadow) الكروت
```css
.card {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);  /* غيّر الأرقام */
}
```

## responsive breakpoints

في `tailwind.config.js`:
```javascript
screens: {
  'sm': '640px',   // Mobile
  'md': '768px',   // Tablet
  'lg': '1024px',  // Desktop
  'xl': '1280px',  // Large Desktop
}
```

## الرسوم المتحركة

تعديل سرعة الانتقال:
```css
transition: all 0.3s ease;  /* غيّر 0.3s */
```

للرسوم المتحركة الأكثر سلاسة: `0.5s`
للأسرع: `0.1s`

## Dark Mode (اختياري)

إذا أردت إضافة وضع مظلم:

```css
@media (prefers-color-scheme: dark) {
  body {
    background-color: #1a1a1a;
    color: #ffffff;
  }
}
```

## نصائح التصميم

1. استخدم نسبة ألوان 60-30-10 (الأساسي - الثانوي - اللون الفاتح)
2. تأكد من التباين للوصول (Accessibility)
3. اختبر الألوان على أجهزة مختلفة
4. استخدم أداة مثل [Coolors.co](https://coolors.co) لإنشاء palettes

## اختبار الألوان

استخدم أدوات قياس النقيض:
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Accessible Colors](https://accessible-colors.com/)
