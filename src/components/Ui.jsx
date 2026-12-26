import React from 'react';

export const PageHeader = ({ title, subtitle, children }) => (
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
    <div>
      <h1 className="text-3xl font-black text-white tracking-tight">{title}</h1>
      {subtitle && <p className="text-sm text-agx-silver mt-1">{subtitle}</p>}
    </div>
    {children && <div className="flex items-center gap-3">{children}</div>}
  </div>
);

export const Btn = ({ children, primary = false, onClick, type = 'button', ...props }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md ${
      primary
        ? 'bg-gradient-to-r from-agx-blue to-agx-bright text-white hover:shadow-lg hover:shadow-agx-blue/30'
        : 'bg-agx-card border border-agx-border text-agx-silver hover:text-white hover:bg-agx-border'
    }`}
    {...props}
  >
    {children}
  </button>
);

export const Card = ({ children, className = '' }) => (
  <div className={`bg-agx-card border border-agx-border rounded-2xl shadow-xl ${className}`}>{children}</div>
);

export const SearchInput = ({ placeholder = 'بحث...', value, onChange, className = '' }) => (
  <div className={`relative ${className}`}>
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full bg-agx-card border border-agx-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-agx-silver/50 focus:outline-none focus:border-agx-bright transition"
    />
    <span className="absolute left-3 top-2.5 text-agx-silver/60 text-sm">🔍</span>
  </div>
);

export const Select = ({ value, onChange, children, className = '' }) => (
  <select
    value={value}
    onChange={onChange}
    className={`bg-agx-card border border-agx-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-agx-bright transition ${className}`}
  >
    {children}
  </select>
);

export const Badge = ({ children, tone = 'blue' }) => {
  const tones = {
    blue: 'bg-agx-blue/20 text-agx-bright border-agx-blue/30',
    emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    rose: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    slate: 'bg-agx-darkest text-agx-silver border-agx-border',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${tones[tone] || tones.blue}`}>
      {children}
    </span>
  );
};

export const StatCard = ({ title, value, icon, tone = 'blue', sub }) => {
  const tones = {
    blue: 'from-agx-blue to-agx-bright',
    emerald: 'from-emerald-600 to-emerald-400',
    amber: 'from-amber-600 to-amber-400',
    rose: 'from-rose-600 to-rose-400',
  };
  return (
    <Card className="p-5 flex items-center justify-between">
      <div>
        <p className="text-agx-silver/70 text-xs font-medium">{title}</p>
        <h3 className="text-2xl font-black text-white mt-1">{value}</h3>
        {sub && <p className="text-xs text-agx-silver/60 mt-1">{sub}</p>}
      </div>
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tones[tone]} flex items-center justify-center text-white shadow-lg [&>svg]:w-6 [&>svg]:h-6`}>
        {icon}
      </div>
    </Card>
  );
};

export const Table = ({ headers, children }) => (
  <Card className="overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-agx-darkest/60 border-b border-agx-border">
            {headers.map((h, i) => (
              <th key={i} className="px-6 py-4 text-right text-xs font-bold text-agx-silver uppercase tracking-wider">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-agx-border/60">{children}</tbody>
      </table>
    </div>
  </Card>
);

export const Tr = ({ children }) => (
  <tr className="hover:bg-agx-darkest/40 transition">{children}</tr>
);

export const Td = ({ children, className = '' }) => (
  <td className={`px-6 py-4 text-agx-silver ${className}`}>{children}</td>
);

export const EmptyState = ({ icon = '📭', text = 'لا توجد بيانات' }) => (
  <div className="py-16 text-center">
    <div className="text-5xl mb-3">{icon}</div>
    <p className="text-agx-silver">{text}</p>
  </div>
);

export const Alert = ({ tone = 'amber', children, icon = '⚠️' }) => {
  const tones = {
    amber: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    rose: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
    emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    blue: 'border-agx-bright/40 bg-agx-blue/10 text-agx-bright',
  };
  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border ${tones[tone] || tones.amber}`}>
      <span className="text-lg leading-none mt-0.5">{icon}</span>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
};

export const InfoRow = ({ label, children }) => (
  <div className="flex items-center justify-between gap-4 py-2.5 border-b border-agx-border/40 last:border-b-0">
    <span className="text-xs font-medium text-agx-silver/70">{label}</span>
    <span className="text-sm text-white text-left flex-1">{children}</span>
  </div>
);
