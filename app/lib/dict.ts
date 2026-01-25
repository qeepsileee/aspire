
export type Lang = 'ru' | 'kk' | 'en';

export const DICT = {
  nav: {
    home: { ru: 'Главная', kk: 'Басты бет', en: 'Home' },
    services: { ru: 'Услуги', kk: 'Қызметтер', en: 'Services' },
    about: { ru: 'О компании', kk: 'Компания туралы', en: 'About' },
    contacts: { ru: 'Контакты', kk: 'Байланыс', en: 'Contacts' },
    consult: { ru: 'Консультация', kk: 'Кеңес алу', en: 'Consultation' },
    menuHint: { ru: 'Ответим и подскажем формат работы', kk: 'Жауап беріп, жұмыс форматын ұсынамыз', en: 'We’ll reply and suggest a format' },
  },
footer: {
  aboutText: {
    ru: 'Юридические и бухгалтерские услуги для малого и среднего бизнеса. Свяжитесь с нами — расскажем подробнее.',
    kk: 'Шағын және орта бизнеске арналған заңгерлік және бухгалтерлік қызметтер. Бізбен байланысыңыз — толығырақ айтып береміз.',
    en: 'Legal and accounting services for small and medium-sized businesses. Contact us — we’ll be happy to tell you more.',
  },

  email: { ru: 'hello@aspireconsult.kz', kk: 'hello@aspireconsult.kz', en: 'hello@aspireconsult.kz' },
  location: { ru: 'Алматы, Казахстан', kk: 'Алматы, Қазақстан', en: 'Almaty, Kazakhstan' },

  companyTitle: { ru: 'Компания', kk: 'Компания', en: 'Company' },
  servicesTitle: { ru: 'Услуги', kk: 'Қызметтер', en: 'Services' },
  contactTitle: { ru: 'Связаться с нами', kk: 'Байланысу', en: 'Get in touch' },

  linkAbout: { ru: 'О компании', kk: 'Компания туралы', en: 'About' },
  linkServices: { ru: 'Услуги', kk: 'Қызметтер', en: 'Services' },
  linkContacts: { ru: 'Контакты', kk: 'Байланыс', en: 'Contacts' },

  s1: { ru: 'Юридические консультации', kk: 'Заңгерлік кеңес', en: 'Legal consulting' },
  s2: { ru: 'Договорная работа', kk: 'Шарттармен жұмыс', en: 'Contracts' },
  s3: { ru: 'Бухгалтерское сопровождение', kk: 'Бухгалтерлік сүйемелдеу', en: 'Accounting support' },
  s4: { ru: 'Налоговые консультации', kk: 'Салық бойынша кеңес', en: 'Tax consulting' },

  rights: {
    ru: 'Все права защищены.',
    kk: 'Барлық құқықтар қорғалған.',
    en: 'All rights reserved.',
  },

  terms: { ru: 'Условия использования', kk: 'Пайдалану шарттары', en: 'Terms & Conditions' },
  privacy: { ru: 'Политика конфиденциальности', kk: 'Құпиялылық саясаты', en: 'Privacy Policy' },
},
services: {
  heroTitleA: {
    ru: 'Услуги Aspire Consult Kazakhstan —',
    kk: 'Aspire Consult Kazakhstan қызметтері —',
    en: 'Aspire Consult Kazakhstan services —',
  },
  heroTitleB: {
    ru: 'юридические и бухгалтерские',
    kk: 'заңгерлік және бухгалтерлік',
    en: 'legal and accounting',
  },
  heroDesc: {
    ru: 'Закрываем задачи “под ключ”: консультации, договоры, сопровождение, учёт и отчётность. На старте уточняем вводные, фиксируем план, сроки и результат.',
    kk: 'Міндеттерді “толық” жабамыз: кеңес беру, шарттар, сүйемелдеу, есеп және есептілік. Басында енгізілімді нақтылап, жоспарды, мерзімді және нәтижені бекітеміз.',
    en: 'We deliver end-to-end: consulting, contracts, support, bookkeeping, and reporting. We clarify inputs upfront and lock the plan, timeline, and expected outcome.',
  },
  btnConsult: { ru: 'Получить консультацию', kk: 'Кеңес алу', en: 'Get a consultation' },
  btnContact: { ru: 'Связаться', kk: 'Байланысу', en: 'Contact' },

  legalTitle: { ru: 'Юридические услуги', kk: 'Заңгерлік қызметтер', en: 'Legal services' },
  legalSub: {
    ru: 'Консультации, договоры, корпоративные вопросы и сопровождение сделок — с понятными шагами и контролем рисков.',
    kk: 'Кеңес беру, шарттар, корпоративтік мәселелер және мәмілелерді сүйемелдеу — түсінікті қадамдар және тәуекелді бақылаумен.',
    en: 'Consulting, contracts, corporate matters, and deal support — with clear steps and risk control.',
  },
  legalPill: { ru: '⚖ Legal', kk: '⚖ Legal', en: '⚖ Legal' },

  accTitle: { ru: 'Бухгалтерские услуги', kk: 'Бухгалтерлік қызметтер', en: 'Accounting services' },
  accSub: {
    ru: 'Сопровождение учета, отчетность, налоговые консультации и настройка процессов — чтобы финансы были предсказуемыми.',
    kk: 'Есеп жүргізу, есептілік, салық кеңестері және процестерді баптау — қаржыңыз болжамды болуы үшін.',
    en: 'Bookkeeping support, reporting, tax advisory, and process setup — to keep finances predictable.',
  },
  accPill: { ru: '⌁ Accounting', kk: '⌁ Accounting', en: '⌁ Accounting' },

  howTitle: { ru: 'Как мы работаем', kk: 'Қалай жұмыс істейміз', en: 'How we work' },
  howDesc: {
    ru: 'На старте уточняем вводные и фиксируем план работ. Далее — ведём процесс, согласуем документы/шаги, держим сроки и выдаём результат в понятном виде.',
    kk: 'Басында енгізілімді нақтылап, жұмыс жоспарын бекітеміз. Кейін — процесті жүргізіп, құжаттар/қадамдарды келісеміз, мерзімді сақтап, нәтижені түсінікті түрде береміз.',
    en: 'We clarify inputs and confirm a work plan upfront. Then we run the process, align documents/steps, keep deadlines, and deliver a clear final result.',
  },
  howBtnRequest: { ru: 'Оставить заявку', kk: 'Өтінім қалдыру', en: 'Submit a request' },
  howBtnAsk: { ru: 'Задать вопрос', kk: 'Сұрақ қою', en: 'Ask a question' },

  steps: {
    s1t: { ru: '1) Уточняем задачу', kk: '1) Міндетті нақтылаймыз', en: '1) Clarify the task' },
    s1d: { ru: 'Коротко собираем вводные, контекст и желаемый результат.', kk: 'Енгізілімді, контексті және күтілетін нәтижені қысқаша жинаймыз.', en: 'We gather inputs, context, and desired outcome.' },

    s2t: { ru: '2) Фиксируем план', kk: '2) Жоспарды бекітеміз', en: '2) Confirm the plan' },
    s2d: { ru: 'Пишем шаги, сроки и формат взаимодействия.', kk: 'Қадамдар, мерзім және байланыс форматын жазамыз.', en: 'We define steps, timeline, and collaboration format.' },

    s3t: { ru: '3) Делаем работу', kk: '3) Жұмысты орындаймыз', en: '3) Do the work' },
    s3d: { ru: 'Готовим документы/учёт, согласовываем, правим, доводим до результата.', kk: 'Құжаттар/есепті дайындаймыз, келісеміз, түзетеміз, нәтижеге жеткіземіз.', en: 'We prepare docs/accounting, align, revise, and deliver.' },

    s4t: { ru: '4) Сдаём результат', kk: '4) Нәтижені тапсырамыз', en: '4) Deliver the result' },
    s4d: { ru: 'Отдаем финальные материалы + рекомендации и следующий шаг.', kk: 'Қорытынды материалдар + ұсыныстар және келесі қадамды береміз.', en: 'We deliver final materials, recommendations, and next steps.' },
  },

  badges: {
    b1t: { ru: 'SLA', kk: 'SLA', en: 'SLA' },
    b1d: { ru: 'Сроки фиксируем заранее', kk: 'Мерзім алдын ала бекітіледі', en: 'Deadlines are agreed upfront' },

    b2t: { ru: 'Чат', kk: 'Чат', en: 'Chat' },
    b2d: { ru: 'Быстрая коммуникация', kk: 'Жылдам байланыс', en: 'Fast communication' },

    b3t: { ru: 'Результат', kk: 'Нәтиже', en: 'Result' },
    b3d: { ru: 'Понятные документы и шаги', kk: 'Түсінікті құжаттар мен қадамдар', en: 'Clear documents and steps' },
  },
},

serviceCards: {
  legal: {
    l1: {
      title: { ru: 'Юридические консультации', kk: 'Заңгерлік кеңес', en: 'Legal consulting' },
      desc: {
        ru: 'Разбираем вашу ситуацию, оцениваем риски и предлагаем понятные шаги. Можно разово или в формате сопровождения.',
        kk: 'Жағдайыңызды талдап, тәуекелді бағалап, түсінікті қадамдарды ұсынамыз. Бір реттік немесе сүйемелдеу форматында.',
        en: 'We review your case, assess risks, and propose clear next steps. One-off or ongoing support.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: [
          'Короткий созвон/встреча для уточнения контекста',
          'Письменные рекомендации + чек-лист действий',
          'При необходимости — подготовка документов и дальнейшее сопровождение',
        ],
        kk: [
          'Контексті нақтылау үшін қысқа қоңырау/кездесу',
          'Жазбаша ұсыныстар + әрекет чек-листі',
          'Қажет болса — құжаттарды дайындау және әрі қарай сүйемелдеу',
        ],
        en: [
          'A short call/meeting to clarify context',
          'Written recommendations + action checklist',
          'If needed — document preparation and ongoing support',
        ],
      },
      eta: { ru: 'Ответ в рабочее время 15–30 мин', kk: 'Жұмыс уақытында жауап 15–30 мин', en: 'Reply in 15–30 min during business hours' },
      price: { ru: 'Стоимость зависит от сложности кейса', kk: 'Бағасы істің күрделілігіне байланысты', en: 'Pricing depends on case complexity' },
    },

    l2: {
      title: { ru: 'Договорная работа', kk: 'Шарттармен жұмыс', en: 'Contracts' },
      desc: {
        ru: 'Подготовка/проверка договоров, правки, протоколы разногласий, юридическая экспертиза условий.',
        kk: 'Шарттарды дайындау/тексеру, түзетулер, келіспеушілік хаттамалары, шарттарды құқықтық сараптау.',
        en: 'Drafting/reviewing contracts, edits, dispute protocols, and legal review of terms.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: [
          'Получаем договор/ТЗ и задаём уточняющие вопросы',
          'Отмечаем риски и предлагаем безопасные формулировки',
          'Согласуем финальную версию и готовим пакет приложений/актов при необходимости',
        ],
        kk: [
          'Шарт/ТТ алып, нақтылайтын сұрақтар қоямыз',
          'Тәуекелдерді көрсетіп, қауіпсіз тұжырымдарды ұсынамыз',
          'Соңғы нұсқаны келісіп, қажет болса қосымшалар/актілер пакетін дайындаймыз',
        ],
        en: [
          'We receive the contract/requirements and clarify details',
          'We highlight risks and propose safer wording',
          'We finalize and prepare addendums/acts if needed',
        ],
      },
      eta: { ru: '1–3 дня типовой договор', kk: 'Типтік шарт 1–3 күн', en: '1–3 days for a standard contract' },
    },

    l3: {
      title: { ru: 'Корпоративные вопросы', kk: 'Корпоративтік мәселелер', en: 'Corporate matters' },
      desc: {
        ru: 'Регистрация/изменения, внутренние документы, решения участников, сопровождение изменений в компании.',
        kk: 'Тіркеу/өзгерістер, ішкі құжаттар, қатысушылар шешімдері, компаниядағы өзгерістерді сүйемелдеу.',
        en: 'Registration/changes, internal docs, shareholders’ decisions, and change support.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: [
          'Собираем вводные: структура, участники, цель изменений',
          'Готовим пакет документов и инструкции по шагам',
          'Сопровождаем подачу/подписание и контроль результата',
        ],
        kk: [
          'Енгізілімді жинаймыз: құрылым, қатысушылар, өзгеріс мақсаты',
          'Құжаттар пакетін және қадамдық нұсқаулықты дайындаймыз',
          'Тапсыру/қол қоюды сүйемелдеп, нәтижені бақылаймыз',
        ],
        en: [
          'We collect inputs: structure, participants, goal',
          'We prepare documents and step-by-step instructions',
          'We support submission/signing and control the outcome',
        ],
      },
      eta: { ru: 'Срок зависит от процедуры', kk: 'Мерзім рәсімге байланысты', en: 'Timeline depends on procedure' },
    },

    l4: {
      title: { ru: 'Сопровождение сделок и переговоров', kk: 'Мәмілелер мен келіссөздерді сүйемелдеу', en: 'Deal & negotiation support' },
      desc: {
        ru: 'Помогаем согласовать условия, фиксируем договоренности, защищаем интересы бизнеса на каждом этапе.',
        kk: 'Шарттарды келісуге көмектесеміз, келісімдерді бекітеміз, бизнес мүддесін әр кезеңде қорғаймыз.',
        en: 'We help align terms, document agreements, and protect your business interests at every stage.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: ['Подготовка позиции и аргументов', 'Участие в переговорах (онлайн/офлайн)', 'Фиксация договоренностей в документах (договора, письма, протоколы)'],
        kk: ['Позиция мен аргументтерді дайындау', 'Келіссөздерге қатысу (онлайн/офлайн)', 'Келісімдерді құжатпен бекіту (шарт, хат, хаттама)'],
        en: ['Prepare position and arguments', 'Join negotiations (online/offline)', 'Document agreements (contracts, letters, protocols)'],
      },
      price: { ru: 'Формат: почасово или пакет', kk: 'Формат: сағаттық немесе пакет', en: 'Pricing: hourly or package' },
    },
  },

  accounting: {
    a1: {
      title: { ru: 'Бухгалтерское сопровождение', kk: 'Бухгалтерлік сүйемелдеу', en: 'Accounting support' },
      desc: {
        ru: 'Ведение учета, документы, отчётность, консультации по текущим вопросам — чтобы финансы были в порядке.',
        kk: 'Есеп жүргізу, құжаттар, есептілік және ағымдағы сұрақтарға кеңес — қаржыңыз тәртіпте болуы үшін.',
        en: 'Bookkeeping, docs, reporting, and ongoing advice — to keep your finances in order.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: [
          'Подключение: аудит текущего состояния + список необходимых доступов/документов',
          'Ежемесячное ведение: первичка, учёт, сверки, отчётность',
          'Коммуникация: чат + контрольный созвон по необходимости',
        ],
        kk: [
          'Қосу: ағымдағы жағдай аудиті + қажет қолжетімділіктер/құжаттар тізімі',
          'Ай сайын: бастапқы құжаттар, есеп, салыстыру, есептілік',
          'Байланыс: чат + қажет болса бақылау қоңырауы',
        ],
        en: [
          'Onboarding: audit + list of required accesses/documents',
          'Monthly work: primary docs, bookkeeping, reconciliations, reporting',
          'Communication: chat + check-in call when needed',
        ],
      },
      eta: { ru: 'Старт 1–2 дня', kk: 'Бастау 1–2 күн', en: 'Start in 1–2 days' },
    },

    a2: {
      title: { ru: 'Налоговые консультации', kk: 'Салық бойынша кеңес', en: 'Tax consulting' },
      desc: {
        ru: 'Разбор налоговых вопросов, рекомендации и безопасные сценарии действий с учетом вашей модели бизнеса.',
        kk: 'Салық сұрақтарын талдау, ұсыныстар және бизнес моделіңізге сай қауіпсіз әрекет сценарийлері.',
        en: 'Tax issue review, recommendations, and safe action scenarios for your business model.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: [
          'Анализ ситуации и документов (если есть)',
          'Рекомендации и план действий (что сделать, какие риски, какие сроки)',
          'При необходимости — сопровождение внедрения решений',
        ],
        kk: [
          'Жағдай мен құжаттарды талдау (бар болса)',
          'Ұсыныстар және әрекет жоспары (не істеу, тәуекел, мерзім)',
          'Қажет болса — шешімді енгізуді сүйемелдеу',
        ],
        en: [
          'Analysis of the case and docs (if available)',
          'Recommendations and action plan (steps, risks, timelines)',
          'If needed — support during implementation',
        ],
      },
      price: { ru: 'Разово или в рамках сопровождения', kk: 'Бір реттік немесе сүйемелдеумен', en: 'One-off or as part of ongoing support' },
    },

    a3: {
      title: { ru: 'Отчётность и закрытие периода', kk: 'Есептілік және кезеңді жабу', en: 'Reporting & period close' },
      desc: {
        ru: 'Собираем данные, проверяем корректность, готовим и сдаём отчётность. Помогаем закрыть месяц/квартал/год.',
        kk: 'Деректерді жинап, дұрыстығын тексеріп, есептілікті дайындап тапсырамыз. Ай/тоқсан/жылды жабуға көмектесеміз.',
        en: 'We gather data, validate it, prepare and submit reports, and help close month/quarter/year.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: ['Сбор и проверка документов, сверка данных', 'Формирование отчётности и контроль сроков', 'Сопровождение при запросах/уточнениях'],
        kk: ['Құжаттарды жинау/тексеру, деректерді салыстыру', 'Есептілікті қалыптастыру және мерзімді бақылау', 'Сұраулар/нақтылаулар кезінде сүйемелдеу'],
        en: ['Collect and verify documents, reconcile data', 'Prepare reports and track deadlines', 'Support for requests and clarifications'],
      },
      eta: { ru: 'По календарю отчётности', kk: 'Есептілік күнтізбесі бойынша', en: 'According to reporting calendar' },
    },

    a4: {
      title: { ru: 'Постановка учета и регламенты', kk: 'Есепті қою және регламенттер', en: 'Accounting setup & policies' },
      desc: {
        ru: 'Настраиваем процессы: как вести первичку, кто за что отвечает, какие документы и когда нужны.',
        kk: 'Процестерді баптаймыз: бастапқы құжаттарды қалай жүргізу, кім не үшін жауап береді, қандай құжаттар қашан керек.',
        en: 'We set up processes: primary docs flow, responsibilities, and required documents & timings.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: ['Диагностика процессов и “узких мест”', 'Регламенты и шаблоны документов', 'Внедрение: обучение/инструкции и контроль первых циклов'],
        kk: ['Процестер мен “тар орындарды” диагностикалау', 'Регламенттер және құжат үлгілері', 'Енгізу: оқыту/нұсқаулық және алғашқы циклдерді бақылау'],
        en: ['Process diagnostics and bottlenecks', 'Policies and document templates', 'Implementation: training/instructions and first-cycle control'],
      },
      eta: { ru: '1–2 недели (в среднем)', kk: 'Орташа 1–2 апта', en: '1–2 weeks on average' },
    },
  },

  // общие тексты карточки
  pillLegal: { ru: 'Юридические', kk: 'Заңгерлік', en: 'Legal' },
  pillAccounting: { ru: 'Бухгалтерские', kk: 'Бухгалтерлік', en: 'Accounting' },
  formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
  btnRequest: { ru: 'Запросить консультацию', kk: 'Кеңес сұрау', en: 'Request a consultation' },
  btnContacts: { ru: 'Контакты', kk: 'Байланыс', en: 'Contacts' },
} as const,

  home: {
    heroTitleA: { ru: 'Aspire Consult Kazakhstan — экспертиза, ', kk: 'Aspire Consult Kazakhstan — табысқа ', en: 'Aspire Consult Kazakhstan — expertise ' },
    heroTitleB: { ru: 'ведущая к успеху', kk: 'жеткізетін тәжірибе', en: 'that drives success' },
    heroDesc: {
      ru: 'Это отражение нашей философии: высокие профессиональные стандарты, стратегическое мышление и ориентация на долгосрочный успех клиентов.Мы помогаем бизнесу не только решать текущие юридические, налоговые и бухгалтерские задачи, но и уверенно двигаться вперёд — к устойчивому развитию и росту.',
      kk: 'Бұл біздің жоғары кәсіби стандарттар, стратегиялық ойлау және клиенттеріміздің табысына ұзақ мерзімді бағдарлану философиямызды көрсетеді.Біз бизнесті тек ағымдағы заңдық, салықтық және бухгалтерлік мәселелерді шешуде ғана емес, сонымен қатар тұрақты өсуге сенімді түрде алға жылжуға да қолдаймыз.',
      en: 'It reflects our philosophy of high professional standards, strategic thinking, and a long-term focus on our clients’ success.We support businesses not only in addressing current legal, tax, and accounting matters, but also in moving forward with confidence toward sustainable growth.',
    },
    btnConsult: { ru: 'Получить консультацию', kk: 'Кеңес алу', en: 'Get a consultation' },
    btnServices: { ru: 'Смотреть услуги', kk: 'Қызметтерді көру', en: 'View services' },
    rating: { ru: 'на основе 80+ отзывов', kk: '80+ пікір негізінде', en: 'based on 80+ reviews' },

    cardBusinessTitle: { ru: 'Деловой подход', kk: 'Іскерлік тәсіл', en: 'Business approach' },
    cardBusinessSub: { ru: 'Документы • сроки • контроль', kk: 'Құжаттар • мерзім • бақылау', en: 'Docs • deadlines • control' },

    statClientsTitle: { ru: 'Клиентов и партнёров', kk: 'Клиенттер мен серіктестер', en: 'Clients & partners' },
    statClientsSub: { ru: 'доверяют сопровождение', kk: 'сүйемелдеуге сенеді', en: 'trust our support' },

    statExpTitle: { ru: 'Лет опыта', kk: 'Жыл тәжірибе', en: 'Years of experience' },
    statExpSub: { ru: 'в сопровождении бизнеса', kk: 'бизнесті сүйемелдеуде', en: 'in business support' },

    statOptTitle: { ru: 'Оптимизация процессов', kk: 'Процестерді оңтайландыру', en: 'Process optimization' },
    statOptSub: { ru: 'и рост эффективности', kk: 'және тиімділіктің өсуі', en: 'and efficiency growth' },

    block2Title: { ru: 'Эффективные и комплексные услуги', kk: 'Тиімді және кешенді қызметтер', en: 'Efficient and comprehensive services' },
    block2Desc: {
      ru: 'Закрываем юридические и бухгалтерские задачи “под ключ” — чтобы вы занимались бизнесом, а не бумажной рутиной.',
      kk: 'Заңгерлік және бухгалтерлік міндеттерді “толық” жабамыз — сіз бизнеске көңіл бөлесіз, қағазбастылыққа емес.',
      en: 'We handle legal and accounting tasks end-to-end — so you focus on business, not paperwork.',
    },
    allServices: { ru: 'Все услуги', kk: 'Барлық қызметтер', en: 'All services' },
service4: {
  ru: 'Регистрация и сопровождение бизнеса',
  kk: 'Бизнесті тіркеу және сүйемелдеу',
  en: 'Business registration & support',
},
service4d: {
  ru: 'Открытие ИП и ТОО, подбор ОКЭД, консультации по налоговому режиму.',
  kk: 'ЖК және ЖШС ашу, ЭҚЖЖ таңдау, салық режимі бойынша кеңес.',
  en: 'Registration of sole proprietorships and LLPs, OKED selection, tax regime consulting.',
},

service5: {
  ru: 'Налоговые консультации',
  kk: 'Салық бойынша кеңес',
  en: 'Tax consulting',
},
service5d: {
  ru: 'Разбор налоговых вопросов, оптимизация нагрузки, ответы на запросы.',
  kk: 'Салық мәселелерін талдау, жүктемені оңтайландыру, сұрақтарға жауап.',
  en: 'Tax issue analysis, tax burden optimization, and advisory support.',
},

service6: {
  ru: 'Кадровый учет и документы',
  kk: 'Кадрлық есеп және құжаттар',
  en: 'HR records & documentation',
},
service6d: {
  ru: 'Трудовые договоры, приказы, учет сотрудников и консультации.',
  kk: 'Еңбек шарттары, бұйрықтар, қызметкерлерді есепке алу және кеңес.',
  en: 'Employment contracts, orders, employee records, and HR consulting.',
},

    service1: { ru: 'Юридические консультации', kk: 'Заңгерлік кеңес', en: 'Legal consulting' },
    service1d: { ru: 'Разбор ситуации, рекомендации, дальнейшие шаги и оценка рисков.', kk: 'Жағдайды талдау, ұсыныстар, келесі қадамдар және тәуекелді бағалау.', en: 'Case review, recommendations, next steps, and risk assessment.' },
    service2: { ru: 'Договорная работа', kk: 'Шарттармен жұмыс', en: 'Contracts' },
    service2d: { ru: 'Подготовка и проверка договоров, правки, сопровождение переговоров.', kk: 'Шарттарды дайындау/тексеру, түзетулер, келіссөздерді сүйемелдеу.', en: 'Drafting/reviewing contracts, edits, negotiation support.' },
    service3: { ru: 'Бухгалтерское сопровождение', kk: 'Бухгалтерлік сүйемелдеу', en: 'Accounting support' },
    service3d: { ru: 'Ведение учета, отчётность, консультации и поддержка процессов.', kk: 'Есеп жүргізу, есептілік, кеңес беру және процестерді қолдау.', en: 'Bookkeeping, reporting, consulting, and process support.' },

    block3Title: { ru: 'Удобная работа и понятные шаги', kk: 'Ыңғайлы жұмыс және түсінікті қадамдар', en: 'Comfortable work and clear steps' },
    block3Desc: {
      ru: 'Вы получаете структурированный процесс: что делаем, когда делаем и какой результат будет на каждом этапе. Общаемся делово и без лишней бюрократии.',
      kk: 'Сіз құрылымды процесс аласыз: не істейміз, қашан істейміз және әр кезеңнің нәтижесі қандай. Артық бюрократиясыз.',
      en: 'You get a structured process: what we do, when we do it, and what result you get at each step. Business-like communication, no bureaucracy.',
    },
    workWithUs: { ru: 'Работать с нами', kk: 'Бізбен жұмыс', en: 'Work with us' },

    block4Title: { ru: 'От запроса до результата — за считанные дни', kk: 'Сұраныстан нәтижеге — санаулы күнде', en: 'From request to result — in days' },
    block4Desc: { ru: 'Опишите задачу — предложим формат работы, сроки и стоимость.', kk: 'Міндетті сипаттаңыз — жұмыс форматын, мерзімін және құнын ұсынамыз.', en: 'Describe the task — we’ll propose format, timeline, and cost.' },
  },
  header: {
  brandFull: { ru: 'Aspire Consult Kazakhstan', kk: 'Aspire Consult Kazakhstan', en: 'Aspire Consult Kazakhstan' },
  brandShort: { ru: 'Aspire', kk: 'Aspire', en: 'Aspire' },
  langBtnAria: { ru: 'Выбор языка', kk: 'Тілді таңдау', en: 'Language selection' },
  langLabel: { ru: 'Язык', kk: 'Тіл', en: 'Language' },
},
about: {
  heroTitleA: {
    ru: 'Aspire Consult Kazakhstan —',
    kk: 'Aspire Consult Kazakhstan —',
    en: 'Aspire Consult Kazakhstan —',
  },
  heroTitleB: {
    ru: 'сопровождение бизнеса',
    kk: 'бизнесті сүйемелдеу',
    en: 'business support',
  },
  heroDesc: {
    ru: 'Мы помогаем компаниям решать юридические и бухгалтерские задачи спокойно и прозрачно: фиксируем шаги, сроки и результат — без лишней бюрократии.',
    kk: 'Компанияларға заңгерлік және бухгалтерлік міндеттерді тыныш әрі ашық шешуге көмектесеміз: қадамдар, мерзім және нәтижені бекітеміз — артық бюрократиясыз.',
    en: 'We help companies solve legal and accounting tasks calmly and transparently: we confirm steps, timelines, and outcomes — without unnecessary bureaucracy.',
  },
  heroBtnConsult: { ru: 'Получить консультацию', kk: 'Кеңес алу', en: 'Get a consultation' },
  heroBtnServices: { ru: 'Смотреть услуги', kk: 'Қызметтерді көру', en: 'View services' },

  quickTitle: { ru: 'Быстрый запрос', kk: 'Жылдам сұраныс', en: 'Quick request' },
  quickDesc: {
    ru: 'Оставьте контакты — уточним задачу и предложим следующий шаг.',
    kk: 'Байланыс деректерін қалдырыңыз — міндетті нақтылап, келесі қадамды ұсынамыз.',
    en: 'Leave your contacts — we’ll clarify the task and suggest the next step.',
  },
  quickName: { ru: 'Имя', kk: 'Аты', en: 'Name' },
  quickContact: { ru: 'Телефон / Email', kk: 'Телефон / Email', en: 'Phone / Email' },
  quickCompany: { ru: 'Компания', kk: 'Компания', en: 'Company' },
  quickRole: { ru: 'Должность', kk: 'Лауазым', en: 'Role' },
  quickPrivacy: {
    ru: 'Данные обрабатываются конфиденциально.',
    kk: 'Деректер құпия түрде өңделеді.',
    en: 'Your data is processed confidentially.',
  },

  stats1Big: { ru: '5+', kk: '5+', en: '5+' },
  stats1Title: { ru: 'Лет практики', kk: 'Жыл тәжірибе', en: 'Years of practice' },
  stats1Sub: { ru: 'в юридическом и фин. сопровождении', kk: 'заңгерлік және қаржылық сүйемелдеуде', en: 'in legal and financial support' },

  stats2Big: { ru: '100+', kk: '100+', en: '100+' },
  stats2Title: { ru: 'Клиентов', kk: 'Клиент', en: 'Clients' },
  stats2Sub: { ru: 'малый и средний бизнес', kk: 'шағын және орта бизнес', en: 'small & mid-sized businesses' },

  stats3Big: { ru: '1–2 дня', kk: '1–2 күн', en: '1–2 days' },
  stats3Title: { ru: 'Первые результаты', kk: 'Алғашқы нәтиже', en: 'First results' },
  stats3Sub: { ru: 'оценка кейса и план действий', kk: 'кейс бағасы және әрекет жоспары', en: 'case review and action plan' },

  blockAboutTitle: { ru: 'О нас', kk: 'Біз туралы', en: 'About' },
  blockAboutText: {
    ru: 'Aspire Consult Kazakhstan — команда, которая помогает бизнесу закрывать юридические и бухгалтерские задачи “под ключ”: договоры, консультации, сопровождение сделок, учёт и отчётность.',
    kk: 'Aspire Consult Kazakhstan — бизнеске заңгерлік және бухгалтерлік міндеттерді “толық” жабуға көмектесетін команда: шарттар, кеңес, мәмілелерді сүйемелдеу, есеп және есептілік.',
    en: 'Aspire Consult Kazakhstan is a team that helps businesses handle legal and accounting tasks end-to-end: contracts, consulting, deal support, bookkeeping, and reporting.',
  },

  feature1Title: { ru: 'Практичность', kk: 'Тәжірибелік тәсіл', en: 'Practicality' },
  feature1Desc: { ru: 'Предлагаем решения, которые реально внедрить в процесс.', kk: 'Процеске енгізуге болатын нақты шешімдерді ұсынамыз.', en: 'We propose solutions that are realistic to implement.' },

  feature2Title: { ru: 'Прозрачность', kk: 'Ашықтық', en: 'Transparency' },
  feature2Desc: { ru: 'Сразу фиксируем объём работ, сроки и формат коммуникации.', kk: 'Жұмыс көлемін, мерзімді және байланыс форматын бірден бекітеміз.', en: 'We confirm scope, timeline, and communication format upfront.' },

  feature3Title: { ru: 'Контроль рисков', kk: 'Тәуекелді бақылау', en: 'Risk control' },
  feature3Desc: { ru: 'Проверяем последствия до подписаний и оплат.', kk: 'Қол қою мен төлемге дейін салдарын тексереміз.', en: 'We check consequences before signing and payments.' },

  feature4Title: { ru: 'Деловой стиль', kk: 'Іскерлік стиль', en: 'Business-like' },
  feature4Desc: { ru: 'Минимум “воды”, максимум ясности и результата.', kk: 'Артық сөзсіз — максимум айқындық пен нәтиже.', en: 'Less fluff — more clarity and results.' },

  whoKicker: { ru: 'ASPIRE CONSULT KAZAKHSTAN', kk: 'ASPIRE CONSULT KAZAKHSTAN', en: 'ASPIRE CONSULT KAZAKHSTAN' },
  whoTitleA: { ru: 'Кто мы —', kk: 'Біз кімбіз —', en: 'Who we are —' },
  whoTitleB: { ru: 'партнёр бизнеса', kk: 'бизнес серіктесі', en: 'a business partner' },
  whoDesc: {
    ru: 'Мы не просто «делаем документы». Мы выстраиваем понятные юридические и финансовые процессы, чтобы бизнесу было спокойно расти и масштабироваться.',
    kk: 'Біз тек “құжат жасап бермейміз”. Біз түсінікті құқықтық және қаржылық процестерді құрамыз — бизнесіңіз тыныш өсіп, масштабталуы үшін.',
    en: 'We don’t just “do paperwork”. We build clear legal and financial processes so your business can grow with confidence.',
  },
  whoBadge: {
    ru: 'Юридическое и бухгалтерское сопровождение',
    kk: 'Заңгерлік және бухгалтерлік сүйемелдеу',
    en: 'Legal and accounting support',
  },

  missionTitle: { ru: 'Миссия', kk: 'Миссия', en: 'Mission' },
  missionDesc: {
    ru: 'Наша миссия — сделать юридические и финансовые процессы предсказуемыми: меньше рисков, меньше хаоса, больше контроля и ясных шагов.',
    kk: 'Біздің миссия — құқықтық және қаржылық процестерді болжамды ету: тәуекел аз, хаос аз, бақылау көп және айқын қадамдар.',
    en: 'Our mission is to make legal and financial processes predictable: fewer risks, less chaos, more control and clear steps.',
  },
  focusTitle: { ru: 'Фокус', kk: 'Фокус', en: 'Focus' },
  focusDesc: { ru: 'Документы, сроки, ответственность, результат.', kk: 'Құжаттар, мерзім, жауапкершілік, нәтиже.', en: 'Documents, deadlines, responsibility, results.' },

  bullet1Title: { ru: 'Структура', kk: 'Құрылым', en: 'Structure' },
  bullet1Desc: { ru: 'Наводим порядок в документах и правилах — чтобы процессы работали.', kk: 'Құжаттар мен ережелерді реттейміз — процестер жұмыс істеуі үшін.', en: 'We organize documents and rules so processes work.' },

  bullet2Title: { ru: 'Риски', kk: 'Тәуекел', en: 'Risk' },
  bullet2Desc: { ru: 'Договоры, условия, ответственность — проверяем до того, как станет поздно.', kk: 'Шарттар, талаптар, жауапкершілік — кеш болмай тұрғанда тексереміз.', en: 'We review contracts and responsibilities before it’s too late.' },

  bullet3Title: { ru: 'Время', kk: 'Уақыт', en: 'Time' },
  bullet3Desc: { ru: 'Берём на себя рутину: подготовка, согласование, контроль этапов.', kk: 'Рутинаны өзіміз аламыз: дайындау, келісу, кезеңдерді бақылау.', en: 'We take routine off your plate: prep, alignment, stage control.' },

  bullet4Title: { ru: 'Рост', kk: 'Өсу', en: 'Growth' },
  bullet4Desc: { ru: 'Сопровождаем изменения: партнёры, расширение, новые направления.', kk: 'Өзгерістерді сүйемелдейміз: серіктестер, кеңею, жаңа бағыттар.', en: 'We support change: partners, expansion, new directions.' },

  missionStat1Big: { ru: '24/7', kk: '24/7', en: '24/7' },
  missionStat1Title: { ru: 'Связь', kk: 'Байланыс', en: 'Contact' },
  missionStat1Sub: { ru: 'в рабочие часы быстро отвечаем', kk: 'жұмыс уақытында тез жауап береміз', en: 'fast replies during business hours' },

  missionStat2Big: { ru: 'SLA', kk: 'SLA', en: 'SLA' },
  missionStat2Title: { ru: 'Сроки', kk: 'Мерзім', en: 'Deadlines' },
  missionStat2Sub: { ru: 'фиксируем дедлайны', kk: 'дедлайнды бекітеміз', en: 'deadlines are fixed' },

  missionStat3Big: { ru: 'OK', kk: 'OK', en: 'OK' },
  missionStat3Title: { ru: 'План', kk: 'Жоспар', en: 'Plan' },
  missionStat3Sub: { ru: 'всегда есть следующий шаг', kk: 'әрқашан келесі қадам бар', en: 'there’s always a next step' },

  valuesTitle: { ru: 'Наши ценности', kk: 'Құндылықтарымыз', en: 'Our values' },
  valuesDesc: {
    ru: 'Чтобы клиенту было спокойно: мы показываем процесс, держим сроки и делаем результат понятным.',
    kk: 'Клиентке тыныш болу үшін: процесті көрсетеміз, мерзімді сақтаймыз және нәтижені түсінікті етеміз.',
    en: 'So clients feel confident: we show the process, keep deadlines, and make results clear.',
  },

  value1Title: { ru: 'Прозрачность', kk: 'Ашықтық', en: 'Transparency' },
  value1Desc: { ru: 'План работ, этапы и согласования — без сюрпризов.', kk: 'Жоспар, кезеңдер және келісімдер — күтпеген жағдайсыз.', en: 'Plan, stages, and approvals — no surprises.' },

  value2Title: { ru: 'Ответственность', kk: 'Жауапкершілік', en: 'Responsibility' },
  value2Desc: { ru: 'Берём обязательства и доводим до результата.', kk: 'Міндеттеме алып, нәтижеге жеткіземіз.', en: 'We take ownership and deliver outcomes.' },

  value3Title: { ru: 'Конфиденциальность', kk: 'Құпиялылық', en: 'Confidentiality' },
  value3Desc: { ru: 'Аккуратно работаем с данными и документами.', kk: 'Деректер мен құжаттармен ұқыпты жұмыс істейміз.', en: 'We handle data and documents carefully.' },

  value4Title: { ru: 'Партнёрство', kk: 'Серіктестік', en: 'Partnership' },
  value4Desc: { ru: 'Смотрим на задачу глазами бизнеса, а не “по шаблону”.', kk: 'Міндетке “шаблонмен” емес, бизнес көзімен қараймыз.', en: 'We see tasks through a business lens, not templates.' },

  ctaTitle: { ru: 'Обсудим задачу и дадим понятный план', kk: 'Міндетті талқылап, түсінікті жоспар береміз', en: 'Let’s discuss and provide a clear plan' },
  ctaDesc: { ru: 'Опишите запрос — предложим формат работы, сроки и стоимость.', kk: 'Сұранысты сипаттаңыз — формат, мерзім және құнын ұсынамыз.', en: 'Describe your request — we’ll propose format, timeline, and cost.' },
  ctaBtn: { ru: 'Получить консультацию', kk: 'Кеңес алу', en: 'Get a consultation' },
} as const,
contacts: {
  heroTitleA: { ru: 'Связаться с Aspire Consult Kazakhstan —', kk: 'Aspire Consult Kazakhstan-пен байланысу —', en: 'Contact Aspire Consult Kazakhstan —' },
  heroTitleB: { ru: 'быстро и удобно', kk: 'тез әрі ыңғайлы', en: 'fast and convenient' },
  heroDesc: {
    ru: 'Напишите в мессенджер, отправьте письмо или оставьте заявку на консультацию — мы уточним задачу и предложим следующий шаг.',
    kk: 'Мессенджерге жазыңыз, хат жіберіңіз немесе кеңес алуға өтініш қалдырыңыз — міндетті нақтылап, келесі қадамды ұсынамыз.',
    en: 'Message us, send an email, or request a consultation — we’ll clarify your task and propose the next step.',
  },

  stat1Big: { ru: '15–30 мин', kk: '15–30 мин', en: '15–30 min' },
  stat1Title: { ru: 'Ответ', kk: 'Жауап', en: 'Reply' },
  stat1Sub: { ru: 'в рабочее время', kk: 'жұмыс уақытында', en: 'during business hours' },

  stat2Big: { ru: 'SLA', kk: 'SLA', en: 'SLA' },
  stat2Title: { ru: 'Сроки', kk: 'Мерзім', en: 'Deadlines' },
  stat2Sub: { ru: 'фиксируем дедлайны', kk: 'дедлайнды бекітеміз', en: 'deadlines are fixed' },

  stat3Big: { ru: '1 шаг', kk: '1 қадам', en: '1 step' },
  stat3Title: { ru: 'План', kk: 'Жоспар', en: 'Plan' },
  stat3Sub: { ru: 'понятный следующий шаг', kk: 'түсінікті келесі қадам', en: 'clear next step' },

  leftTitle: { ru: 'Мессенджеры и контакты', kk: 'Мессенджерлер және байланыс', en: 'Messengers and contacts' },

  telegramTitle: { ru: 'Telegram', kk: 'Telegram', en: 'Telegram' },
  whatsappTitle: { ru: 'WhatsApp', kk: 'WhatsApp', en: 'WhatsApp' },
  emailTitle: { ru: 'Email', kk: 'Email', en: 'Email' },

  addrTitle: { ru: 'Адрес', kk: 'Мекенжай', en: 'Address' },
  addrLine1: { ru: 'г. Алматы, ул. Исаева 161, офис 33', kk: 'Алматы қ., Исаев көш. 161, 33-кеңсе', en: 'Almaty, Issaeva St. 161, office 33' },
  addrLine2: { ru: 'График: Пн–Пт, 10:00–19:00', kk: 'Кесте: Дс–Жм, 10:00–19:00', en: 'Hours: Mon–Fri, 10:00–19:00' },

  requestCardTitle: { ru: 'Заявка на консультацию', kk: 'Кеңес алуға өтініш', en: 'Consultation request' },
  requestCardDesc: { ru: 'Если хотите, сразу перейдите к полной форме заявки.', kk: 'Қаласаңыз, бірден толық өтінім формасына өтіңіз.', en: 'If you want, go straight to the full request form.' },
  requestBtn: { ru: 'Перейти к заявке', kk: 'Өтінімге өту', en: 'Go to request' },
  requestNote: {
    ru: 'Нажимая “Перейти к заявке”, вы соглашаетесь на обработку данных.',
    kk: '“Өтінімге өту” батырмасын басу арқылы деректерді өңдеуге келісесіз.',
    en: 'By clicking “Go to request”, you agree to data processing.',
  },

  formTitle: { ru: 'Форма для отправки письма', kk: 'Хат жіберу формасы', en: 'Email form' },
  formDemoAlert: {
    ru: 'Форма отправлена (демо). Подключите API для реальной отправки.',
    kk: 'Форма жіберілді (демо). Нақты жіберу үшін API қосыңыз.',
    en: 'Form submitted (demo). Connect an API to send for real.',
  },

  fName: { ru: 'Имя', kk: 'Аты', en: 'Name' },
  fNamePh: { ru: 'Ваше имя', kk: 'Атыңыз', en: 'Your name' },

  fPhone: { ru: 'Телефон', kk: 'Телефон', en: 'Phone' },
  fPhonePh: { ru: '+7 ...', kk: '+7 ...', en: '+7 ...' },

  fEmail: { ru: 'Email', kk: 'Email', en: 'Email' },
  fEmailPh: { ru: 'name@example.com', kk: 'name@example.com', en: 'name@example.com' },

  fSubject: { ru: 'Тема', kk: 'Тақырып', en: 'Subject' },
  fSubjectPh: { ru: 'Коротко о вопросе', kk: 'Сұрақты қысқаша', en: 'Briefly about the topic' },

  fMsg: { ru: 'Сообщение', kk: 'Хабарлама', en: 'Message' },
  fMsgPh: { ru: 'Опишите задачу: что нужно, сроки, детали...', kk: 'Міндетті сипаттаңыз: не керек, мерзім, детальдар...', en: 'Describe your task: needs, timeline, details...' },

  sendBtn: { ru: 'Отправить письмо', kk: 'Хат жіберу', en: 'Send email' },
  altBtn: { ru: 'Или заявка на консультацию', kk: 'Немесе кеңеске өтінім', en: 'Or consultation request' },

  privacySmall: {
    ru: 'Мы не передаём данные третьим лицам. Данные строго конфиденциальны.',
    kk: 'Біз деректерді үшінші тұлғаларға бермейміз. Деректер құпия.',
    en: 'We do not share data with third parties. Data is strictly confidential.',
  },

  fastTitle: { ru: 'Нужен быстрый ответ?', kk: 'Тез жауап керек пе?', en: 'Need a quick reply?' },
  fastDesc: {
    ru: 'Напишите в Telegram или WhatsApp — уточним задачу и подскажем, с чего начать.',
    kk: 'Telegram немесе WhatsApp-қа жазыңыз — міндетті нақтылап, неден бастау керегін айтамыз.',
    en: 'Message us on Telegram or WhatsApp — we’ll clarify and suggest where to start.',
  },
  hoursNote: {
    ru: 'Рабочие часы: Пн–Пт, 10:00–19:00 . Вне времени — ответим позже.',
    kk: 'Жұмыс уақыты: Дс–Жм, 10:00–19:00. Уақыттан тыс — кейін жауап береміз.',
    en: 'Business hours: Mon–Fri, 10:00–19:00. Outside hours — we’ll reply later.',
  },

  ctaTitle: { ru: 'Обсудим задачу и дадим понятный план', kk: 'Міндетті талқылап, түсінікті жоспар береміз', en: 'Let’s discuss and provide a clear plan' },
  ctaDesc: { ru: 'Опишите запрос — предложим формат работы, сроки и стоимость.', kk: 'Сұранысты сипаттаңыз — формат, мерзім және құнын ұсынамыз.', en: 'Describe your request — we’ll propose format, timeline, and cost.' },
  ctaBtn: { ru: 'Получить консультацию', kk: 'Кеңес алу', en: 'Get a consultation' },
} as const,

} as const;

export type Dict = typeof DICT;
