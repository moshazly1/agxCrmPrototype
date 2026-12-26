import React from 'react';
import { tasks, employees } from '../data';
import { PageHeader, Btn, Badge, StatCard, Table, Tr, Td } from '../components/Ui';

const statusTone = (s) => (s === 'completed' ? 'emerald' : s === 'overdue' ? 'rose' : s === 'in_progress' ? 'amber' : 'slate');
const statusLabel = (s) => (s === 'completed' ? 'مكتملة' : s === 'overdue' ? 'متأخرة' : s === 'in_progress' ? 'قيد التنفيذ' : 'معلقة');

const Tasks = () => {
  return (
    <div>
      <PageHeader title="المهام والمتابعات" subtitle="إدارة المهام والتذكيرات اليومية">
        <Btn primary>+ إضافة مهمة</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="معلقة" value={tasks.filter(t => t.status === 'pending').length} icon="📋" tone="slate" />
        <StatCard title="قيد التنفيذ" value={tasks.filter(t => t.status === 'in_progress').length} icon="🔄" tone="amber" />
        <StatCard title="متأخرة" value={tasks.filter(t => t.status === 'overdue').length} icon="🚨" tone="rose" />
        <StatCard title="مكتملة" value={tasks.filter(t => t.status === 'completed').length} icon="✅" tone="emerald" />
      </div>

      <Table headers={['عنوان المهمة', 'المسؤول', 'النوع', 'تاريخ الاستحقاق', 'الحالة']}>
        {tasks.map(t => {
          const e = employees.find(x => x.id === t.assignedTo);
          return (
            <Tr key={t.id}>
              <Td className="font-bold text-white">{t.title}</Td>
              <Td>{e?.name}</Td>
              <Td>{t.type}</Td>
              <Td>{t.dueDate}</Td>
              <Td><Badge tone={statusTone(t.status)}>{statusLabel(t.status)}</Badge></Td>
            </Tr>
          );
        })}
      </Table>
    </div>
  );
};

export default Tasks;
