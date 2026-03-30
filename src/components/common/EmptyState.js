const EmptyState = ({ title, description, action }) => (
  <div className="section-card p-10 text-center">
    <div className="mx-auto mb-5 h-16 w-16 rounded-full bg-brand-50" />
    <h2 className="text-2xl font-bold text-ink-900">{title}</h2>
    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
      {description}
    </p>
    {action && <div className="mt-6 flex justify-center">{action}</div>}
  </div>
);

export default EmptyState;
