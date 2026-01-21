// app/page.tsx
import Link from "next/link";

function cn(...c: Array<string | false | undefined>) {
  return c.filter(Boolean).join(" ");
}

function Stat({
  tone = "dark",
  big,
  title,
  subtitle,
}: {
  tone?: "dark" | "light" | "mint";
  big?: string;
  title: string;
  subtitle?: string;
}) {
  const cls =
    tone === "dark"
      ? "bg-[#0b2f2d] text-white"
      : tone === "mint"
      ? "bg-[#dfffc5] text-slate-900"
      : "bg-white text-slate-900 border border-slate-200";

  const sub = tone === "dark" ? "text-white/70" : "text-slate-600";

  return (
    <div
      className={cn(
        "rounded-[26px] p-6 shadow-sm",
        tone === "light" ? "" : "",
        cls,
        tone === "light" ? "border border-slate-200" : ""
      )}
    >
      {big ? <div className="text-3xl font-semibold">{big}</div> : null}
      <div className="mt-3 text-sm">
        <div className="font-semibold">{title}</div>
        {subtitle ? <div className={cn("mt-1", sub)}>{subtitle}</div> : null}
      </div>
    </div>
  );
}

function MetricCard() {
  return (
    <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="h-9 w-9 rounded-xl bg-[#dfffc5] flex items-center justify-center text-[#0b2f2d] font-bold">
          ▦
        </div>
        <div className="text-slate-400">⋮</div>
      </div>

      <div className="mt-4 text-xs text-slate-500">Total Projects</div>
      <div className="mt-1 text-3xl font-semibold text-slate-900">1951+</div>
      <div className="mt-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 inline-flex px-2 py-1 rounded-full">
        Increase of 126 this month
      </div>
    </div>
  );
}

function ServiceCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl bg-[#0f3b39] border border-white/10 p-6 text-white shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
          ✦
        </div>
        <div className="text-white/60">↗</div>
      </div>
      <div className="mt-5 font-semibold">{title}</div>
      <div className="mt-2 text-sm text-white/70 leading-relaxed">{desc}</div>
    </div>
  );
}

export default function Home() {
  return (
    <main
      className="min-h-screen bg-[#eef2f3]"
      style={{
        // можно подогнать под логотип
        ["--brand-dark" as any]: "#0b2f2d",
        ["--brand-mint" as any]: "#dfffc5",
      }}
    >
    
          <div className="rounded-[24px] bg-[#f7faf9] border border-slate-200 overflow-hidden shadow-sm">
            {/* HERO */}
            <section className="relative px-5 md:px-10 pt-10 md:pt-14 pb-8 md:pb-10">
              <div className="mx-auto max-w-3xl text-center">
                <h1 className="text-3xl md:text-6xl font-semibold tracking-tight text-slate-900">
                  Юридические и бухгалтерские услуги{" "}
                  <span className="text-[#0b2f2d]">для бизнеса</span>
                </h1>

                <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
                  Помогаем компаниям решать правовые и финансовые вопросы: консультации,
                  документы, бухгалтерия и сопровождение — спокойно, прозрачно и в срок.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    href="/request"
                    className="inline-flex items-center justify-center rounded-full bg-[#0b2f2d] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
                  >
                    Получить консультацию
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    Смотреть услуги
                  </Link>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-sm">
                  <div className="flex gap-1">
                    {"★★★★★".split("").map((s, i) => (
                      <span key={i} className="text-amber-400">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="font-semibold text-slate-900">5.0</span>
                  <span className="text-slate-500">на основе 80+ отзывов</span>
                </div>
              </div>

              {/* row cards */}
              <div className="mt-10 grid gap-4 md:grid-cols-12 items-end">
                {/* image placeholder card */}
                <div className="md:col-span-3">
                  <div className="rounded-[26px] overflow-hidden border border-slate-200 bg-white shadow-sm">
                    <div
                      className="h-48 md:h-44 w-full"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(11,47,45,0.10), rgba(223,255,197,0.65)), radial-gradient(60% 60% at 30% 30%, rgba(11,47,45,0.18), transparent 60%)",
                      }}
                    />
                    <div className="p-4">
                      <div className="text-sm font-semibold text-slate-900">
                        Деловой подход
                      </div>
                      <div className="mt-1 text-xs text-slate-600">
                        Документы • сроки • контроль
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Stat
                    tone="dark"
                    big="100+"
                    title="Клиентов и партнёров"
                    subtitle="доверяют сопровождение"
                  />
                </div>

                <div className="md:col-span-3">
                  <MetricCard />
                </div>

                <div className="md:col-span-2">
                  <Stat
                    tone="mint"
                    big="6+"
                    title="Лет опыта"
                    subtitle="в сопровождении бизнеса"
                  />
                </div>

                <div className="md:col-span-2">
                  <Stat
                    tone="dark"
                    title="Оптимизация процессов"
                    subtitle="и рост эффективности"
                  />
                </div>
              </div>
            </section>

            {/* DARK SERVICES SECTION */}
            <section className="bg-[#0b2f2d] px-5 md:px-10 py-12 md:py-14">
              <div className="mx-auto max-w-4xl text-center">
                <h2 className="text-2xl md:text-4xl font-semibold text-white">
                  Эффективные и комплексные услуги
                </h2>
                <p className="mt-3 text-sm md:text-base text-white/70">
                  Закрываем юридические и бухгалтерские задачи “под ключ” — чтобы вы
                  занимались бизнесом, а не бумажной рутиной.
                </p>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                <ServiceCard
                  title="Юридические консультации"
                  desc="Разбор ситуации, рекомендации, дальнейшие шаги и оценка рисков."
                />
                <ServiceCard
                  title="Договорная работа"
                  desc="Подготовка и проверка договоров, правки, сопровождение переговоров."
                />
                <ServiceCard
                  title="Бухгалтерское сопровождение"
                  desc="Ведение учета, отчётность, консультации и поддержка процессов."
                />
                <ServiceCard
                  title="Корпоративные вопросы"
                  desc="Регистрация/изменения, внутренние документы, сопровождение решений."
                />
                <ServiceCard
                  title="Налоговые консультации"
                  desc="Разбор налоговых вопросов, рекомендации и безопасные сценарии действий."
                />
                <ServiceCard
                  title="Бизнес-консалтинг"
                  desc="Структурирование процессов и документации для устойчивой работы компании."
                />
              </div>

              <div className="mt-10 flex justify-center">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Все услуги
                </Link>
              </div>
            </section>

            {/* LIGHT INTEGRATIONS SECTION */}
            <section className="px-5 md:px-10 py-12 md:py-16 bg-[#f7faf9]">
              <div className="grid gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5">
                  <h3 className="text-2xl md:text-4xl font-semibold text-slate-900">
                    Удобная работа и понятные шаги
                  </h3>
                  <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed">
                    Вы получаете структурированный процесс: что делаем, когда делаем и
                    какой результат будет на каждом этапе. Общаемся делово и без лишней
                    бюрократии.
                  </p>

                  <div className="mt-6">
                    <Link
                      href="/request"
                      className="inline-flex items-center justify-center rounded-full bg-[#dfffc5] px-6 py-3 text-sm font-semibold text-[#0b2f2d] hover:opacity-95"
                    >
                      Work with us
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-[28px] bg-[#dfffc5] p-6 md:p-10 border border-emerald-100">
                    <div className="aspect-[16/9] rounded-2xl bg-white/60 border border-white/70 relative overflow-hidden">
                      {/* “иконки” внутри как в референсе */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-72 w-72 rounded-full border border-slate-200/70" />
                      </div>

                      <div className="absolute left-6 top-6 h-12 w-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                        ✦
                      </div>
                      <div className="absolute right-10 top-10 h-12 w-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                        ▦
                      </div>
                      <div className="absolute left-16 bottom-10 h-12 w-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                        ✓
                      </div>
                      <div className="absolute right-16 bottom-12 h-12 w-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                        ≋
                      </div>

                      <div className="absolute inset-x-0 bottom-4 text-center text-xs text-slate-500">
                        (иллюстрация-плейсхолдер — можно заменить на svg/картинку)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BIG CTA STRIP */}
            <section className="bg-[#0b2f2d] px-5 md:px-10 py-12">
              <div className="mx-auto max-w-4xl text-center">
                <h3 className="text-2xl md:text-4xl font-semibold text-white">
                  От запроса до результата — за считанные дни
                </h3>
                <p className="mt-3 text-sm md:text-base text-white/70">
                  Опишите задачу — предложим формат работы, сроки и стоимость.
                </p>
                <div className="mt-7">
                  <Link
                    href="/request"
                    className="inline-flex items-center justify-center rounded-full bg-[#dfffc5] px-7 py-3 text-sm font-semibold text-[#0b2f2d] hover:opacity-95"
                  >
                    Work with us
                  </Link>
                </div>
              </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-[#0a0f12] text-white px-5 md:px-10 py-12">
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
                      href="#"
                      className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
                      aria-label="Instagram"
                    >
                      ◎
                    </a>
                    <a
                      href="#"
                      className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
                      aria-label="Telegram"
                    >
                      ✈
                    </a>
                    <a
                      href="#"
                      className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/15"
                      aria-label="WhatsApp"
                    >
                      ☎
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
    

    </main>
  );
}
