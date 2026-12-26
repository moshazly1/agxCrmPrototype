import React, { useState } from 'react';
import { clients as data, fmtMoney } from '../data';
import { PageHeader, Btn, SearchInput, Card, Badge, StatCard, EmptyState } from '../components/Ui';

const Clients = () => {
  const [search, setSearch] = useState('');
  const filtered = data.filter(c => c.name.includes(search) || c.phone.includes(search));

  return (
    <div>
      <PageHeader title="العملاء" subtitle="إدارة قاعدة عملاء الشركة وبياناتهم">
        <Btn primary>+ إضافة عميل جديد</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي العملاء" value={data.length} icon="👥" tone="blue" />
        <StatCard title="عملاء أفراد" value={data.filter(c => c.type === 'buyer').length} icon="👤" tone="emerald" />
        <StatCard title="عملاء شركات" value={data.filter(c => c.type === 'company').length} icon="🏢" tone="amber" />
        <StatCard title="مستثمرين" value={data.filter(c => c.type === 'investor').length} icon="💼" tone="rose" />
      </div>

      <div className="mb-6 max-w-md">
        <SearchInput placeholder="ابحث بالاسم أو الهاتف..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState text="لا يوجد عملاء مطابقون للبحث" /></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c) => (
            <Card key={c.id} className="p-5 hover:border-agx-bright/50 transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-agx-blue to-agx-bright text-white flex items-center justify-center font-black text-lg shadow-lg">
                  {c.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-white">{c.name}</div>
                  <Badge tone={c.type === 'company' ? 'amber' : c.type === 'investor' ? 'rose' : 'emerald'}>
                    {c.type === 'company' ? 'شركة' : c.type === 'investor' ? 'مستثمر' : 'مشتري'}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2 text-xs text-agx-silver">
                <div className="flex items-center gap-2">📱 {c.phone}</div>
                <div className="flex items-center gap-2">📍 {c.address}</div>
                <div className="flex items-center gap-2">💰 {fmtMoney(c.totalValue)}</div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-agx-border/50">
                <button className="flex-1 py-2 rounded-lg bg-agx-darkest text-agx-silver text-xs hover:text-white hover:bg-agx-border transition">عرض</button>
                <button className="flex-1 py-2 rounded-lg bg-agx-blue/20 text-agx-bright text-xs hover:bg-agx-blue/30 transition">تعديل</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Clients;
