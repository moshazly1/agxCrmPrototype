# Algorionix CRM — Real Estate (Prototype)

واجهة أولية (Frontend-only) لنظام CRM متخصص في العقارات، بهوية ألوان AGX المستخرجة من اللوجو.

## المميزات
- 14 وحدة كاملة: Dashboard, Clients, Leads, Projects, Units, Employees, Sales, Contracts, Payments, Tasks, Maintenance, Reports, Settings + Login/Register
- RTL كامل + خط Cairo
- CRUD تفاعلي (إضافة/تعديل/حذف) مع مودالات
- بحث وفلترة على الجداول
- تصميم Dark Premium بألوان AGX

## التقنيات
| التقنية | النسخة |
|---|---|
| Node.js | v22 |
| Vite | 8.4.6 |
| React | 19.3.1 |
| React Router | 7.18.8 |
| Tailwind CSS | 3.4.17 |
| react-icons | 5.7.0 |

## التشغيل

```bash
# 1) تثبيت الحزم
npm install

# 2) تشغيل الـ dev server
npm run dev
```

افتح المتصفح على: `http://localhost:5200`

### بيانات الدخول (Prototype)
- البريد: `admin@alfath.com`
- كلمة المرور: `admin123`

## الألوان (من لوجو AGX)
```
#000c18  agx-darkest  (خلفية داكنة)
#0c1824  agx-dark     (كروت/هيدر)
#122033  agx-card     (بطاقات)
#1e3048  agx-border   (حدود)
#0054a8  agx-blue     (أزرق أساسي)
#0c78cc  agx-bright   (أزرق متوهج)
#c0c0c0  agx-silver   (نص فضي)
```

## هيكل المشروع
```
crm-prototype/
├── index.html              # نقطة الدخول + Tailwind CDN + خط Cairo
├── vite.config.js          # إعدادات Vite (بورت 5200)
├── tailwind.config.js      # ألوان AGX
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx            # Entry point
    ├── App.jsx             # Router (كل الـ routes)
    ├── index.css           # Global CSS + animations
    ├── data.js             # Mock data
    ├── components/
    │   ├── MainLayout.jsx  # Sidebar + Header
    │   ├── Dashboard.jsx   # KPI + activity + tasks
    │   ├── Ui.jsx          # مكونات مشتركة (Table, Badge, StatCard)
    │   └── Modal.jsx       # مودال CRUD
    └── pages/              # 14 صفحة
```

## ملاحظة
هذا prototype للتصميم واختبار التجربة فقط. البيانات كلها mock (في الذاكرة) ولا يوجد backend.
عند بدء التنفيذ التقني سيتم ربط النظام بـ ASP.NET Core + SQL Server.
