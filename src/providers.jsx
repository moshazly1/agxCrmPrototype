import React, { createContext, useContext, useState, useEffect } from 'react';
import { t as translate } from './i18n';

// ---- RBAC: what each role can do on each module ----
// actions: view, create, edit, delete, export, import, manage
const ROLE_MATRIX = {
  admin: { '*': ['view', 'create', 'edit', 'delete', 'export', 'import', 'manage'] },
  manager: {
    dashboard: ['view'],
    leads: ['view', 'create', 'edit', 'delete'],
    teleleads: ['view', 'create', 'edit'],
    collections: ['view', 'create', 'edit', 'delete', 'export'],
    sales: ['view', 'create', 'edit'],
    customers: ['view', 'create', 'edit', 'delete'],
    inventory: ['view', 'create', 'edit'],
    brokers: ['view', 'create', 'edit', 'delete'],
    owners: ['view', 'create', 'edit', 'delete'],
    employees: ['view'],
    tasks: ['view', 'create', 'edit', 'delete'],
    reports: ['view', 'export'],
    exports: ['export'],
    imports: ['import'],
    users: ['view'],
    settings: ['view'],
  },
  leader: {
    dashboard: ['view'],
    leads: ['view', 'create', 'edit'],
    teleleads: ['view', 'create'],
    sales: ['view', 'create', 'edit'],
    customers: ['view', 'create', 'edit'],
    inventory: ['view'],
    tasks: ['view', 'create', 'edit'],
    reports: ['view'],
    exports: ['export'],
  },
  agent: {
    dashboard: ['view'],
    leads: ['view', 'create', 'edit'],
    teleleads: ['view', 'create'],
    sales: ['view', 'create'],
    customers: ['view', 'create'],
    inventory: ['view'],
    tasks: ['view', 'create', 'edit'],
    reports: ['view'],
  },
  finance: {
    dashboard: ['view'],
    collections: ['view', 'create', 'edit', 'export'],
    payments: ['view', 'create', 'edit'],
    reports: ['view', 'export'],
    exports: ['export'],
    tasks: ['view', 'create', 'edit'],
  },
};

// demo user for each role (drives the "sales account" identity)
const ROLE_USERS = {
  admin: { name: 'أحمد محمود', role: 'admin', salesAccount: 'AGX-ADMIN' },
  manager: { name: 'مصطفى كامل', role: 'manager', salesAccount: 'SL-1002' },
  leader: { name: 'نهى عبد الرحمن', role: 'leader', salesAccount: 'SL-1003' },
  agent: { name: 'كريم الشاذلي', role: 'agent', salesAccount: 'SL-1004' },
  finance: { name: 'رامي فؤاد', role: 'finance', salesAccount: 'FIN-2008' },
};

const Ctx = createContext(null);

export const useSession = () => useContext(Ctx);

// module aliases that map onto a matrix key
const ALIAS = { payments: 'collections' };

export const can = (role, module, action) => {
  const m = ROLE_MATRIX[role];
  if (!m) return false;
  const key = ALIAS[module] || module;
  const actions = m['*'] || m[key];
  return !actions ? false : actions.includes(action);
};

export const AppProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => {
    try { return localStorage.getItem('agx-theme') || 'dark'; } catch { return 'dark'; }
  });
  const [lang, setLangState] = useState('ar');
  const [role, setRole] = useState('admin');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('agx-theme', theme); } catch {}
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const value = {
    theme,
    setTheme: setThemeState,
    toggleTheme: () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark')),
    lang,
    setLang: setLangState,
    t: (k) => translate(k, lang),
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    role,
    setRole,
    user: ROLE_USERS[role],
    can: (module, action) => can(role, module, action),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const ROLE_LABELS = {
  ar: { admin: 'مدير النظام', manager: 'مدير المبيعات', leader: 'قائد فريق', agent: 'وسيط عقاري', finance: 'محاسب' },
  en: { admin: 'System Admin', manager: 'Sales Manager', leader: 'Team Leader', agent: 'Real Estate Broker', finance: 'Accountant' },
};

// ---- metadata exported for the Settings permission matrix UI ----
export const PERMISSIONS_MATRIX = ROLE_MATRIX;
export const MATRIX_ROLES = Object.keys(ROLE_MATRIX);
export const MATRIX_ACTIONS = ['view', 'create', 'edit', 'delete', 'export', 'import', 'manage'];
export const MATRIX_MODULES = [
  { key: 'dashboard', ar: 'لوحة التحكم', en: 'Dashboard' },
  { key: 'leads', ar: 'العملاء المحتملين', en: 'Leads' },
  { key: 'teleleads', ar: 'TeleLeads', en: 'TeleLeads' },
  { key: 'collections', ar: 'التحصيلات', en: 'Collections' },
  { key: 'sales', ar: 'المبيعات', en: 'Sales' },
  { key: 'customers', ar: 'العملاء', en: 'Customers' },
  { key: 'inventory', ar: 'المخزون', en: 'Inventory' },
  { key: 'brokers', ar: 'الوكلاء', en: 'Brokers' },
  { key: 'owners', ar: 'أصحاب الوحدات', en: 'Owners' },
  { key: 'employees', ar: 'الموظفين', en: 'Employees' },
  { key: 'tasks', ar: 'المهام', en: 'Tasks' },
  { key: 'reports', ar: 'التقارير', en: 'Reports' },
  { key: 'exports', ar: 'التصدير', en: 'Exports' },
  { key: 'imports', ar: 'الاستيراد', en: 'Imports' },
  { key: 'users', ar: 'المستخدمون', en: 'Users' },
  { key: 'settings', ar: 'الإعدادات', en: 'Settings' },
];
export const ACTION_LABELS = {
  ar: { view: 'عرض', create: 'إضافة', edit: 'تعديل', delete: 'حذف', export: 'تصدير', import: 'استيراد', manage: 'إدارة' },
  en: { view: 'View', create: 'Create', edit: 'Edit', delete: 'Delete', export: 'Export', import: 'Import', manage: 'Manage' },
};

// does a role grant an action on a module (for the Settings matrix display)
export const roleGrants = (role, module, action) => can(role, module, action);
