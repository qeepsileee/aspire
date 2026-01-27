'use client'
import Footer from "@/components/Footer";
import Link from "next/link";
import { useLang } from '@/app/lib/useLang';
import { useState } from "react";

function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(" ");
}

function Field({
  label,
  placeholder,
  as = "input",
  type = "text",
  required,
  value,
  onChange,
  name,
}: {
  label: string;
  placeholder?: string;
  as?: "input" | "textarea";
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  name?: string;
}) {
  const common =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200";

  return (
    <label className="block">
      <div className="text-xs font-medium text-slate-600">
        {label} {required ? <span className="text-rose-500">*</span> : null}
      </div>

      {as === "textarea" ? (
        <textarea
          name={name}
          required={required}
          placeholder={placeholder}
          className={cn(common, "min-h-[120px] resize-none")}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          name={name}
          required={required}
          type={type}
          placeholder={placeholder}
          className={common}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}


function ContactChip({
  title,
  value,
  href,
  icon,
}: {
  title: string;
  value: string;
  href: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      data-aos="flip-right" 
      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:bg-slate-50 transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="h-10 w-10 rounded-xl bg-[var(--brand-mint)] text-[var(--brand-dark)] flex items-center justify-center font-semibold">
          {icon}
        </div>
        <div className="text-slate-400 group-hover:text-slate-600">↗</div>
      </div>
      <div className="mt-4 text-sm font-semibold text-slate-900">{title}</div>
      <div className="mt-1 text-sm text-slate-600 break-all">{value}</div>
    </a>
  );
}

function Stat({
  big,
  title,
  subtitle,
  tone = "dark",
}: {
  big: string;
  title: string;
  subtitle?: string;
  tone?: "dark" | "light" | "mint";
}) {
  const cls =
    tone === "dark"
      ? "bg-[var(--brand-dark)] text-white"
      : tone === "mint"
      ? "bg-[var(--brand-mint)]/25 text-slate-900 border border-slate-200/60"
      : "bg-white text-slate-900 border border-slate-200";

  const sub = tone === "dark" ? "text-white/70" : "text-slate-600";

  return (
    <div
      data-aos="flip-right"
      className={cn(
        // нормальная карточка, не бейдж
        "w-full max-w-sm rounded-2xl px-6 py-4 shadow-sm",
        cls
      )}
    >
      <div className="grid grid-cols-[auto,1fr] items-center gap-4">
        {/* big */}
        <div className="text-3xl font-semibold tracking-tight whitespace-nowrap">
          {big}
        </div>

        {/* text */}
        <div className="min-w-0">
          <div className="text-sm font-semibold leading-snug break-words">
            {title}
          </div>
          {subtitle ? (
            <div className={cn("mt-1 text-xs leading-snug break-words", sub)}>
              {subtitle}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}



export default function ContactsPage() {
  const { t } = useLang();
const [name, setName] = useState('');
const [phone, setPhone] = useState('');
const [email, setEmail] = useState('');
const [subject, setSubject] = useState('');
const [message, setMessage] = useState('');
const [company, setCompany] = useState('');
const [role, setRole] = useState('');
const [sending, setSending] = useState(false);
const [status, setStatus] = useState<'idle' | 'ok' | 'err'>('idle');
const canSend =
  name.trim() &&
  (email.trim() || phone.trim()) &&
  subject.trim() &&
  message.trim() &&
  !sending;

async function submitContactForm() {
  if (!canSend) return;

  setSending(true);
  setStatus('idle');

  try {
    const res = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({
  source: 'contacts',
  name,
  phone,
  email,
  company,
  role,
  subject,
  message,
}),

});


    if (!res.ok) throw new Error('Send failed');

    setStatus('ok');
    setName('');
    setPhone('');
    setEmail('');
    setSubject('');
    setMessage('');
    setCompany('');
setRole('');

  } catch {
    setStatus('err');
  } finally {
    setSending(false);
  }
}

  return (
    <main
      className="min-h-screen bg-[#eef2f3]"
      style={{
        ["--brand-dark" as any]: "#0b1f33",
        ["--brand-mint" as any]: "#e6f0ff",
      }}
    >
      <div className="mx-auto min-w-screen">
        <div className=" bg-white border border-slate-200 overflow-hidden shadow-sm">
          <section
            className="px-6 md:px-10 py-10 md:py-14 flex flex-col justify-center items-center"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,31,51,0.10), rgba(11,31,51,0.02)), radial-gradient(90% 90% at 15% 15%, rgba(230,240,255,0.95), transparent 60%), radial-gradient(80% 80% at 85% 20%, rgba(11,31,51,0.18), transparent 60%)",
            }}
          >
            <div className="max-w-3xl">

              <h1 data-aos="zoom-in" className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">
               {t('contacts.heroTitleA')}{' '}
  <span className="text-[var(--brand-dark)]">{t('contacts.heroTitleB')}</span>
              </h1>

              <p data-aos="zoom-in" className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
              {t('contacts.heroDesc')}
              </p>

         <div className="mt-7 flex justify-center">
  <Stat
    big={t('contacts.stat1Big')}
    title={t('contacts.stat1Title')}
    subtitle={t('contacts.stat1Sub')}
    tone="mint"
  />
</div>

            </div>
          </section>
          <section className="px-6 md:px-24 py-10 md:py-12 bg-[#f7faf9]">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">{t('contacts.leftTitle')}</div>
                  <div className="mt-6 grid gap-4">
                    <ContactChip
                      title={t('contacts.whatsappTitle')}
                      value="+7 (771) 730 80 10"
                      href="https://wa.me/77717308010"
                      icon="☎"
                    />
                    <ContactChip
                      title={t('contacts.emailTitle')}
                      value="aspirekaz@gmail.com"
                      href="mailto:aspirekaz@gmail.com"
                      icon="✉"
                    />
                  </div>

                  <div data-aos="flip-right"  className="mt-6 rounded-2xl border border-slate-200 bg-[#f1f6ff] p-5">
                    <div className="text-sm font-semibold text-slate-900">{t('contacts.addrTitle')}</div>
                    <div className="mt-2 text-sm text-slate-600">
                     {t('contacts.addrLine1')}
                    </div>
                    <div className="mt-3 text-sm text-slate-600">
                      {t('contacts.addrLine2')}
                    </div>
                  </div>
                </div>

                <div data-aos="flip-right" className="mt-6 rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">{t('contacts.requestCardTitle')}</div>
                  <p className="mt-2 text-sm text-slate-600">
                   {t('contacts.requestCardDesc')}
                  </p>
                  <button
  type="button"
  onClick={() => {
    const el = document.getElementById('contact-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }}
  className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[var(--brand-dark)] px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
>
  {t('contacts.requestBtn')}
</button>

                  <div className="mt-3 text-xs text-slate-500">
                   {t('contacts.requestNote')}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div id="contact-form">
                <div data-aos="flip-right"  className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">
                   {t('contacts.formTitle')}
                  </div>
                 <form
  className="mt-6 grid gap-4"
  onSubmit={(e) => {
    e.preventDefault();
    submitContactForm();
  }}
>
  <div className="grid gap-4 md:grid-cols-2">
    <Field
      label={t('contacts.fName')}
      placeholder={t('contacts.fNamePh')}
      required
      value={name}
      onChange={setName}
      name="name"
    />
    <Field
      label={t('contacts.fPhone')}
      placeholder={t('contacts.fPhonePh')}
      value={phone}
      onChange={setPhone}
      name="phone"
    />
  </div>
<div className="grid gap-4 md:grid-cols-2">
  <Field
    label={t('contacts.fCompany')}
    placeholder={t('contacts.fCompanyPh')}
    value={company}
    onChange={setCompany}
    name="company"
  />
  <Field
    label={t('contacts.fRole')}
    placeholder={t('contacts.fRolePh')}
    value={role}
    onChange={setRole}
    name="role"
  />
</div>

  <Field
    label={t('contacts.fEmail')}
    placeholder={t('contacts.fEmailPh')}
    type="email"
    required
    value={email}
    onChange={setEmail}
    name="email"
  />

  <Field
    label={t('contacts.fSubject')}
    placeholder={t('contacts.fSubjectPh')}
    required
    value={subject}
    onChange={setSubject}
    name="subject"
  />

  <Field
    label={t('contacts.fMsg')}
    placeholder={t('contacts.fMsgPh')}
    as="textarea"
    required
    value={message}
    onChange={setMessage}
    name="message"
  />

  <div className="flex flex-col sm:flex-row gap-3 mt-2 items-center">
    <button
      type="submit"
      disabled={!canSend}
      className="inline-flex items-center justify-center rounded-xl bg-[#3b82f6] px-5 py-3 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-50"
    >
      {sending ? (t('contacts.sendingBtn') ?? 'Отправляем...') : t('contacts.sendBtn')}
    </button>

    {status === 'ok' ? (
      <div className="text-sm text-emerald-600">{t('contacts.sentOk') ?? 'Отправлено ✅'}</div>
    ) : status === 'err' ? (
      <div className="text-sm text-rose-600">{t('contacts.sentErr') ?? 'Не удалось отправить ❌'}</div>
    ) : null}
  </div>
</form>
</div>
                </div>
                <div  data-aos="flip-right" className="mt-6 rounded-[26px] bg-[var(--brand-dark)] text-white border border-white/10 p-7 shadow-sm">
                  <div className="text-lg font-semibold">{t('contacts.fastTitle')}</div>
                  <p className="mt-2 text-sm text-white/70">
               {t('contacts.fastDesc')}
                  </p>
                  <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://wa.me/+77717308010"
                        className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[var(--brand-dark)] hover:bg-slate-100"
                    >
                      WhatsApp
                    </a>
                    <a
                      href="mailto:aspirekaz@gmail.com"
                      className="inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
                    >
                      Email
                    </a>
                  </div>

                  <div className="mt-5 text-xs text-white/60">
                    {t('contacts.hoursNote')}
                  </div>
                </div>
              </div>
            </div>
          </section>
  
          <Footer year={2026}/>
        </div>
      </div>
    </main>
  );
}
