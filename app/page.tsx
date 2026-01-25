'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import logo from '@/public/logo.svg';
import Footer from '@/components/Footer';
import { useLang } from '@/app/lib/useLang';

function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(' ');
}

function Stat({
  tone = 'dark',
  big,
  title,
  subtitle,
}: {
  tone?: 'dark' | 'light' | 'mint';
  big?: string;
  title: string;
  subtitle?: string;
}) {
  const cls =
    tone === 'dark'
      ? 'bg-[#0b1f33] text-white'
      : tone === 'mint'
      ? 'bg-[#e6f0ff] text-slate-900'
      : 'bg-white text-slate-900 border border-slate-200';

  const sub = tone === 'dark' ? 'text-white/70' : 'text-slate-600';

  return (
    <div
      className={cn(
        'rounded-[26px] p-6 shadow-sm',
        cls,
        tone === 'light' ? 'border border-slate-200' : ''
      )}
    >
      {big ? <div className="text-3xl font-semibold">{big}</div> : null}
      <div className="mt-3 text-sm">
        <div className="font-semibold">{title}</div>
        {subtitle ? <div className={cn('mt-1', sub)}>{subtitle}</div> : null}
      </div>
    </div>
  );
}

function ServiceCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div
      className="rounded-2xl bg-[#102a44] border border-white/10 p-6 text-white shadow-sm"
      data-aos="flip-left"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">✦</div>
        <div className="text-white/60">↗</div>
      </div>
      <div className="mt-5 font-semibold">{title}</div>
      <div className="mt-2 text-sm text-white/70 leading-relaxed">{desc}</div>
    </div>
  );
}

export default function Home() {
  const { t } = useLang();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <main
      className="min-h-screen bg-[#eef2f3]"
      style={{
        ['--brand-dark' as any]: '#0b1f33',
        ['--brand-mint' as any]: '#e6f0ff',
      }}
    >
      <div className="bg-[#f7faf9] border border-slate-200 overflow-hidden shadow-sm">
        {/* HERO */}
        <section className="relative px-5 md:px-10 pt-10 md:pt-14 pb-8 md:pb-10">
          <div data-aos="fade-down" className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl md:text-6xl font-semibold tracking-tight text-slate-900">
              {t('home.heroTitleA')}{' '}
              <span className="text-[#2563eb]">{t('home.heroTitleB')}</span>
            </h1>

            <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
              {t('home.heroDesc')}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/request"
                className="inline-flex items-center justify-center rounded-full bg-[#0b1f33] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
              >
                {t('home.btnConsult')}
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                {t('home.btnServices')}
              </Link>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm">
              <div className="flex gap-1">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i} className="text-amber-400">
                    {s}
                  </span>
                ))}
              </div>
              <span className="font-semibold text-slate-900">5.0</span>
              <span className="text-slate-500">{t('home.rating')}</span>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-12 items-end">
            <div className="md:col-span-3">
              <div
                data-aos="flip-left"
                className="rounded-[26px] overflow-hidden border border-slate-200 bg-white shadow-sm"
              >
                <div
                  className="h-48 md:h-44 w-full"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(11,31,51,0.10), rgba(219,234,254,0.85)), radial-gradient(60% 60% at 30% 30%, rgba(11,31,51,0.18), transparent 60%)',
                  }}
                />
                <div className="p-4">
                  <div className="text-sm font-semibold text-slate-900">
                    {t('home.cardBusinessTitle')}
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    {t('home.cardBusinessSub')}
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-3" data-aos="flip-left">
              <Stat
                tone="dark"
                big="100+"
                title={t('home.statClientsTitle')}
                subtitle={t('home.statClientsSub')}
              />
            </div>

            <div className="md:col-span-3" data-aos="flip-left">
              <Stat
                tone="mint"
                big="5+"
                title={t('home.statExpTitle')}
                subtitle={t('home.statExpSub')}
              />
            </div>

            <div className="md:col-span-3" data-aos="flip-left">
              <Stat
                tone="dark"
                title={t('home.statOptTitle')}
                subtitle={t('home.statOptSub')}
              />
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-[#0b1f33] px-5 md:px-10 py-12 md:py-14">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl md:text-4xl font-semibold text-white">
              {t('home.block2Title')}
            </h2>
            <p className="mt-3 text-sm md:text-base text-white/70">
              {t('home.block2Desc')}
            </p>
          </div>

          {/* ✅ строго по словарю: service1..3 */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <ServiceCard title={t('home.service1')} desc={t('home.service1d')} />
            <ServiceCard title={t('home.service2')} desc={t('home.service2d')} />
            <ServiceCard title={t('home.service3')} desc={t('home.service3d')} />
            <ServiceCard title={t('home.service4')} desc={t('home.service4d')} />
            <ServiceCard title={t('home.service5')} desc={t('home.service5d')} />
            <ServiceCard title={t('home.service6')} desc={t('home.service6d')} />
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
              data-aos="flip-left"
            >
              {t('home.allServices')}
            </Link>
          </div>
        </section>

        {/* BLOCK 3 */}
        <section className="px-5 md:px-10 py-12 md:py-16 bg-[#f7faf9]">
          <div className="grid gap-8 lg:grid-cols-12 items-center text-center">
            <div className="lg:col-span-5" data-aos="fade-right">
              <h3 className="text-2xl md:text-4xl font-semibold text-slate-900">
                {t('home.block3Title')}
              </h3>

              <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed">
                {t('home.block3Desc')}
              </p>

              <div className="mt-6">
                <Link
                  href="/request"
                  className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-6 py-3 text-sm font-semibold text-white hover:opacity-95"
                >
                  {t('home.workWithUs')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                data-aos="fade-left"
                className="rounded-[28px] bg-[#0b1f33] p-6 md:p-10 border border-blue-100"
              >
                <div className="aspect-[16/9] rounded-2xl bg-white/60 border border-white/70 relative overflow-hidden">
                  <Image src={logo} alt="hero" fill className="object-cover" priority />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOCK 4 */}
        <section className="bg-[#0b1f33] px-5 md:px-10 py-12">
          <div className="mx-auto max-w-4xl text-center" data-aos="zoom-in">
            <h3 className="text-2xl md:text-4xl font-semibold text-white">
              {t('home.block4Title')}
            </h3>
            <p className="mt-3 text-sm md:text-base text-white/70">
              {t('home.block4Desc')}
            </p>

            <div className="mt-7">
              <Link
                href="/request"
                className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-7 py-3 text-sm font-semibold text-white hover:opacity-95"
              >
                {t('home.workWithUs')}
              </Link>
            </div>
          </div>
        </section>

        <Footer year={2026} />
      </div>
    </main>
  );
}
