import React from 'react';
import { FiUser, FiKey, FiClock } from 'react-icons/fi';
import { users, ROLES } from '../data';
import { PageHeader, Btn, Card, Badge, StatCard, Table, Tr, Td, EmptyState } from '../components/Ui';

const roleLabel = (id) => ROLES.find((r) => r.id === id)?.label || id;

const Users = () => {
  const active = users.filter((u) => u.status === 'active').length;

  return (
    <div>
      <PageHeader title="المستخدمون (Users)" subtitle="حسابات الدخول والصلاحيات داخل النظام">
        <Btn primary>+ إضافة مستخدم</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي المستخدمين" value={users.length} icon={<FiUser />} tone="blue" />
        <StatCard title="نشط" value={active} icon="✅" tone="emerald" />
        <StatCard title="محاسب / مالي" value={users.filter((u) => u.role === 'finance').length} icon={<FiKey />} tone="amber" />
        <StatCard title="آخر نشاط" value="الآن" sub="أحمد محمود — مدير" icon={<FiClock />} tone="slate" />
      </div>

      {users.length === 0 ? (
        <Card><EmptyState text="لا يوجد مستخدمون" /></Card>
      ) : (
        <Table headers={['المستخدم', 'البريد', 'الدور', 'الحالة', 'آخر نشاط']}>
          {users.map((u) => (
            <Tr key={u.id}>
              <Td className="font-bold text-white">{u.name}</Td>
              <Td className="font-mono text-xs"><span dir="ltr">{u.email}</span></Td>
              <Td><Badge tone={u.role === 'admin' ? 'rose' : u.role === 'manager' ? 'amber' : 'blue'}>{roleLabel(u.role)}</Badge></Td>
              <Td><Badge tone={u.status === 'active' ? 'emerald' : 'slate'}>{u.status === 'active' ? 'نشط' : 'موقوف'}</Badge></Td>
              <Td className="text-xs"><span dir="ltr">{u.lastActive}</span></Td>
            </Tr>
          ))}
        </Table>
      )}
    </div>
  );
};

export default Users;
