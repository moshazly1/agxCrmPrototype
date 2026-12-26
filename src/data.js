// Mock data for the Algorionix Real Estate CRM prototype.
// Everything lives in memory — no backend, no persistence.

export const COMPANY = {
  name: "الفتح للاستثمار العقاري",
  nameEn: "Al-Fath Real Estate",
  plan: "Business",
  planAr: "باقة الأعمال",
  admin: "أحمد محمود",
  adminEn: "Ahmed Mahmoud",
  role: "مدير النظام",
  roleEn: "Admin",
  tenant: "alfath.algorionix.com",
  renewal: "2026-02-01",
};

export const LEAD_SOURCES = [
  { id: "facebook", label: "فيسبوك", labelEn: "Facebook", color: "#1877F2" },
  { id: "whatsapp", label: "واتساب", labelEn: "WhatsApp", color: "#25D366" },
  { id: "website", label: "الموقع الإلكتروني", labelEn: "Website", color: "#6366F1" },
  { id: "referral", label: "توصية عميل", labelEn: "Referral", color: "#10B981" },
  { id: "walkin", label: "زيارة مباشرة", labelEn: "Walk-in", color: "#F59E0B" },
  { id: "call", label: "مكالمة واردة", labelEn: "Inbound Call", color: "#EC4899" },
];

export const PIPELINE_STAGES = [
  { id: "new", label: "جديد", labelEn: "New", color: "#64748B" },
  { id: "contacted", label: "تم التواصل", labelEn: "Contacted", color: "#3B82F6" },
  { id: "interested", label: "مهتم", labelEn: "Interested", color: "#8B5CF6" },
  { id: "meeting", label: "معاينة", labelEn: "Viewing", color: "#F59E0B" },
  { id: "negotiation", label: "تفاوض", labelEn: "Negotiation", color: "#EC4899" },
  { id: "won", label: "تم البيع", labelEn: "Won", color: "#10B981" },
  { id: "lost", label: "مفقود", labelEn: "Lost", color: "#EF4444" },
];

export const ROLES = [
  { id: "admin", label: "مدير النظام", labelEn: "Admin" },
  { id: "manager", label: "مدير المبيعات", labelEn: "Sales Manager" },
  { id: "leader", label: "قائد فريق", labelEn: "Team Leader" },
  { id: "agent", label: "وسيط عقاري", labelEn: "Broker" },
  { id: "finance", label: "محاسب", labelEn: "Accountant" },
];

export const PROJECT_TYPES = [
  { id: "residential", label: "سكني", labelEn: "Residential" },
  { id: "commercial", label: "تجاري", labelEn: "Commercial" },
  { id: "mixed", label: "متعدد الاستخدامات", labelEn: "Mixed-Use" },
  { id: "administrative", label: "إداري", labelEn: "Administrative" },
];

export const PROJECT_STATUS = [
  { id: "selling", label: "تحت البيع", labelEn: "Selling", color: "#10B981" },
  { id: "soon", label: "قريبًا", labelEn: "Coming Soon", color: "#F59E0B" },
  { id: "done", label: "مكتمل", labelEn: "Completed", color: "#64748B" },
];

export const UNIT_TYPES = [
  { id: "apartment", label: "شقة", labelEn: "Apartment" },
  { id: "villa", label: "فيلا", labelEn: "Villa" },
  { id: "townhouse", label: "تاون هاوس", labelEn: "Townhouse" },
  { id: "duplex", label: "دوبلكس", labelEn: "Duplex" },
  { id: "shop", label: "محل تجاري", labelEn: "Shop" },
  { id: "office", label: "مكتب إداري", labelEn: "Office" },
  { id: "chalet", label: "شاليه", labelEn: "Chalet" },
];

export const UNIT_STATUS = [
  { id: "available", label: "متاحة", labelEn: "Available", color: "#10B981" },
  { id: "reserved", label: "محجوزة", labelEn: "Reserved", color: "#F59E0B" },
  { id: "sold", label: "مباعة", labelEn: "Sold", color: "#EF4444" },
  { id: "hold", label: "معلقة", labelEn: "On Hold", color: "#64748B" },
];

export const CITIES = ["القاهرة", "الجيزة", "العاصمة الإدارية", "التجمع الخامس", "الشيخ زايد", "العين السخنة", "الساحل الشمالي", "المنصورة"];

// ---- Projects ----
export const projects = [
  {
    id: "PRJ-001",
    name: "كمبوند النخيل",
    nameEn: "Al Nakheel Compound",
    type: "residential",
    city: "التجمع الخامس",
    address: "التجمع الخامس - شارع التسعين الشمالي",
    developer: "الفتح للاستثمار العقاري",
    status: "selling",
    startDate: "2025-03-01",
    delivery: "2026-09-01",
    totalUnits: 240,
    soldUnits: 178,
    totalValue: 840000000,
    cover: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600",
    description: "كمبوند سكني متكامل يضم فيلات وشقق بتصميمات عصرية ومساحات خضراء واسعة.",
  },
  {
    id: "PRJ-002",
    name: "برج البحرين",
    nameEn: "Al Bahrain Tower",
    type: "administrative",
    city: "العاصمة الإدارية",
    address: "الحي المالي - العاصمة الإدارية الجديدة",
    developer: "الفتح للاستثمار العقاري",
    status: "selling",
    startDate: "2024-11-01",
    delivery: "2026-06-01",
    totalUnits: 120,
    soldUnits: 54,
    totalValue: 560000000,
    cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600",
    description: "أبراج إدارية بواجهات زجاجية في قلب الحي المالي.",
  },
  {
    id: "PRJ-003",
    name: "لؤلؤة الساحل",
    nameEn: "Luluat El Sahel",
    type: "residential",
    city: "الساحل الشمالي",
    address: "الكيلو 55 - طريق الإسكندرية مطروح",
    developer: "الفتح للاستثمار العقاري",
    status: "soon",
    startDate: "2026-02-01",
    delivery: "2027-06-01",
    totalUnits: 90,
    soldUnits: 0,
    totalValue: 320000000,
    cover: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600",
    description: "شاليهات فاخرة بإطلالة مباشرة على البحر.",
  },
  {
    id: "PRJ-004",
    name: "مول الدلتا",
    nameEn: "Delta Mall",
    type: "commercial",
    city: "المنصورة",
    address: "وسط مدينة المنصورة",
    developer: "شراكة الدلتا",
    status: "done",
    startDate: "2023-01-01",
    delivery: "2025-01-01",
    totalUnits: 60,
    soldUnits: 60,
    totalValue: 210000000,
    cover: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=600",
    description: "مول تجاري متكامل بمحلات ومطاعم.",
  },
  {
    id: "PRJ-005",
    name: "سما زايد",
    nameEn: "Sama Zayed",
    type: "mixed",
    city: "الشيخ زايد",
    address: "الشيخ زايد - المنطقة السابعة",
    developer: "الفتح للاستثمار العقاري",
    status: "selling",
    startDate: "2025-01-15",
    delivery: "2026-12-01",
    totalUnits: 150,
    soldUnits: 38,
    totalValue: 470000000,
    cover: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600",
    description: "مشروع متعدد الاستخدامات يجمع بين الإداري والسكني.",
  },
];

// ---- Units ----
export const units = [
  { id: "U-1001", projectId: "PRJ-001", code: "N-A-101", type: "apartment", building: "A", floor: 1, area: 130, bedrooms: 2, bathrooms: 2, price: 3200000, status: "sold", owner: "محمد السيد", orientation: "شمال شرق", view: "حديقة", finishing: "متشطب" },
  { id: "U-1002", projectId: "PRJ-001", code: "N-A-102", type: "apartment", building: "A", floor: 1, area: 140, bedrooms: 3, bathrooms: 2, price: 3500000, status: "reserved", owner: "سارة عبدالله", orientation: "جنوب غرب", view: "حديقة", finishing: "متشطب" },
  { id: "U-1003", projectId: "PRJ-001", code: "N-A-103", type: "apartment", building: "A", floor: 2, area: 145, bedrooms: 3, bathrooms: 2, price: 3700000, status: "available", owner: null, orientation: "شمال غرب", view: "حديقة", finishing: "نصف تشطيب" },
  { id: "U-1004", projectId: "PRJ-001", code: "N-B-201", type: "villa", building: "B", floor: 1, area: 240, bedrooms: 4, bathrooms: 3, price: 7400000, status: "available", owner: null, orientation: "جنوب شرق", view: "حمام سباحة", finishing: "متشطب" },
  { id: "U-1005", projectId: "PRJ-001", code: "N-B-202", type: "villa", building: "B", floor: 1, area: 250, bedrooms: 5, bathrooms: 4, price: 8100000, status: "sold", owner: "خالد إبراهيم", orientation: "شمال", view: "حمام سباحة", finishing: "متشطب" },
  { id: "U-1006", projectId: "PRJ-001", code: "N-C-301", type: "townhouse", building: "C", floor: 1, area: 175, bedrooms: 3, bathrooms: 3, price: 4300000, status: "hold", owner: null, orientation: "شرق", view: "حديقة", finishing: "متشطب" },
  { id: "U-1007", projectId: "PRJ-001", code: "N-C-302", type: "duplex", building: "C", floor: 1, area: 210, bedrooms: 4, bathrooms: 3, price: 5200000, status: "available", owner: null, orientation: "غرب", view: "حمام سباحة", finishing: "نصف تشطيب" },
  { id: "U-1008", projectId: "PRJ-002", code: "B-05-01", type: "office", building: "Tower", floor: 5, area: 85, bedrooms: 0, bathrooms: 1, price: 2100000, status: "available", owner: null, orientation: "شمال شرق", view: "العاصمة", finishing: "متشطب" },
  { id: "U-1009", projectId: "PRJ-002", code: "B-05-02", type: "office", building: "Tower", floor: 5, area: 110, bedrooms: 0, bathrooms: 2, price: 2750000, status: "reserved", owner: "شركة النور", orientation: "شمال غرب", view: "العاصمة", finishing: "متشطب" },
  { id: "U-1010", projectId: "PRJ-002", code: "B-06-01", type: "office", building: "Tower", floor: 6, area: 95, bedrooms: 0, bathrooms: 1, price: 2350000, status: "sold", owner: "شركة مصر للمقاولات", orientation: "شرق", view: "العاصمة", finishing: "متشطب" },
  { id: "U-1011", projectId: "PRJ-002", code: "B-01-01", type: "shop", building: "Tower", floor: 0, area: 55, bedrooms: 0, bathrooms: 1, price: 3300000, status: "available", owner: null, orientation: "شارع رئيسي", view: "الشارع", finishing: "متشطب" },
  { id: "U-1012", projectId: "PRJ-003", code: "L-01-01", type: "chalet", building: "S1", floor: 1, area: 90, bedrooms: 2, bathrooms: 1, price: 3100000, status: "available", owner: null, orientation: "بحر", view: "بحر", finishing: "متشطب" },
  { id: "U-1013", projectId: "PRJ-003", code: "L-01-02", type: "chalet", building: "S1", floor: 1, area: 105, bedrooms: 3, bathrooms: 2, price: 3600000, status: "available", owner: null, orientation: "بحر", view: "بحر", finishing: "نصف تشطيب" },
  { id: "U-1014", projectId: "PRJ-004", code: "D-G-01", type: "shop", building: "Mall", floor: 0, area: 70, bedrooms: 0, bathrooms: 1, price: 4200000, status: "sold", owner: "مطاعم البركة", orientation: "شارع", view: "شارع", finishing: "متشطب" },
  { id: "U-1015", projectId: "PRJ-004", code: "D-G-02", type: "shop", building: "Mall", floor: 0, area: 45, bedrooms: 0, bathrooms: 1, price: 2500000, status: "sold", owner: "صيدلية الشفاء", orientation: "شارع", view: "شارع", finishing: "متشطب" },
  { id: "U-1016", projectId: "PRJ-005", code: "S-A-01", type: "apartment", building: "A", floor: 1, area: 120, bedrooms: 2, bathrooms: 2, price: 2900000, status: "available", owner: null, orientation: "شرق", view: "حديقة", finishing: "متشطب" },
  { id: "U-1017", projectId: "PRJ-005", code: "S-A-02", type: "apartment", building: "A", floor: 2, area: 135, bedrooms: 3, bathrooms: 2, price: 3300000, status: "available", owner: null, orientation: "غرب", view: "حديقة", finishing: "متشطب" },
  { id: "U-1018", projectId: "PRJ-005", code: "S-B-01", type: "office", building: "B", floor: 1, area: 80, bedrooms: 0, bathrooms: 1, price: 2400000, status: "reserved", owner: "شركة الأمل", orientation: "شرق", view: "حديقة", finishing: "متشطب" },
  { id: "U-1019", projectId: "PRJ-005", code: "S-B-02", type: "office", building: "B", floor: 2, area: 90, bedrooms: 0, bathrooms: 1, price: 2700000, status: "available", owner: null, orientation: "شمال", view: "حديقة", finishing: "متشطب" },
  { id: "U-1020", projectId: "PRJ-001", code: "N-D-401", type: "apartment", building: "D", floor: 4, area: 150, bedrooms: 3, bathrooms: 2, price: 3900000, status: "available", owner: null, orientation: "شمال شرق", view: "حديقة", finishing: "متشطب" },
];

// ---- Sales Accounts (the "sales account" an ops/finance user mints per rep) ----
// Each gets a personal account code, a commission %, and a target. The operations role
// can create these; the account shows up on that rep's Sales page.
export const salesAccounts = [
  { id: "SA-001", employeeId: "E-002", code: "SL-1002", name: "مصطفى كامل", commissionRate: 2.5, target: 20000000, achieved: 17400000, active: true, openedAt: "2023-03-02", openedBy: "E-008" },
  { id: "SA-002", employeeId: "E-003", code: "SL-1003", name: "نهى عبد الرحمن", commissionRate: 2.0, target: 8000000, achieved: 6200000, active: true, openedAt: "2024-02-14", openedBy: "E-008" },
  { id: "SA-003", employeeId: "E-004", code: "SL-1004", name: "كريم الشاذلي", commissionRate: 1.5, target: 5000000, achieved: 4300000, active: true, openedAt: "2024-05-20", openedBy: "E-008" },
  { id: "SA-004", employeeId: "E-005", code: "SL-1005", name: "منة حسام", commissionRate: 1.5, target: 4500000, achieved: 3800000, active: true, openedAt: "2024-06-01", openedBy: "E-002" },
  { id: "SA-005", employeeId: "E-006", code: "SL-1006", name: "يوسف طارق", commissionRate: 1.5, target: 4000000, achieved: 1900000, active: false, openedAt: "2025-01-15", openedBy: "E-002" },
];

// ---- Employees & Brokers ----
export const employees = [
  { id: "E-001", name: "أحمد محمود", nameEn: "Ahmed Mahmoud", role: "admin", phone: "01001234567", email: "ahmed@alfath.com", target: 0, achieved: 0, status: "active", joinedAt: "2023-01-10", avatar: "أ" },
  { id: "E-002", name: "مصطفى كامل", nameEn: "Mostafa Kamel", role: "manager", phone: "01102223344", email: "mostafa@alfath.com", target: 20000000, achieved: 17400000, status: "active", joinedAt: "2023-03-02", avatar: "م" },
  { id: "E-003", name: "نهى عبد الرحمن", nameEn: "Noha Abdelrahman", role: "leader", phone: "01234567890", email: "noha@alfath.com", target: 8000000, achieved: 6200000, status: "active", joinedAt: "2024-02-14", avatar: "ن" },
  { id: "E-004", name: "كريم الشاذلي", nameEn: "Karim El Shazly", role: "agent", phone: "01098765432", email: "karim@alfath.com", target: 5000000, achieved: 4300000, status: "active", joinedAt: "2024-05-20", avatar: "ك" },
  { id: "E-005", name: "منة حسام", nameEn: "Mennah Hossam", role: "agent", phone: "01555512345", email: "mennah@alfath.com", target: 4500000, achieved: 3800000, status: "active", joinedAt: "2024-06-01", avatar: "م" },
  { id: "E-006", name: "يوسف طارق", nameEn: "Youssef Tarek", role: "agent", phone: "01112223334", email: "youssef@alfath.com", target: 4000000, achieved: 1900000, status: "active", joinedAt: "2025-01-15", avatar: "ي" },
  { id: "E-007", name: "سلمى عادل", nameEn: "Salma Adel", role: "agent", phone: "01277776666", email: "salma@alfath.com", target: 4000000, achieved: 2900000, status: "active", joinedAt: "2025-03-10", avatar: "س" },
  { id: "E-008", name: "رامي فؤاد", nameEn: "Ramy Fouad", role: "finance", phone: "01033332222", email: "ramy@alfath.com", target: 0, achieved: 0, status: "active", joinedAt: "2023-09-05", avatar: "ر" },
  { id: "E-009", name: "عمر حسان", nameEn: "Omar Hassan", role: "agent", phone: "01511112222", email: "omar@alfath.com", target: 3500000, achieved: 0, status: "inactive", joinedAt: "2024-08-01", avatar: "ع" },
];

// ---- TeleLeads (phone-captures from the call center) ----
export const teleLeads = [
  { id: "TL-001", caller: "01000001111", name: "أحمد سمير", duration: "04:32", status: "completed", agentId: "E-004", time: "09:15", date: "2026-01-22", outcome: "مهتم بكمبوند النخيل - ميعاد معاينة" },
  { id: "TL-002", caller: "01223456789", name: "نور الهدى", duration: "01:05", status: "failed", agentId: "E-005", time: "09:40", date: "2026-01-22", outcome: "خط مشغول - إعادة الاتصال 5 مساءً" },
  { id: "TL-003", caller: "01098765432", name: "مصطفى غانم", duration: "06:20", status: "followup", agentId: "E-004", time: "10:05", date: "2026-01-22", outcome: "سعر المحل التجاري - يرسل عرضًا خلال 48 ساعة" },
  { id: "TL-004", caller: "01155667788", name: "هالة مصطفى", duration: "03:11", status: "completed", agentId: "E-006", time: "11:30", date: "2026-01-22", outcome: "شاليهات الساحل - مرسلة الكاتالوج" },
  { id: "TL-005", caller: "01511223344", name: "جاسر عادل", duration: "00:48", status: "failed", agentId: "E-007", time: "12:15", date: "2026-01-22", outcome: "رقم غير متاح" },
  { id: "TL-006", caller: "01044332211", name: "منى فؤاد", duration: "05:44", status: "completed", agentId: "E-005", time: "13:00", date: "2026-01-22", outcome: "تفاوض على قسط التاون هاوس" },
  { id: "TL-007", caller: "01265432109", name: "وليد حسنين", duration: "02:26", status: "followup", agentId: "E-006", time: "14:30", date: "2026-01-22", outcome: "مكتب إداري - عايز المعاينة الأسبوع الجاي" },
  { id: "TL-008", caller: "01087654321", name: "شيماء كمال", duration: "07:02", status: "completed", agentId: "E-004", time: "15:45", date: "2026-01-22", outcome: "مستثمر - فيلا في النخيل" },
];

export const TELE_STATUS = [
  { id: "completed", label: "تم الاتصال", tone: "emerald" },
  { id: "followup", label: "متابعة مطلوبة", tone: "amber" },
  { id: "failed", label: "فشل الاتصال", tone: "rose" },
];

// ---- Brokers (external agents who bring leads / units) ----
export const brokers = [
  { id: "BR-001", name: "م/ خالد منصور", phone: "01111222233", company: "منصور العقارية", dealsClosed: 3, totalValue: 9600000, commission: 120000, status: "active", since: "2024-03-01" },
  { id: "BR-002", name: "أ/ سارة فتحي", phone: "01233334444", company: "فتحي للاستشارات", dealsClosed: 2, totalValue: 6500000, commission: 80000, status: "active", since: "2024-07-15" },
  { id: "BR-003", name: "م/ ياسر درويش", phone: "01055556666", company: "—", dealsClosed: 1, totalValue: 3300000, commission: 40000, status: "active", since: "2025-02-20" },
  { id: "BR-004", name: "أ/ مريم حبيب", phone: "01144445555", company: "حبيب للعقارات", dealsClosed: 0, totalValue: 0, commission: 0, status: "inactive", since: "2023-11-05" },
  { id: "BR-005", name: "م/ عمرو قنawi", phone: "01299998888", company: "قنawi العقارية", dealsClosed: 2, totalValue: 7100000, commission: 88000, status: "active", since: "2025-01-10" },
];

// ---- Owners (property owners supplying units to the platform) ----
export const owners = [
  { id: "OW-001", name: "شركة الأرض الذهبية", phone: "01022334455", propertyType: "قطع أراضٍ", units: 24, city: "الشيخ زايد", since: "2024-06-01", status: "active" },
  { id: "OW-002", name: "المهندس رفاعي طه", phone: "01111000022", propertyType: "فيلات", units: 6, city: "التجمع الخامس", since: "2025-01-08", status: "active" },
  { id: "OW-003", name: "عائلة الشافعي", phone: "01033445566", propertyType: "شقق", units: 12, city: "القاهرة - المعادي", since: "2024-10-12", status: "active" },
  { id: "OW-004", name: "شركة أفق التطوير", phone: "01255667788", propertyType: "محلات", units: 40, city: "المنصورة", since: "2025-03-30", status: "pending" },
  { id: "OW-005", name: "المستثمر هاني رضوان", phone: "01566778899", propertyType: "شاليهات", units: 8, city: "الساحل الشمالي", since: "2025-08-19", status: "active" },
];

// ---- Developer Companies (builders / suppliers of projects) ----
export const devCompanies = [
  { id: "DC-001", name: "مقاولات النيل", owner: "أ/ محمود النيل", admin: "م/ طارق عبده", phone: "01099887766", location: "القاهرة - التجمع", docs: "مكتملة", channels: ["فيسبوك", "مكالمات"], projectsCount: 2, deliveryRate: 92, status: "on_time", notes: "سجل تسليم ممتاز" },
  { id: "DC-002", name: "أوراكل للتطوير", owner: "أ/ إبراهيم فوزي", admin: "م/ سامح النجار", phone: "01122334455", location: "الجيزة - زايد", docs: "ناقصة (رخصة)", channels: ["واتساب", "توصيات"], projectsCount: 1, deliveryRate: 78, status: "delayed", notes: "تأخر في تسليم 45 يوم" },
  { id: "DC-003", name: "شركة الدلتا للإنشاءات", owner: "أ/ سعيد المنصوري", admin: "م/ وليد سرى", phone: "01244556677", location: "المنصورة", docs: "مكتملة", channels: ["موقع", "فيسبوك"], projectsCount: 1, deliveryRate: 100, status: "on_time", notes: "ملتزمة جداً" },
];

// ---- System users (login accounts with roles) ----
export const users = [
  { id: "U-001", name: "أحمد محمود", email: "ahmed@alfath.com", role: "admin", status: "active", lastActive: "2026-01-22 09:12", employeeId: "E-001" },
  { id: "U-002", name: "مصطفى كامل", email: "mostafa@alfath.com", role: "manager", status: "active", lastActive: "2026-01-22 08:44", employeeId: "E-002" },
  { id: "U-003", name: "نهى عبد الرحمن", email: "noha@alfath.com", role: "leader", status: "active", lastActive: "2026-01-21 17:20", employeeId: "E-003" },
  { id: "U-004", name: "كريم الشاذلي", email: "karim@alfath.com", role: "agent", status: "active", lastActive: "2026-01-22 07:58", employeeId: "E-004" },
  { id: "U-005", name: "منة حسام", email: "mennah@alfath.com", role: "agent", status: "active", lastActive: "2026-01-20 14:02", employeeId: "E-005" },
  { id: "U-006", name: "يوسف طارق", email: "youssef@alfath.com", role: "agent", status: "inactive", lastActive: "2025-11-30 11:11", employeeId: "E-006" },
  { id: "U-007", name: "رامي فؤاد", email: "ramy@alfath.com", role: "finance", status: "active", lastActive: "2026-01-22 10:30", employeeId: "E-008" },
];

// ---- Support tickets ----
export const supportTickets = [
  { id: "TK-101", subject: "مشكلة في تصدير التقارير الشهرية", category: "تقنية", priority: "high", status: "open", createdAt: "2026-01-18", assignee: "فريق الدعم" },
  { id: "TK-102", subject: "إضافة صلاحيات جديدة لموظف", category: "حسابات", priority: "medium", status: "in_progress", createdAt: "2026-01-15", assignee: "عبد الله (دعم)" },
  { id: "TK-103", subject: "سؤال عن خطة السداد المتغيرة", category: "استفسار", priority: "low", status: "resolved", createdAt: "2026-01-10", assignee: "مريم (دعم)" },
  { id: "TK-104", subject: "بطء شاشة العقود عند الطباعة", category: "أداء", priority: "high", status: "open", createdAt: "2026-01-21", assignee: "—" },
];

export const TICKET_STATUS = [
  { id: "open", label: "مفتوح", tone: "rose" },
  { id: "in_progress", label: "قيد الحل", tone: "amber" },
  { id: "resolved", label: "تم الحل", tone: "emerald" },
];

// ---- Leads ----
// duplicateKey = normalized phone; leads sharing it are "duplicates".
// channels[] = history of channel switches (oldest first) — solves "old channel still shows".
export const leads = [
  { id: "L-2001", name: "محمد علي حسن", phone: "01011112222", email: "mohamed.ali@gmail.com", source: "facebook", stage: "new", projectId: "PRJ-001", budget: 3500000, assignedTo: "E-004", createdAt: "2026-01-18", lastTouchedAt: "2026-01-18", channel: "whatsapp", channels: [{ channel: "whatsapp", at: "2026-01-18" }], note: "يسأل عن شقق 3 غرف", score: 72 },
  { id: "L-2002", name: "سارة أحمد", phone: "01122223333", email: "sara.a@yahoo.com", source: "whatsapp", stage: "contacted", projectId: "PRJ-001", budget: 4000000, assignedTo: "E-005", createdAt: "2026-01-17", lastTouchedAt: "2026-01-19", channel: "whatsapp", channels: [{ channel: "whatsapp", at: "2026-01-17" }], note: "مهتمة بالفيلا", score: 85 },
  { id: "L-2003", name: "عبد الرحمن سعيد", phone: "01233334444", email: "abd.rahman@outlook.com", source: "website", stage: "interested", projectId: "PRJ-002", budget: 2500000, assignedTo: "E-006", createdAt: "2026-01-16", lastTouchedAt: "2026-01-18", channel: "email", channels: [{ channel: "email", at: "2026-01-16" }], note: "شركة تبحث عن مكتب إداري", score: 78 },
  { id: "L-2004", name: "فاطمة محمد", phone: "01044445555", email: "fatma.m@gmail.com", source: "referral", stage: "meeting", projectId: "PRJ-001", budget: 3200000, assignedTo: "E-007", createdAt: "2026-01-15", lastTouchedAt: "2026-01-21", channel: "call", channels: [{ channel: "call", at: "2026-01-15" }, { channel: "whatsapp", at: "2026-01-21" }], note: "موعد معاينة يوم الأربعاء", score: 90 },
  { id: "L-2005", name: "كريم إبراهيم", phone: "01555556666", email: "karim.ibrahim@gmail.com", source: "walkin", stage: "negotiation", projectId: "PRJ-005", budget: 3000000, assignedTo: "E-004", createdAt: "2026-01-12", lastTouchedAt: "2026-01-20", channel: "call", channels: [{ channel: "call", at: "2026-01-12" }], note: "يتفاوض على السعر", score: 88 },
  { id: "L-2006", name: "منى سيد", phone: "01266667777", email: "mona.sayed@gmail.com", source: "facebook", stage: "won", projectId: "PRJ-001", budget: 3700000, assignedTo: "E-005", createdAt: "2026-01-08", lastTouchedAt: "2026-01-12", channel: "whatsapp", channels: [{ channel: "whatsapp", at: "2026-01-08" }], note: "تم البيع - وحدة N-A-102", score: 100 },
  { id: "L-2007", name: "حسام الدين", phone: "01077778888", email: "hossam.d@hotmail.com", source: "call", stage: "lost", projectId: "PRJ-002", budget: 2000000, assignedTo: "E-006", createdAt: "2026-01-05", lastTouchedAt: "2026-01-09", channel: "call", channels: [{ channel: "call", at: "2026-01-05" }], note: "اختار مشروع منافس", score: 25 },
  { id: "L-2008", name: "ياسمين طارق", phone: "01188889999", email: "yasmine.tarek@gmail.com", source: "website", stage: "new", projectId: "PRJ-003", budget: 3300000, assignedTo: null, createdAt: "2026-01-19", lastTouchedAt: "2026-01-19", channel: "email", channels: [{ channel: "email", at: "2026-01-19" }], note: "استفسار عن الشاليهات", score: 65 },
  { id: "L-2009", name: "علاء الدين", phone: "01299990000", email: "alaa.din@gmail.com", source: "referral", stage: "contacted", projectId: "PRJ-005", budget: 2800000, assignedTo: "E-007", createdAt: "2026-01-18", lastTouchedAt: "2026-01-22", channel: "whatsapp", channels: [{ channel: "whatsapp", at: "2026-01-18" }, { channel: "call", at: "2026-01-22" }], note: "عميل توصية - اهتمام كبير", score: 82 },
  { id: "L-2010", name: "شيرين نبيل", phone: "01010101010", email: "sherine.n@gmail.com", source: "whatsapp", stage: "interested", projectId: "PRJ-001", budget: 3600000, assignedTo: "E-006", createdAt: "2026-01-14", lastTouchedAt: "2026-01-14", channel: "whatsapp", channels: [{ channel: "whatsapp", at: "2026-01-14" }], note: "تريد شقة 3 غرف", score: 76 },
  { id: "L-2011", name: "عماد الدين", phone: "01121212121", email: "emad.din@gmail.com", source: "facebook", stage: "meeting", projectId: "PRJ-002", budget: 2700000, assignedTo: "E-004", createdAt: "2026-01-13", lastTouchedAt: "2026-01-18", channel: "whatsapp", channels: [{ channel: "whatsapp", at: "2026-01-13" }], note: "معاينة مكتبين", score: 80 },
  { id: "L-2012", name: "رانيا سامي", phone: "01232323232", email: "rania.samy@gmail.com", source: "walkin", stage: "negotiation", projectId: "PRJ-001", budget: 4500000, assignedTo: "E-005", createdAt: "2026-01-10", lastTouchedAt: "2026-01-21", channel: "call", channels: [{ channel: "call", at: "2026-01-10" }], note: "تفاوض على تاون هاوس", score: 87 },
  // Seeded duplicate pair: same person re-imported with formatting variants (+20 prefix / spaces).
  { id: "L-2013", name: "مصطفى غانم", phone: "01543434343", email: "mostafa.ghanem@gmail.com", source: "call", stage: "new", projectId: "PRJ-004", budget: 4300000, assignedTo: null, createdAt: "2026-01-15", lastTouchedAt: "2026-01-15", channel: "call", channels: [{ channel: "call", at: "2026-01-15" }], note: "استفسار محل تجاري", score: 60 },
  { id: "L-2016", name: "مصطفى غانم", phone: "+20 154 343 4343", email: "mostafa.ghanem@gmail.com", source: "facebook", stage: "new", projectId: "PRJ-004", budget: 4300000, assignedTo: "E-004", createdAt: "2026-01-22", lastTouchedAt: "2026-01-22", channel: "whatsapp", channels: [{ channel: "facebook", at: "2026-01-22" }], note: "نفس العميل - ادخال من صفحة الفيسبوك", score: 70 },
  { id: "L-2014", name: "دينا رفعت", phone: "01054545454", email: "dina.refaat@gmail.com", source: "website", stage: "won", projectId: "PRJ-001", budget: 3500000, assignedTo: "E-007", createdAt: "2026-01-04", lastTouchedAt: "2026-01-08", channel: "email", channels: [{ channel: "email", at: "2026-01-04" }], note: "تم البيع - وحدة N-A-103", score: 100 },
  { id: "L-2015", name: "طارق شوقي", phone: "01165656565", email: "tarek.shawky@gmail.com", source: "referral", stage: "lost", projectId: "PRJ-003", budget: 2900000, assignedTo: "E-006", createdAt: "2026-01-03", lastTouchedAt: "2026-01-03", channel: "whatsapp", channels: [{ channel: "whatsapp", at: "2026-01-03" }], note: "غير جاهز للشراء الآن", score: 20 },
];

// Normalize a phone to digits only, and to Egyptian mobile (strip +20 / 00200).
export const normalizePhone = (raw) => {
  let d = (raw || "").replace(/\D/g, "");
  if (d.startsWith("20")) d = d.slice(2);
  if (d.startsWith("0020")) d = d.slice(4);
  if (!d.startsWith("0") && d.length === 10) d = "0" + d;
  return d;
};

export const duplicateKey = (phone) => normalizePhone(phone);

// ---- Clients (converted leads / buyers) ----
export const clients = [
  { id: "C-3001", name: "محمد السيد أحمد", nameEn: "Mohamed El Sayed", phone: "01001998877", email: "m.el-sayed@gmail.com", idNumber: "29801121234567", type: "buyer", city: "القاهرة", address: "مدينة نصر - الحي السابع", assignedTo: "E-004", leadsCount: 2, dealsCount: 1, totalValue: 3200000, createdAt: "2024-11-12", tags: ["عميل مميز"], avatar: "م" },
  { id: "C-3002", name: "سارة عبدالله", nameEn: "Sara Abdallah", phone: "01112345678", email: "sara.abdallah@gmail.com", idNumber: "29905151234567", type: "buyer", city: "الجيزة", address: "الشيخ زايد - الحي الأول", assignedTo: "E-005", leadsCount: 1, dealsCount: 1, totalValue: 3500000, createdAt: "2025-01-08", tags: [], avatar: "س" },
  { id: "C-3003", name: "خالد إبراهيم", nameEn: "Khaled Ibrahim", phone: "01234567890", email: "khaled.ibrahim@gmail.com", idNumber: "29002171234567", type: "investor", city: "التجمع الخامس", address: "التجمع - بيت الوطن", assignedTo: "E-004", leadsCount: 3, dealsCount: 2, totalValue: 11200000, createdAt: "2024-08-22", tags: ["مستثمر"], avatar: "خ" },
  { id: "C-3004", name: "شركة النور للمقاولات", nameEn: "Al Noor Contracting", phone: "01555123456", email: "info@alnoor.com", idNumber: "64201123456789", type: "company", city: "العاصمة الإدارية", address: "الحي المالي", assignedTo: "E-006", leadsCount: 2, dealsCount: 1, totalValue: 2750000, createdAt: "2025-02-15", tags: ["شركة"], avatar: "ن" },
  { id: "C-3005", name: "شركة مصر للمقاولات", nameEn: "Misr Contracting", phone: "01099887766", email: "sales@misr-con.com", idNumber: "70101123450001", type: "company", city: "القاهرة", address: "المعادي", assignedTo: "E-007", leadsCount: 1, dealsCount: 1, totalValue: 2350000, createdAt: "2024-12-01", tags: ["شركة", "عميل مميز"], avatar: "م" },
  { id: "C-3006", name: "مطاعم البركة", nameEn: "Al Baraka Restaurants", phone: "01233445566", email: "baraka@rest.com", idNumber: "59805121230015", type: "company", city: "المنصورة", address: "شارع الجيش", assignedTo: "E-005", leadsCount: 0, dealsCount: 1, totalValue: 4200000, createdAt: "2024-07-19", tags: ["شركة"], avatar: "ب" },
  { id: "C-3007", name: "دينا رفعت", nameEn: "Dina Refaat", phone: "01054545454", email: "dina.refaat@gmail.com", idNumber: "29603151234567", type: "buyer", city: "القاهرة", address: "المعادي", assignedTo: "E-007", leadsCount: 1, dealsCount: 1, totalValue: 3700000, createdAt: "2025-12-20", tags: [], avatar: "د" },
  { id: "C-3008", name: "محمد فوزي", nameEn: "Mohamed Fouzy", phone: "01077889900", email: "mohamed.fouzy@gmail.com", idNumber: "29504011234568", type: "buyer", city: "التجمع الخامس", address: "التجمع الخامس - الحي 5", assignedTo: "E-004", leadsCount: 1, dealsCount: 1, totalValue: 3900000, createdAt: "2026-01-15", tags: ["عميل جديد"], avatar: "م" },
];

// "Fresh" = registered within the last 60 days (against the dataset's now = 2026-01-22)
export const FRESH_CUTOFF = "2025-11-23";

// ---- Deals / Reservations ----
export const deals = [
  { id: "D-4001", clientId: "C-3001", unitId: "U-1001", projectId: "PRJ-001", agentId: "E-004", type: "sale", status: "completed", price: 3200000, reservationDate: "2025-11-02", contractId: "CT-5001", commissionRate: 2.5 },
  { id: "D-4002", clientId: "C-3002", unitId: "U-1002", projectId: "PRJ-001", agentId: "E-005", type: "sale", status: "reserved", price: 3500000, reservationDate: "2026-01-12", contractId: null, commissionRate: 2.5 },
  { id: "D-4003", clientId: "C-3003", unitId: "U-1005", projectId: "PRJ-001", agentId: "E-004", type: "sale", status: "completed", price: 8100000, reservationDate: "2025-09-14", contractId: "CT-5002", commissionRate: 2.5 },
  { id: "D-4004", clientId: "C-3004", unitId: "U-1009", projectId: "PRJ-002", agentId: "E-006", type: "sale", status: "reserved", price: 2750000, reservationDate: "2026-01-19", contractId: null, commissionRate: 2.5 },
  { id: "D-4005", clientId: "C-3005", unitId: "U-1010", projectId: "PRJ-002", agentId: "E-007", type: "sale", status: "completed", price: 2350000, reservationDate: "2025-12-05", contractId: "CT-5003", commissionRate: 2.5 },
  { id: "D-4006", clientId: "C-3006", unitId: "U-1014", projectId: "PRJ-004", agentId: "E-005", type: "sale", status: "completed", price: 4200000, reservationDate: "2025-08-21", contractId: "CT-5004", commissionRate: 2.5 },
  { id: "D-4007", clientId: "C-3007", unitId: "U-1002", projectId: "PRJ-001", agentId: "E-007", type: "sale", status: "completed", price: 3500000, reservationDate: "2025-12-22", contractId: "CT-5005", commissionRate: 2.5 },
  { id: "D-4008", clientId: "C-3001", unitId: "U-1003", projectId: "PRJ-001", agentId: "E-004", type: "sale", status: "pending", price: 3700000, reservationDate: "2026-01-20", contractId: null, commissionRate: 2.5 },
  { id: "D-4009", clientId: "C-3003", unitId: "U-1008", projectId: "PRJ-002", agentId: "E-004", type: "sale", status: "pending", price: 2100000, reservationDate: "2026-01-21", contractId: null, commissionRate: 2.5 },
  { id: "D-4010", clientId: "C-3004", unitId: "U-1018", projectId: "PRJ-005", agentId: "E-006", type: "rent", status: "reserved", price: 30000, reservationDate: "2026-01-15", contractId: null, commissionRate: 5 },
];

// ---- Contracts ----
export const contracts = [
  { id: "CT-5001", dealId: "D-4001", clientId: "C-3001", unitId: "U-1001", projectId: "PRJ-001", contractType: "sale", status: "active", signedAt: "2025-11-05", deliveryDate: "2026-09-01", totalAmount: 3500000, paidAmount: 1400000, downPayment: 700000, installments: 24, package: "شقة N-A-102", notes: "عقد بيع نهائي - سداد على 3 سنوات" },
  { id: "CT-5002", dealId: "D-4003", clientId: "C-3003", unitId: "U-1005", projectId: "PRJ-001", contractType: "sale", status: "active", signedAt: "2025-09-18", deliveryDate: "2026-09-01", totalAmount: 8100000, paidAmount: 2430000, downPayment: 1620000, installments: 36, package: "فيلا N-B-202", notes: "عقد بيع - خطة سداد ممتدة" },
  { id: "CT-5003", dealId: "D-4005", clientId: "C-3005", unitId: "U-1010", projectId: "PRJ-002", contractType: "sale", status: "active", signedAt: "2025-12-08", deliveryDate: "2026-06-01", totalAmount: 2350000, paidAmount: 2350000, downPayment: 2350000, installments: 1, package: "مكتب B-06-01", notes: "سداد كامل" },
  { id: "CT-5004", dealId: "D-4006", clientId: "C-3006", unitId: "U-1014", projectId: "PRJ-004", contractType: "sale", status: "active", signedAt: "2025-08-25", deliveryDate: "2025-01-01", totalAmount: 4200000, paidAmount: 1680000, downPayment: 840000, installments: 20, package: "محل D-G-01", notes: "عقد محل تجاري - سداد شهري" },
  { id: "CT-5005", dealId: "D-4007", clientId: "C-3007", unitId: "U-1002", projectId: "PRJ-001", contractType: "sale", status: "active", signedAt: "2025-12-28", deliveryDate: "2026-09-01", totalAmount: 3500000, paidAmount: 1050000, downPayment: 700000, installments: 24, package: "شقة N-A-102", notes: "خطة سداد على 24 شهر" },
  { id: "CT-5006", dealId: "D-4002", clientId: "C-3002", unitId: "U-1002", projectId: "PRJ-001", contractType: "sale", status: "draft", signedAt: null, deliveryDate: "2026-09-01", totalAmount: 3500000, paidAmount: 0, downPayment: 350000, installments: 36, package: "شقة N-A-102", notes: "بانتظار التوقيع" },
  { id: "CT-5007", dealId: "D-4010", clientId: "C-3004", unitId: "U-1018", projectId: "PRJ-005", contractType: "rent", status: "active", signedAt: "2026-01-16", deliveryDate: "2026-01-16", totalAmount: 360000, paidAmount: 90000, downPayment: 90000, installments: 4, package: "مكتب S-B-01", notes: "إيجار سنوي - 4 دفعات" },
];

// ---- Payments ----
export const payments = [
  { id: "PY-6001", contractId: "CT-5001", clientId: "C-3001", amount: 700000, method: "bank", status: "paid", dueDate: "2025-11-05", paidDate: "2025-11-05", ref: "TRF-1001", desc: "دفعة أولى" },
  { id: "PY-6002", contractId: "CT-5001", clientId: "C-3001", amount: 700000, method: "bank", status: "paid", dueDate: "2025-12-05", paidDate: "2025-12-06", ref: "TRF-1024", desc: "قسط شهري" },
  { id: "PY-6003", contractId: "CT-5001", clientId: "C-3001", amount: 700000, method: "bank", status: "pending", dueDate: "2026-02-05", paidDate: null, ref: null, desc: "قسط شهري" },
  { id: "PY-6004", contractId: "CT-5001", clientId: "C-3001", amount: 700000, method: "cash", status: "overdue", dueDate: "2026-01-05", paidDate: null, ref: null, desc: "قسط يناير" },
  { id: "PY-6005", contractId: "CT-5002", clientId: "C-3003", amount: 1620000, method: "bank", status: "paid", dueDate: "2025-09-18", paidDate: "2025-09-18", ref: "TRF-2001", desc: "دفعة أولى" },
  { id: "PY-6006", contractId: "CT-5002", clientId: "C-3003", amount: 225000, method: "bank", status: "paid", dueDate: "2025-12-18", paidDate: "2025-12-18", ref: "TRF-2099", desc: "قسط فصل" },
  { id: "PY-6007", contractId: "CT-5002", clientId: "C-3003", amount: 225000, method: "bank", status: "pending", dueDate: "2026-03-18", paidDate: null, ref: null, desc: "قسط فصل" },
  { id: "PY-6003", contractId: "CT-5003", clientId: "C-3005", amount: 2350000, method: "bank", status: "paid", dueDate: "2025-12-08", paidDate: "2025-12-10", ref: "TRF-3001", desc: "سداد كامل" },
  { id: "PY-6008", contractId: "CT-5004", clientId: "C-3006", amount: 840000, method: "cash", status: "paid", dueDate: "2025-08-25", paidDate: "2025-08-25", ref: "CSH-4001", desc: "دفعة أولى" },
  { id: "PY-6009", contractId: "CT-5004", clientId: "C-3006", amount: 840000, method: "bank", status: "paid", dueDate: "2025-11-25", paidDate: "2025-11-26", ref: "TRF-4002", desc: "قسط" },
  { id: "PY-6010", contractId: "CT-5004", clientId: "C-3006", amount: 840000, method: "bank", status: "overdue", dueDate: "2026-01-25", paidDate: null, ref: null, desc: "قسط" },
  { id: "PY-6011", contractId: "CT-5005", clientId: "C-3007", amount: 700000, method: "bank", status: "paid", dueDate: "2025-12-28", paidDate: "2025-12-28", ref: "TRF-5001", desc: "دفعة أولى" },
  { id: "PY-6012", contractId: "CT-5005", clientId: "C-3007", amount: 146000, method: "cash", status: "paid", dueDate: "2026-01-15", paidDate: "2026-01-15", ref: "CSH-5002", desc: "قسط" },
  { id: "PY-6013", contractId: "CT-5005", clientId: "C-3007", amount: 146000, method: "bank", status: "pending", dueDate: "2026-02-15", paidDate: null, ref: null, desc: "قسط" },
  { id: "PY-6014", contractId: "CT-5007", clientId: "C-3004", amount: 90000, method: "bank", status: "paid", dueDate: "2026-01-16", paidDate: "2026-01-16", ref: "TRF-7001", desc: "دفعة أولى إيجار" },
];

// ---- Tasks & Follow-ups ----
export const tasks = [
  { id: "T-7001", title: "متابعة مكالمة مع محمد علي", titleEn: "Follow up call with Mohamed Ali", type: "call", priority: "high", status: "pending", dueDate: "2026-01-22", assignedTo: "E-004", relatedTo: "L-2001", relatedType: "lead", notes: "تأكيد المهتمين بشراء الشقق" },
  { id: "T-7002", title: "إرسال كتالوج كمبوند النخيل", titleEn: "Send Al Nakheel catalog", type: "email", priority: "medium", status: "pending", dueDate: "2026-01-22", assignedTo: "E-005", relatedTo: "L-2002", relatedType: "lead", notes: "" },
  { id: "T-7003", title: "معاينة مع فاطمة محمد", titleEn: "Viewing with Fatma Mohamed", type: "meeting", priority: "high", status: "pending", dueDate: "2026-01-23", assignedTo: "E-007", relatedTo: "L-2004", relatedType: "lead", notes: "الوحدة N-A-103" },
  { id: "T-7004", title: "تفاوض على سعر سما زايد", titleEn: "Negotiate Sama Zayed price", type: "meeting", priority: "high", status: "in_progress", dueDate: "2026-01-24", assignedTo: "E-004", relatedTo: "L-2005", relatedType: "lead", notes: "مقابلة الشخصية في المكتب" },
  { id: "T-7005", title: "متابعة عقد مع شركة النور", titleEn: "Follow up contract with Al Noor", type: "call", priority: "medium", status: "pending", dueDate: "2026-01-23", assignedTo: "E-006", relatedTo: "CT-5007", relatedType: "contract", notes: "" },
  { id: "T-7006", title: "تحصيل قسط يناير المتأخر", titleEn: "Collect overdue January installment", type: "followup", priority: "high", status: "overdue", dueDate: "2026-01-20", assignedTo: "E-008", relatedTo: "PY-6004", relatedType: "payment", notes: "العميل محمد السيد - عقد CT-5001" },
  { id: "T-7007", title: "تجهيز عرض سعر لبورصة الوحدات", titleEn: "Prepare unit price list", type: "email", priority: "low", status: "pending", dueDate: "2026-01-25", assignedTo: "E-005", relatedTo: null, relatedType: null, notes: "" },
  { id: "T-7008", title: "معاينة مع عماد الدين - برج البحرين", titleEn: "Viewing with Emad El Din - Al Bahrain", type: "meeting", priority: "medium", status: "completed", dueDate: "2026-01-18", assignedTo: "E-004", relatedTo: "L-2011", relatedType: "lead", notes: "تمت المعاينة - مهتم بالمكتبين" },
  { id: "T-7009", title: "إرسال عرض سعر لشركة النور", titleEn: "Send quote to Al Noor", type: "email", priority: "low", status: "completed", dueDate: "2026-01-15", assignedTo: "E-006", relatedTo: "L-2003", relatedType: "lead", notes: "" },
  { id: "T-7010", title: "دعوة عميل لحضور حفل افتتاح", titleEn: "Invite client to opening ceremony", type: "meeting", priority: "low", status: "pending", dueDate: "2026-01-26", assignedTo: "E-003", relatedTo: "PRJ-005", relatedType: "project", notes: "قائمة المدعوين" },
];

// ---- Maintenance Requests ----
export const maintenance = [
  { id: "M-8001", title: "تسرب مياه في الحمام", titleEn: "Water leak in bathroom", unitId: "U-1001", projectId: "PRJ-001", clientId: "C-3001", priority: "urgent", status: "in_progress", reportedAt: "2026-01-18", assignedTo: "E-004", description: "تسرب في مواسير الحمام الرئيسي" },
  { id: "M-8002", title: "عطل كهرباء في المطبخ", titleEn: "Electrical fault in kitchen", unitId: "U-1005", projectId: "PRJ-001", clientId: "C-3003", priority: "high", status: "open", reportedAt: "2026-01-19", assignedTo: null, description: "كهرباء المطبخ تعمل بشكل متقطع" },
  { id: "M-8003", title: "مشكلة في التكييف", titleEn: "Air conditioning issue", unitId: "U-1010", projectId: "PRJ-002", clientId: "C-3005", priority: "medium", status: "completed", reportedAt: "2026-01-10", assignedTo: "E-006", description: "تم إصلاح التكييف" },
  { id: "M-8004", title: "تكسر زجاج نافذة", titleEn: "Broken window glass", unitId: "U-1014", projectId: "PRJ-004", clientId: "C-3006", priority: "high", status: "in_progress", reportedAt: "2026-01-16", assignedTo: "E-007", description: "تكسر زجاج الواجهة" },
  { id: "M-8005", title: "صيانة المصعد", titleEn: "Elevator maintenance", unitId: "U-1008", projectId: "PRJ-002", clientId: "C-3004", priority: "medium", status: "closed", reportedAt: "2026-01-05", assignedTo: "E-004", description: "صيانة دورية للمصعد" },
  { id: "M-8006", title: "تسرب مياه في السقف", titleEn: "Water leak in ceiling", unitId: "U-1002", projectId: "PRJ-001", clientId: "C-3002", priority: "urgent", status: "open", reportedAt: "2026-01-20", assignedTo: null, description: "تسرب من سقف الغرفة الرئيسية" },
  { id: "M-8007", title: "إصلاح باب المدخل", titleEn: "Main entrance door repair", unitId: "U-1001", projectId: "PRJ-001", clientId: "C-3001", priority: "low", status: "closed", reportedAt: "2026-01-08", assignedTo: "E-005", description: "باب المدخل يحتاج تزييت" },
];

// ---- Activity Feed ----
export const activities = [
  { id: "A-9001", type: "lead", icon: "user-plus", text: "تم إضافة عميل محتمل جديد", textEn: "New lead added", meta: "محمد علي حسن - كمبوند النخيل", time: "منذ 5 دقائق", timeEn: "5m ago", color: "#3B82F6", user: "E-004" },
  { id: "A-9002", type: "deal", icon: "handshake", text: "تم إتمام عملية بيع", textEn: "Deal closed", meta: "شقة N-A-102 - 3,500,000 ج", time: "منذ 25 دقيقة", timeEn: "25m ago", color: "#10B981", user: "E-005" },
  { id: "A-9003", type: "payment", icon: "wallet", text: "تم استلام دفعة", textEn: "Payment received", meta: "القسط الشهري - 146,000 ج", time: "منذ ساعة", timeEn: "1h ago", color: "#F59E0B", user: "E-008" },
  { id: "A-9004", type: "task", icon: "check", text: "تم إكمال مهمة", textEn: "Task completed", meta: "معاينة مع عماد الدين", time: "منذ ساعتين", timeEn: "2h ago", color: "#8B5CF6", user: "E-004" },
  { id: "A-9005", type: "maintenance", icon: "wrench", text: "تقرير صيانة جديد", textEn: "New maintenance request", meta: "تسرب مياه في bathroom", time: "منذ 3 ساعات", timeEn: "3h ago", color: "#EF4444", user: "C-3002" },
  { id: "A-9006", type: "contract", icon: "file", text: "عقد جديد تم توقيعه", textEn: "New contract signed", meta: "عقد إيجار - شركة النور", time: "منذ 5 ساعات", timeEn: "5h ago", color: "#F59E0B", user: "E-006" },
  { id: "A-9007", type: "lead", icon: "user-plus", text: "عميل محتمل من فيسبوك", textEn: "Facebook lead", meta: "علاء الدين - سما زايد", time: "منذ 6 ساعات", timeEn: "6h ago", color: "#3B82F6", user: "E-007" },
];

// ---- Dashboard helpers ----
export const salesMonthly = [
  { month: "مارس", monthEn: "Mar", sales: 24, target: 30 }, { month: "أبريل", monthEn: "Apr", sales: 32, target: 30 },
  { month: "مايو", monthEn: "May", sales: 18, target: 30 }, { month: "يونيو", monthEn: "Jun", sales: 27, target: 30 },
  { month: "يوليو", monthEn: "Jul", sales: 35, target: 30 }, { month: "أغسطس", monthEn: "Aug", sales: 29, target: 30 },
  { month: "سبتمبر", monthEn: "Sep", sales: 33, target: 30 }, { month: "أكتوبر", monthEn: "Oct", sales: 41, target: 35 },
  { month: "نوفمبر", monthEn: "Nov", sales: 38, target: 35 }, { month: "ديسمبر", monthEn: "Dec", sales: 46, target: 40 },
  { month: "يناير", monthEn: "Jan", sales: 44, target: 40 }, { month: "فبراير", monthEn: "Feb", sales: 39, target: 40 },
];

export const revenueBySource = [
  { name: "فيسبوك", nameEn: "Facebook", value: 34, color: "#1877F2" },
  { name: "واتساب", nameEn: "WhatsApp", value: 26, color: "#25D366" },
  { name: "الموقع", nameEn: "Website", value: 18, color: "#6366F1" },
  { name: "توصيات", nameEn: "Referral", value: 12, color: "#10B981" },
  { name: "أخرى", nameEn: "Other", value: 10, color: "#F59E0B" },
];

export const revenueByProject = [
  { name: "النخيل", nameEn: "Al Nakheel", value: 38, color: "#10B981" },
  { name: "البحرين", nameEn: "Al Bahrain", value: 24, color: "#3B82F6" },
  { name: "سما زايد", nameEn: "Sama Zayed", value: 20, color: "#F59E0B" },
  { name: "الدلتا", nameEn: "Delta", value: 18, color: "#8B5CF6" },
];

export const recentTasksSummary = {
  total: tasks.length,
  pending: tasks.filter(t => t.status === "pending").length,
  inProgress: tasks.filter(t => t.status === "in_progress").length,
  overdue: tasks.filter(t => t.status === "overdue").length,
  completed: tasks.filter(t => t.status === "completed").length,
};

export const nextFollowUps = [
  { id: "F-1", name: "فاطمة محمد", phone: "01044445555", project: "كمبوند النخيل", date: "اليوم 10:30", agent: "E-007", stage: "meeting" },
  { id: "F-2", name: "كريم إبراهيم", phone: "01555556666", project: "سما زايد", date: "اليوم 12:00", agent: "E-004", stage: "negotiation" },
  { id: "F-3", name: "علاء الدين", phone: "01299990000", project: "سما زايد", date: "اليوم 15:00", agent: "E-007", stage: "contacted" },
  { id: "F-4", name: "عماد الدين", phone: "01121212121", project: "برج البحرين", date: "غدًا 09:30", agent: "E-004", stage: "meeting" },
];

export function getProject(id) { return projects.find(p => p.id === id); }
export function getUnit(id) { return units.find(u => u.id === id); }
export function getEmployee(id) { return employees.find(e => e.id === id); }
export function getClient(id) { return clients.find(c => c.id === id); }
export function getLead(id) { return leads.find(l => l.id === id); }
export function getDeal(id) { return deals.find(d => d.id === id); }
export function getContract(id) { return contracts.find(c => c.id === id); }

export const fmtMoney = (v) => new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 }).format(v) + " ج";
export const fmtMoneyShort = (v) => {
  if (v >= 1000000) return (v / 1000000).toFixed(1).replace(".0", "") + " مليون";
  if (v >= 1000) return (v / 1000).toFixed(0) + " ألف";
  return v.toString();
};
