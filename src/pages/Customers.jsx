import React, { useState } from 'react';
import { clients as seedClients, FRESH_CUTOFF, fmtMoney } from '../data';
import { PageHeader, Btn, SearchInput, Card, Badge, StatCard, EmptyState, Alert, Table, Tr, Td } from '../components/Ui';
import Modal, { ModalInput, ModalSelect } from '../components/Modal';

const typeLabel = { buyer: 'مشتري', company: 'شركة', investor: 'مستثمر' };
const typeTone = { buyer: 'emerald', company: 'amber', investor: 'rose' };

const emptyCustomer = { name: '', phone: '', email: '', type: 'buyer', city: 'القاهرة', address: '', totalValue: '' };

const Customers = ({ mode = 'all' }) => {
  const [clientsList, setClientsList] = useState(seedClients);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [detailClient, setDetailClient] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyCustomer);

  const fresh = clientsList.filter((c) => c.createdAt >= FRESH_CUTOFF);
  const list = mode === 'fresh' ? fresh : clientsList;
  const filtered = list.filter((c) => c.name.includes(search) || c.phone.includes(search));

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyCustomer);
    setModalOpen(true);
  };

  const openEdit = (c) => {
    setEditingId(c.id);
    setForm({ ...c, totalValue: String(c.totalValue) });
    setModalOpen(true);
  };

  const openView = (c) => {
    setDetailClient(c);
  };

  const save = (e) => {
    if (e) e.preventDefault();
    if (editingId) {
      setClientsList(clientsList.map((c) => (c.id === editingId ? { ...c, ...form, totalValue: Number(form.totalValue) } : c)));
    } else {
      const newC = {
        ...form,
        id: `C-${Date.now().toString().slice(-4)}`,
        totalValue: Number(form.totalValue) || 0,
        createdAt: new Date().toISOString().slice(0, 10),
        avatar: form.name.charAt(0) || 'ع',
      };
      setClientsList([newC, ...clientsList]);
    }
    setModalOpen(false);
  };

  const remove = (id) => {
    setClientsList(clientsList.filter((c) => c.id !== id));
    setDetailClient(null);
  };

  return (
    <div>
      <PageHeader
        title={mode === 'fresh' ? 'عملاء جدد (Fresh Customers)' : 'كل العملاء (All Customers)'}
        subtitle={mode === 'fresh' ? `المسجلين خلال آخر 60 يوم (من ${FRESH_CUTOFF})` : 'إدارة قاعدة عملاء الشركة وبياناتهم'}
      >
        <Btn primary onClick={openAdd}>+ إضافة عميل جديد</Btn>
      </PageHeader>

      {mode === 'fresh' && (
        <div className="mb-6">
          <Alert tone="blue" icon="🆕">
            <strong>{fresh.length}</strong> عميل جديد مسجل مؤخراً. يرجى التواصل معهم عبر المبيعات بانتظام.
          </Alert>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title={mode === 'fresh' ? 'عملاء جدد' : 'إجمالي العملاء'} value={list.length} icon="👥" tone="blue" />
        <StatCard title="عملاء أفراد" value={list.filter((c) => c.type === 'buyer').length} icon="👤" tone="emerald" />
        <StatCard title="عملاء شركات" value={list.filter((c) => c.type === 'company').length} icon="🏢" tone="amber" />
        <StatCard title="مستثمرين" value={list.filter((c) => c.type === 'investor').length} icon="💼" tone="rose" />
      </div>

      <div className="mb-6 max-w-md">
        <SearchInput placeholder="ابحث بالاسم أو الهاتف..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState text="لا يوجد عملاء مطابقون للبحث" /></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c) => (
            <Card key={c.id} className="p-5 hover:border-agx-bright/50 transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-agx-blue to-agx-bright text-white flex items-center justify-center font-black text-lg shadow-lg shrink-0">
                  {c.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-agx-fg truncate">{c.name}</div>
                  <Badge tone={typeTone[c.type]}>{typeLabel[c.type]}</Badge>
                </div>
              </div>
              <div className="space-y-2 text-xs text-agx-sub">
                <div className="flex items-center gap-2">📱 <span dir="ltr">{c.phone}</span></div>
                <div className="flex items-center gap-2">📍 {c.address || c.city}</div>
                <div className="flex items-center gap-2">💰 {fmtMoney(c.totalValue)}</div>
                <div className="flex items-center gap-2">🗓️ <span>سجّل {c.createdAt}</span></div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-agx-border/50">
                <button onClick={() => openView(c)} className="flex-1 py-2 rounded-lg bg-agx-darkest text-agx-sub text-xs hover:text-agx-fg hover:bg-agx-border transition font-semibold">عرض التفاصيل</button>
                <button onClick={() => openEdit(c)} className="flex-1 py-2 rounded-lg bg-agx-blue/20 text-agx-bright text-xs hover:bg-agx-blue/30 transition font-semibold">تعديل</button>
                <button onClick={() => remove(c.id)} className="px-3 py-2 rounded-lg bg-rose-500/15 text-rose-400 text-xs hover:bg-rose-500/30 transition font-semibold">حذف</button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'تعديل بيانات عميل' : 'إضافة عميل جديد'}
        footer={
          <>
            <Btn onClick={() => setModalOpen(false)}>إلغاء</Btn>
            <Btn primary onClick={save}>{editingId ? 'حفظ التعديلات' : 'إضافة العميل'}</Btn>
          </>
        }
      >
        <form className="space-y-4" onSubmit={save}>
          <ModalInput label="اسم العميل" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <div className="grid grid-cols-2 gap-4">
            <ModalInput label="الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <ModalInput label="البريد الإلكتروني" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ModalSelect label="نوع العميل" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="buyer">مشتري فرد</option>
              <option value="company">شركة</option>
              <option value="investor">مستثمر</option>
            </ModalSelect>
            <ModalInput label="إجمالي القيمة / الاستثمار (ج)" type="number" value={form.totalValue} onChange={(e) => setForm({ ...form, totalValue: e.target.value })} />
          </div>
          <ModalInput label="العنوان / المدينة" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </form>
      </Modal>

      {/* View Detail Modal */}
      <Modal open={!!detailClient} onClose={() => setDetailClient(null)} title={detailClient ? `بيانات العميل: ${detailClient.name}` : ''}>
        {detailClient && (
          <div className="space-y-4">
            <div className="bg-agx-darkest/50 p-4 rounded-xl space-y-2 text-sm text-agx-fg">
              <div><strong className="text-agx-sub">رقم العميل:</strong> {detailClient.id}</div>
              <div><strong className="text-agx-sub">الهاتف:</strong> <span dir="ltr">{detailClient.phone}</span></div>
              <div><strong className="text-agx-sub">البريد:</strong> {detailClient.email || '—'}</div>
              <div><strong className="text-agx-sub">نوع العميل:</strong> {typeLabel[detailClient.type]}</div>
              <div><strong className="text-agx-sub">العنوان:</strong> {detailClient.address || detailClient.city}</div>
              <div><strong className="text-agx-sub">إجمالي المعاملات:</strong> {fmtMoney(detailClient.totalValue)}</div>
              <div><strong className="text-agx-sub">تاريخ التسجيل:</strong> {detailClient.createdAt}</div>
            </div>
            <div className="flex justify-end gap-2">
              <Btn onClick={() => setDetailClient(null)}>إغلاق</Btn>
              <Btn primary onClick={() => { const c = detailClient; setDetailClient(null); openEdit(c); }}>تعديل البيانات</Btn>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Customers;
