import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiHome, FiUsers, FiUser, FiTarget, FiBox, FiGrid,
  FiDollarSign, FiFileText, FiCreditCard, FiCheckSquare,
  FiTool, FiBarChart2, FiSettings, FiBell, FiLogOut,
  FiPhone, FiTrendingUp, FiKey, FiUserPlus, FiUserCheck,
  FiBriefcase, FiDownload, FiUpload, FiHeadphones, FiLifeBuoy, FiChevronDown, FiChevronUp,
  FiSun, FiMoon, FiGlobe, FiMenu, FiX,
} from 'react-icons/fi';
import { useSession, ROLE_LABELS } from '../providers';

const nav = [
  { to: '/dashboard', i18n: 'dashboard', module: 'dashboard', Icon: FiHome },
  {
    to: '/leads', i18n: 'leads', module: 'leads', Icon: FiTarget,
    sub: [{ to: '/teleleads', i18n: 'teleleads', module: 'teleleads', Icon: FiPhone }],
  },
  {
    group: 'collections', i18n: 'collections', module: 'collections', Icon: FiDollarSign,
    items: [
      { to: '/contracts', i18n: 'contracts', module: 'collections', Icon: FiFileText },
      { to: '/payments', i18n: 'installments', module: 'payments', Icon: FiCreditCard },
    ],
  },
  { to: '/sales', i18n: 'sales', module: 'sales', Icon: FiTrendingUp },
  { to: '/employees', i18n: 'employees', module: 'employees', Icon: FiUser },
  { to: '/brokers', i18n: 'brokers', module: 'brokers', Icon: FiUsers },
  { to: '/owners', i18n: 'owners', module: 'owners', Icon: FiKey },
  {
    group: 'customers', i18n: 'customers', module: 'customers', Icon: FiUserCheck,
    items: [
      { to: '/customers-fresh', i18n: 'fresh', module: 'customers', Icon: FiUserPlus },
      { to: '/customers', i18n: 'all', module: 'customers', Icon: FiUsers },
    ],
  },
  {
    group: 'inventory', i18n: 'inventory', module: 'inventory', Icon: FiBox,
    items: [
      { to: '/projects', i18n: 'projects', module: 'inventory', Icon: FiBox },
      { to: '/units', i18n: 'properties', module: 'inventory', Icon: FiGrid },
      { to: '/maintenance', i18n: 'requests', module: 'inventory', Icon: FiTool },
      { to: '/devcompanies', i18n: 'devcompanies', module: 'inventory', Icon: FiBriefcase },
    ],
  },
  { to: '/tasks', i18n: 'tasks', module: 'tasks', Icon: FiCheckSquare },
  { to: '/reports', i18n: 'reports', module: 'reports', Icon: FiBarChart2 },
  {
    group: 'exports', i18n: 'exports', module: 'exports', Icon: FiDownload,
    items: [
      { to: '/exports/units', i18n: 'export_units', module: 'exports', Icon: FiBox },
      { to: '/exports/leads', i18n: 'export_leads', module: 'exports', Icon: FiUserPlus },
      { to: '/exports/owners', i18n: 'export_owners', module: 'exports', Icon: FiHome },
    ],
  },
  { to: '/imports', i18n: 'imports', module: 'imports', Icon: FiUpload },
  { to: '/users', i18n: 'users', module: 'users', Icon: FiUser },
  { to: '/settings', i18n: 'settings', module: 'settings', Icon: FiSettings },
  { to: '/support/contact', i18n: 'contact', module: 'support', Icon: FiHeadphones },
  { to: '/support/center', i18n: 'support', module: 'support', Icon: FiLifeBuoy },
];

const allLinks = nav.flatMap((n) => [
  { to: n.to, i18n: n.i18n },
  ...(n.sub || []).map((s) => ({ to: s.to, i18n: s.i18n })),
  ...(n.items || []).map((s) => ({ to: s.to, i18n: s.i18n })),
]);

const itemClass = (isActive) =>
  `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
    isActive
      ? 'bg-gradient-to-r from-agx-blue to-agx-bright text-agx-onbrand shadow-lg shadow-agx-blue/30 font-bold'
      : 'text-agx-sub hover:bg-agx-card hover:text-agx-fg'
  }`;

const MainLayout = ({ children }) => {
  const location = useLocation();
  const { theme, toggleTheme, lang, setLang, t, role, setRole, can, user } = useSession();
  const current = allLinks.find((i) => i.to === location.pathname);

  const [isMobileOpen, setMobileOpen] = useState(false);
  useEffect(() => setMobileOpen(false), [location]);

  const [open, setOpen] = useState(() => {
    const o = {};
    nav.forEach((n) => { if (n.group) o[n.group] = true; });
    return o;
  });
  const toggle = (g) => setOpen((o) => ({ ...o, [g]: !o[g] }));

  const allowed = (module) => module === 'support' || can(module, 'view');

  const renderSub = ({ to, i18n, module, Icon }) => {
    if (!allowed(module)) return null;
    const isActive = location.pathname === to;
    return (
      <Link key={to} to={to} className={`ms-4 ps-6 ${itemClass(isActive)}`}>
        <Icon className="w-4 h-4 shrink-0" />
        <span className="text-[13px]">{t(i18n)}</span>
      </Link>
    );
  };

  const sidebarContent = (
    <div className="w-72 bg-agx-dark border-e border-agx-border flex flex-col h-full">
      <div className="p-6 border-b border-agx-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-agx-blue to-agx-bright text-agx-onbrand flex items-center justify-center shadow-lg shadow-agx-blue/40 shrink-0">
            <FiGrid className="w-5 h-5" />
          </div>
          <div>
            <div className="text-lg font-black text-agx-fg tracking-wider leading-none">
              AGX <span className="text-agx-bright">CRM</span>
            </div>
            <div className="text-[10px] text-agx-sub/70 mt-1 tracking-widest">ALGORIONIX REAL ESTATE</div>
          </div>
        </div>
        <button className="lg:hidden text-agx-sub hover:text-agx-fg" onClick={() => setMobileOpen(false)}>
          <FiX className="w-6 h-6" />
        </button>
      </div>

      <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
        {nav.map((n) => {
          if (n.group) {
            if (!allowed(n.module)) return null;
            const anyActive = n.items.some((i) => location.pathname === i.to || location.pathname.startsWith(i.to + '/'));
            return (
              <div key={n.group}>
                <button
                  onClick={() => toggle(n.group)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                    anyActive ? 'text-agx-fg font-bold' : 'text-agx-sub hover:bg-agx-card hover:text-agx-fg'
                  }`}
                >
                  <n.Icon className="w-5 h-5 shrink-0" />
                  <span className="flex-1 text-right">{t(n.i18n)}</span>
                  {open[n.group] ? <FiChevronUp className="w-4 h-4 text-agx-sub/50" /> : <FiChevronDown className="w-4 h-4 text-agx-sub/50" />}
                </button>
                {open[n.group] && (
                  <div className="space-y-1 pb-2">
                    {n.items.map((i) => renderSub(i))}
                  </div>
                )}
              </div>
            );
          }
          if (!allowed(n.module)) return null;
          return (
            <div key={n.to}>
              <Link to={n.to} className={itemClass(location.pathname === n.to)}>
                <n.Icon className="w-5 h-5 shrink-0" />
                <span>{t(n.i18n)}</span>
              </Link>
              {n.sub?.map((s) => renderSub(s))}
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-agx-border bg-agx-darkest/60 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-agx-blue to-agx-bright text-agx-onbrand flex items-center justify-center font-bold shrink-0">
          {user.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-agx-fg truncate">{user.name}</div>
          <div className="text-xs text-agx-sub/70">{ROLE_LABELS[lang][role]} · {user.salesAccount}</div>
        </div>
        <Link to="/" className="text-agx-sub hover:text-rose-400 transition" title={t('logout')}>
          <FiLogOut className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-agx-darkest text-agx-sub flex" style={{ fontFamily: "'Cairo', sans-serif" }}>
      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="w-72 h-full" onClick={(e) => e.stopPropagation()}>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="w-72 fixed h-screen z-40 hidden lg:block">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen bg-agx-darkest lg:ms-72 w-full">
        <header className="h-16 lg:h-20 bg-agx-dark/70 backdrop-blur-md border-b border-agx-border px-3 sm:px-4 lg:px-8 flex items-center justify-between gap-3 min-w-0 sticky top-0 z-30">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button className="lg:hidden p-2 text-agx-fg bg-agx-card rounded-xl border border-agx-border shrink-0" onClick={() => setMobileOpen(true)}>
              <FiMenu className="w-5 h-5" />
            </button>
            <h1 className="text-lg lg:text-xl font-bold text-agx-fg truncate min-w-0">{t(current?.i18n) || t('dashboard')}</h1>
            <span className="px-3 py-1 bg-agx-blue/20 text-agx-bright text-xs font-semibold rounded-full border border-agx-blue/30 hidden xl:inline-block whitespace-nowrap shrink-0">
              {t('company')}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 bg-agx-card border border-agx-border rounded-xl text-agx-sub hover:text-agx-fg hover:bg-agx-border transition text-xs font-bold"
              title={t('language')}
            >
              <FiGlobe className="w-4 h-4" />
              <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 bg-agx-card border border-agx-border rounded-xl text-agx-sub hover:text-agx-fg hover:bg-agx-border transition"
              title={t('theme')}
            >
              {theme === 'dark' ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
            </button>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="px-2 py-2 bg-agx-card border border-agx-border rounded-xl text-xs text-agx-fg focus:outline-none focus:border-agx-bright transition font-bold max-w-[110px] sm:max-w-[150px]"
            >
              {Object.keys(ROLE_LABELS[lang]).map((r) => (
                <option key={r} value={r}>{ROLE_LABELS[lang][r]}</option>
              ))}
            </select>
          </div>
        </header>

        <main className="p-4 lg:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
