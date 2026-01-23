'use client'
import Link from "next/link";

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
    <label className="block">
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
    <div className={cn("rounded-[26px] p-6 shadow-sm", cls)}>
      <div className="text-3xl font-semibold">{big}</div>
      <div className="mt-3 text-sm">
        <div className="font-semibold">{title}</div>
        {subtitle ? <div className={cn("mt-1", sub)}>{subtitle}</div> : null}
      </div>
    </div>
  );
}

export default function ContactsPage() {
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

              <h1 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">
                Связаться с Aspire Consult Kazakhstan —{" "}
                <span className="text-[var(--brand-dark)]">быстро и удобно</span>
              </h1>

              <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
                Напишите в мессенджер, отправьте письмо или оставьте заявку на консультацию —
                мы уточним задачу и предложим следующий шаг.
              </p>

              <div className="mt-7 grid gap-4 md:grid-cols-3">
                <Stat big="15–30 мин" title="Ответ" subtitle="в рабочее время" tone="mint" />
                <Stat big="SLA" title="Сроки" subtitle="фиксируем дедлайны" tone="dark" />
                <Stat big="1 шаг" title="План" subtitle="понятный следующий шаг" tone="light" />
              </div>
            </div>
          </section>
          <section className="px-6 md:px-24 py-10 md:py-12 bg-[#f7faf9]">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">Мессенджеры и контакты</div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Выберите удобный канал. (Ссылки-заглушки — подставьте реальные.)
                  </p>

                  <div className="mt-6 grid gap-4">
                    <ContactChip
                      title="Telegram"
                      value="@aspire_consult_kz"
                      href="https://t.me/aspire_consult_kz"
                      icon="✈"
                    />
                    <ContactChip
                      title="WhatsApp"
                      value="+7 (777) 000-00-00"
                      href="https://wa.me/77770000000"
                      icon="☎"
                    />
                    <ContactChip
                      title="Email"
                      value="hello@aspireconsult.kz"
                      href="mailto:hello@aspireconsult.kz"
                      icon="✉"
                    />
                  </div>

                  <div className="mt-6 rounded-2xl border border-slate-200 bg-[#f1f6ff] p-5">
                    <div className="text-sm font-semibold text-slate-900">Адрес</div>
                    <div className="mt-2 text-sm text-slate-600">
                      Алматы, Казахстан <span className="text-slate-400">(уточните офис/БЦ)</span>
                    </div>
                    <div className="mt-3 text-sm text-slate-600">
                      График: Пн–Пт, 10:00–19:00 <span className="text-slate-400">(пример)</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">Заявка на консультацию</div>
                  <p className="mt-2 text-sm text-slate-600">
                    Если хотите, сразу перейдите к полной форме заявки.
                  </p>

                  <Link
                    href="/request"
                    className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[var(--brand-dark)] px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
                  >
                    Перейти к заявке
                  </Link>

                  <div className="mt-3 text-xs text-slate-500">
                    Нажимая “Перейти к заявке”, вы соглашаетесь на обработку данных.
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="text-sm font-semibold text-slate-900">
                    Форма для отправки письма
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Это фронтовая форма. Для реальной отправки подключите обработчик:
                    API Route (Next.js) или внешнюю почту/CRM.
                  </p>

                  <form
                    className="mt-6 grid gap-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      alert("Форма отправлена (демо). Подключите API для реальной отправки.");
                    }}
                  >
                    <div className="grid gap-4 md:grid-cols-2">
                      <Field label="Имя" placeholder="Ваше имя" required />
                      <Field label="Телефон" placeholder="+7 ..." />
                    </div>

                    <Field label="Email" placeholder="name@example.com" type="email" required />
                    <Field label="Тема" placeholder="Коротко о вопросе" required />
                    <Field
                      label="Сообщение"
                      placeholder="Опишите задачу: что нужно, сроки, детали..."
                      as="textarea"
                      required
                    />

                    <div className="flex flex-col sm:flex-row gap-3 mt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center rounded-xl bg-[#3b82f6] px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
                      >
                        Отправить письмо
                      </button>

                      <Link
                        href="/request"
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                      >
                        Или заявка на консультацию
                      </Link>
                    </div>

                    <div className="mt-2 text-xs text-slate-500 leading-relaxed">
                      Мы не передаём данные третьим лицам. Для продакшена добавьте reCAPTCHA/turnstile
                      и серверную валидацию.
                    </div>
                  </form>
                </div>

                <div className="mt-6 rounded-[26px] bg-[var(--brand-dark)] text-white border border-white/10 p-7 shadow-sm">
                  <div className="text-lg font-semibold">Нужен быстрый ответ?</div>
                  <p className="mt-2 text-sm text-white/70">
                    Напишите в Telegram или WhatsApp — уточним задачу и подскажем, с чего начать.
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
                    Рабочие часы: Пн–Пт, 10:00–19:00 (пример). Вне времени — ответим позже.
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="bg-[#0b1f33] px-6 md:px-10 py-12">
            <div className="mx-auto max-w-4xl text-center">
              <h3 className="text-2xl md:text-4xl font-semibold text-white">
                Обсудим задачу и дадим понятный план
              </h3>
              <p className="mt-3 text-sm md:text-base text-white/70">
                Опишите запрос — предложим формат работы, сроки и стоимость.
              </p>
              <div className="mt-7">
                <Link
                  href="/request"
                  className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-7 py-3 text-sm font-semibold text-white hover:opacity-95"
                >
                  Получить консультацию
                </Link>
              </div>
            </div>
          </section>

          {/* footer */}
          <footer className="bg-[#0a0f12] text-white px-6 md:px-10 py-12">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="text-lg font-semibold">Aspire Consult Kazakhstan</div>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  Юридические и бухгалтерские услуги для малого и среднего бизнеса.
                  Свяжитесь с нами — расскажем подробнее.
                </p>
                <div className="mt-5 text-sm text-white/70">
                  <div>hello@aspireconsult.kz</div>
                  <div className="mt-1">Алматы, Казахстан</div>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="text-sm font-semibold">Company</div>
                <div className="mt-4 space-y-2 text-sm text-white/70">
                  <Link href="/about" className="block hover:text-white">
                    About
                  </Link>
                  <Link href="/services" className="block hover:text-white">
                    Services
                  </Link>
                  <Link href="/contacts" className="block hover:text-white">
                    Contact
                  </Link>
                </div>
              </div>

              <div className="md:col-span-3">
                <div className="text-sm font-semibold">Services</div>
                <div className="mt-4 space-y-2 text-sm text-white/70">
                  <div>Legal Consulting</div>
                  <div>Contracts</div>
                  <div>Accounting</div>
                  <div>Tax Consulting</div>
                </div>
              </div>

              <div className="md:col-span-3">
                <div className="text-sm font-semibold">Get in touch</div>
                <div className="mt-4 flex gap-3">
                  <a
                    href="https://t.me/aspire_consult_kz"
                    className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
                    aria-label="Telegram"
                  >
                    ✈
                  </a>
                  <a
                    href="https://wa.me/77770000000"
                    className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
                    aria-label="WhatsApp"
                  >
                    ☎
                  </a>
                  <a
                    href="mailto:hello@aspireconsult.kz"
                    className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
                    aria-label="Email"
                  >
                    ✉
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/50">
              <div>© {new Date().getFullYear()} Aspire Consult Kazakhstan. All rights reserved.</div>
              <div className="flex gap-4">
                <Link href="#" className="hover:text-white/80">
                  Terms & Conditions
                </Link>
                <Link href="#" className="hover:text-white/80">
                  Privacy Policy
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
