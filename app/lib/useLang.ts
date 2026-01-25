// lib/useLang.ts
'use client';

import { useEffect, useState } from 'react';
import type { Lang } from './dict';
import { DICT } from './dict';

const LS_KEY = 'lang';
const EVT = 'langchange';

export function getLang(): Lang {
  if (typeof window === 'undefined') return 'ru';
  const v = window.localStorage.getItem(LS_KEY) as Lang | null;
  return v ?? 'ru';
}

export function setLang(v: Lang) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(LS_KEY, v);
  window.dispatchEvent(new Event(EVT));
}

function pick(obj: any, path: string[]) {
  return path.reduce((acc, k) => (acc ? acc[k] : undefined), obj);
}

// может быть строка или массив строк
type Leaf = string | string[];

// узел словаря: {ru,kk,en} и значение может быть string или string[]
type DictNode = { ru: Leaf; kk: Leaf; en: Leaf };

export function useLang() {
  const [lang, setLangState] = useState<Lang>('ru');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const apply = () => {
      setLangState(getLang());
      setReady(true);
    };
    apply();

    const on = () => apply();
    window.addEventListener('storage', on);
    window.addEventListener(EVT, on);
    return () => {
      window.removeEventListener('storage', on);
      window.removeEventListener(EVT, on);
    };
  }, []);

  // ✅ теперь t может вернуть string или string[]
  const t = <T = string>(key: string): T => {
    const node = pick(DICT, key.split('.')) as DictNode | undefined;

    // если ключа нет — вернем key (как раньше), но приведем к T
    if (!node) return (key as unknown) as T;

    const v = (node[lang] ?? node.ru) as unknown;
    return v as T;
  };

  return { lang, ready, t };
}
