import React, { useState } from 'react';
import { salesAccounts, employees, fmtMoney } from '../data';
import { PageHeader, Btn, Card, Badge, Alert, Select } from '../components/Ui';
import Modal, { ModalInput, ModalSelect } from '../components/Modal';
import { MATRIX_ROLES, MATRIX_MODULES, MATRIX_ACTIONS, ACTION_LABELS, ROLE_LABELS, PERMISSIONS_MATRIX, useSession } from '../providers';

const Settings = () => {
  const { lang, t, role } = useSession();
  const [selRole, setSelRole] = useState(role);
  // editable copy: role → module → Set(actions)
  const [edits, setEdits] = useState(() => {
    const m = {};
    MATRIX_ROLES.forEach((r) => {
      m[r] = {};
      MATRIX_MODULES.forEach((mod) => {
        const fromData = PERMISSIONS_MATRIX[r] || {};
        const key = mod.key === 'payments' ? 'collections' : mod.key;
        m[r][mod.key] = new Set(fromData['*'] || fromData[key] || []);
      });
    });
    return m;
  });

  const toggle = (r, mod, act) => {
    setEdits((prev) => {
      const next = { ...prev, [r]: { ...prev[r], [mod]: new Set(prev[r][mod]) } };
      next[r][mod].has(act) ? next[r][mod].delete(act) : next[r][mod].add(act);
      return next;
    });
  };

  const [saModal, setSaModal] = useState(false);
  const [saForm, setSaForm] = useState({ employeeId: '', commissionRate: '2.0', target: '' });

  const actionLabel = (a) => (lang === 'en' ? ACTION_LABELS.en[a] : ACTION_LABELS.ar[a]);

  return (
    <div>
      <PageHeader title={t('settings')} subtitle={lang === 'en' ? 'Manage system settings, roles & permissions' : 'إدارة إعدادات النظام والأدوار والصلاحيات'}>
        <Btn primary>{lang === 'en' ? 'Save changes' : 'حفظ التغييرات'}</Btn>
      </PageHeader>

      {/* ---- Permissions matrix ---- */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <h3 className="text-lg font-bold text-white">{lang === 'en' ? 'Permissions matrix' : 'مصفوفة الصلاحيات'} <Badge tone="blue">RBAC</Badge></h3>
          <Select value={selRole} onChange={(e) => setSelRole(e.target.value)}>
            {MATRIX_ROLES.map((r) => <option key={r} value={r}>{ROLE_LABELS[lang][r]}</option>)}
          </Select>
        </div>

        <Alert tone="blue" icon="🔐">
          {lang === 'en'
            ? `Editing ${ROLE_LABELS[lang][selRole]}. Admin has full access (wildcard).`
            : `بتعدّل صلاحيات «${ROLE_LABELS[lang][selRole]}». الأدمن له صلاحيات كاملة (نجمة).`}
        </Alert>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-agx-darkest/60 border-b border-agx-border">
                <th className="px-4 py-3 text-right text-xs font-bold text-agx-silver">{lang === 'en' ? 'Module' : 'الوحدة'}</th>
                {MATRIX_ACTIONS.map((a) => (
                  <th key={a} className="px-3 py-3 text-center text-[10px] font-bold text-agx-silver uppercase">{actionLabel(a)}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-agx-border/60">
              {MATRIX_MODULES.map((mod) => (
                <tr key={mod.key}>
                  <td className="px-4 py-2.5 text-agx-silver">{lang === 'en' ? mod.en : mod.ar}</td>
                  {MATRIX_ACTIONS.map((a) => {
                    const granted = edits[selRole]?.[mod.key]?.has(a);
                    const isAdmin = selRole === 'admin';
                    return (
                      <td key={a} className="px-3 py-2.5 text-center">
                        <button
                          disabled={isAdmin}
                          onClick={() => toggle(selRole, mod.key, a)}
                          className={`w-6 h-6 rounded-md border transition ${granted ? 'bg-agx-bright border-agx-bright text-white' : 'bg-agx-darkest border-agx-border'} disabled:opacity-70`}
                          title={granted ? 'On' : 'Off'}
                        >
                          {granted ? '✓' : ''}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ---- Sales accounts ---- */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <h3 className="text-lg font-bold text-white">{lang === 'en' ? 'Sales accounts' : 'حسابات المبيعات'} <Badge tone="amber">Ops</Badge></h3>
          <Btn primary onClick={() => setSaModal(true)}>{lang === 'en' ? '+ New sales account' : '+ إنشاء حساب مبيعات'}</Btn>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-agx-darkest/60 border-b border-agx-border">
                <th className="px-4 py-3 text-right text-xs font-bold text-agx-silver">{lang === 'en' ? 'Code' : 'الكود'}</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-agx-silver">{lang === 'en' ? 'Sales rep' : 'الموظف'}</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-agx-silver">{lang === 'en' ? 'Commission' : 'العمولة'}</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-agx-silver">{lang === 'en' ? 'Target' : 'المستهدف'}</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-agx-silver">{lang === 'en' ? 'Achieved' : 'المحقق'}</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-agx-silver">{lang === 'en' ? 'Status' : 'الحالة'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-agx-border/60">
              {salesAccounts.map((sa) => (
                <tr key={sa.id}>
                  <td className="px-4 py-3 font-mono text-xs">{sa.code}</td>
                  <td className="px-4 py-3 text-white font-bold">{sa.name}</td>
                  <td className="px-4 py-3 text-agx-silver">{sa.commissionRate}%</td>
                  <td className="px-4 py-3 text-agx-silver">{fmtMoney(sa.target)}</td>
                  <td className="px-4 py-3 text-agx-bright font-bold">{fmtMoney(sa.achieved)}</td>
                  <td className="px-4 py-3"><Badge tone={sa.active ? 'emerald' : 'slate'}>{sa.active ? (lang === 'en' ? 'Active' : 'نشط') : (lang === 'en' ? 'Closed' : 'مغلق')}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ---- Create sales account modal (ops) ---- */}
      <Modal
        open={saModal}
        onClose={() => setSaModal(false)}
        title={lang === 'en' ? 'Create sales account' : 'إنشاء حساب مبيعات'}
        footer={
          <>
            <Btn onClick={() => setSaModal(false)}>{lang === 'en' ? 'Cancel' : 'إلغاء'}</Btn>
            <Btn primary onClick={() => { setSaModal(false); setSaForm({ employeeId: '', commissionRate: '2.0', target: '' }); }}>{lang === 'en' ? 'Create' : 'إنشاء'}</Btn>
          </>
        }
      >
        <div className="space-y-4">
          <ModalSelect label={lang === 'en' ? 'Sales rep' : 'الموظف'} value={saForm.employeeId} onChange={(e) => setSaForm({ ...saForm, employeeId: e.target.value })}>
            <option value="">—</option>
            {employees.filter((e) => e.role !== 'admin').map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </ModalSelect>
          <div className="grid grid-cols-2 gap-4">
            <ModalInput label={lang === 'en' ? 'Commission %' : 'العمولة %'} type="number" value={saForm.commissionRate} onChange={(e) => setSaForm({ ...saForm, commissionRate: e.target.value })} placeholder="2.0" />
            <ModalInput label={lang === 'en' ? 'Target (EGP)' : 'المستهدف (ج)'} type="number" value={saForm.target} onChange={(e) => setSaForm({ ...saForm, target: e.target.value })} placeholder="5000000" />
          </div>
          <Alert tone="amber" icon="💡">
            {lang === 'en'
              ? 'The account code is generated automatically (SL-XXXX). The rep sees it on their Sales page.'
              : 'الكود بيتولّد تلقائي (SL-XXXX). الموظف بيشوفه في صفحة المبيعات بتاعته.'}
          </Alert>
        </div>
      </Modal>
    </div>
  );
};

export default Settings;
