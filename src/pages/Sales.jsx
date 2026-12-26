import React, { useState } from 'react';
import { deals, clients, projects, units as unitsArr, employees, salesAccounts, fmtMoney } from '../data';
import { PageHeader, Btn, Select, Badge, StatCard, Table, Tr, Td, Card, EmptyState, Alert } from '../components/Ui';
import { useSession } from '../providers';

const statusTone = (s) => (s === 'completed' ? 'emerald' : s === 'reserved' ? 'amber' : 'slate');
const statusLabel = (s) => (s === 'completed' ? 'مكتملة' : s === 'reserved' ? 'محجوزة' : 'قيد التنفيذ');

const Sales = () => {
  const { user, role } = useSession();
  const [statusFilter, setStatusFilter] = useState('');

  // find this user's sales account
  const mySa = salesAccounts.find((sa) => sa.name === user.name) || salesAccounts[0];

  const filtered = deals.filter((d) => {
    const stOk = !statusFilter || d.status === statusFilter;
    const roleOk = role === 'admin' || role === 'manager' || d.agentId === mySa.employeeId;
    return stOk && roleOk;
  });

  return (
    <div>
      <PageHeader title="المبيعات والحجوزات" subtitle={`حساب المبيعات المرتبط: ${mySa.code} (${mySa.name})`}>
        <Btn primary>+ إضافة عملية بيع</Btn>
      </PageHeader>

      <div className="mb-6">
        <Alert tone="blue" icon="💼">
          أنت مسجّل بصفة <strong>{user.name}</strong> (دور: {role}). كود حساب المبيعات الخاص بك هو <span className="font-mono font-bold text-agx-bright">{mySa.code}</span> — المستهدف الشهري: {fmtMoney(mySa.target)} (المحقق: {fmtMoney(mySa.achieved)}، نسبة العمولة: {mySa.commissionRate}%).
        </Alert>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="الصفقات المعروضة" value={filtered.length} icon="💰" tone="blue" />
        <StatCard title="مكتملة" value={filtered.filter((d) => d.status === 'completed').length} icon="✅" tone="emerald" />
        <StatCard title="محجوزة" value={filtered.filter((d) => d.status === 'reserved').length} icon="📌" tone="amber" />
        <StatCard title="قيد التنفيذ" value={filtered.filter((d) => d.status === 'pending').length} icon="⏳" tone="slate" />
      </div>

      <div className="mb-6 max-w-xs">
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">كل الحالات</option>
          <option value="completed">مكتملة</option>
          <option value="reserved">محجوزة</option>
          <option value="pending">قيد التنفيذ</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState text="لا توجد صفقات مطابقة" /></Card>
      ) : (
        <Table headers={['رقم البيع', 'العميل', 'الوحدة', 'المشروع', 'الموظف', 'القيمة', 'الحالة']}>
          {filtered.map((d) => {
            const c = clients.find((x) => x.id === d.clientId);
            const p = projects.find((x) => x.id === d.projectId);
            const e = employees.find((x) => x.id === d.agentId);
            const u = unitsArr.find((x) => x.id === d.unitId);
            return (
              <Tr key={d.id}>
                <Td className="font-bold text-white">{d.id}</Td>
                <Td>{c?.name}</Td>
                <Td>{u?.code}</Td>
                <Td>{p?.name}</Td>
                <Td>{e?.name}</Td>
                <Td className="font-bold text-agx-bright">{fmtMoney(d.price)}</Td>
                <Td><Badge tone={statusTone(d.status)}>{statusLabel(d.status)}</Badge></Td>
              </Tr>
            );
          })}
        </Table>
      )}
    </div>
  );
};

export default Sales;
