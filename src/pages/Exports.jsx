import React, { useState } from 'react';
import { FiDownload, FiCheckCircle } from 'react-icons/fi';
import { units, leads, owners } from '../data';
import { PageHeader, Card, StatCard, Btn, Alert, Badge } from '../components/Ui';

const exports = [
  { key: 'units', title: 'تصدير الوحدات (Units)', count: units.length, desc: 'كل الوحدات بحالتها وسعرها — صالحة لـ Excel / PDF' },
  { key: 'leads', title: 'تصدير العملاء المحتملين (Leads)', count: leads.length, desc: 'مع المراحل والمصادر والقنوات — للمتابعة الخارجية' },
  { key: 'owners', title: 'تصدير أصحاب الوحدات (Owners)', count: owners.length, desc: 'قائمة الموردين العقاريين وتواصلهم' },
];

const Exports = () => {
  const [done, setDone] = useState(null);
  const trigger = (key, title) => {
    setDone(title);
    setTimeout(() => setDone(null), 2500);
  };

  return (
    <div>
      <PageHeader title="التصدير (Exports)" subtitle="اطلاق داتا المنصة بصيغ خارجة للتحليل أو الحفظ" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <StatCard title="تصدير متاح" value={exports.length} icon="📤" tone="blue" />
        <StatCard title="آخر تصدير" value="2026-01-21" sub="units.csv" tone="emerald" icon="📦" />
        <StatCard title="صيغ مدعومة" value="3" sub="CSV · XLSX · PDF" tone="slate" icon="📄" />
      </div>

      {done && (
        <div className="mb-6">
          <Alert tone="emerald" icon={<FiCheckCircle />}>تم توليد <strong>{done}</strong>. الملف جاهز للتحميل (محاكاة).</Alert>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {exports.map((e) => (
          <Card key={e.key} className="p-5 flex items-center justify-between gap-4">
            <div>
              <div className="font-bold text-white flex items-center gap-2">{e.title} <Badge tone="slate">{e.count}</Badge></div>
              <p className="text-xs text-agx-silver mt-1">{e.desc}</p>
            </div>
            <Btn primary onClick={() => trigger(e.key, e.title)}><FiDownload className="w-4 h-4 inline-block mr-1" /> تصدير</Btn>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Exports;
