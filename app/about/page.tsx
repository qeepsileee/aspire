'use client'
import Footer from "@/components/Footer";
import Link from "next/link";
import { useLang } from '@/app/lib/useLang';
import { useState } from "react";


function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(" ");
}

function Stat({
  tone = "dark",
  big,
  title,
  subtitle,
}: {
  tone?: "dark" | "light" | "mint";
  big?: string;
  title: string;
  subtitle?: string;
}) {
  const cls =
    tone === "dark"
      ? "bg-[var(--brand-dark)] text-white"
      : tone === "mint"
      ? "bg-[var(--brand-mint)] text-slate-900"
      : "bg-white text-slate-900 border border-slate-200";

  const sub = tone === "dark" ? "text-white/70" : "text-slate-600";

  return (
    <div className={cn("rounded-[26px] p-6 shadow-sm", cls)} data-aos="flip-left">
      {big ? <div className="text-3xl font-semibold">{big}</div> : null}
      <div className="mt-3 text-sm">
        <div className="font-semibold">{title}</div>
        {subtitle ? <div className={cn("mt-1", sub)}>{subtitle}</div> : null}
      </div>
    </div>
  );
}

function MiniInput({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <div className="text-xs font-medium text-slate-600">
        {label} {required ? <span className="text-rose-500">*</span> : null}
      </div>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />
    </label>
  );
}
function MiniTextarea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <div className="text-xs font-medium text-slate-600">{label}</div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 min-h-[96px] w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />
    </label>
  );
}


function Bullet({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--brand-mint)]" />
      <div>
        <div className="font-semibold text-white">{title}</div>
        <div className="mt-1 text-sm leading-relaxed text-white/70">{desc}</div>
      </div>
    </div>
  );
}

function ValueCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div data-aos="flip-right" className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-sm font-semibold text-slate-900">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</div>
    </div>
  );
}

export default function AboutPage() {
  const { t } = useLang();
const [name, setName] = useState('');
const [phone, setPhone] = useState('');
const [email, setEmail] = useState('');
const [subject, setSubject] = useState('');
const [company, setCompany] = useState('');
const [role, setRole] = useState('');
const [message, setMessage] = useState('');
const [sending, setSending] = useState(false);
const [status, setStatus] = useState<'idle' | 'ok' | 'err'>('idle');

const canSend =
  name.trim() &&
  (phone.trim() || email.trim()) &&
  subject.trim() &&
  message.trim() &&
  !sending;


async function submitQuick() {
  if (!canSend) return;

  setSending(true);
  setStatus('idle');
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
  source: 'about',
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
    setCompany('');
    setRole('');
    setMessage('');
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
          <div className="bg-[#f7faf9] border border-slate-200 overflow-hidden shadow-sm">
            <section className="relative">
              <div
                className="relative min-h-[360px] md:min-h-[420px] px-5 md:px-10 py-10 md:py-14 overflow-hidden"
                style={{
                  background:
  "linear-gradient(180deg, rgba(11,31,51,0.12), rgba(11,31,51,0.02)), radial-gradient(90% 90% at 20% 10%, rgba(230,240,255,0.90), transparent 60%), radial-gradient(80% 80% at 80% 20%, rgba(11,31,51,0.22), transparent 60%)",
                }}
              >
                <div className="mx-auto max-w-6xl">
                  <div className="grid gap-8 lg:grid-cols-12 items-end">
                    <div className="lg:col-span-7">
    
                      <h1 data-aos="fade-right" className="mt-5 text-3xl md:text-6xl font-semibold tracking-tight text-slate-900">
                        {t('about.heroTitleA')}{' '}
                         <span className="text-[var(--brand-dark)]">{t('about.heroTitleB')}</span>
                      </h1>

                      <p data-aos="fade-right" className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">
                     {t('about.heroDesc')}
                      </p>

                      <div data-aos="fade-right" className="mt-7 flex flex-col sm:flex-row gap-3">
                        <Link
                         href="/contacts"
                          className="inline-flex items-center justify-center rounded-full bg-[var(--brand-dark)] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
                        >
                          {t('about.heroBtnConsult')}
                        </Link>
                        <Link
                          href="/services"
                          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                        >
                          {t('about.heroBtnServices')}
                        </Link>
                      </div>
                    </div>
                    <div className="lg:col-span-5 flex lg:justify-end">
                      <div data-aos="fade-left" className="w-full max-w-md">
                        <div className="rounded-[26px] border border-slate-200 bg-white/80 backdrop-blur p-6 shadow-sm">
  <div className="flex items-center justify-between">
    <div className="text-sm font-semibold text-slate-900">
      {t('about.quickTitle')}
    </div>

    
  </div>

  <p className="mt-2 text-sm text-slate-600">
    {t('about.quickDesc')}
  </p>

  <div className="mt-5 grid gap-3">
    <MiniInput
      label={t('about.quickName')}
      value={name}
      onChange={setName}
      placeholder="Иван"
      required
    />

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
  <MiniInput
    label={t('about.quickPhone')}
    value={phone}
    onChange={setPhone}
    placeholder={t('about.quickPhonePh')}
  />
  <MiniInput
    label={t('about.quickEmail')}
    value={email}
    onChange={setEmail}
    placeholder={t('about.quickEmailPh')}
    type="email"
  />
</div>
<MiniInput
  label={t('about.quickSubject')}
  value={subject}
  onChange={setSubject}
  placeholder={t('about.quickSubjectPh')}
  required
/>


    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <MiniInput
        label={t('about.quickCompany')}
        value={company}
        onChange={setCompany}
        placeholder="Компания"
      />
      <MiniInput
        label={t('about.quickRole')}
        value={role}
        onChange={setRole}
        placeholder="Должность"
      />
    </div>
<MiniTextarea
  label={t('about.quickMessage')}
  value={message}
  onChange={setMessage}
  placeholder={t('about.quickMessagePlaceholder')}
/>


  <button
  type="button"
  onClick={submitQuick}
  disabled={!canSend}
  className="mt-1 inline-flex items-center justify-center rounded-xl bg-[var(--brand-dark)] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90 disabled:opacity-50"
>
  {sending ? t('about.quickSending') : t('about.quickSend')}
</button>

{status === 'ok' ? (
  <div className="text-sm text-emerald-600">
    {t('about.quickSent')} ✅
  </div>
) : status === 'err' ? (
  <div className="text-sm text-rose-600">
    {t('about.quickError')} ❌
  </div>
) : null}
  </div>
</div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-10 grid gap-4 md:grid-cols-12">
                    <div className="md:col-span-4">
                  <Stat tone="dark" big={t('about.stats1Big')} title={t('about.stats1Title')} subtitle={t('about.stats1Sub')} />
                    </div>
                    <div className="md:col-span-4">
  <Stat tone="mint" big={t('about.stats2Big')} title={t('about.stats2Title')} subtitle={t('about.stats2Sub')} />
                    </div>
                    <div className="md:col-span-4">
                     <Stat tone="light" big={t('about.stats3Big')} title={t('about.stats3Title')} subtitle={t('about.stats3Sub')} />
                    </div>
                  </div>
                </div>
              </div>
            </section>

           <section className="px-5 md:px-10 py-12 md:py-16">
  <div className="mx-auto max-w-6xl">
    <div className="text-center">
      <div data-aos="fade-down" className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">
        {t('about.blockAboutTitle')}
      </div>
      <div className="mt-3 mx-auto h-[2px] w-20 bg-[var(--brand-mint)]" />
    </div>

    <div className="mt-10 grid gap-8 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7">
        <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm h-full">
          <p data-aos="fade-right" className="mt-3 text-sm md:text-base leading-relaxed text-slate-600">
         {t('about.blockAboutText')}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div data-aos="flip-left" className="rounded-2xl bg-[#f1f6ff] p-5">
              <div className="font-semibold text-slate-900">{t('about.feature1Title')}</div>
              <div className="mt-2 text-sm text-slate-600">{t('about.feature1Desc')}</div>
            </div>
            <div data-aos="flip-left" className="rounded-2xl bg-[#f1f6ff] p-5">
              <div className="font-semibold text-slate-900">{t('about.feature2Title')}</div>
              <div className="mt-2 text-sm text-slate-600">
               {t('about.feature2Desc')}
              </div>
            </div>

            <div data-aos="flip-left" className="rounded-2xl bg-[#f1f6ff] p-5">
              <div className="font-semibold text-slate-900">{t('about.feature3Title')}</div>
              <div className="mt-2 text-sm text-slate-600">
                {t('about.feature3Desc')}
              </div>
            </div>

            <div data-aos="flip-left" className="rounded-2xl bg-[#f1f6ff] p-5">
              <div className="font-semibold text-slate-900">{t('about.feature4Title')}</div>
              <div className="mt-2 text-sm text-slate-600">
                {t('about.feature4Desc')}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:col-span-5">
        <div
          className="relative h-full rounded-[26px] border border-slate-200 p-8 md:p-10 shadow-sm overflow-hidden flex items-center"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,31,51,0.06), rgba(11,31,51,0.02)), radial-gradient(90% 90% at 20% 10%, rgba(230,240,255,0.95), transparent 60%), radial-gradient(80% 80% at 80% 20%, rgba(11,31,51,0.18), transparent 60%)",
          }}
        >
          <div className="relative z-10">
            <div data-aos="fade-left" className="text-xs font-semibold tracking-widest text-slate-500">
              {t('about.whoKicker')}
            </div>

            <div data-aos="fade-left" className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">
             {t('about.whoTitleA')}
              <br />
              <span className="text-[var(--brand-dark)]">
               {t('about.whoTitleB')}
              </span>
            </div>

            <p data-aos="fade-left" className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed max-w-md">
             {t('about.whoDesc')}
            </p>

            <div data-aos="fade-left" className="mt-6 inline-flex items-center rounded-full bg-[var(--brand-mint)] px-5 py-2 text-sm font-semibold text-[var(--brand-dark)]">
              {t('about.whoBadge')}
            </div>
          </div>

          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-slate-200/60" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full border border-slate-200/50" />
        </div>
      </div>
    </div>
  </div>
</section>


            <section className="bg-[var(--brand-dark)] px-5 md:px-10 py-12 md:py-16">
              <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-12 items-start">
                <div className="lg:col-span-5">
                  <div data-aos="fade-right" className="text-3xl md:text-5xl font-semibold text-white">
                    {t('about.missionTitle')}
                  </div>
                  <div className="mt-3 h-[2px] w-20 bg-[var(--brand-mint)]" />
                  <p data-aos="fade-right" className="mt-5 text-sm md:text-base text-white/70 leading-relaxed">
                   {t('about.missionDesc')}
                  </p>

               
                </div>

                <div className="lg:col-span-7">
                  <div data-aos="flip-left" className="rounded-[26px] border border-white/10 bg-white/5 p-7">
                    <div className="grid gap-5 md:grid-cols-2">
                      <Bullet title={t('about.bullet1Title')} desc={t('about.bullet1Desc')} />
<Bullet title={t('about.bullet2Title')} desc={t('about.bullet2Desc')} />
<Bullet title={t('about.bullet3Title')} desc={t('about.bullet3Desc')} />
<Bullet title={t('about.bullet4Title')} desc={t('about.bullet4Desc')} />

                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="px-5 md:px-10 py-12 md:py-16 bg-[#f7faf9]">
              <div className="mx-auto max-w-6xl">
                <div className="flex items-end justify-between gap-6 flex-wrap">
                  <div>
                    <div data-aos="fade-left" className="text-2xl md:text-4xl font-semibold text-slate-900">
                      {t('about.valuesTitle')}
                    </div>
                    <p data-aos="fade-left" className="mt-3 text-sm md:text-base text-slate-600 max-w-2xl">
                     {t('about.valuesDesc')}
                    </p>
                  </div>
           
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                 <ValueCard title={t('about.value1Title')} desc={t('about.value1Desc')} />
                 <ValueCard title={t('about.value2Title')} desc={t('about.value2Desc')} />
                 <ValueCard title={t('about.value3Title')} desc={t('about.value3Desc')} />
                 <ValueCard title={t('about.value4Title')} desc={t('about.value4Desc')} />
                </div>
              </div>
            </section>

            <section className="bg-[var(--brand-dark)] px-5 md:px-10 py-12">
              <div className="mx-auto max-w-4xl text-center">
                <h3 data-aos="zoom-in" className="text-2xl md:text-4xl font-semibold text-white">
                  {t('about.ctaTitle')}
                </h3>
                <p data-aos="zoom-in" className="mt-3 text-sm md:text-base text-white/70">
              {t('about.ctaDesc')}
                </p>
                <div data-aos="zoom-in" className="mt-7">
                  <Link
                    href="/contacts"
                  className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-7 py-3 text-sm font-semibold text-white hover:opacity-95"
                  >
                    {t('about.ctaBtn')}
                  </Link>
                </div>
              </div>
            </section>
            <Footer year={2026}/>
      </div>
    </main>
  );
}
