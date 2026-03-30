const badgeTheme = {
  Processing: 'bg-amber-50 text-amber-700',
  Completed: 'bg-emerald-50 text-emerald-700',
  Cancelled: 'bg-rose-50 text-rose-700',
};

const OrderStatusBadge = ({ status }) => (
  <span
    className={[
      'inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]',
      badgeTheme[status] || 'bg-slate-100 text-slate-700',
    ].join(' ')}
  >
    {status}
  </span>
);

export default OrderStatusBadge;
