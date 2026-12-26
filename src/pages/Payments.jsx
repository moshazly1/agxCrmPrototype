import React from 'react';
import { payments, clients, fmtMoney } from '../data';
import { PageHeader, Btn, Badge, StatCard, Table, Tr, Td } from '../components/Ui';

const Payments = () => {
  return (
    <div>
      <PageHeader title="المدفوعات والتقارير المالية" subtitle="إدارة الدفعات والتحصيل">
        <Btn primary>+ تسجيل دفعة</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي المدفوعات" value={fmtMoney(payments.reduce((a, p) => a + p.amount, 0))} icon="💰" tone="blue" />
        <StatCard title="المدفوعات المعلقة" value={fmtMoney(payments.filter(p => p.status === 'pending').reduce((a, p) => a + p.amount, 0))} icon="⏳" tone="amber" />
        <StatCard title="المدفوعات المتأخرة" value={fmtMoney(payments.filter(p => p.status === 'overdue').reduce((a, p) => a + p.amount, 0))} icon="🚨" tone="rose" />
        <StatCard title="عدد الدفعات" value={payments.length} icon="🧾" tone="emerald" />
      </div>

      <Table headers={['رقم الدفعة', 'العميل', 'المبلغ', 'طريقة الدفع', 'تاريخ الاستحقاق', 'الحالة']}>
        {payments.map(p => {
          const cl = clients.find(x => x.id === p.clientId);
          const tone = p.status === 'paid' ? 'emerald' : p.status === 'overdue' ? 'rose' : 'amber';
          const label = p.status === 'paid' ? 'مدفوعة' : p.status === 'overdue' ? 'متأخرة' : 'معلقة';
          return (
            <Tr key={p.id}>
              <Td className="font-bold text-white">{p.id}</Td>
              <Td>{cl?.name}</Td>
              <Td className="font-bold">{fmtMoney(p.amount)}</Td>
              <Td>{p.method === 'bank' ? 'تحويل بنكي' : 'نقداً'}</Td>
              <Td>{p.dueDate}</Td>
              <Td><Badge tone={tone}>{label}</Badge></Td>
            </Tr>
          );
        })}
      </Table>
    </div>
  );
};

export default Payments;
