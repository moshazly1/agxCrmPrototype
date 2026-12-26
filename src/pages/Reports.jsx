import React from 'react';
import { salesMonthly, revenueBySource, revenueByProject } from '../data';
import { PageHeader, Btn, StatCard, Card } from '../components/Ui';

const Reports = () => {
  const totalSales = salesMonthly.reduce((a, s) => a + s.sales, 0);
  const maxVal = Math.max(...salesMonthly.map(s => s.sales));

  return (
    <div>
      <PageHeader title="التقارير والتحليلات" subtitle="تقارير المبيعات والأداء المالي">
        <Btn primary>تصدير التقرير</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي المبيعات (وحدات)" value={totalSales} icon="📊" tone="blue" />
        <StatCard title="إجمالي الإيرادات" value="210,000,000 ج" icon="💰" tone="emerald" />
        <StatCard title="متوسط المبيعات الشهرية" value={`${Math.round(totalSales / salesMonthly.length)} وحدة`} icon="📈" tone="amber" />
        <StatCard title="نسبة التحويل" value="68%" icon="🎯" tone="rose" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Bar chart */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-white mb-6">المبيعات الشهرية (وحدات)</h3>
          <div className="flex items-end gap-2 h-48">
            {salesMonthly.map((s, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-[10px] text-agx-silver font-bold">{s.sales}</div>
                <div className="w-full bg-gradient-to-t from-agx-blue to-agx-bright rounded-t-lg transition-all hover:from-agx-bright hover:to-agx-blue" style={{ height: `${(s.sales / maxVal) * 100}%` }}></div>
                <span className="text-[10px] text-agx-silver">{s.month}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Source pie-ish */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-white mb-6">الإيرادات حسب المصدر</h3>
          <div className="space-y-4">
            {revenueBySource.map(s => (
              <div key={s.name} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-lg" style={{ background: s.color }}>
                  {s.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white font-medium">{s.name}</span>
                    <span className="text-agx-silver">{s.value}%</span>
                  </div>
                  <div className="w-full bg-agx-darkest rounded-full h-2 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, background: s.color }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Project revenue */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-white mb-6">الإيرادات حسب المشروع</h3>
          <div className="space-y-4">
            {revenueByProject.map(s => (
              <div key={s.name} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-lg" style={{ background: s.color }}>
                  {s.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white font-medium">{s.name}</span>
                    <span className="text-agx-silver">{s.value}%</span>
                  </div>
                  <div className="w-full bg-agx-darkest rounded-full h-2 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, background: s.color }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Team performance */}
        <Card className="p-6">
          <h3 className="text-lg font-bold text-white mb-6">أداء الموظفين</h3>
          <div className="space-y-4">
            {['أحمد محمود', 'مصطفى كامل', 'نهى عبد الرحمن', 'كريم الشاذلي', 'منة حسام'].map((n, i) => {
              const pct = [45, 78, 65, 52, 60][i];
              return (
                <div key={n} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agx-blue to-agx-bright flex items-center justify-center text-xs text-white font-bold">{n.charAt(0)}</div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white font-medium">{n}</span>
                      <span className="text-agx-silver">{pct}% من الهدف</span>
                    </div>
                    <div className="w-full bg-agx-darkest rounded-full h-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-agx-blue to-agx-bright h-full rounded-full" style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
