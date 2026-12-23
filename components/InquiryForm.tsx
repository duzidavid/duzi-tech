'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { primaryButton } from './buttonStyles';
import { useTurnstile } from './useTurnstile';
import { company } from '@/lib/company';
import {
  inquiryLimits,
  inquiryTopics,
  validateInquiry,
  type InquiryField,
  type InquiryTopic,
} from '@/lib/inquiry';

const inputStyle =
  'mt-1.5 block w-full rounded-[9px] border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-500 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 dark:bg-slate-950 dark:text-slate-50 dark:placeholder:text-slate-400';
const labelStyle = 'text-[0.9375rem] font-medium text-slate-900 dark:text-slate-50';

const emptyForm = { message: '', name: '', email: '', phone: '' };

export function InquiryForm() {
  const [topic, setTopic] = useState<InquiryTopic>('Zatím nevím');
  const [form, setForm] = useState(emptyForm);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'limited'>('idle');

  const turnstile = useTurnstile({
    onVerified: (token) => void send(token),
    onFailure: () => setStatus('failed'),
  });
  const busy = status === 'sending' || turnstile.waiting;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const { errors: found } = validateInquiry({ topic, ...form });
    setErrors(found);
    setStatus('idle');
    const firstInvalid = (['message', 'name', 'email', 'phone'] as const).find((f) => found[f]);
    if (firstInvalid) {
      document.getElementById(`poptavka-${firstInvalid}`)?.focus();
      return;
    }
    turnstile.verify();
  }

  async function send(turnstileToken: string | null) {
    setStatus('sending');
    try {
      const res = await fetch('/api/poptavka', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, ...form, website: honeypot, turnstileToken }),
      });
      if (res.ok) {
        setStatus('sent');
        setForm(emptyForm);
        return;
      }
      setStatus(res.status === 429 ? 'limited' : 'failed');
    } catch {
      setStatus('failed');
    }
    turnstile.reset();
  }

  function fieldProps(field: keyof typeof emptyForm) {
    return {
      id: `poptavka-${field}`,
      name: field,
      value: form[field],
      maxLength: inquiryLimits[field],
      readOnly: busy,
      onFocus: turnstile.preload,
      onChange: (event: { target: { value: string } }) => {
        setForm((current) => ({ ...current, [field]: event.target.value }));
        setErrors((current) => ({ ...current, [field]: undefined }));
      },
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': errors[field] ? `poptavka-${field}-chyba` : undefined,
      className: `${inputStyle} ${
        errors[field] ? 'border-red-500' : 'border-slate-400 dark:border-slate-600'
      }`,
    };
  }

  function fieldError(field: InquiryField) {
    if (!errors[field]) return null;
    return (
      <p id={`poptavka-${field}-chyba`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
        {errors[field]}
      </p>
    );
  }

  const card =
    'rounded-[14px] border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900';

  if (status === 'sent') {
    return (
      <div role="status" className={card}>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Děkujeme, poptávka je u nás
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
          Přečteme si ji a ozveme se na e-mail, který jste uvedli. Když to spěchá, zavolejte na{' '}
          <a href={company.telHref} className="font-medium underline underline-offset-4">
            {company.tel}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={`relative ${card}`}>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
        Napište, co potřebujete
      </h2>

      <fieldset className="mt-5" disabled={busy}>
        <legend className={labelStyle}>O co máte zájem</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {inquiryTopics.map((option) => (
            <label key={option} className="cursor-pointer">
              <input
                type="radio"
                name="topic"
                value={option}
                checked={topic === option}
                onChange={() => setTopic(option)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-[44px] items-center rounded-full border border-slate-400 px-4 text-[0.9375rem] text-slate-900 transition-colors hover:border-brand peer-checked:border-brand peer-checked:bg-brand/10 peer-checked:font-medium peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand dark:border-slate-600 dark:text-slate-50 dark:peer-checked:bg-brand/20">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="poptavka-message" className={labelStyle}>
          S čím vám máme pomoct
        </label>
        <textarea
          {...fieldProps('message')}
          rows={5}
          placeholder="Například: každý den ručně přepisujeme objednávky z e-mailu do tabulky."
        />
        {fieldError('message')}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="poptavka-name" className={labelStyle}>
            Jméno
          </label>
          <input {...fieldProps('name')} type="text" autoComplete="name" />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="poptavka-phone" className={labelStyle}>
            Telefon <span className="font-normal text-slate-500 dark:text-slate-400">(nepovinný)</span>
          </label>
          <input {...fieldProps('phone')} type="tel" autoComplete="tel" />
          {fieldError('phone')}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="poptavka-email" className={labelStyle}>
          E-mail
        </label>
        <input {...fieldProps('email')} type="email" autoComplete="email" />
        {fieldError('email')}
      </div>

      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
      />

      <div ref={turnstile.containerRef} className="mt-4 empty:hidden" />

      {(status === 'failed' || status === 'limited') && (
        <p role="alert" className="mt-4 text-red-700 dark:text-red-400">
          {status === 'limited'
            ? 'Z vaší adresy už přišlo víc poptávek za sebou. Napište nám prosím na '
            : 'Poptávku se nepodařilo odeslat, text vám tu zůstal. Zkuste to znovu, nebo napište na '}
          <a href={`mailto:${company.email}`} className="font-medium underline underline-offset-4">
            {company.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className={`${primaryButton} mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {turnstile.waiting ? 'Ověřuji…' : status === 'sending' ? 'Odesílám…' : 'Odeslat poptávku'}
      </button>
      <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        Údaje použijeme jen k odpovědi.{' '}
        <Link href="/ochrana-osobnich-udaju" className="underline underline-offset-4">
          Jak s údaji zacházíme
        </Link>
      </p>
    </form>
  );
}
