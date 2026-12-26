import React from 'react';
import { projects, PROJECT_TYPES, PROJECT_STATUS, fmtMoneyShort } from '../data';
import { PageHeader, Btn, Card, Badge, StatCard } from '../components/Ui';

const statusTone = (s) => (s === 'selling' ? 'emerald' : s === 'done' ? 'slate' : 'amber');

const Projects = () => {
  return (
    <div>
      <PageHeader title="المشاريع العقارية" subtitle="متابعة المشاريع السكنية والتجارية والإدارية">
        <Btn primary>+ مشروع جديد</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي المشاريع" value={projects.length} icon="🏗️" tone="blue" />
        <StatCard title="تحت البيع" value={projects.filter(p => p.status === 'selling').length} icon="🟢" tone="emerald" />
        <StatCard title="قادم قريباً" value={projects.filter(p => p.status === 'soon').length} icon="🟡" tone="amber" />
        <StatCard title="مكتمل" value={projects.filter(p => p.status === 'done').length} icon="🏁" tone="slate" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map(p => {
          const progress = p.totalUnits ? Math.round((p.soldUnits / p.totalUnits) * 100) : 0;
          return (
            <Card key={p.id} className="overflow-hidden hover:border-agx-bright/50 transition group">
              <div className="h-36 bg-gradient-to-br from-agx-blue/20 to-agx-bright/10 flex items-center justify-center relative border-b border-agx-border">
                <span className="text-5xl opacity-80">🏗️</span>
                <div className="absolute top-3 right-3">
                  <Badge tone={statusTone(p.status)}>{PROJECT_STATUS.find(s => s.id === p.status)?.label}</Badge>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-white text-lg">{p.name}</h3>
                <p className="text-xs text-agx-silver mt-1">📍 {p.city} • {PROJECT_TYPES.find(t => t.id === p.type)?.label}</p>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-agx-silver">المباعة</span>
                    <span className="text-white font-bold">{p.soldUnits} / {p.totalUnits}</span>
                  </div>
                  <div className="w-full bg-agx-darkest rounded-full h-2 overflow-hidden border border-agx-border">
                    <div className="bg-gradient-to-r from-agx-blue to-agx-bright h-full" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
                  <div className="bg-agx-darkest rounded-lg p-2.5 border border-agx-border/50">
                    <div className="text-agx-silver/60">القيمة الكلية</div>
                    <div className="text-white font-bold mt-0.5">{fmtMoneyShort(p.totalValue)} ج</div>
                  </div>
                  <div className="bg-agx-darkest rounded-lg p-2.5 border border-agx-border/50">
                    <div className="text-agx-silver/60">التسليم</div>
                    <div className="text-white font-bold mt-0.5">{p.delivery}</div>
                  </div>
                </div>

                <button className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-agx-blue to-agx-bright text-white text-sm font-semibold hover:shadow-lg hover:shadow-agx-blue/30 transition">
                  عرض التفاصيل
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
