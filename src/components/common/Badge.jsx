import React from 'react';

export default function Badge({
  status,
  className = ''
}) {
  const getStyles = () => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'success':
      case 'active':
      case 'positive':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'pending':
      case 'processing':
      case 'warning':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'failed':
      case 'cancelled':
      case 'error':
      case 'negative':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${getStyles()} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-70"></span>
      {status}
    </span>
  );
}
