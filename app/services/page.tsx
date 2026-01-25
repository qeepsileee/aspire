'use client'
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import Link from "next/link";
import { Timer } from 'lucide-react';
import { CircleDollarSign } from 'lucide-react';
import Footer from "@/components/Footer";
import { useLang } from '@/app/lib/useLang';
function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(" ");
}

type Service = {
  id: string;
  kind: "LEGAL" | "ACCOUNTING";
  title: string;
  desc: string;
  format: {
    title: string;
    items: string[];
  };
  priceNote?: string;
  etaNote?: string;
};

function Pill({
  tone = "mint",
  children,
}: {
  tone?: "mint" | "dark" | "light";
  children: React.ReactNode;
}) {
  const cls =
    tone === "dark"
      ? "bg-[var(--brand-dark)] text-white"
      : tone === "mint"
      ? "bg-[var(--brand-mint)] text-[var(--brand-dark)]"
      : "bg-white text-slate-900 border border-slate-200";
  return (
    <span className={cn("inline-flex items-center rounded-full px-3  justify-center gap-2 py-2 text-xs font-semibold", cls)}>
      {children}
    </span>
  );
}

function ServiceCard({ s }: { s: Service }) {
  const isLegal = s.kind === "LEGAL";
  const { t } = useLang();
  return (
    <div data-aos="flip-right" className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm" >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <Pill tone={isLegal ? "mint" : "light"}>
            {isLegal ? "Юридические" : "Бухгалтерские"}
          </Pill>
        </div>
 
      </div>

      <div className="mt-4 text-lg font-semibold text-slate-900">{s.title}</div>
      <div className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-[#f8fafc] p-4">
        <div className="text-sm font-semibold text-slate-900">{s.format.title}</div>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {s.format.items.map((it, idx) => (
            <li key={idx} className="flex gap-2">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#3b82f6]" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </div>

      {(s.etaNote || s.priceNote) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {s.etaNote ? <Pill tone="light"><Timer /> {s.etaNote}</Pill> : null}
          {s.priceNote ? <Pill tone="light"><CircleDollarSign/> {s.priceNote}</Pill> : null}
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Link
          href="/request"
          className="inline-flex flex-1 items-center justify-center rounded-xl bg-[var(--brand-dark)] px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
        >
          {t('serviceCards.btnRequest')}
        </Link>
        <Link
          href="/contacts"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
        >
          {t('serviceCards.btnContacts')}
        </Link>
      </div>
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6 flex-wrap" data-aos="fade-up">
      <div>
        <div className="text-2xl md:text-4xl font-semibold text-slate-900">{title}</div>
        <p className="mt-3 text-sm md:text-base text-slate-600 max-w-2xl">{subtitle}</p>
      </div>
    </div>
  );
}

export default function ServicesPage() {
     useEffect(() => {
      AOS.init({
        duration: 1000,
        once: true,     
      });
    }, []); 
const { t } = useLang();

const legal: Service[] = [
  {
    id: 'legal-1',
    kind: 'LEGAL',
    title: t('serviceCards.legal.l1.title'),
    desc: t('serviceCards.legal.l1.desc'),
    format: {
      title: t('serviceCards.legal.l1.formatTitle'),
      items: t('serviceCards.legal.l1.items'),
    },
    etaNote: t('serviceCards.legal.l1.eta'),
    priceNote: t('serviceCards.legal.l1.price'),
  },
  {
    id: 'legal-2',
    kind: 'LEGAL',
    title: t('serviceCards.legal.l2.title'),
    desc: t('serviceCards.legal.l2.desc'),
    format: {
      title: t('serviceCards.legal.l2.formatTitle'),
      items: t('serviceCards.legal.l2.items'),
    },
    etaNote: t('serviceCards.legal.l2.eta'),
  },
  {
    id: 'legal-3',
    kind: 'LEGAL',
    title: t('serviceCards.legal.l3.title'),
    desc: t('serviceCards.legal.l3.desc'),
    format: {
      title: t('serviceCards.legal.l3.formatTitle'),
      items: t('serviceCards.legal.l3.items'),
    },
    etaNote: t('serviceCards.legal.l3.eta'),
  },
  {
    id: 'legal-4',
    kind: 'LEGAL',
    title: t('serviceCards.legal.l4.title'),
    desc: t('serviceCards.legal.l4.desc'),
    format: {
      title: t('serviceCards.legal.l4.formatTitle'),
      items: t('serviceCards.legal.l4.items'),
    },
    priceNote: t('serviceCards.legal.l4.price'),
  },
];

const accounting: Service[] = [
  {
    id: 'acc-1',
    kind: 'ACCOUNTING',
    title: t('serviceCards.accounting.a1.title'),
    desc: t('serviceCards.accounting.a1.desc'),
    format: {
      title: t('serviceCards.accounting.a1.formatTitle'),
      items: t('serviceCards.accounting.a1.items'),
    },
    etaNote: t('serviceCards.accounting.a1.eta'),
  },
  {
    id: 'acc-2',
    kind: 'ACCOUNTING',
    title: t('serviceCards.accounting.a2.title'),
    desc: t('serviceCards.accounting.a2.desc'),
    format: {
      title: t('serviceCards.accounting.a2.formatTitle'),
      items: t('serviceCards.accounting.a2.items'),
    },
    priceNote: t('serviceCards.accounting.a2.price'),
  },
  {
    id: 'acc-3',
    kind: 'ACCOUNTING',
    title: t('serviceCards.accounting.a3.title'),
    desc: t('serviceCards.accounting.a3.desc'),
    format: {
      title: t('serviceCards.accounting.a3.formatTitle'),
      items: t('serviceCards.accounting.a3.items'),
    },
    etaNote: t('serviceCards.accounting.a3.eta'),
  },
  {
    id: 'acc-4',
    kind: 'ACCOUNTING',
    title: t('serviceCards.accounting.a4.title'),
    desc: t('serviceCards.accounting.a4.desc'),
    format: {
      title: t('serviceCards.accounting.a4.formatTitle'),
      items: t('serviceCards.accounting.a4.items'),
    },
    etaNote: t('serviceCards.accounting.a4.eta'),
  },
];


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
            className="px-6 md:px-10 py-10 md:py-14"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,31,51,0.10), rgba(11,31,51,0.02)), radial-gradient(90% 90% at 15% 15%, rgba(230,240,255,0.95), transparent 60%), radial-gradient(80% 80% at 85% 20%, rgba(11,31,51,0.18), transparent 60%)",
            }}
          >
            <div data-aos="fade-up" className="flex justify-center items-center flex-col">
             

              <h1 className="my-5 text-center text-3xl md:text-5xl flex flex-col justify-center items-center md:gap-4 font-semibold tracking-tight text-slate-900">
                  {t('services.heroTitleA')} <br />
  <span className="text-[var(--brand-dark)]">{t('services.heroTitleB')}</span>
              </h1>

              <p className="mt-4 text-center text-sm md:text-base text-slate-600 leading-relaxed">
                {t('services.heroDesc')}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/request"
                  className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-6 py-3 text-sm font-semibold text-white hover:opacity-95"
                >
                  {t('serviceCards.btnRequest')}
                </Link>
                <Link
                  href="/contacts"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  {t('serviceCards.btnContacts')}

                </Link>
              </div>
            </div>
          </section>
          <section  className="px-6 md:px-10 py-12 md:py-14 bg-[#f7faf9]">
            <SectionHeader
  title={t('services.legalTitle')}
  subtitle={t('services.legalSub')}
  right={<Pill tone="mint">{t('services.legalPill')}</Pill>}
/>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {legal.map((s) => (
                <ServiceCard key={s.id} s={s} />
              ))}
            </div>
          </section>

          <section className="px-6 md:px-10 py-12 md:py-14">
            <SectionHeader
  title={t('services.accTitle')}
  subtitle={t('services.accSub')}
  right={<Pill tone="light">{t('services.accPill')}</Pill>}
/>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {accounting.map((s) => (
                <ServiceCard key={s.id} s={s} />
              ))}
            </div>
          </section>
          <section className="bg-[var(--brand-dark)] px-6 md:px-10 py-12 md:py-14">
            <div className="mx-auto max-w-6xl grid gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 md:py-12">
                <div data-aos="zoom-in-right" className="text-2xl md:text-4xl font-semibold text-white">
              {t('services.howTitle')}
                </div>
              
                <p data-aos="zoom-in-right" className="mt-5 text-sm md:text-base text-white/70 leading-relaxed">
               {t('services.howDesc')}
                </p>

                <div data-aos="zoom-in-right" className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/request"
                    className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[var(--brand-dark)] hover:bg-slate-100"
                  >
                    {t('services.howBtnRequest')}
                  </Link>
                  <Link
                    href="/contacts"
                    className="inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
                  >
                   {t('services.howBtnAsk')}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-[26px] border border-white/10 bg-white/5 p-7">
                  <div className="grid gap-4 md:grid-cols-2">
                   {[
  { t: t('services.steps.s1t'), d: t('services.steps.s1d') },
  { t: t('services.steps.s2t'), d: t('services.steps.s2d') },
  { t: t('services.steps.s3t'), d: t('services.steps.s3d') },
  { t: t('services.steps.s4t'), d: t('services.steps.s4d') },
].map((x, i) => (
                      <div data-aos="flip-up" key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <div className="text-sm font-semibold text-white">{x.t}</div>
                        <div className="mt-2 text-sm text-white/70 leading-relaxed">{x.d}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div data-aos="flip-up" className="rounded-[22px] bg-[var(--brand-mint)] p-6 text-[var(--brand-dark)] shadow-sm">
                    <div className="text-2xl font-semibold">{t('services.badges.b1t')}</div>
                    <div className="mt-2 text-sm">
                     {t('services.badges.b1d')}
                    </div>
                  </div>
                  <div data-aos="flip-up" className="rounded-[22px] bg-white/10 border border-white/10 p-6 text-white shadow-sm">
                    <div className="text-2xl font-semibold">{t('services.badges.b2t')}</div>
                    <div className="mt-2 text-sm text-white/70">
                     {t('services.badges.b2d')}
                    </div>
                  </div>
                  <div data-aos="flip-up" className="rounded-[22px] bg-white/10 border border-white/10 p-6 text-white shadow-sm">
                    <div className="text-2xl font-semibold">{t('services.badges.b3t')}</div>
                    <div className="mt-2 text-sm text-white/70">
                      {t('services.badges.b3d')}
                    </div>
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
