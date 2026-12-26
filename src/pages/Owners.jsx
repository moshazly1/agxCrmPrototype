import React, { useState } from 'react';
import { FiHome, FiBox, FiKey } from 'react-icons/fi';
import { owners } from '../data';
import { PageHeader, Btn, Card, Badge, StatCard, Table, Tr, Td, EmptyState, SearchInput, Select } from '../components/Ui';

const statusTone = { active: 'emerald', pending: 'amber', inactive: 'slate' };
const statusLabel = { active: 'نشط', pending: 'قيد الاعتماد', inactive: 'غير نشط' };

const Owners = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const filtered = owners.filter((o) => {
    const s = !search || o.name.includes(search) || o.city.includes(search) || o.phone.includes(search);
    const st = !status || o.status === status;
    return s && st;
  });
  const totalUnits = owners.reduce((a, o) => a + o.units, 0);

  return (
    <div>
      <PageHeader title="أصحاب الوحدات (Owners)" subtitle="أصحاب العقارات اللي بتتوفر وحداتهم في المنصة">
        <Btn primary>+ إضافة صاحب وحدة</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي أصحاب الوحدات" value={owners.length} icon={<FiHome />} tone="blue" />
        <StatCard title="وحدات متوفرة" value={totalUnits} icon={<FiKey />} tone="emerald" />
        <StatCard title="قيد الاعتماد" value={owners.filter((o) => o.status === 'pending').length} icon={<FiBox />} tone="amber" />
        <StatCard title="نشط" value={owners.filter((o) => o.status === 'active').length} icon="✅" tone="slate" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <SearchInput placeholder="ابحث بالاسم أو المدينة أو الهاتف..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <Select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">كل الحالات</option>
          <option value="active">نشط</option>
          <option value="pending">قيد الاعتماد</option>
          <option value="inactive">غير نشط</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState text="لا يوجد أصحاب وحدات مطابقين" /></Card>
      ) : (
        <Table headers={['الاسم', 'نوع العقار', 'المدينة', 'عدد الوحدات', 'منذ', 'الحالة']}>
          {filtered.map((o) => (
            <Tr key={o.id}>
              <Td className="font-bold text-white">{o.name}</Td>
              <Td>{o.propertyType}</Td>
              <Td>{o.city}</Td>
              <Td className="font-bold text-agx-bright">{o.units}</Td>
              <Td className="text-xs">{o.since}</Td>
              <Td><Badge tone={statusTone[o.status]}>{statusLabel[o.status]}</Badge></Td>
            </Tr>
          ))}
        </Table>
      )}
    </div>
  );
};

export default Owners;
