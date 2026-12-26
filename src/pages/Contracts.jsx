import React from 'react';
import { contracts, clients, projects, fmtMoney } from '../data';
import { PageHeader, Btn, Badge, StatCard, Table, Tr, Td } from '../components/Ui';

const Contracts = () => {
  return (
    <div>
      <PageHeader title="إدارة العقود" subtitle="متابعة العقود الموقعة وسداد الأقساط">
        <Btn primary>+ عقد جديد</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي العقود" value={contracts.length} icon="📄" tone="blue" />
        <StatCard title="نشطة" value={contracts.filter(c => c.status === 'active').length} icon="🟢" tone="emerald" />
        <StatCard title="مسودات" value={contracts.filter(c => c.status === 'draft').length} icon="📝" tone="amber" />
        <StatCard title="إجمالي القيمة" value={fmtMoney(contracts.reduce((a, c) => a + c.totalAmount, 0))} icon="💰" tone="rose" />
      </div>

      <Table headers={['رقم العقد', 'العميل', 'المشروع', 'القيمة الإجمالية', 'المدفوع', 'الباقي', 'الحالة']}>
        {contracts.map(c => {
          const cl = clients.find(x => x.id === c.clientId);
          const rem = c.totalAmount - c.paidAmount;
          return (
            <Tr key={c.id}>
              <Td className="font-bold text-white">{c.id}</Td>
              <Td>{cl?.name}</Td>
              <Td>{projects.find(x => x.id === c.projectId)?.name}</Td>
              <Td>{fmtMoney(c.totalAmount)}</Td>
              <Td className="text-emerald-400">{fmtMoney(c.paidAmount)}</Td>
              <Td className="text-amber-400">{fmtMoney(rem)}</Td>
              <Td><Badge tone={c.status === 'active' ? 'emerald' : 'amber'}>{c.status === 'active' ? 'نشط' : 'مسودة'}</Badge></Td>
            </Tr>
          );
        })}
      </Table>
    </div>
  );
};

export default Contracts;
