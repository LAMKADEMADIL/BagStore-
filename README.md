# BagStore - متجر الحقائب الإلكتروني

متجر إلكتروني حديث لبيع الحقائب المدرسية وحقائب السفر والحقائب الأخرى.

## المميزات

- 🛍️ عرض المنتجات بتصميم جميل
- 🛒 سلة التسوق (قيد التطوير)
- 👨‍💼 لوحة إدارة لإضافة المنتجات
- 💾 قاعدة بيانات Supabase PostgreSQL
- 🎨 واجهة مستخدم عربية ومتجاوبة

## التقنيات المستخدمة

- **Frontend**: React + Vite
- **Backend**: Supabase (PostgreSQL)
- **التصميم**: CSS3

## البدء السريع

### المتطلبات
- Node.js 16+
- npm أو yarn

### التثبيت

```bash
# تثبيت المتعلقات
npm install

# تشغيل سيرفر التطوير
npm run dev

# بناء للإنتاج
npm run build
```

## متغيرات البيئة

أنشئ ملف `.env.local`:

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## هيكل المشروع

```
bagstore/
├── src/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   └── Admin.jsx
│   ├── lib/
│   │   └── supabase.js
│   ├── App.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## الجداول في Supabase

- **products**: المنتجات
- **users**: المستخدمين
- **orders**: الطلبات
- **order_items**: تفاصيل الطلبات

## المراحل القادمة

- [ ] نظام المستخدمين والمصادقة
- [ ] سلة التسوق الكاملة
- [ ] نظام الدفع
- [ ] تتبع الطلبات
- [ ] تقييمات المنتجات

## المؤلف

LAMKADEMADIL

## الترخيص

MIT
