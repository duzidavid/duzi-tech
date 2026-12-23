export const inquiryTopics = [
  'Vývoj AI na míru',
  'Propojení systémů',
  'Konzultace',
  'Školení',
  'Zatím nevím',
] as const;

export type InquiryTopic = (typeof inquiryTopics)[number];

export type Inquiry = {
  topic: InquiryTopic;
  message: string;
  name: string;
  email: string;
  phone: string;
};

export const inquiryLimits = { message: 2000, name: 100, email: 200, phone: 40 } as const;

const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

export type InquiryField = keyof Inquiry;

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Společná kontrola pro formulář i server. Vrací chyby podle polí. */
export function validateInquiry(input: Record<string, unknown>): {
  inquiry: Inquiry;
  errors: Partial<Record<InquiryField, string>>;
} {
  const inquiry: Inquiry = {
    topic: inquiryTopics.find((topic) => topic === input.topic) ?? 'Zatím nevím',
    message: text(input.message),
    name: text(input.name).replace(/\s+/g, ' '),
    email: text(input.email),
    phone: text(input.phone).replace(/\s+/g, ' '),
  };

  const errors: Partial<Record<InquiryField, string>> = {};
  if (!inquiry.message) errors.message = 'Napište prosím, s čím potřebujete pomoct.';
  else if (inquiry.message.length > inquiryLimits.message)
    errors.message = `Zkraťte prosím popis na ${inquiryLimits.message} znaků.`;
  if (!inquiry.name) errors.name = 'Napište prosím své jméno.';
  else if (inquiry.name.length > inquiryLimits.name) errors.name = 'Jméno je příliš dlouhé.';
  if (!EMAIL_PATTERN.test(inquiry.email) || inquiry.email.length > inquiryLimits.email)
    errors.email = 'Zkontrolujte prosím e-mail, na tenhle bychom neodpověděli.';
  if (inquiry.phone.length > inquiryLimits.phone) errors.phone = 'Telefon je příliš dlouhý.';

  return { inquiry, errors };
}
