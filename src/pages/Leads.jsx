import React, { useState } from 'react';
import {
  FiUserPlus, FiEdit2, FiTrash2, FiTarget, FiCheckCircle,
  FiCopy, FiEye, FiClock, FiCalendar,
} from 'react-icons/fi';
import {
  leads as seedLeads, LEAD_SOURCES, PIPELINE_STAGES,
  projects as allProjects, employees as allEmployees,
  getProject, getEmployee, duplicateKey, fmtMoney,
} from '../data';
import {
  PageHeader, Btn, Card, SearchInput, Select, Badge, StatCard,
  Table, Tr, Td, EmptyState, Alert, InfoRow,
} from '../components/Ui';
import Modal, { ModalInput, ModalSelect } from '../components/Modal';

const CHANNELS = {
  whatsapp: { label: 'واتساب', color: '#25D366' },
  call: { label: 'اتصال', color: '#0c78cc' },
  email: { label: 'بريد إلكتروني', color: '#c0c0c0' },
  facebook: { label: 'فيسبوك', color: '#1877F2' },
  website: { label: 'الموقع', color: '#6366F1' },
  sms: { label: 'رسالة', color: '#F59E0B' },
};
const channelLabel = (c) => CHANNELS[c]?.label || c || '—';

const stageTone = (stage) => {
  const map = { new: 'slate', contacted: 'blue', interested: 'blue', meeting: 'amber', negotiation: 'amber', won: 'emerald', lost: 'rose' };
  return map[stage] || 'slate';
};

const emptyForm = { name: '', phone: '', email: '', source: 'facebook', channel: 'whatsapp', stage: 'new', budget: '', note: '' };

// group leads that share the same normalized phone
const groupDuplicates = (list) => {
  const map = {};
  list.forEach((l) => { const k = duplicateKey(l.phone); (map[k] = map[k] || []).push(l); });
  return Object.entries(map).filter(([, g]) => g.length > 1).map(([key, group]) => ({ key, group }));
};

const Leads = () => {
  const [leads, setLeads] = useState(seedLeads);
  const [stageFilter, setStageFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [projectFilter, setProjectFilter] = useState('');
  const [assigneeFilter, setAssigneeFilter] = useState('');
  const [dupOnly, setDupOnly] = useState(false);
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [detailId, setDetailId] = useState(null);
  const [mergeGroup, setMergeGroup] = useState(null);

  // --- duplicate awareness (recomputed from current `leads`) ---
  const dupGroups = groupDuplicates(leads);
  const dupIds = new Set(dupGroups.flatMap((g) => g.group.map((l) => l.id)));
  const groupOf = (id) => dupGroups.find((g) => g.key === duplicateKey(leads.find((l) => l.id === id)?.phone));

  const filtered = leads.filter((l) => {
    const stageOk = !stageFilter || l.stage === stageFilter;
    const sourceOk = !sourceFilter || l.source === sourceFilter;
    const projectOk = !projectFilter || l.projectId === projectFilter;
    const assigneeOk = !assigneeFilter || l.assignedTo === assigneeFilter;
    const dupOk = !dupOnly || dupIds.has(l.id);
    const q = search.toLowerCase();
    const searchOk = !q || l.name.toLowerCase().includes(q) || (l.note || '').toLowerCase().includes(q) || (l.phone || '').includes(search);
    return stageOk && sourceOk && projectOk && assigneeOk && dupOk && searchOk;
  });

  // --- add / edit ---
  const phoneKey = form.phone.trim() ? duplicateKey(form.phone) : '';
  const existingByPhone = !editing && phoneKey ? leads.find((l) => duplicateKey(l.phone) === phoneKey) : null;

  const openAdd = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (l) => { setEditing(l.id); setForm({ ...l, budget: String(l.budget), channel: l.channel || l.source }); setModalOpen(true); };

  const today = () => new Date().toISOString().slice(0, 10);

  const save = (e) => {
    e.preventDefault();
    if (editing) {
      setLeads(leads.map((x) => x.id === editing ? {
        ...x, ...form, budget: Number(form.budget),
        channel: form.channel || form.source,
        channels: [...(x.channels || []), { channel: form.channel || form.source, at: today() }],
        lastTouchedAt: today(),
      } : x));
      setModalOpen(false);
      return;
    }
    // save-as-new even if a duplicate exists (user chose it)
    const newLead = {
      ...form, id: `L-${Date.now().toString().slice(-6)}`, budget: Number(form.budget),
      score: 70, createdAt: today(), lastTouchedAt: today(),
      channel: form.channel || form.source,
      channels: [{ channel: form.channel || form.source, at: today() }],
    };
    setLeads([newLead, ...leads]);
    setModalOpen(false);
  };

  // upsert: fold the new entry into the existing lead (keep its original createdAt)
  const mergeIntoExisting = () => {
    setLeads(leads.map((l) => l.id === existingByPhone.id ? {
      ...l,
      lastTouchedAt: today(),
      channel: form.channel || form.source,
      channels: [...(l.channels || []), { channel: form.channel || form.source, at: today() }],
    } : l));
    setModalOpen(false);
  };

  const remove = (id) => { setLeads(leads.filter((x) => x.id !== id)); setDetailId(null); };

  // merge a whole duplicate group: keep the oldest, fold the rest in
  const doMerge = () => {
    const g = mergeGroup.group;
    const keep = g[0];
    const channels = g.flatMap((l) => l.channels || []);
    const merged = {
      ...keep,
      assignedTo: keep.assignedTo || g.find((l) => l.assignedTo)?.assignedTo || null,
      score: Math.max(keep.score, ...g.map((l) => l.score)),
      note: g.map((l) => l.note).filter(Boolean).join(' | '),
      createdAt: keep.createdAt,
      lastTouchedAt: g[g.length - 1].lastTouchedAt || keep.lastTouchedAt,
      channel: channels.length ? channels[channels.length - 1].channel : keep.channel,
      channels,
    };
    setLeads(leads.filter((l) => !g.some((x) => x.id === l.id)).concat([merged]));
    setMergeGroup(null);
    setDetailId(null);
  };

  const detail = detailId ? leads.find((l) => l.id === detailId) : null;
  const detailGroup = detail ? groupOf(detail.id) : null;

  return (
    <div>
      <PageHeader title="العملاء المحتملين" subtitle="إدارة العملاء المحتملين عبر مراحل البيع، مع كشف الـ Leads المكررة">
        <Btn primary onClick={openAdd}><FiUserPlus className="w-4 h-4 inline-block mr-1" /> إضافة عميل محتمل</Btn>
      </PageHeader>

      {dupGroups.length > 0 && (
        <div className="mb-6">
          <Alert tone="amber" icon="🔁">
            <strong>{dupGroups.length}</strong> مجموعة / <strong>{dupIds.size}</strong> عميل محتمل بتليفون متكرر. افتح أي ليد مظلّل أو اضغط "دمج" لتوحيد المكرر.
          </Alert>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard title="إجمالي الـ Leads" value={leads.length} icon={<FiTarget />} tone="blue" />
        <StatCard title="جديدة" value={leads.filter((l) => l.stage === 'new').length} icon="✨" tone="slate" />
        <StatCard title="تمّ البيع" value={leads.filter((l) => l.stage === 'won').length} icon={<FiCheckCircle />} tone="emerald" />
        <StatCard title="لـ Leads مكررة" value={dupIds.size} icon={<FiCopy />} tone="amber" sub={dupGroups.length ? `${dupGroups.length} مجموعة` : 'لا يوجد تكرار'} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
        <Select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
          <option value="">كل المراحل</option>
          {PIPELINE_STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </Select>
        <Select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
          <option value="">كل المصادر</option>
          {LEAD_SOURCES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </Select>
        <SearchInput placeholder="ابحث بالاسم أو الهاتف أو الملاحظة..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Select value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)}>
          <option value="">كل المشاريع</option>
          {allProjects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </Select>
        <Select value={assigneeFilter} onChange={(e) => setAssigneeFilter(e.target.value)}>
          <option value="">كل الموظفين</option>
          {allEmployees.map((emp) => <option key={emp.id} value={emp.id}>{emp.name}</option>)}
        </Select>
        <label className="flex items-center gap-2 cursor-pointer bg-agx-card border border-agx-border rounded-xl px-4 py-2.5 text-sm text-agx-silver">
          <input type="checkbox" checked={dupOnly} onChange={(e) => setDupOnly(e.target.checked)} className="w-4 h-4 accent-agx-bright" />
          إظهار المكررة فقط ({dupIds.size})
        </label>
      </div>

      {filtered.length === 0 ? (
        <Card><EmptyState text="لا يوجد عملاء محتملون مطابقون للبحث" /></Card>
      ) : (
        <Table headers={['العميل', 'الهاتف / القناة', 'المرحلة', 'المصدر', 'الميزانية', 'آخر متابعة', 'إجراءات']}>
          {filtered.map((l) => (
            <Tr key={l.id} className={dupIds.has(l.id) ? 'bg-amber-500/5' : ''}>
              <Td className="font-bold text-white">
                <button onClick={() => setDetailId(l.id)} className="hover:text-agx-bright transition text-right block">
                  {l.name}
                </button>
                {dupIds.has(l.id) && <Badge tone="amber" className="mt-1"><FiCopy className="w-3 h-3 ml-1 inline-block" /> مكرر</Badge>}
              </Td>
              <Td>
                <div dir="ltr" className="text-left font-mono text-xs">{l.phone}</div>
                <div className="text-xs text-agx-silver/60 mt-0.5 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: (CHANNELS[l.channel] || {}).color || '#c0c0c0' }} />
                  {channelLabel(l.channel)}
                </div>
              </Td>
              <Td><Badge tone={stageTone(l.stage)}>{PIPELINE_STAGES.find((s) => s.id === l.stage)?.label}</Badge></Td>
              <Td>{LEAD_SOURCES.find((s) => s.id === l.source)?.label}</Td>
              <Td>{fmtMoney(l.budget)}</Td>
              <Td>
                <div className="text-xs">{l.lastTouchedAt}</div>
                <div className="text-[10px] text-agx-silver/50">{l.createdAt !== l.lastTouchedAt ? `أُنشئ ${l.createdAt}` : 'الإنشاء = آخر متابعة'}</div>
              </Td>
              <Td>
                <div className="flex items-center gap-2">
                  <button onClick={() => setDetailId(l.id)} className="w-8 h-8 rounded-lg bg-agx-blue/15 text-agx-bright flex items-center justify-center hover:bg-agx-blue/30 transition" title="عرض">
                    <FiEye className="w-4 h-4" />
                  </button>
                  <button onClick={() => openEdit(l)} className="w-8 h-8 rounded-lg bg-agx-blue/15 text-agx-bright flex items-center justify-center hover:bg-agx-blue/30 transition" title="تعديل">
                    <FiEdit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => remove(l.id)} className="w-8 h-8 rounded-lg bg-rose-500/15 text-rose-400 flex items-center justify-center hover:bg-rose-500/30 transition" title="حذف">
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      )}

      {/* ---- Add / Edit modal ---- */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'تعديل عميل محتمل' : 'إضافة عميل محتمل'}
        footer={
          <div className="w-full flex flex-col gap-3">
            {existingByPhone && (
              <Alert tone="rose" icon="🔁">
                الرقم ده لـ <strong>«{existingByPhone.name}»</strong> ({existingByPhone.id}) موجود. لو حفظته كـ جديد هيتعمل ليد مكرر.
                <div className="flex gap-2 mt-3">
                  <Btn onClick={mergeIntoExisting}><FiCopy className="w-4 h-4 inline-block ml-1" /> دمج في {existingByPhone.id}</Btn>
                  <Btn onClick={save}>حفظ كـ جديد على أي حال</Btn>
                </div>
              </Alert>
            )}
            <div className="flex justify-end gap-3">
              <Btn onClick={() => setModalOpen(false)}>إلغاء</Btn>
              <Btn primary onClick={save}>{editing ? 'حفظ التعديلات' : 'إضافة العميل'}</Btn>
            </div>
          </div>
        }
      >
        <form className="space-y-4" onSubmit={save}>
          <ModalInput label="اسم العميل" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="مثال: محمد علي" required />
          <div className="grid grid-cols-2 gap-4">
            <ModalInput label="الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01xxxxxxxxx" />
            <ModalInput label="البريد الإلكتروني" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@email.com" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ModalSelect label="المصدر" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
              {LEAD_SOURCES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </ModalSelect>
            <ModalSelect label="القناة الحالية" value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })}>
              {Object.entries(CHANNELS).map(([id, c]) => <option key={id} value={id}>{c.label}</option>)}
            </ModalSelect>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <ModalSelect label="المرحلة" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
              {PIPELINE_STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </ModalSelect>
            <ModalInput label="الميزانية (جنيه)" type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="3500000" />
          </div>
          <ModalInput label="ملاحظات" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="تفاصيل إضافية..." />
        </form>
      </Modal>

      {/* ---- Lead info / detail modal ---- */}
      <Modal open={!!detail} onClose={() => setDetailId(null)} title={detail ? `تفاصيل العميل المحتمل — ${detail.name}` : ''}>
        {detail && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge tone={stageTone(detail.stage)}>{PIPELINE_STAGES.find((s) => s.id === detail.stage)?.label}</Badge>
              <Badge tone="slate">{LEAD_SOURCES.find((s) => s.id === detail.source)?.label}</Badge>
              {dupIds.has(detail.id) && <Badge tone="amber"><FiCopy className="w-3 h-3 ml-1 inline-block" /> مكرر</Badge>}
            </div>

            {detailGroup && (
              <Alert tone="amber" icon="🔁">
                ليد ده ليه <strong>{detailGroup.group.length}</strong> إدخال بنفس التليفون.
                <div className="flex gap-2 mt-3">
                  <Btn primary onClick={() => setMergeGroup(detailGroup)}><FiCopy className="w-4 h-4 inline-block ml-1" /> دمج الـ {detailGroup.group.length} في ليد واحد</Btn>
                </div>
              </Alert>
            )}

            <div>
              <div className="text-xs font-bold text-agx-silver/60 uppercase tracking-wider mb-2">بيانات الاتصال</div>
              <div className="bg-agx-darkest/50 rounded-xl p-3">
                <InfoRow label="الهاتف"><span dir="ltr" className="font-mono text-xs">{detail.phone}</span></InfoRow>
                <InfoRow label="البريد"><span dir="ltr">{detail.email || '—'}</span></InfoRow>
                <InfoRow label="الميزانية">{fmtMoney(detail.budget)}</InfoRow>
                <InfoRow label="المسند إلي">{detail.assignedTo ? getEmployee(detail.assignedTo)?.name : 'غير مُسند'}</InfoRow>
                <InfoRow label="المشروع">{getProject(detail.projectId)?.name || '—'}</InfoRow>
              </div>
            </div>

            {/* two-dates fix: original creation vs last touch */}
            <div>
              <div className="text-xs font-bold text-agx-silver/60 uppercase tracking-wider mb-2 flex items-center gap-1"><FiCalendar className="w-3.5 h-3.5" /> التواريخ</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-agx-darkest/50 rounded-xl p-3">
                  <p className="text-[10px] text-agx-silver/50">تاريخ الإنشاء (أصلي)</p>
                  <p className="text-sm font-bold text-white mt-1">{detail.createdAt}</p>
                </div>
                <div className="bg-agx-bright/10 border border-agx-bright/30 rounded-xl p-3">
                  <p className="text-[10px] text-agx-bright">آخر متابعة / تعديل</p>
                  <p className="text-sm font-bold text-white mt-1">{detail.lastTouchedAt}</p>
                </div>
              </div>
            </div>

            {/* channel history fix: old channel stays visible */}
            <div>
              <div className="text-xs font-bold text-agx-silver/60 uppercase tracking-wider mb-2 flex items-center gap-1"><FiClock className="w-3.5 h-3.5" /> سجل القنوات</div>
              <div className="space-y-2">
                {(detail.channels || []).length === 0 && <p className="text-sm text-agx-silver/50">لا يوجد سجل</p>}
                {(detail.channels || []).map((c, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: (CHANNELS[c.channel] || {}).color || '#c0c0c0' }} />
                    <span className="text-agx-silver flex-1">{channelLabel(c.channel)}</span>
                    <span className="text-xs text-agx-silver/50">{c.at}</span>
                    {i === (detail.channels.length - 1) && <Badge tone="blue">الحالية</Badge>}
                  </div>
                ))}
              </div>
            </div>

            {detail.note && (
              <div>
                <div className="text-xs font-bold text-agx-silver/60 uppercase tracking-wider mb-1">ملاحظات</div>
                <p className="text-sm text-agx-silver bg-agx-darkest/50 rounded-xl p-3">{detail.note}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* ---- Merge confirmation modal ---- */}
      <Modal
        open={!!mergeGroup}
        onClose={() => setMergeGroup(null)}
        title="دمج العملاء المكررين"
        footer={
          <>
            <Btn onClick={() => setMergeGroup(null)}>إلغاء</Btn>
            <Btn primary onClick={doMerge}><FiCopy className="w-4 h-4 inline-block ml-1" /> دمج الآن</Btn>
          </>
        }
      >
        {mergeGroup && (
          <div className="space-y-4">
            <Alert tone="blue" icon="ℹ️">هتتولّد ليد واحدة على الرقم <span dir="ltr" className="font-mono">{mergeGroup.key}</span>. يبقى تاريخ الإنشاء الأصلى، ويتجمع كل القنوات والمتابعات.</Alert>
            <div className="space-y-2">
              {mergeGroup.group.map((l, i) => (
                <div key={l.id} className="flex items-center justify-between gap-3 bg-agx-darkest/50 rounded-xl p-3">
                  <div>
                    <div className="text-sm font-bold text-white flex items-center gap-2">{l.name}{i === 0 && <Badge tone="emerald">سيبقى</Badge>}</div>
                    <div className="text-xs text-agx-silver/60" dir="ltr">{l.phone} · {l.id}</div>
                  </div>
                  <div className="text-xs text-agx-silver/60">أُنشئ {l.createdAt}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Leads;
