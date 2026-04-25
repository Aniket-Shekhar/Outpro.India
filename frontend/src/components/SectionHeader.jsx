export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-primary">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-semibold leading-tight text-brand-dark sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-slate-600">{description}</p> : null}
    </div>
  );
}
