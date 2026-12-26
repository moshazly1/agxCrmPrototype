import React from 'react';
import { maintenance, units as unitsArr, clients } from '../data';
import { PageHeader, Btn, Badge, StatCard, Table, Tr, Td } from '../components/Ui';

const prioTone = (p) => (p === 'urgent' ? 'rose' : p === 'high' ? 'amber' : 'slate');
const prioLabel = (p) => (p === 'urgent' ? 'عاجلة' : p === 'high' ? 'عالية' : 'متوسطة');
const statusTone = (s) => (s === 'completed' || s === 'closed' ? 'emerald' : s === 'in_progress' ? 'amber' : 'rose');
const statusLabel = (s) => (s === 'completed' ? 'مكتملة' : s === 'closed' ? 'مغلقة' : s === 'in_progress' ? 'قيد التنفيذ' : 'مفتوحة');

const Maintenance = () => {
  return (
    <div>
      <PageHeader title="طلبات الصيانة" subtitle="متابعة بلاغات الصيانة وحالاتها">
        <Btn primary>+ طلب صيانة</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="مفتوحة" value={maintenance.filter(m => m.status === 'open').length} icon="📢" tone="rose" />
        <StatCard title="قيد التنفيذ" value={maintenance.filter(m => m.status === 'in_progress').length} icon="🔄" tone="amber" />
        <StatCard title="مكتملة" value={maintenance.filter(m => m.status === 'completed').length} icon="✅" tone="emerald" />
        <StatCard title="مغلقة" value={maintenance.filter(m => m.status === 'closed').length} icon="🔒" tone="slate" />
      </div>

      <Table headers={['رقم الطلب', 'العنوان', 'الوحدة', 'العميل', 'الأولوية', 'الحالة']}>
        {maintenance.map(m => {
          const u = unitsArr.find(x => x.id === m.unitId);
          const cl = clients.find(x => x.id === m.clientId);
          return (
            <Tr key={m.id}>
              <Td className="font-bold text-white">{m.id}</Td>
              <Td>{m.title}</Td>
              <Td>{u?.code}</Td>
              <Td>{cl?.name}</Td>
              <Td><Badge tone={prioTone(m.priority)}>{prioLabel(m.priority)}</Badge></Td>
              <Td><Badge tone={statusTone(m.status)}>{statusLabel(m.status)}</Badge></Td>
            </Tr>
          );
        })}
      </Table>
    </div>
  );
};

export default Maintenance;
