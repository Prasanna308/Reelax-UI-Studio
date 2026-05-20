import React from 'react';
import { X } from 'lucide-react';
import avatar from '../../assets/avatar.svg';

export default function ProfileModal({ isOpen, onClose, profile }) {
  if (!isOpen) return null;

  const { fullName = 'Prasanna Teella', email = 'prasanna@nxtwave.in', role = 'Workspace Administrator' } = profile || {};

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-figma-lg border border-slate-200 shadow-lg w-full max-w-md p-6 z-10">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <img src={avatar} alt="Avatar" className="w-16 h-16 rounded-full border" />
            <div className="text-left">
              <h3 className="text-sm font-bold text-slate-900">{fullName}</h3>
              <p className="text-xxs text-slate-500">{email}</p>
              <p className="text-xxs text-slate-400 mt-1">{role}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded hover:bg-slate-100">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="mt-4 text-xs text-slate-600">
          <p className="mb-2">Manage your profile details and workspace preferences from the Settings panel.</p>
        </div>

      </div>
    </div>
  );
}
