import Link from 'next/link';
import { Container } from './Container';
import { company } from '@/lib/company';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <Container className="flex flex-wrap justify-between gap-x-8 gap-y-2 py-7 text-sm text-slate-500 dark:text-slate-400">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <Link
          href="/ochrana-osobnich-udaju"
          className="text-slate-900 underline underline-offset-4 transition-colors hover:text-brand-dark dark:text-slate-50 dark:hover:text-brand-light"
        >
          Ochrana osobních údajů
        </Link>
      </Container>
    </footer>
  );
}
