import React, { useState } from 'react';
import { FiHeadphones, FiLifeBuoy, FiSend } from 'react-icons/fi';
import { supportTickets, TICKET_STATUS } from '../data';
import { PageHeader, Card, Badge, StatCard, Table, Tr, Td, Btn, Alert } from '../components/Ui';
import Modal, { ModalInput, ModalSelect as MS } from '../components/Modal';

const statusOf = (id) => TICKET_STATUS.find((s) => s.id === id);

const Support = ({ mode = 'center' }) => {
  const open = supportTickets.filter((t) => t.status === 'open').length;
  const [modal, setModal] = useState(false);

  if (mode === 'contact') {
    return (
      <div>
        <PageHeader title="تواصل مع الدعم (Contact Support)" subtitle="افتح تيكيت لفريق الدعم التقني" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="font-bold text-white text-lg mb-2 flex items-center gap-2"><FiHeadphones className="text-agx-bright" /> فتح تيكيت جديد</h3>
            <p className="text-xs text-agx-silver mb-4">الفريق بيستجيب خلال 24 ساعة في أيام العمل.</p>
            <Btn primary onClick={() => setModal(true)}><FiSend className="w-4 h-4 inline-block mr-1" /> ابدأ الآن</Btn>
          </Card>
          <Card className="p-6">
            <h3 className="font-bold text-white text-lg mb-3 flex items-center gap-2"><FiLifeBuoy className="text-agx-bright" /> قنوات مساعدة فورية</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between bg-agx-darkest/50 rounded-xl p-3">
                <span className="text-agx-silver">واتساب الأعمال</span>
                <span className="font-mono text-xs" dir="ltr">+20 100 000 0000</span>
              </div>
              <div className="flex items-center justify-between bg-agx-darkest/50 rounded-xl p-3">
                <span className="text-agx-silver">بريد الدعم</span>
                <span className="font-mono text-xs" dir="ltr">support@algorionix.com</span>
              </div>
              <div className="flex items-center justify-between bg-agx-darkest/50 rounded-xl p-3">
                <span className="text-agx-silver">ساعات العمل</span>
                <span className="text-xs">السبت–الخميس · 9ص–6م</span>
              </div>
            </div>
          </Card>
        </div>

        <Modal open={modal} onClose={() => setModal(false)} title="فتح تيكيت دعم"
          footer={
            <>
              <Btn onClick={() => setModal(false)}>إلغاء</Btn>
              <Btn primary onClick={() => setModal(false)}><FiSend className="w-4 h-4 inline-block mr-1" /> إرسال</Btn>
            </>
          }>
          <div className="space-y-4">
            <ModalInput label="الموضوع" placeholder="وصف المشكلة..." />
            <div className="grid grid-cols-2 gap-4">
              <MS label="القسم">
                <option>تقنية</option><option>حسابات</option><option>استفسار</option>
              </MS>
              <MS label="الأولوية">
                <option>عالية</option><option>متوسطة</option><option>منخفضة</option>
              </MS>
            </div>
            <div className="bg-agx-darkest/50 rounded-xl p-3 text-xs text-agx-silver">هيوصلك تأكيد برقم تيكيت خلال دقيقة، والرد خلال 24 ساعة.</div>
          </div>
        </Modal>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="مركز الدعم (Support Center)" subtitle="متابعة تيكيتات الدعم وحالتها">
        <Btn primary>+ فتح تيكيت</Btn>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="تيكيتات مفتوحة" value={open} icon="🔴" tone="rose" />
        <StatCard title="قيد الحل" value={supportTickets.filter((t) => t.status === 'in_progress').length} icon="⚙️" tone="amber" />
        <StatCard title="تم حلها" value={supportTickets.filter((t) => t.status === 'resolved').length} icon="✅" tone="emerald" />
        <StatCard title="متوسط الرد" value="3.2 س" sub="آخر 7 أيام" icon="⏱️" tone="blue" />
      </div>

      <Table headers={['التيكيت', 'الموضوع', 'القسم', 'الأولوية', 'الحالة', 'تاريخ', 'المسؤول']}>
        {supportTickets.map((t) => (
          <Tr key={t.id}>
            <Td className="font-mono text-xs">{t.id}</Td>
            <Td className="font-bold text-white">{t.subject}</Td>
            <Td>{t.category}</Td>
            <Td><Badge tone={t.priority === 'high' ? 'rose' : t.priority === 'medium' ? 'amber' : 'slate'}>{t.priority === 'high' ? 'عالية' : t.priority === 'medium' ? 'متوسطة' : 'منخفضة'}</Badge></Td>
            <Td><Badge tone={statusOf(t.status)?.tone}>{statusOf(t.status)?.label}</Badge></Td>
            <Td className="text-xs">{t.createdAt}</Td>
            <Td className="text-xs">{t.assignee}</Td>
          </Tr>
        ))}
      </Table>
    </div>
  );
};

export default Support;
