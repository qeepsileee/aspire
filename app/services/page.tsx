
import Link from "next/link";
import { Timer } from 'lucide-react';
import { CircleDollarSign } from 'lucide-react';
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
  return (
    <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <Pill tone={isLegal ? "mint" : "light"}>
            {isLegal ? "Юридические" : "Бухгалтерские"}
          </Pill>
        </div>
        <div className="h-10 w-10 rounded-xl bg-[#f1f6ff] border border-slate-200 flex items-center justify-center text-slate-700">
          {isLegal ? "⚖" : "⌁"}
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
          Запросить консультацию
        </Link>
        <Link
          href="/contacts"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
        >
          Контакты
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
    <div className="flex items-end justify-between gap-6 flex-wrap">
      <div>
        <div className="text-2xl md:text-4xl font-semibold text-slate-900">{title}</div>
        <p className="mt-3 text-sm md:text-base text-slate-600 max-w-2xl">{subtitle}</p>
      </div>
      {right}
    </div>
  );
}

export default function ServicesPage() {
  const legal: Service[] = [
    {
      id: "legal-1",
      kind: "LEGAL",
      title: "Юридические консультации",
      desc: "Разбираем вашу ситуацию, оцениваем риски и предлагаем понятные шаги. Можно разово или в формате сопровождения.",
      format: {
        title: "Формат работы",
        items: [
          "Короткий созвон/встреча для уточнения контекста",
          "Письменные рекомендации + чек-лист действий",
          "При необходимости — подготовка документов и дальнейшее сопровождение",
        ],
      },
      etaNote: "Ответ в рабочее время 15–30 мин",
      priceNote: "Стоимость зависит от сложности кейса",
    },
    {
      id: "legal-2",
      kind: "LEGAL",
      title: "Договорная работа",
      desc: "Подготовка/проверка договоров, правки, протоколы разногласий, юридическая экспертиза условий.",
      format: {
        title: "Формат работы",
        items: [
          "Получаем договор/ТЗ и задаём уточняющие вопросы",
          "Отмечаем риски и предлагаем безопасные формулировки",
          "Согласуем финальную версию и готовим пакет приложений/актов при необходимости",
        ],
      },
      etaNote: "1–3 дня типовой договор",
    },
    {
      id: "legal-3",
      kind: "LEGAL",
      title: "Корпоративные вопросы",
      desc: "Регистрация/изменения, внутренние документы, решения участников, сопровождение изменений в компании.",
      format: {
        title: "Формат работы",
        items: [
          "Собираем вводные: структура, участники, цель изменений",
          "Готовим пакет документов и инструкции по шагам",
          "Сопровождаем подачу/подписание и контроль результата",
        ],
      },
      etaNote: "Срок зависит от процедуры",
    },
    {
      id: "legal-4",
      kind: "LEGAL",
      title: "Сопровождение сделок и переговоров",
      desc: "Помогаем согласовать условия, фиксируем договоренности, защищаем интересы бизнеса на каждом этапе.",
      format: {
        title: "Формат работы",
        items: [
          "Подготовка позиции и аргументов",
          "Участие в переговорах (онлайн/офлайн)",
          "Фиксация договоренностей в документах (договора, письма, протоколы)",
        ],
      },
      priceNote: "Формат: почасово или пакет",
    },
  ];

  const accounting: Service[] = [
    {
      id: "acc-1",
      kind: "ACCOUNTING",
      title: "Бухгалтерское сопровождение",
      desc: "Ведение учета, документы, отчётность, консультации по текущим вопросам — чтобы финансы были в порядке.",
      format: {
        title: "Формат работы",
        items: [
          "Подключение: аудит текущего состояния + список необходимых доступов/документов",
          "Ежемесячное ведение: первичка, учёт, сверки, отчётность",
          "Коммуникация: чат + контрольный созвон по необходимости",
        ],
      },
      etaNote: "Старт 1–2 дня",
    },
    {
      id: "acc-2",
      kind: "ACCOUNTING",
      title: "Налоговые консультации",
      desc: "Разбор налоговых вопросов, рекомендации и безопасные сценарии действий с учетом вашей модели бизнеса.",
      format: {
        title: "Формат работы",
        items: [
          "Анализ ситуации и документов (если есть)",
          "Рекомендации и план действий (что сделать, какие риски, какие сроки)",
          "При необходимости — сопровождение внедрения решений",
        ],
      },
      priceNote: "Разово или в рамках сопровождения",
    },
    {
      id: "acc-3",
      kind: "ACCOUNTING",
      title: "Отчётность и закрытие периода",
      desc: "Собираем данные, проверяем корректность, готовим и сдаём отчётность. Помогаем закрыть месяц/квартал/год.",
      format: {
        title: "Формат работы",
        items: [
          "Сбор и проверка документов, сверка данных",
          "Формирование отчётности и контроль сроков",
          "Сопровождение при запросах/уточнениях",
        ],
      },
      etaNote: "По календарю отчётности",
    },
    {
      id: "acc-4",
      kind: "ACCOUNTING",
      title: "Постановка учета и регламенты",
      desc: "Настраиваем процессы: как вести первичку, кто за что отвечает, какие документы и когда нужны.",
      format: {
        title: "Формат работы",
        items: [
          "Диагностика процессов и “узких мест”",
          "Регламенты и шаблоны документов",
          "Внедрение: обучение/инструкции и контроль первых циклов",
        ],
      },
      etaNote: "1–2 недели (в среднем)",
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
            <div className="flex justify-center items-center flex-col">
             

              <h1 className="my-5 text-center text-3xl md:text-5xl flex flex-col justify-center items-center md:gap-4 font-semibold tracking-tight text-slate-900">
                Услуги Aspire Consult Kazakhstan —{" "}<br></br>
                <span className="text-[var(--brand-dark)]">юридические и бухгалтерские</span>
              </h1>

              <p className="mt-4 text-center text-sm md:text-base text-slate-600 leading-relaxed">
                Закрываем задачи “под ключ”: консультации, договоры, сопровождение, учёт и отчётность.
                На старте уточняем вводные, фиксируем план, сроки и результат.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/request"
                  className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-6 py-3 text-sm font-semibold text-white hover:opacity-95"
                >
                  Получить консультацию
                </Link>
                <Link
                  href="/contacts"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Связаться
                </Link>
              </div>
            </div>
          </section>
          <section className="px-6 md:px-10 py-12 md:py-14 bg-[#f7faf9]">
            <SectionHeader
              title="Юридические услуги"
              subtitle="Консультации, договоры, корпоративные вопросы и сопровождение сделок — с понятными шагами и контролем рисков."
              right={
                <Pill tone="mint">⚖ Legal</Pill>
              }
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {legal.map((s) => (
                <ServiceCard key={s.id} s={s} />
              ))}
            </div>
          </section>

          {/* accounting */}
          <section className="px-6 md:px-10 py-12 md:py-14">
            <SectionHeader
              title="Бухгалтерские услуги"
              subtitle="Сопровождение учета, отчетность, налоговые консультации и настройка процессов — чтобы финансы были предсказуемыми."
              right={
                <Pill tone="light">⌁ Accounting</Pill>
              }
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
                <div className="text-2xl md:text-4xl font-semibold text-white">
                  Как мы работаем
                </div>
                <div className="mt-3 h-[2px] w-20 bg-[var(--brand-mint)]" />
                <p className="mt-5 text-sm md:text-base text-white/70 leading-relaxed">
                  На старте уточняем вводные и фиксируем план работ. Далее — ведём процесс,
                  согласуем документы/шаги, держим сроки и выдаём результат в понятном виде.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/request"
                    className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[var(--brand-dark)] hover:bg-slate-100"
                  >
                    Оставить заявку
                  </Link>
                  <Link
                    href="/contacts"
                    className="inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
                  >
                    Задать вопрос
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-[26px] border border-white/10 bg-white/5 p-7">
                  <div className="grid gap-4 md:grid-cols-2">
                    {[
                      {
                        t: "1) Уточняем задачу",
                        d: "Коротко собираем вводные, контекст и желаемый результат.",
                      },
                      {
                        t: "2) Фиксируем план",
                        d: "Пишем шаги, сроки и формат взаимодействия.",
                      },
                      {
                        t: "3) Делаем работу",
                        d: "Готовим документы/учёт, согласовываем, правим, доводим до результата.",
                      },
                      {
                        t: "4) Сдаём результат",
                        d: "Отдаем финальные материалы + рекомендации и следующий шаг.",
                      },
                    ].map((x, i) => (
                      <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <div className="text-sm font-semibold text-white">{x.t}</div>
                        <div className="mt-2 text-sm text-white/70 leading-relaxed">{x.d}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-[22px] bg-[var(--brand-mint)] p-6 text-[var(--brand-dark)] shadow-sm">
                    <div className="text-2xl font-semibold">SLA</div>
                    <div className="mt-2 text-sm">
                      Сроки фиксируем заранее
                    </div>
                  </div>
                  <div className="rounded-[22px] bg-white/10 border border-white/10 p-6 text-white shadow-sm">
                    <div className="text-2xl font-semibold">Чат</div>
                    <div className="mt-2 text-sm text-white/70">
                      Быстрая коммуникация
                    </div>
                  </div>
                  <div className="rounded-[22px] bg-white/10 border border-white/10 p-6 text-white shadow-sm">
                    <div className="text-2xl font-semibold">Результат</div>
                    <div className="mt-2 text-sm text-white/70">
                      Понятные документы и шаги
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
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
