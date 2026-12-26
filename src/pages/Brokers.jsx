import React, { useState } from 'react';
import { FiUser, FiPhone, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import { brokers, fmtMoney } from '../data';
import { PageHeader, Btn, Card, Badge, StatCard, Table, Tr, Td, EmptyState, SearchInput, Select } from '../components/Ui';

const Brokers = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const filtered = brokers.filter((b) => {
    const s = !search || b.name.includes(search) || b.company.includes(search) || b.phone.includes(search);
    const st = !status || b.status === status;
    return s && st;
  });

  const totalCommission = brokers.reduce((a, b) => a + b.commission, 0);
  const totalDeals = brokers.reduce((a, b) => a + b.dealsClosed, 0);

  return (
    <div>
      <PageHeader title="الوكلاء (Brokers)" subtitle="الوسطاء الخارجيين اللي بيجيبوا ليودز وبتاخدوا عمولة على المعاملات">
        <Btn primary>+ إضافة وكيل</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي الوكلاء" value={brokers.length} icon={<FiUser />} tone="blue" />
        <StatCard title="معاملات مغلقة" value={totalDeals} icon={<FiTrendingUp />} tone="emerald" />
        <StatCard title="عمولات مستحقة" value={fmtMoney(totalCommission)} icon={<FiDollarSign />} tone="amber" />
        <StatCard title="نشط" value={brokers.filter((b) => b.status === 'active').length} icon="✅" tone="slate" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <SearchInput placeholder="ابحث بالاسم أو الشركة أو الهاتف..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <Select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">كل الحالات</option>
          <option value="active">نشط</option>
          <option value="inactive">غير نشط</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState text="لا يوجد وكلاء مطابقون" /></Card>
      ) : (
        <Table headers={['الوكيل', 'الشركة', 'الهاتف', 'معاملات مغلقة', 'إجمالي القيمة', 'العمولة', 'الحالة']}>
          {filtered.map((b) => (
            <Tr key={b.id}>
              <Td className="font-bold text-white">{b.name}</Td>
              <Td>{b.company}</Td>
              <Td className="font-mono text-xs"><span dir="ltr">{b.phone}</span></Td>
              <Td>{b.dealsClosed}</Td>
              <Td>{fmtMoney(b.totalValue)}</Td>
              <Td className="font-bold text-agx-bright">{fmtMoney(b.commission)}</Td>
              <Td><Badge tone={b.status === 'active' ? 'emerald' : 'slate'}>{b.status === 'active' ? 'نشط' : 'غير نشط'}</Badge></Td>
            </Tr>
          ))}
        </Table>
      )}
    </div>
  );
};

export default Brokers;
