'use client';

import { useEffect } from 'react';
import type { Lang } from '@/app/lib/dict';

function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(' ');
}

const LANGS: Array<{ id: Lang; title: string; subtitle: string }> = [
  { id: 'ru', title: 'Русский', subtitle: 'Русский язык' },
  { id: 'kk', title: 'Қазақша', subtitle: 'Қазақ тілі' },
  { id: 'en', title: 'English', subtitle: 'English' },
];

export default function LanguageModal({
  open,
  value,
  onClose,
  onChange,
}: {
  open: boolean;
  value: Lang;
  onClose: () => void;
  onChange: (v: Lang) => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
  <div className="fixed inset-0 z-[80]">
    {/* Backdrop НЕ накрывает хедер: начинается ниже (h-16 => top-16) */}
    <button
      aria-label="Close"
      onClick={onClose}
      className="absolute left-0 right-0 bottom-0 top-16 bg-black/25"
    />

    {/* Mobile: вместо center — панель начинается ниже хедера и прижата к верху */}
    <div className="md:hidden fixed left-0 right-0 top-16 bottom-0 z-[81] p-4">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200">
          <div className="text-sm font-semibold text-slate-900">Language</div>
        </div>

        <div className="p-4 grid gap-2 max-h-[60vh] overflow-auto">
          {LANGS.map((x) => {
            const active = x.id === value;
            return (
              <button
                key={x.id}
                type="button"
                onClick={() => {
                  onChange(x.id);
                  onClose();
                }}
                className={cn(
                  'w-full text-left rounded-xl border px-4 py-3 transition',
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                )}
              >
                <div className="text-sm font-semibold">{x.title}</div>
                <div
                  className={cn(
                    'text-xs mt-0.5',
                    active ? 'text-white/70' : 'text-slate-500'
                  )}
                >
                  {x.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-50"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>

      {/* Desktop: right panel (like dropdown) */}
      <div className="hidden md:block absolute right-6 top-20 w-[360px]">
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">Language</div>
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              ✕
            </button>
          </div>

          <div className="p-4 grid gap-2">
            {LANGS.map((x) => {
              const active = x.id === value;
              return (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => {
                    onChange(x.id);
                    onClose();
                  }}
                  className={cn(
                    'w-full text-left rounded-xl border px-4 py-3 transition',
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold">{x.title}</div>
                      <div className={cn('text-xs mt-0.5', active ? 'text-white/70' : 'text-slate-500')}>
                        {x.subtitle}
                      </div>
                    </div>
                    <div className={cn('text-sm', active ? 'text-white' : 'text-slate-300')}>
                      {active ? '✓' : ''}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
