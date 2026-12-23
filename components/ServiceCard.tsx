import type { ReactNode } from 'react';

type ServiceCardProps = {
  title: string;
  description: string;
  note: string;
  icon: ReactNode;
};

export function ServiceCard({ title, description, note, icon }: ServiceCardProps) {
  return (
    <article className="flex flex-col rounded-[14px] border border-slate-200 bg-white p-7 transition-colors hover:border-brand dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand">
      <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[10px] bg-brand/10 text-brand-dark dark:bg-brand/20 dark:text-brand-light">
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {icon}
        </svg>
      </div>
      <h3 className="mt-5 text-[1.375rem] font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
        {title}
      </h3>
      <p className="mb-5 mt-2.5 leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
      <p className="mt-auto border-t border-slate-200 pt-4 text-[0.9375rem] font-medium text-slate-900 dark:border-slate-800 dark:text-slate-50">
        {note}
      </p>
    </article>
  );
}
