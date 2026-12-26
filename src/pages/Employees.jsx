import React from 'react';
import { employees, ROLES, fmtMoney } from '../data';
import { PageHeader, Btn, Card, Badge, StatCard } from '../components/Ui';

const Employees = () => {
  return (
    <div>
      <PageHeader title="الموظفين والوكلاء" subtitle="إدارة فريق العمل وأهداف المبيعات">
        <Btn primary>+ إضافة موظف</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي الموظفين" value={employees.length} icon="👨‍💼" tone="blue" />
        <StatCard title="نشط" value={employees.filter(e => e.status === 'active').length} icon="🟢" tone="emerald" />
        <StatCard title="وكلاء بيع" value={employees.filter(e => e.role === 'agent').length} icon="🎯" tone="amber" />
        <StatCard title="إجمالي المبيعات" value={fmtMoney(employees.reduce((a, e) => a + e.achieved, 0))} icon="💰" tone="rose" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {employees.map(e => {
          const pct = e.target ? Math.round((e.achieved / e.target) * 100) : 0;
          return (
            <Card key={e.id} className="p-5 hover:border-agx-bright/50 transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-agx-blue to-agx-bright text-white flex items-center justify-center font-black text-lg shadow-lg">
                  {e.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-white">{e.name}</div>
                  <div className="text-xs text-agx-silver">{ROLES.find(r => r.id === e.role)?.label}</div>
                </div>
                <Badge tone={e.status === 'active' ? 'emerald' : 'rose'}>{e.status === 'active' ? 'نشط' : 'غير نشط'}</Badge>
              </div>

              <div className="text-xs text-agx-silver space-y-1.5 mb-4">
                <div>📱 {e.phone}</div>
                <div>📧 {e.email}</div>
              </div>

              {e.target > 0 && (
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-agx-silver">التحقيق من الهدف</span>
                    <span className="text-white font-bold">{pct}%</span>
                  </div>
                  <div className="w-full bg-agx-darkest rounded-full h-2 overflow-hidden border border-agx-border">
                    <div className="bg-gradient-to-r from-agx-blue to-agx-bright h-full" style={{ width: `${Math.min(pct, 100)}%` }}></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-agx-silver/60 mt-1">
                    <span>المحقق: {fmtMoney(e.achieved)}</span>
                    <span>الهدف: {fmtMoney(e.target)}</span>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Employees;
