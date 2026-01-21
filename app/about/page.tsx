// app/about/page.tsx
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
      ? "bg-[var(--brand-dark)] text-white"
      : tone === "mint"
      ? "bg-[var(--brand-mint)] text-slate-900"
      : "bg-white text-slate-900 border border-slate-200";

  const sub = tone === "dark" ? "text-white/70" : "text-slate-600";

  return (
    <div className={cn("rounded-[26px] p-6 shadow-sm", cls)}>
      {big ? <div className="text-3xl font-semibold">{big}</div> : null}
      <div className="mt-3 text-sm">
        <div className="font-semibold">{title}</div>
        {subtitle ? <div className={cn("mt-1", sub)}>{subtitle}</div> : null}
      </div>
    </div>
  );
}

function MiniInput({ label }: { label: string }) {
  return (
    <label className="block">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-2 h-10 rounded-xl border border-slate-200 bg-white px-3 flex items-center text-sm text-slate-400">
        —
      </div>
    </label>
  );
}

function Bullet({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--brand-mint)]" />
      <div>
        <div className="font-semibold text-white">{title}</div>
        <div className="mt-1 text-sm leading-relaxed text-white/70">{desc}</div>
      </div>
    </div>
  );
}

function ValueCard({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-sm font-semibold text-slate-900">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main
      className="min-h-screen bg-[#eef2f3]"
      style={{
        ["--brand-dark" as any]: "#0b2f2d",
        ["--brand-mint" as any]: "#dfffc5",
      }}
    >

          <div className="rounded-[24px] bg-[#f7faf9] border border-slate-200 overflow-hidden shadow-sm">
            {/* HERO BANNER (другой дизайн, ближе к референсу “картинка+текст слева”) */}
            <section className="relative">
              <div
                className="relative min-h-[360px] md:min-h-[420px] px-5 md:px-10 py-10 md:py-14 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(11,47,45,0.12), rgba(11,47,45,0.02)), radial-gradient(90% 90% at 20% 10%, rgba(223,255,197,0.55), transparent 60%), radial-gradient(80% 80% at 80% 20%, rgba(11,47,45,0.22), transparent 60%)",
                }}
              >
                <div className="mx-auto max-w-6xl">
                  <div className="grid gap-8 lg:grid-cols-12 items-end">
                    <div className="lg:col-span-7">
                      <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700">
                        <span className="h-2 w-2 rounded-full bg-[var(--brand-dark)]" />
                        ABOUT
                      </div>

                      <h1 className="mt-5 text-3xl md:text-6xl font-semibold tracking-tight text-slate-900">
                        Aspire Consult Kazakhstan —{" "}
                        <span className="text-[var(--brand-dark)]">
                          сопровождение бизнеса
                        </span>
                      </h1>

                      <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">
                        Мы помогаем компаниям решать юридические и бухгалтерские задачи
                        спокойно и прозрачно: фиксируем шаги, сроки и результат — без лишней бюрократии.
                      </p>

                      <div className="mt-7 flex flex-col sm:flex-row gap-3">
                        <Link
                          href="/request"
                          className="inline-flex items-center justify-center rounded-full bg-[var(--brand-dark)] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90"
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
                    </div>

                    {/* круглая кнопка-акцент как в референсе */}
                    <div className="lg:col-span-5 flex lg:justify-end">
                      <div className="w-full max-w-md">
                        <div className="rounded-[26px] border border-slate-200 bg-white/70 backdrop-blur p-6 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div className="text-sm font-semibold text-slate-900">
                              Быстрый запрос
                            </div>
                            <div className="h-12 w-12 rounded-full bg-[var(--brand-mint)] text-[var(--brand-dark)] flex items-center justify-center text-xl font-semibold shadow-sm">
                              →
                            </div>
                          </div>

                          <p className="mt-2 text-sm text-slate-600">
                            Оставьте контакты — уточним задачу и предложим следующий шаг.
                          </p>

                          <div className="mt-5 grid gap-3">
                            <MiniInput label="Имя" />
                            <MiniInput label="Телефон / Email" />
                            <div className="grid grid-cols-2 gap-3">
                              <MiniInput label="Компания" />
                              <MiniInput label="Должность" />
                            </div>
                          </div>

                          <Link
                            href="/request"
                            className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
                          >
                            Перейти к форме
                          </Link>

                          <div className="mt-3 text-xs text-slate-500">
                            Данные обрабатываются конфиденциально.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* снизу — полоса статистики (другой ритм, но в твоей палитре) */}
                  <div className="mt-10 grid gap-4 md:grid-cols-12">
                    <div className="md:col-span-4">
                      <Stat
                        tone="dark"
                        big="6+"
                        title="Лет практики"
                        subtitle="в юридическом и фин. сопровождении"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <Stat
                        tone="mint"
                        big="100+"
                        title="Клиентов"
                        subtitle="малый и средний бизнес"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <Stat
                        tone="light"
                        big="1–2 дня"
                        title="Первые результаты"
                        subtitle="оценка кейса и план действий"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ABOUT 2-COLUMNS (как реф: текст + форма/блок справа) */}
            <section className="px-5 md:px-10 py-12 md:py-16">
              <div className="mx-auto max-w-6xl">
                <div className="text-center">
                  <div className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">
                    ABOUT
                  </div>
                  <div className="mt-3 mx-auto h-[2px] w-20 bg-[var(--brand-mint)]" />
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
                  <div className="lg:col-span-7">
                    <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                      <div className="text-sm font-semibold text-slate-900">
                        Кто мы
                      </div>
                      <p className="mt-3 text-sm md:text-base leading-relaxed text-slate-600">
                        Aspire Consult Kazakhstan — команда, которая помогает бизнесу закрывать
                        юридические и бухгалтерские задачи “под ключ”: договоры, консультации,
                        сопровождение сделок, учёт и отчётность.
                      </p>

                      <div className="mt-6 grid gap-4 md:grid-cols-2">
                        <div className="rounded-2xl bg-[#f3f7f6] p-5">
                          <div className="font-semibold text-slate-900">Практичность</div>
                          <div className="mt-2 text-sm text-slate-600">
                            Предлагаем решения, которые реально внедрить в процесс.
                          </div>
                        </div>
                        <div className="rounded-2xl bg-[#f3f7f6] p-5">
                          <div className="font-semibold text-slate-900">Прозрачность</div>
                          <div className="mt-2 text-sm text-slate-600">
                            Сразу фиксируем объём работ, сроки и формат коммуникации.
                          </div>
                        </div>
                        <div className="rounded-2xl bg-[#f3f7f6] p-5">
                          <div className="font-semibold text-slate-900">Контроль рисков</div>
                          <div className="mt-2 text-sm text-slate-600">
                            Проверяем последствия до подписаний и оплат.
                          </div>
                        </div>
                        <div className="rounded-2xl bg-[#f3f7f6] p-5">
                          <div className="font-semibold text-slate-900">Деловой стиль</div>
                          <div className="mt-2 text-sm text-slate-600">
                            Минимум “воды”, максимум ясности и результата.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm">
                      <div className="text-sm font-semibold text-slate-900">
                        Для запросов — заполните форму
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        Мы свяжемся, уточним задачу и предложим план действий.
                      </p>

                      <div className="mt-6 grid gap-4">
                        <MiniInput label="Name" />
                        <MiniInput label="Position" />
                        <MiniInput label="Email" />
                        <MiniInput label="Firm" />
                        <MiniInput label="Phone (optional)" />
                        <MiniInput label="Message" />
                      </div>

                      <div className="mt-6 flex gap-3">
                        <Link
                          href="/request"
                          className="inline-flex flex-1 items-center justify-center rounded-xl bg-[var(--brand-dark)] px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
                        >
                          Отправить
                        </Link>
                        <Link
                          href="/contacts"
                          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                        >
                          Контакты
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* MISSION (тёмная секция как Home, но с “help …” списком как в реф) */}
            <section className="bg-[var(--brand-dark)] px-5 md:px-10 py-12 md:py-16">
              <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-12 items-start">
                <div className="lg:col-span-5">
                  <div className="text-3xl md:text-5xl font-semibold text-white">
                    Mission
                  </div>
                  <div className="mt-3 h-[2px] w-20 bg-[var(--brand-mint)]" />
                  <p className="mt-5 text-sm md:text-base text-white/70 leading-relaxed">
                    Наша миссия — сделать юридические и финансовые процессы предсказуемыми:
                    меньше рисков, меньше хаоса, больше контроля и ясных шагов.
                  </p>

                  <div className="mt-8 rounded-[22px] border border-white/10 bg-white/5 p-6">
                    <div className="text-sm font-semibold text-white">Фокус</div>
                    <div className="mt-2 text-sm text-white/70">
                      Документы, сроки, ответственность, результат.
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-[26px] border border-white/10 bg-white/5 p-7">
                    <div className="grid gap-5 md:grid-cols-2">
                      <Bullet
                        title="help structure"
                        desc="Наводим порядок в документах и правилах — чтобы процессы работали."
                      />
                      <Bullet
                        title="help reduce risks"
                        desc="Договоры, условия, ответственность — проверяем до того, как станет поздно."
                      />
                      <Bullet
                        title="help save time"
                        desc="Берём на себя рутину: подготовка, согласование, контроль этапов."
                      />
                      <Bullet
                        title="help grow"
                        desc="Сопровождаем изменения: партнёры, расширение, новые направления."
                      />
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    <Stat tone="mint" big="24/7" title="Связь" subtitle="в рабочие часы быстро отвечаем" />
                    <Stat tone="dark" big="SLA" title="Сроки" subtitle="фиксируем дедлайны" />
                    <Stat tone="light" big="OK" title="План" subtitle="всегда есть следующий шаг" />
                  </div>
                </div>
              </div>
            </section>

            {/* VALUES (светлая, плитки) */}
            <section className="px-5 md:px-10 py-12 md:py-16 bg-[#f7faf9]">
              <div className="mx-auto max-w-6xl">
                <div className="flex items-end justify-between gap-6 flex-wrap">
                  <div>
                    <div className="text-2xl md:text-4xl font-semibold text-slate-900">
                      Наши ценности
                    </div>
                    <p className="mt-3 text-sm md:text-base text-slate-600 max-w-2xl">
                      Чтобы клиенту было спокойно: мы показываем процесс, держим сроки и делаем результат понятным.
                    </p>
                  </div>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--brand-mint)] px-6 py-3 text-sm font-semibold text-[var(--brand-dark)] hover:opacity-95"
                  >
                    Посмотреть услуги
                  </Link>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <ValueCard
                    title="Прозрачность"
                    desc="План работ, этапы и согласования — без сюрпризов."
                  />
                  <ValueCard
                    title="Ответственность"
                    desc="Берём обязательства и доводим до результата."
                  />
                  <ValueCard
                    title="Конфиденциальность"
                    desc="Аккуратно работаем с данными и документами."
                  />
                  <ValueCard
                    title="Партнёрство"
                    desc="Смотрим на задачу глазами бизнеса, а не “по шаблону”."
                  />
                </div>
              </div>
            </section>

            {/* CTA STRIP (как Home, но другой текст) */}
            <section className="bg-[var(--brand-dark)] px-5 md:px-10 py-12">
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
                    className="inline-flex items-center justify-center rounded-full bg-[var(--brand-mint)] px-7 py-3 text-sm font-semibold text-[var(--brand-dark)] hover:opacity-95"
                  >
                    Получить консультацию
                  </Link>
                </div>
              </div>
            </section>

            {/* FOOTER (как Home) */}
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
                <div>
                  © {new Date().getFullYear()} Aspire Consult Kazakhstan. All rights reserved.
                </div>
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
