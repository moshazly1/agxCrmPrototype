import React from 'react';

const Modal = ({ open, onClose, title, children, footer }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-agx-card border border-agx-border rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-agx-border sticky top-0 bg-agx-card">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-agx-silver hover:bg-agx-border hover:text-white transition">
            ✕
          </button>
        </div>
        <div className="p-5">{children}</div>
        {footer && <div className="p-5 border-t border-agx-border flex justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
};

export const ModalInput = ({ label, value, onChange, placeholder = '', type = 'text', required = false }) => (
  <div>
    <label className="block text-xs font-medium text-agx-silver mb-1.5">{label} {required && <span className="text-rose-400">*</span>}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full bg-agx-darkest border border-agx-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-agx-silver/40 focus:outline-none focus:border-agx-bright transition"
    />
  </div>
);

export const ModalSelect = ({ label, value, onChange, children }) => (
  <div>
    <label className="block text-xs font-medium text-agx-silver mb-1.5">{label}</label>
    <select value={value} onChange={onChange} className="w-full bg-agx-darkest border border-agx-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-agx-bright transition">
      {children}
    </select>
  </div>
);

export default Modal;
