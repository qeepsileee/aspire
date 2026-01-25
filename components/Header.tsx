'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import logo from '@/public/logo.svg';

import LanguageModal from '@/components/LanguageModal';
import { useLang, setLang as setLangLS } from '@/app/lib/useLang';
import type { Lang } from '@/app/lib/dict';

function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(' ');
}

function langBadge(l: Lang) {
  if (l === 'ru') return 'RU';
  if (l === 'kk') return 'KZ';
  return 'EN';
}

export default function Header() {
  const pathname = usePathname();
  const { lang, ready, t } = useLang();

  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const NAV = useMemo(
    () => [
      { href: '/', label: t('nav.home') },
      { href: '/services', label: t('nav.services') },
      { href: '/about', label: t('nav.about') },
      { href: '/contacts', label: t('nav.contacts') },
    ],
    [t]
  );

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    if (open) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto min-w-screen px-4 md:px-6">
        <div className="flex h-16 items-center justify-between md:justify-evenly">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold tracking-tight text-slate-900"
            aria-label={t('header.brandFull')}
          >
            <Image src={logo} alt="logo" width={64} height={64} />
            <span className="hidden sm:block">{t('header.brandFull')}</span>
            <span className="sm:hidden">{t('header.brandShort')}</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((x) => {
              const active = pathname === x.href;
              return (
                <Link
                  key={x.href}
                  href={x.href}
                  className={cn(
                    'rounded-xl px-3 py-2 text-sm font-medium transition',
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  {x.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop language */}
          <button
            type="button"
            onClick={() => setLangOpen(true)}
            className="hidden md:inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            aria-label={t('header.langBtnAria')}
          >
            {ready ? langBadge(lang) : '—'}
          </button>

          {/* Mobile burger */}
          <button
            type="button"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'} // можно тоже вынести в словарь, если хочешь
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:bg-slate-100"
          >
            <span className="sr-only">Menu</span>
            <div className="relative h-4 w-5">
              <span
                className={cn(
                  'absolute left-0 top-0 h-0.5 w-5 bg-slate-900 transition-transform duration-200',
                  open ? 'translate-y-[7px] rotate-45' : ''
                )}
              />
              <span
                className={cn(
                  'absolute left-0 top-[7px] h-0.5 w-5 bg-slate-900 transition-opacity duration-200',
                  open ? 'opacity-0' : 'opacity-100'
                )}
              />
              <span
                className={cn(
                  'absolute left-0 top-[14px] h-0.5 w-5 bg-slate-900 transition-transform duration-200',
                  open ? 'translate-y-[-7px] -rotate-45' : ''
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className={cn('md:hidden', open ? 'block' : 'hidden')}>
        <button
          aria-label="Закрыть меню"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/20"
        />
        <div className="fixed left-0 right-0 top-16 z-50 border-b border-slate-200 bg-white shadow-lg">
          <div className="mx-auto max-w-6xl px-4 py-4">
            <div className="grid gap-2">
              {NAV.map((x) => {
                const active = pathname === x.href;
                return (
                  <Link
                    key={x.href}
                    href={x.href}
                    className={cn(
                      'rounded-xl px-4 py-3 text-sm font-medium transition',
                      active ? 'bg-slate-900 text-white' : 'text-slate-800 hover:bg-slate-100'
                    )}
                  >
                    {x.label}
                  </Link>
                );
              })}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setLangOpen(true);
                  }}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  {t('header.langLabel')}: {ready ? langBadge(lang) : '—'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Language modal */}
      <LanguageModal
        open={langOpen}
        value={lang}
        onClose={() => setLangOpen(false)}
        onChange={(v) => {
          setLangLS(v); // ✅ это обновит useLang через EVT
          setLangOpen(false);
        }}
      />
    </header>
  );
}
