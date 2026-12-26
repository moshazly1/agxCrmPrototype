import React, { useState } from 'react';
import { FiPhone, FiClock, FiUserCheck, FiAlertCircle } from 'react-icons/fi';
import { teleLeads, TELE_STATUS, getEmployee } from '../data';
import { PageHeader, Btn, Card, Badge, StatCard, Table, Tr, Td, EmptyState, SearchInput, Alert } from '../components/Ui';

const statusOf = (id) => TELE_STATUS.find((s) => s.id === id);

const fmtDur = (d) => {
  const [m, s] = d.split(':').map(Number);
  return `${m}:${String(s).padStart(2, '0')} د`;
};

const TeleLeads = () => {
  const [search, setSearch] = useState('');
  const filtered = teleLeads.filter((t) => t.name.includes(search) || t.caller.includes(search) || t.outcome.includes(search));

  const today = teleLeads.length;
  const completed = teleLeads.filter((t) => t.status === 'completed').length;
  const followups = teleLeads.filter((t) => t.status === 'followup').length;
  const failed = teleLeads.filter((t) => t.status === 'failed').length;

  return (
    <div>
      <PageHeader title="TeleLeads — مركز المكالمات" subtitle="كل المكالمات الواردة والصادرة على خط المركز مع النتيجة المتخذة">
        <Btn primary><FiPhone className="w-4 h-4 inline-block mr-1" /> بدء مكالمة</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="مكالمات اليوم" value={today} icon={<FiPhone />} tone="blue" />
        <StatCard title="تم الاتصال" value={completed} icon={<FiUserCheck />} tone="emerald" />
        <StatCard title="متابعة مطلوبة" value={followups} icon={<FiClock />} tone="amber" />
        <StatCard title="فشل الاتصال" value={failed} icon={<FiAlertCircle />} tone="rose" />
      </div>

      <div className="mb-6 max-w-md">
        <SearchInput placeholder="ابحث بالاسم أو الرقم أو النتيجة..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState text="لا توجد مكالمات مطابقة" /></Card>
      ) : (
        <Table headers={['المشعل', 'الاسم', 'المدة', 'الوقت', 'الموظف', 'النتيجة / المتابعة', 'الحالة']}>
          {filtered.map((t) => (
            <Tr key={t.id}>
              <Td className="font-mono text-xs" ><span dir="ltr">{t.caller}</span></Td>
              <Td className="font-bold text-white">{t.name}</Td>
              <Td>{fmtDur(t.duration)}</Td>
              <Td>{t.time}</Td>
              <Td>{getEmployee(t.agentId)?.name || '—'}</Td>
              <Td className="max-w-xs"><p className="truncate" title={t.outcome}>{t.outcome}</p></Td>
              <Td><Badge tone={statusOf(t.status)?.tone}>{statusOf(t.status)?.label}</Badge></Td>
            </Tr>
          ))}
        </Table>
      )}

      {followups > 0 && (
        <div className="mt-6">
          <Alert tone="amber" icon="📞">
            عندك <strong>{followups}</strong> مكالمات محتاجة متابعة اليوم. فريق الكول ستر لازم يرجع للمتعاملين قبل نهاية الشيفت.
          </Alert>
        </div>
      )}
    </div>
  );
};

export default TeleLeads;
