# خطوات التشغيل

## الخطوة 1: تثبيت المتعلقات
```bash
cd C:\Users\adill\Desktop\BagStore
npm install
```

## الخطوة 2: تشغيل سيرفر التطوير
```bash
npm run dev
```

البرنامج سيفتح على: http://localhost:3000

## الخطوة 3: حفظ في Git

```bash
cd C:\Users\adill\Desktop\BagStore

# تهيئة Git
git init

# إضافة البيانات
git add .

# الـ Commit الأول
git commit -m "Initial commit: React + Supabase BagStore project"

# ربط مع GitHub Remote
git remote add origin https://github.com/LAMKADEMADIL/BagStore-.git

# رفع الكود
git push -u origin main
```

## المشروع يحتوي على:

✅ **صفحة الرئيسية** - Home.jsx
✅ **صفحة المنتجات** - Products.jsx (تتصل مع Supabase)
✅ **لوحة الإدارة** - Admin.jsx (لإضافة منتجات جديدة)
✅ **تكوين Supabase** - lib/supabase.js
✅ **متغيرات البيئة** - .env.local

## المشروع جاهز للتطوير! 🚀
