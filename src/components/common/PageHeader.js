const PageHeader = ({ eyebrow, title, description, actions }) => (
  <section className="page-shell">
    <div className="rounded-2xl bg-slate-50 px-6 py-8 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
        <div>
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap gap-3 lg:justify-end">{actions}</div>}
      </div>
    </div>
  </section>
);

export default PageHeader;
