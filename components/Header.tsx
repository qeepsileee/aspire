'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import logo from '@/public/logo.svg'
import Image from 'next/image';
function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(' ');
}

const NAV = [
  { href: '/', label: 'Главная' },
  { href: '/services', label: 'Услуги' },
  { href: '/about', label: 'О компании' },
  { href: '/contacts', label: 'Контакты' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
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
        <div className="flex h-16  items-center justify-between md:justify-around">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold tracking-tight text-slate-900"
            aria-label="Aspire Consult Kazakhstan"
          >
           <Image
           src={logo}
           alt='logo'
           width={64}
           height={64}/>
            <span className="hidden sm:block">Aspire Consult Kazakhstan</span>
            <span className="sm:hidden">Aspire</span>
          </Link>
          <nav className="hidden md:flex items-center  gap-1">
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
          <button
            type="button"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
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
      <div
        className={cn(
          'md:hidden',
          open ? 'block' : 'hidden'
        )}
      >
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
                      active
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-800 hover:bg-slate-100'
                    )}
                  >
                    {x.label}
                  </Link>
                );
              })}

              <div className="pt-2">
                <Link
                  href="/request"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
                >
                  Консультация
                </Link>
                <p className="mt-2 text-xs text-slate-500">
                  Ответим и подскажем формат работы
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
