import React, { useState } from 'react';
import { units, projects, UNIT_STATUS, UNIT_TYPES, fmtMoneyShort } from '../data';
import { PageHeader, Btn, SearchInput, Select, Badge, StatCard, Table, Tr, Td, EmptyState, Card } from '../components/Ui';

const statusTone = (s) => (s === 'available' ? 'emerald' : s === 'sold' ? 'rose' : 'amber');

const Units = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [search, setSearch] = useState('');

  const filtered = units.filter(u => {
    const sOk = !statusFilter || u.status === statusFilter;
    const tOk = !typeFilter || u.type === typeFilter;
    const qOk = !search || u.code.includes(search) || (u.owner || '').includes(search);
    return sOk && tOk && qOk;
  });

  return (
    <div>
      <PageHeader title="الوحدات" subtitle="إدارة جميع الوحدات العقارية وحالاتها">
        <Btn primary>+ وحدة جديدة</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي الوحدات" value={units.length} icon="🏢" tone="blue" />
        <StatCard title="متاحة" value={units.filter(u => u.status === 'available').length} icon="🟢" tone="emerald" />
        <StatCard title="محجوزة" value={units.filter(u => u.status === 'reserved').length} icon="🟡" tone="amber" />
        <StatCard title="مباعة" value={units.filter(u => u.status === 'sold').length} icon="🔴" tone="rose" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">كل الحالات</option>
          {UNIT_STATUS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
        </Select>
        <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">كل الأنواع</option>
          {UNIT_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
        </Select>
        <SearchInput placeholder="ابحث بالكود أو اسم المالك..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState /></Card>
      ) : (
        <Table headers={['الكود', 'المشروع', 'النوع', 'المساحة', 'السعر', 'الحالة', 'المالك']}>
          {filtered.map(u => (
            <Tr key={u.id}>
              <Td className="font-bold text-white">{u.code}</Td>
              <Td>{projects.find(p => p.id === u.projectId)?.name}</Td>
              <Td>{UNIT_TYPES.find(t => t.id === u.type)?.label}</Td>
              <Td>{u.area} م²</Td>
              <Td>{fmtMoneyShort(u.price)} ج</Td>
              <Td><Badge tone={statusTone(u.status)}>{UNIT_STATUS.find(s => s.id === u.status)?.label}</Badge></Td>
              <Td>{u.owner || <span className="text-agx-silver/40">—</span>}</Td>
            </Tr>
          ))}
        </Table>
      )}
    </div>
  );
};

export default Units;
