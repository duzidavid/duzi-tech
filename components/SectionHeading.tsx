type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-[720px]">
      <div className="mb-3 flex items-center gap-3">
        <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
        <span className="text-sm font-semibold text-brand-dark dark:text-brand-light">{eyebrow}</span>
      </div>
      <h2 className="text-[2rem] font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-slate-50">
        {title}
      </h2>
      <p className="mt-3.5 text-pretty text-lg text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}
