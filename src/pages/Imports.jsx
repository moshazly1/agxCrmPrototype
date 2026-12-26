import React, { useState } from 'react';
import { FiUpload, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';
import { leads, duplicateKey } from '../data';
import { PageHeader, Card, Btn, Alert, Badge, Table, Tr, Td, StatCard } from '../components/Ui';

// Simulated CSV rows the "user is uploading"
const incomingRows = [
  { name: 'محمد علي حسن', phone: '01011112222', source: 'facebook' },
  { name: 'كريم سمير', phone: '01555121234', source: 'website' },
  { name: 'مصطفى غانم', phone: '+20 154 343 4343', source: 'facebook' },
  { name: 'دينا رفعت', phone: '01054545454', source: 'whatsapp' },
];

const Imports = () => {
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState(null);

  const run = () => {
    const report = incomingRows.map((r) => {
      const isDup = leads.some((l) => duplicateKey(l.phone) === duplicateKey(r.phone));
      return { ...r, isDup, action: isDup ? 'دمج (Upsert)' : 'إضافة جديد' };
    });
    setResult(report);
  };

  const dups = result ? result.filter((r) => r.isDup).length : 0;
  const fresh = result ? result.filter((r) => !r.isDup).length : 0;

  return (
    <div>
      <PageHeader title="الاستيراد (Imports)" subtitle="حمل داتا خارجية (CSV/Excel) للنظام — مع كشف تلقائي للتكرار قبل الحفظ">
        <Btn primary><FiUpload className="w-4 h-4 inline-block mr-1" /> اختيار ملف</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <StatCard title="سجلّات في الملف" value={incomingRows.length} icon="📄" tone="blue" />
        <StatCard title="ستتم إضافتها جديد" value={checked ? fresh : '—'} icon={<FiCheckCircle />} tone="emerald" />
        <StatCard title="مكررة (هتتدمج)" value={checked ? dups : '—'} icon={<FiAlertTriangle />} tone="amber" />
      </div>

      <Card className="p-5 mb-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="font-bold text-white">leads_import_20260122.csv</div>
            <p className="text-xs text-agx-silver mt-1">قبل الحفظ، النظام بيمطّط كل رقم تليفون (normalize) وبيقارنه بالقيود الموجودة. الرقم المكرر ماينزلش كـ ليد جديد — بيتدمج مع اللي موجود (Upsert).</p>
          </div>
          <Btn primary onClick={run} disabled={checked}>{checked ? 'تم فحص الملف' : 'افحص الملف'}</Btn>
        </div>
      </Card>

      {result && (
        <div className="mb-6 space-y-4">
          <Alert tone={dups > 0 ? 'amber' : 'emerald'} icon={dups > 0 ? '🔁' : '✅'}>
            فحص اكتمل: <strong>{fresh}</strong> ليد جديد، و<strong>{dups}</strong> رقم متكرر هيتدمج مش يكرر. دي نفس الـ guard اللي بيحمي نظامك من الـ duplicates اللي في أنجاز.
          </Alert>
          <Table headers={['الاسم', 'الهاتف', 'المصدر', 'الحالة', 'الإجراء']}>
            {result.map((r, i) => (
              <Tr key={i} className={r.isDup ? 'bg-amber-500/5' : ''}>
                <Td className="font-bold text-white">{r.name}</Td>
                <Td className="font-mono text-xs"><span dir="ltr">{r.phone}</span></Td>
                <Td>{r.source}</Td>
                <Td>{r.isDup ? <Badge tone="amber"><FiAlertTriangle className="w-3 h-3 ml-1 inline-block" /> مكرر</Badge> : <Badge tone="emerald">جديد</Badge>}</Td>
                <Td className="text-agx-bright font-semibold">{r.action}</Td>
              </Tr>
            ))}
          </Table>
        </div>
      )}
    </div>
  );
};

export default Imports;
