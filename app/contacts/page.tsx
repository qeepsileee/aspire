'use client'
import Footer from "@/components/Footer";
import Link from "next/link";
import { useLang } from '@/app/lib/useLang';

function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(" ");
}

function Field({
  label,
  placeholder,
  as = "input",
  type = "text",
  required,
}: {
  label: string;
  placeholder?: string;
  as?: "input" | "textarea";
  type?: string;
  required?: boolean;
}) {
  const common =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200";

  return (
    <label  className="block">
      <div className="text-xs font-medium text-slate-600">
        {label} {required ? <span className="text-rose-500">*</span> : null}
      </div>
      {as === "textarea" ? (
        <textarea
          required={required}
          placeholder={placeholder}
          className={cn(common, "min-h-[120px] resize-none")}
        />
      ) : (
        <input
          required={required}
          type={type}
          placeholder={placeholder}
          className={common}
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
      ? "bg-[var(--brand-mint)] text-slate-900"
      : "bg-white text-slate-900 border border-slate-200";

  const sub = tone === "dark" ? "text-white/70" : "text-slate-600";

  return (
    <div data-aos="flip-right" className={cn("rounded-[26px] p-6 shadow-sm", cls)}>
      <div className="text-3xl font-semibold">{big}</div>
      <div className="mt-3 text-sm">
        <div className="font-semibold">{title}</div>
        {subtitle ? <div className={cn("mt-1", sub)}>{subtitle}</div> : null}
      </div>
    </div>
  );
}

export default function ContactsPage() {
  const { t } = useLang();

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

              <div className="mt-7 grid gap-4 md:grid-cols-3">
              <Stat big={t('contacts.stat1Big')} title={t('contacts.stat1Title')} subtitle={t('contacts.stat1Sub')} tone="mint" />
<Stat big={t('contacts.stat2Big')} title={t('contacts.stat2Title')} subtitle={t('contacts.stat2Sub')} tone="dark" />
<Stat big={t('contacts.stat3Big')} title={t('contacts.stat3Title')} subtitle={t('contacts.stat3Sub')} tone="light" />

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
                      title={t('contacts.telegramTitle')}
                      value="@aspire_consult_kz"
                      href="https://t.me/aspire_consult_kz"
                      icon="✈"
                    />
                    <ContactChip
                      title={t('contacts.whatsappTitle')}
                      value="+7 (777) 000-00-00"
                      href="https://wa.me/77770000000"
                      icon="☎"
                    />
                    <ContactChip
                      title={t('contacts.emailTitle')}
                      value="hello@aspireconsult.kz"
                      href="mailto:hello@aspireconsult.kz"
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
                  <Link
                    href="/request"
                    className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[var(--brand-dark)] px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
                  >
                   {t('contacts.requestBtn')}
                  </Link>
                  <div className="mt-3 text-xs text-slate-500">
                   {t('contacts.requestNote')}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div data-aos="flip-right"  className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">
                   {t('contacts.formTitle')}
                  </div>
                  <form
                    className="mt-6 grid gap-4"
                    onSubmit={(e)=>{ e.preventDefault(); alert(t('contacts.formDemoAlert')); }}
                  >
                    <div className="grid gap-4 md:grid-cols-2">
                      <Field label={t('contacts.fName')} placeholder={t('contacts.fNamePh')} required />
                      <Field label={t('contacts.fPhone')} placeholder={t('contacts.fPhonePh')} />
                    </div>
                     <Field label={t('contacts.fEmail')} placeholder={t('contacts.fEmailPh')} type="email" required />
                     <Field label={t('contacts.fSubject')} placeholder={t('contacts.fSubjectPh')} required />
                     <Field label={t('contacts.fMsg')} placeholder={t('contacts.fMsgPh')} as="textarea" required />
                    <div  className="flex flex-col sm:flex-row gap-3 mt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center rounded-xl bg-[#3b82f6] px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
                      >
                        {t('contacts.sendBtn')}
                      </button>
                    </div>
                    <div className="mt-2 text-xs text-slate-500 leading-relaxed">
                     {t('contacts.privacySmall')}
                    </div>
                  </form>
                </div>

                <div  data-aos="flip-right" className="mt-6 rounded-[26px] bg-[var(--brand-dark)] text-white border border-white/10 p-7 shadow-sm">
                  <div className="text-lg font-semibold">{t('contacts.fastTitle')}</div>
                  <p className="mt-2 text-sm text-white/70">
               {t('contacts.fastDesc')}
                  </p>
                  <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://t.me/aspire_consult_kz"
                      className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[var(--brand-dark)] hover:bg-slate-100"
                    >
                      Telegram
                    </a>
                    <a
                      href="https://wa.me/77770000000"
                      className="inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
                    >
                      WhatsApp
                    </a>
                    <a
                      href="mailto:hello@aspireconsult.kz"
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
          <section className="bg-[#0b1f33] px-6 md:px-10 py-12">
            <div data-aos="zoom-in" className="mx-auto max-w-4xl text-center">
              <h3 className="text-2xl md:text-4xl font-semibold text-white">
                {t('contacts.ctaTitle')}
              </h3>
              <p className="mt-3 text-sm md:text-base text-white/70">
                {t('contacts.ctaDesc')}
              </p>
              <div className="mt-7">
                <Link
                  href="/request"
                  className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-7 py-3 text-sm font-semibold text-white hover:opacity-95"
                >
                 {t('contacts.ctaBtn')}
                </Link>
              </div>
            </div>
          </section>
          <Footer year={2026}/>
        </div>
      </div>
    </main>
  );
}
