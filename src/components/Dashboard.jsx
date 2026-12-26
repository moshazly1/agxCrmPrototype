import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiUsers, FiTarget, FiDollarSign, FiGrid, FiUserPlus,
  FiCheckCircle, FiCreditCard, FiPhone, FiMail, FiCalendar,
} from 'react-icons/fi';
import { fmtMoney, units as unitsData, leads as leadsData } from '../data';

const KPICard = ({ title, value, unit, icon, change }) => (
  <div className="bg-agx-card border border-agx-border rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:border-agx-bright/50 transition duration-300">
    <div className="absolute top-0 right-0 w-32 h-32 bg-agx-blue/5 rounded-full blur-2xl group-hover:bg-agx-blue/10 transition"></div>
    <div className="flex justify-between items-start relative z-10">
      <div>
        <p className="text-agx-silver/70 text-sm font-medium">{title}</p>
        <h3 className="text-3xl font-black text-white mt-2 tracking-tight">{value}</h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">
            {change}
          </span>
          <span className="text-xs text-agx-silver/60">{unit}</span>
        </div>
      </div>
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-agx-blue to-agx-bright flex items-center justify-center text-white shadow-lg shadow-agx-blue/30 [&>svg]:w-6 [&>svg]:h-6">
        {icon}
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const units = unitsData.slice(0, 4);
  const leads = leadsData.slice(0, 4);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-agx-dark to-agx-card border border-agx-border rounded-3xl p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute left-0 bottom-0 translate-x-10 translate-y-10 w-96 h-96 bg-agx-blue/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="px-3 py-1 bg-agx-bright/20 text-agx-bright text-xs font-bold rounded-full border border-agx-bright/30">
            Algorionix SaaS Architecture
          </span>
          <h2 className="text-3xl font-black text-white mt-4">مرحباً بك مجدداً، أحمد محمود 👋</h2>
          <p className="text-agx-silver mt-2 text-sm leading-relaxed">
            النظام يعمل بكفاءة عالية. تم تسجيل 3 عملاء محتملين جدد اليوم وإتمام عملية بيع وحدة في كمبوند النخيل.
          </p>
        </div>
      </div>

      {/* KPIs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="إجمالي العملاء" value="124" unit="عميل نشط" icon={<FiUsers />} change="+12% هذا الشهر" />
        <KPICard title="العملاء المحتملين (Leads)" value="28" unit="قيد المتابعة" icon={<FiTarget />} change="+5 اليوم" />
        <KPICard title="مبيعات الشهر" value={fmtMoney(84000000)} unit="جنيه مصري" icon={<FiDollarSign />} change="+18% عن الشهر السابق" />
        <KPICard title="الوحدات المتاحة" value="42" unit="من أصل 510 وحدة" icon={<FiGrid />} change="تحديث فوري" />
      </div>

      {/* Projects Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          { name: 'كمبوند النخيل', units: '240', sold: '178', city: 'التجمع الخامس', progress: 74 },
          { name: 'برج البحرين', units: '120', sold: '54', city: 'العاصمة الإدارية', progress: 45 },
          { name: 'لؤلؤة الساحل', units: '90', sold: '0', city: 'الساحل الشمالي', progress: 0 },
        ].map((p) => (
          <div key={p.name} className="bg-agx-card border border-agx-border rounded-2xl p-6 shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{p.name}</h3>
                <span className="text-xs text-agx-silver">{p.city}</span>
              </div>
              <span className="px-2.5 py-1 bg-agx-blue/20 text-agx-bright text-xs font-bold rounded-lg border border-agx-blue/30">
                {p.progress}% مبيعات
              </span>
            </div>

            <div className="space-y-2 mt-4">
              <div className="flex justify-between text-xs text-agx-silver">
                <span>الوحدات المباعة: {p.sold} / {p.units}</span>
                <span className="text-white font-bold">{p.progress}%</span>
              </div>
              <div className="w-full bg-agx-darkest rounded-full h-2 overflow-hidden border border-agx-border">
                <div className="bg-gradient-to-r from-agx-blue to-agx-bright h-full rounded-full transition-all duration-500" style={{ width: `${p.progress}%` }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity & Quick Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Feed */}
        <div className="bg-agx-card border border-agx-border rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-white">النشاط الأخير</h3>
            <span className="text-xs text-agx-bright cursor-pointer hover:underline">عرض الكل</span>
          </div>
          <div className="space-y-4">
            {[
              { title: 'تم إضافة عميل محتمل جديد', desc: 'محمد علي حسن - كمبوند النخيل', time: 'منذ 5 دقائق', icon: <FiUserPlus />, bg: 'bg-blue-500/20 text-blue-400' },
              { title: 'تم إتمام عملية بيع', desc: 'شقة N-A-102 - 3,500,000 ج', time: 'منذ 25 دقيقة', icon: <FiCheckCircle />, bg: 'bg-emerald-500/20 text-emerald-400' },
              { title: 'تم استلام دفعة مالية', desc: 'القسط الشهري - 146,000 ج', time: 'منذ ساعة', icon: <FiCreditCard />, bg: 'bg-amber-500/20 text-amber-400' },
            ].map((act, i) => (
              <div key={i} className="flex items-start gap-4 p-3 rounded-xl bg-agx-dark/50 border border-agx-border/50">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${act.bg} [&>svg]:w-5 [&>svg]:h-5`}>
                  {act.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white">{act.title}</h4>
                  <p className="text-xs text-agx-silver mt-0.5">{act.desc}</p>
                  <span className="text-[10px] text-agx-silver/50 mt-1 block">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tasks */}
        <div className="bg-agx-card border border-agx-border rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-white">المهام اليومية</h3>
            <span className="text-xs text-agx-bright cursor-pointer hover:underline">إضافة مهمة</span>
          </div>
          <div className="space-y-4">
            {[
              { task: 'متابعة مكالمة مع محمد علي', client: 'محمد علي حسن', time: 'اليوم 10:30', status: 'pending' },
              { task: 'إرسال كتالوج كمبوند النخيل', client: 'سارة أحمد', time: 'اليوم 12:00', status: 'pending' },
              { task: 'معاينة وحدة سكنية', client: 'فاطمة محمد', time: 'اليوم 15:00', status: 'completed' },
            ].map((t, i) => (
              <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-agx-dark/50 border border-agx-border/50">
                <div className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked={t.status === 'completed'} className="w-5 h-5 rounded border-agx-border bg-agx-card text-agx-bright focus:ring-0 cursor-pointer" />
                  <div>
                    <h4 className={`text-sm font-bold ${t.status === 'completed' ? 'line-through text-agx-silver/50' : 'text-white'}`}>{t.task}</h4>
                    <p className="text-xs text-agx-silver mt-0.5">{t.client} • {t.time}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${t.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                  {t.status === 'completed' ? 'مكتملة' : 'قيد الانتظار'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
