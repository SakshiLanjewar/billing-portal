import React from 'react';

const StatusBadge = ({ status }) => {
  const styles = {
    Paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    Active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    Failed: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
    Cancelled: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
    Expired: 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  };

  // Normalize status to title case (e.g. "paid" -> "Paid") so old/inconsistent data still displays correctly
  const normalized = status
    ? status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()
    : 'Pending';

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${styles[normalized] || styles.Pending}`}>
      {normalized}
    </span>
  );
};

export default StatusBadge;
