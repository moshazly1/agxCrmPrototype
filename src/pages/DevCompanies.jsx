import React from 'react';
import { FiBox, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import { devCompanies } from '../data';
import { PageHeader, Btn, Card, Badge, StatCard, Table, Tr, Td } from '../components/Ui';

const statusMeta = {
  on_time: { label: 'تسليم ملتزم', tone: 'emerald', Icon: FiCheckCircle },
  delayed: { label: 'تأخير في التسليم', tone: 'rose', Icon: FiAlertTriangle },
};

const DevCompanies = () => {
  return (
    <div>
      <PageHeader title="شركات المطورين (Dev Companies)" subtitle="شركات التطوير والمقاولات اللي بتبني مشاريع المنصة وحالة التزامها بالتسليم">
        <Btn primary>+ إضافة شركة مطورين</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="شركات نشطة" value={devCompanies.length} icon={<FiBox />} tone="blue" />
        <StatCard title="ملتزمة بالتسليم" value={devCompanies.filter((d) => d.status === 'on_time').length} icon={<FiCheckCircle />} tone="emerald" />
        <StatCard title="متأخرة" value={devCompanies.filter((d) => d.status === 'delayed').length} icon={<FiAlertTriangle />} tone="rose" />
        <StatCard title="مشاريع معتمدة" value={devCompanies.reduce((a, d) => a + d.projectsCount, 0)} icon="📁" tone="slate" />
      </div>

      <Table headers={['الشركة', 'جهة الاتصال', 'الهاتف', 'عدد المشاريع', 'نسبة الالتزام', 'الحالة', 'ملاحظات']}>
        {devCompanies.map((d) => {
          const meta = statusMeta[d.status];
          return (
            <Tr key={d.id}>
              <Td className="font-bold text-white">{d.name}</Td>
              <Td>{d.contact}</Td>
              <Td className="font-mono text-xs"><span dir="ltr">{d.phone}</span></Td>
              <Td>{d.projectsCount}</Td>
              <Td>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 rounded-full bg-agx-darkest overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-l from-agx-blue to-agx-bright" style={{ width: `${d.deliveryRate}%` }} />
                  </div>
                  <span className="text-xs font-bold">{d.deliveryRate}%</span>
                </div>
              </Td>
              <Td><Badge tone={meta.tone}><meta.Icon className="w-3 h-3 ml-1 inline-block" /> {meta.label}</Badge></Td>
              <Td className="max-w-xs"><p className="truncate text-xs" title={d.notes}>{d.notes}</p></Td>
            </Tr>
          );
        })}
      </Table>
    </div>
  );
};

export default DevCompanies;
