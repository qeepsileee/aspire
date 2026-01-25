'use client';

import Link from 'next/link';
import { useLang } from '@/app/lib/useLang';

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="text-white"
    >
      {children}
    </svg>
  );
}

export default function Footer({ year }: { year: number }) {
  const { t } = useLang();

  return (
    <footer className="bg-[#0b1f33] text-white px-5 md:px-10 py-12">
      <div className="grid gap-10 md:grid-cols-12">
        {/* ABOUT */}
        <div className="md:col-span-4" data-aos="fade-up">
          <div className="text-lg font-semibold">Aspire Consult Kazakhstan</div>

          <p className="mt-3 text-sm text-white/70 leading-relaxed">
            {t('footer.aboutText')}
          </p>

          <div className="mt-5 text-sm text-white/70">
            <div>{t('footer.email')}</div>
            <div className="mt-1">{t('footer.location')}</div>
          </div>
        </div>

        {/* COMPANY */}
        <div className="md:col-span-2" data-aos="fade-up">
          <div className="text-sm font-semibold">
            {t('footer.companyTitle')}
          </div>

          <div className="mt-4 space-y-2 text-sm text-white/70">
            <Link href="/about" className="block hover:text-white">
              {t('footer.linkAbout')}
            </Link>
            <Link href="/services" className="block hover:text-white">
              {t('footer.linkServices')}
            </Link>
            <Link href="/contacts" className="block hover:text-white">
              {t('footer.linkContacts')}
            </Link>
          </div>
        </div>

        {/* SERVICES */}
        <div className="md:col-span-3" data-aos="fade-up">
          <div className="text-sm font-semibold">
            {t('footer.servicesTitle')}
          </div>

          <div className="mt-4 space-y-2 text-sm text-white/70">
            <div>{t('footer.s1')}</div>
            <div>{t('footer.s2')}</div>
            <div>{t('footer.s3')}</div>
            <div>{t('footer.s4')}</div>
          </div>
        </div>

        {/* CONTACTS */}
        <div className="md:col-span-3" data-aos="fade-up">
          <div className="text-sm font-semibold">
            {t('footer.contactTitle')}
          </div>

          <div className="mt-4 flex gap-3">
            {/* WhatsApp */}
            <a
              href="https://wa.me/77770000000"
              aria-label="WhatsApp"
              className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
            >
              <Svg>
                <path
                  d="M20 11.5a7.5 7.5 0 0 1-11.3 6.5L4 19l1.1-4.4A7.5 7.5 0 1 1 20 11.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.2 10.2c.5 1.2 1.6 2.6 2.9 3.3.3.2.7.1 1-.1l.8-.6c.3-.2.6-.2.9 0l1 .6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </Svg>
            </a>

            {/* Phone */}
            <a
              href="tel:+77770000000"
              aria-label="Phone"
              className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
            >
              <Svg>
                <path
                  d="M7 3h3l1.2 5-2 1.2c1 2 2.6 3.6 4.6 4.6L15 12l5 1.2V16c0 1-1 2-2 2-8.3 0-15-6.7-15-15 0-1 1-2 2-2Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </Svg>
            </a>

            {/* Email */}
            <a
              href="mailto:hello@aspireconsult.kz"
              aria-label="Email"
              className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
            >
              <Svg>
                <path
                  d="M4 6h16v12H4V6Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="m4 7 8 6 8-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </Svg>
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/50">
        <div data-aos="fade-up">
          © {year} Aspire Consult Kazakhstan. {t('footer.rights')}
        </div>

        <div data-aos="fade-up" className="flex gap-4">
          <Link href="#" className="hover:text-white/80">
            {t('footer.terms')}
          </Link>
          <Link href="#" className="hover:text-white/80">
            {t('footer.privacy')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
