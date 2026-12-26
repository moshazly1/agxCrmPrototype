import React, { useState } from 'react';
import { FiBox, FiCheckCircle, FiAlertTriangle, FiMapPin, FiUser, FiFileText } from 'react-icons/fi';
import { devCompanies as seedDev } from '../data';
import { PageHeader, Btn, Card, Badge, StatCard, Table, Tr, Td, SearchInput } from '../components/Ui';

const statusMeta = {
  on_time: { label: 'تسليم ملتزم', tone: 'emerald', Icon: FiCheckCircle },
  delayed: { label: 'تأخير في التسليم', tone: 'rose', Icon: FiAlertTriangle },
};

const DevCompanies = () => {
  const [devs] = useState(seedDev);
  const [search, setSearch] = useState('');

  const filtered = devs.filter((d) => d.name.includes(search) || d.location.includes(search) || d.owner.includes(search));

  return (
    <div>
      <PageHeader title="شركات المطورين والبروكر (Dev & Broker Sheet)" subtitle="شيت شامل لمطورين العقارات: الموقع، بيانات الأونر والأدمن، حالة الورق، وقنوات الحملات">
        <Btn primary>+ إضافة شركة مطورين</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي الشركات" value={devs.length} icon={<FiBox />} tone="blue" />
        <StatCard title="ملتزمة بالتسليم" value={devs.filter((d) => d.status === 'on_time').length} icon={<FiCheckCircle />} tone="emerald" />
        <StatCard title="أوراق مكتملة" value={devs.filter((d) => d.docs === 'مكتملة').length} icon={<FiFileText />} tone="amber" />
        <StatCard title="مشاريع مسجلة" value={devs.reduce((a, d) => a + d.projectsCount, 0)} icon="📁" tone="slate" />
      </div>

      <div className="mb-6 max-w-md">
        <SearchInput placeholder="ابحث باسم الشركة، الموقع، أو الأونر..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Table headers={['الشركة والموقع', 'المالك (Owner)', 'الأدمن (رقم وتواصل)', 'أوراق الشركة', 'قنوات الحملات (Channels)', 'مشاريع والتزام', 'الحالة']}>
        {filtered.map((d) => {
          const meta = statusMeta[d.status];
          return (
            <Tr key={d.id}>
              <Td>
                <div className="font-bold text-white">{d.name}</div>
                <div className="text-xs text-agx-sub flex items-center gap-1 mt-0.5"><FiMapPin className="w-3 h-3 text-agx-bright" /> {d.location}</div>
              </Td>
              <Td>
                <div className="text-agx-fg font-semibold flex items-center gap-1.5"><FiUser className="w-3.5 h-3.5 text-agx-bright" /> {d.owner}</div>
              </Td>
              <Td>
                <div className="text-white font-medium">{d.admin}</div>
                <div className="text-xs text-agx-sub font-mono mt-0.5" dir="ltr">{d.phone}</div>
              </Td>
              <Td>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${d.docs === 'مكتملة' ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/15 text-amber-400 border-amber-500/30'}`}>
                  📄 {d.docs}
                </span>
              </Td>
              <Td>
                <div className="flex flex-wrap gap-1">
                  {(d.channels || []).map((ch, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-agx-blue/15 text-agx-bright text-[11px] font-medium rounded-md">
                      {ch}
                    </span>
                  ))}
                </div>
              </Td>
              <Td>
                <div className="text-white font-bold">{d.projectsCount} مشروع</div>
                <div className="text-xs text-agx-sub mt-0.5">التزام: {d.deliveryRate}%</div>
              </Td>
              <Td><Badge tone={meta.tone}><meta.Icon className="w-3 h-3 ml-1 inline-block" /> {meta.label}</Badge></Td>
            </Tr>
          );
        })}
      </Table>
    </div>
  );
};

export default DevCompanies;
