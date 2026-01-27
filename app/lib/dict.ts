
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

  email: { ru: 'aspirekaz@gmail.com', kk: ' aspirekaz@gmail.com', en: 'aspirekaz@gmail.com' },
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
     ru: 'Фиксируем план, сроки и предоставляем результат.',
  kk: 'Жоспарды, мерзімдерді бекітіп, нәтижені ұсынамыз.',
  en: 'We confirm the plan, timelines, and deliver the result.',
  },
  btnConsult: { ru: 'Получить консультацию', kk: 'Кеңес алу', en: 'Get a consultation' },
  btnContact: { ru: 'Связаться', kk: 'Байланысу', en: 'Contact' },

  legalTitle: { ru: 'Юридические услуги', kk: 'Заңгерлік қызметтер', en: 'Legal services' },
  legalSub: {
    ru: 'Профессиональные консультации, подготовка и правовая экспертиза договоров, сопровождение корпоративных вопросов и комплексное сопровождение сделок. Обеспечиваем структурированный подход, высокий уровень правовой защиты и системный контроль рисков.',
    kk: 'Кәсіби кеңес беру, шарттарды дайындау және құқықтық сараптама жасау, корпоративтік мәселелерді сүйемелдеу және мәмілелерді кешенді түрде қолдау. Біз құрылымдалған тәсілді, құқықтық қорғаудың жоғары деңгейін және тәуекелдерді жүйелі бақылауды қамтамасыз етеміз.',
    en: 'Professional consulting, drafting and legal review of contracts, support of corporate matters, and comprehensive transaction support. We ensure a structured approach, a high level of legal protection, and systematic risk control.',
  },
  legalPill: { ru: '⚖ Legal', kk: '⚖ Legal', en: '⚖ Legal' },

  accTitle: { ru: 'Бухгалтерские услуги', kk: 'Бухгалтерлік қызметтер', en: 'Accounting services' },
  accSub: {
  ru: 'Профессиональное сопровождение бухгалтерского и налогового учета, подготовка и сдача отчетности, налоговое консультирование и выстраивание учетных процессов. Обеспечиваем точность данных, соответствие требованиям законодательства и финансовую предсказуемость для бизнеса.',
  kk: 'Бухгалтерлік және салықтық есепті кәсіби түрде сүйемелдеу, есептілікті дайындау және тапсыру, салықтық кеңес беру және есеп жүргізу процестерін құру. Біз деректердің дәлдігін, заңнама талаптарына сәйкестікті және бизнес үшін қаржылық болжамдылықты қамтамасыз етеміз.',
  en: 'Professional support of accounting and tax records, preparation and submission of reports, tax consulting, and structuring of accounting processes. We ensure data accuracy, compliance with legal requirements, and financial predictability for business.',
  },
  accPill: { ru: '⌁ Accounting', kk: '⌁ Accounting', en: '⌁ Accounting' },

  howTitle: { ru: 'Как мы работаем', kk: 'Қалай жұмыс істейміз', en: 'How we work' },
  howDesc: {
     ru: 'Обеспечиваем защиту интересов бизнеса и контроль правовых рисков на всех этапах.',
  kk: 'Бизнестің мүдделерін қорғауды және барлық кезеңдерде құқықтық тәуекелдерді бақылауды қамтамасыз етеміз.',
  en: 'We ensure protection of business interests and control of legal risks at all stages.',
  },
  howBtnRequest: { ru: 'Оставить заявку', kk: 'Өтінім қалдыру', en: 'Submit a request' },
  howBtnAsk: { ru: 'Задать вопрос', kk: 'Сұрақ қою', en: 'Ask a question' },

  steps: {
   s1t: {
  ru: '1) Уточняем задачу',
  kk: '1) Міндетті нақтылаймыз',
  en: '1) Clarify the task',
},
s1d: {
  ru: 'Совместно с клиентом уточняем цели проекта, объем работ и ключевые критерии результата с учетом бизнес-контекста и регуляторных требований.',
  kk: 'Клиентпен бірлесе отырып, бизнес-контексті және реттеуші талаптарды ескере отырып, жобаның мақсаттарын, жұмыс көлемін және нәтижесінің негізгі критерийлерін нақтылаймыз.',
  en: 'Together with the client, we clarify the project goals, scope of work, and key outcome criteria, taking into account the business context and regulatory requirements.',
},
s2t: {
  ru: '2) Фиксируем план',
  kk: '2) Жоспарды бекітеміз',
  en: '2) Confirm the plan',
},
s2d: {
  ru: 'Формируем детальный план работ, определяем этапы, сроки, роли сторон и формат коммуникаций для обеспечения прозрачности и контроля исполнения.',
  kk: 'Жұмыстың егжей-тегжейлі жоспарын қалыптастырамыз, орындалудың ашықтығы мен бақылауын қамтамасыз ету үшін кезеңдерді, мерзімдерді, тараптардың рөлдерін және коммуникация форматтарын айқындаймыз.',
  en: 'We develop a detailed work plan, define stages, timelines, roles of the parties, and communication formats to ensure transparency and execution control.',
},

s3t: {
  ru: '3) Делаем работу',
  kk: '3) Жұмысты орындаймыз',
  en: '3) Do the work',
},
s3d: {
  ru: 'Осуществляем работу над запросом (проектом) в соответствии с утвержденным планом, готовим заключения, анализируем материалы и сопровождаем согласования.',
  kk: 'Бекітілген жоспарға сәйкес сұраныс (жоба) бойынша жұмысты орындаймыз, қорытындыларды дайындаймыз, материалдарды талдаймыз және келісулерді сүйемелдейміз.',
  en: 'We carry out work on the request (project) in accordance with the approved plan, prepare conclusions, analyze materials, and support approvals.',
},

s4t: {
  ru: '4) Сдаём результат',
  kk: '4) Нәтижені тапсырамыз',
  en: '4) Deliver the result',
},
s4d: {
  ru: 'Предоставляем итоговые материалы, ключевые выводы и практические рекомендации, а также обсуждаем дальнейшие шаги.',
  kk: 'Қорытынды материалдарды, негізгі тұжырымдарды және практикалық ұсынымдарды ұсынамыз, сондай-ақ келесі қадамдарды талқылаймыз.',
  en: 'We provide final materials, key findings, and practical recommendations, and also discuss next steps.',
},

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
      title: { ru: 'Договорная работа и сопровождение сделок',
  kk: 'Шарттық жұмыс және мәмілелерді сүйемелдеу',
  en: 'Contract drafting and transaction support'},
      desc: {
        ru: 'Комплексное юридическое сопровождение договорных отношений и сделок: от подготовки и экспертизы договоров до участия в переговорах и фиксации договоренностей.',
  kk: 'Шарттық қатынастар мен мәмілелерді кешенді құқықтық сүйемелдеу: шарттарды дайындау мен сараптамадан бастап келіссөздерге қатысуға және келісімдерді бекітуге дейін.',
  en: 'Comprehensive legal support of contractual relations and transactions: from drafting and legal review of contracts to participation in negotiations and formalization of agreements.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: [
         'Анализ договоров, ТЗ и условий сделки, выявление рисков и подготовка правок',
         'Формирование правовой позиции и участие в переговорах (онлайн / офлайн)',
         'Согласование и оформление финальных договоренностей (договоры, приложения, акты, протоколы)',
        ],
        kk: [
          'Шарттарды, техникалық тапсырманы және мәміле шарттарын талдау, тәуекелдерді анықтау және түзетулерді дайындау',
          'Құқықтық ұстанымды қалыптастыру және келіссөздерге қатысу (онлайн / офлайн)',
          'Қорытынды келісімдерді келісу және рәсімдеу (шарттар, қосымшалар, актілер, хаттамалар)',
        ],
        en: [
          'Analysis of contracts, terms of reference, and transaction terms, identification of risks, and preparation of amendments',
          'Development of a legal position and participation in negotiations (online / offline)',
          'Coordination and formalization of final agreements (contracts, appendices, acts, protocols)',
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
      title: { ru: 'Due Diligence', kk: 'Due Diligence', en: 'Due Diligence' },
      desc: {
        ru: 'Комплексная правовая и финансовая проверка бизнеса, активов и сделок.',
  kk: 'Бизнесті, активтерді және мәмілелерді кешенді құқықтық және қаржылық тексеру.',
  en: 'Comprehensive legal and financial due diligence of businesses, assets, and transactions.',
      },
      formatTitle: { ru: 'Формат работы', kk: 'Жұмыс форматы', en: 'How it works' },
      items: {
        ru: ['Анализ корпоративной, договорной и финансовой документации', 'Выявление правовых, налоговых и финансовых рисков', 'Подготовка структурированного отчета с выводами и рекомендациями'],
        kk: ['Корпоративтік, шарттық және қаржылық құжаттаманы талдау', 'Құқықтық, салықтық және қаржылық тәуекелдерді анықтау','Қорытындылар мен ұсынымдары бар құрылымдалған есепті дайындау'],
        en: ['Analysis of corporate, contractual, and financial documentation', 'Identification of legal, tax, and financial risks', 'Preparation of a structured report with findings and recommendations'],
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
      ru: 'Это отражение нашей философии: высокие профессиональные стандарты, стратегическое мышление и ориентация на долгосрочный успех клиентов. Мы помогаем бизнесу не только решать текущие юридические, налоговые и бухгалтерские задачи, но и уверенно двигаться вперёд — к устойчивому развитию и росту.',
      kk: 'Бұл біздің жоғары кәсіби стандарттар, стратегиялық ойлау және клиенттеріміздің табысына ұзақ мерзімді бағдарлану философиямызды көрсетеді. Біз бизнесті тек ағымдағы заңдық, салықтық және бухгалтерлік мәселелерді шешуде ғана емес, сонымен қатар тұрақты өсуге сенімді түрде алға жылжуға да қолдаймыз.',
      en: 'It reflects our philosophy of high professional standards, strategic thinking, and a long-term focus on our clients’ success. We support businesses not only in addressing current legal, tax, and accounting matters, but also in moving forward with confidence toward sustainable growth.',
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
      ru: 'Вы получаете структурированный процесс: что делаем, когда делаем и какой результат будет на каждом этапе.',
      kk: 'Сіз құрылымды процесс аласыз: не істейміз, қашан істейміз және әр кезеңнің нәтижесі қандай. ',
      en: 'You get a structured process: what we do, when we do it, and what result you get at each step. ',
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
     ru: 'надежное сопровождение бизнеса.',
  kk: 'бизнесті сенімді түрде сүйемелдеу.',
  en: 'reliable business support.',
  },
  heroDesc: {
   ru: 'Мы предоставляем компаниям комплексное юридическое, налоговое и бухгалтерское сопровождение, обеспечивая прозрачность процессов, контроль ключевых этапов и достижение результатов без излишней бюрократии.',
  kk: 'Біз компанияларға процестердің ашықтығын, негізгі кезеңдерді бақылауды және артық бюрократиясыз нәтижеге қол жеткізуді қамтамасыз ете отырып, кешенді құқықтық, салықтық және бухгалтерлік сүйемелдеу көрсетеміз.',
  en: 'We provide companies with comprehensive legal, tax, and accounting support, ensuring process transparency, control of key stages, and achievement of results without excessive bureaucracy.',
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
quickMessage: {
  ru: 'Кратко опишите запрос',
  kk: 'Сұрауды қысқаша сипаттаңыз',
  en: 'Briefly describe your request',
},
quickMessagePlaceholder: {
  ru: 'Коротко опишите ваш запрос...',
  kk: 'Сұрауыңызды қысқаша сипаттаңыз...',
  en: 'Briefly describe your request...',
},
quickSend: {
  ru: 'Отправить',
  kk: 'Жіберу',
  en: 'Send',
},

quickSending: {
  ru: 'Отправляем...',
  kk: 'Жіберілуде...',
  en: 'Sending...',
},

quickSent: {
  ru: 'Отправлено',
  kk: 'Жіберілді',
  en: 'Sent',
},

quickError: {
  ru: 'Не удалось отправить',
  kk: 'Жіберу мүмкін болмады',
  en: 'Failed to send',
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
    ru: 'Aspire Consult Kazakhstan — команда, которая предоставляет клиентам полный спектр юридических и бухгалтерских услуг «под ключ»: подготовка и экспертиза договоров, консультации, сопровождение сделок, ведение учета и отчетности.',
  kk: 'Aspire Consult Kazakhstan — клиенттерге «под ключ» форматында заңдық және бухгалтерлік қызметтердің толық спектрін ұсынатын команда: шарттарды дайындау және сараптама жасау, кеңес беру, мәмілелерді сүйемелдеу, есеп жүргізу және есептілік тапсыру.',
  en: 'Aspire Consult Kazakhstan is a team that provides clients with a full range of turnkey legal and accounting services: contract drafting and legal review, consulting, transaction support, and accounting and reporting.'
  },
quickPhone: { ru: 'Телефон', kk: 'Телефон', en: 'Phone' },
quickPhonePh: { ru: '+7 (...)', kk: '+7 (...)', en: '+7 (...)' },

quickEmail: { ru: 'Email', kk: 'Email', en: 'Email' },
quickEmailPh: { ru: 'name@example.com', kk: 'name@example.com', en: 'name@example.com' },

quickSubject: { ru: 'Тема запроса', kk: 'Сұрау тақырыбы', en: 'Subject' },
quickSubjectPh: { ru: 'Например: сопровождение сделки', kk: 'Мысалы: мәмілені сүйемелдеу', en: 'e.g., transaction support' },

 feature1Title: {
  ru: 'Практичность',
  kk: 'Тәжірибелік тәсіл',
  en: 'Practicality',
},
feature1Desc: {
  ru: 'Предлагаем решения, которые реально внедрить в бизнес процесс.',
  kk: 'Бизнес-процеске нақты енгізуге болатын шешімдерді ұсынамыз.',
  en: 'We offer solutions that can realistically be implemented into business processes.',
},

feature2Title: {
  ru: 'Прозрачность',
  kk: 'Ашықтық',
  en: 'Transparency',
},
feature2Desc: {
  ru: 'Сразу фиксируем объём работ, сроки и формат коммуникации.',
  kk: 'Жұмыс көлемін, мерзімдерді және коммуникация форматын бірден бекітеміз.',
  en: 'We immediately define the scope of work, timelines, and communication format.',
},

feature3Title: {
  ru: 'Контроль рисков',
  kk: 'Тәуекелдерді бақылау',
  en: 'Risk control',
},
feature3Desc: {
  ru: 'Заранее проверяем риски и оцениваем последствия для вашего бизнеса.',
  kk: 'Тәуекелдерді алдын ала тексеріп, сіздің бизнесіңіз үшін салдарын бағалаймыз.',
  en: 'We assess risks in advance and evaluate their impact on your business.',
},

feature4Title: {
  ru: 'Деловой стиль',
  kk: 'Іскерлік стиль',
  en: 'Business style',
},
feature4Desc: {
  ru: 'Максимум нацеленности на результат.',
  kk: 'Нәтижеге барынша бағытталу.',
  en: 'Maximum focus on results.',
},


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
   ru: 'Наша миссия — предоставлять клиентам стратегическое юридическое и финансовое сопровождение, создавая прозрачность, минимизируя риски и обеспечивая практичные решения для устойчивого роста. Мы стремимся быть надежным партнером, который помогает бизнесу достигать своих целей с максимальной эффективностью и уверенностью в каждом шаге.',
  kk: 'Біздің миссиямыз — клиенттерге стратегиялық құқықтық және қаржылық сүйемелдеу көрсету, процестердің ашықтығын қамтамасыз ету, тәуекелдерді азайту және тұрақты өсім үшін практикалық шешімдер ұсыну. Біз бизнестің әр қадамында барынша тиімділік пен сенімділікпен өз мақсаттарына жетуіне көмектесетін сенімді серіктес болуға ұмтыламыз.',
  en: 'Our mission is to provide clients with strategic legal and financial support by creating transparency, minimizing risks, and delivering practical solutions for sustainable growth. We strive to be a reliable partner that helps businesses achieve their goals with maximum efficiency and confidence at every step.',
  },

 bullet1Title: {
  ru: 'Структура',
  kk: 'Құрылым',
  en: 'Structure',
},
bullet1Desc: {
  ru: 'Создаем порядок в документации и внутренних процессах для эффективной работы компании.',
  kk: 'Компанияның тиімді жұмыс істеуі үшін құжаттамада және ішкі процестерде тәртіп орнатамыз.',
  en: 'We create order in documentation and internal processes to ensure efficient company operations.',
},

bullet2Title: {
  ru: 'Риски',
  kk: 'Тәуекелдер',
  en: 'Risks',
},
bullet2Desc: {
  ru: 'Анализируем и минимизируем возможные правовые и финансовые риски.',
  kk: 'Мүмкін болатын құқықтық және қаржылық тәуекелдерді талдап, азайтамыз.',
  en: 'We analyze and minimize potential legal and financial risks.',
},

bullet3Title: {
  ru: 'Время',
  kk: 'Уақыт',
  en: 'Time',
},
bullet3Desc: {
  ru: 'Берем на себя подготовку, согласование и контроль всех этапов, освобождая ваши ресурсы для стратегических задач.',
  kk: 'Барлық кезеңдерді дайындауды, келісуді және бақылауды өз мойнымызға алып, сіздің ресурстарыңызды стратегиялық міндеттер үшін босатамыз.',
  en: 'We take over preparation, coordination, and control of all stages, freeing your resources for strategic tasks.',
},

bullet4Title: {
  ru: 'Рост',
  kk: 'Өсу',
  en: 'Growth',
},
bullet4Desc: {
  ru: 'Поддерживаем бизнес в процессе роста и изменений: от расширения до внедрения новых направлений.',
  kk: 'Бизнесті өсу және өзгерістер процесінде қолдаймыз: кеңеюден бастап жаңа бағыттарды енгізуге дейін.',
  en: 'We support businesses through growth and change, from expansion to the introduction of new directions.',
},
  valuesTitle: { ru: 'Наши ценности', kk: 'Құндылықтарымыз', en: 'Our values' },
  valuesDesc: {
     ru: 'В Aspire Consult Kazakhstan мы убеждены, что основой успешного партнерства является доверие. Мы создаем его через прозрачность наших процессов, неизменное соблюдение обязательств и внимание к каждой детали. Наши клиенты могут быть уверены, что мы не только решаем их задачи, но и действуем в их интересах на каждом шаге.',
  kk: 'Aspire Consult Kazakhstan-та біз табысты серіктестіктің негізі — сенім деп есептейміз. Біз оны процестеріміздің ашықтығы, міндеттемелерді мүлтіксіз орындау және әрбір детальға мұқият қарау арқылы қалыптастырамыз. Клиенттеріміз біз тек олардың мәселелерін шешіп қана қоймай, әр қадамда олардың мүдделері үшін әрекет ететінімізге сенімді бола алады.',
  en: 'At Aspire Consult Kazakhstan, we believe that trust is the foundation of a successful partnership. We build it through transparency of our processes, consistent fulfillment of our commitments, and attention to every detail. Our clients can be confident that we not only solve their challenges but also act in their best interests at every step.',
  },

 value1Title: {
  ru: 'Прозрачность',
  kk: 'Ашықтық',
  en: 'Transparency',
},
value1Desc: {
  ru: 'Предоставляем чёткий план работы, фиксируем ключевые этапы и согласования, минимизируя неопределенности и обеспечивая полное понимание процесса.',
  kk: 'Жұмыстың нақты жоспарын ұсынамыз, негізгі кезеңдер мен келісімдерді бекітеміз, белгісіздікті азайтып, процесті толық түсінуді қамтамасыз етеміз.',
  en: 'We provide a clear work plan, define key stages and approvals, minimizing uncertainty and ensuring full understanding of the process.',
},

value2Title: {
  ru: 'Ответственность',
  kk: 'Жауапкершілік',
  en: 'Responsibility',
},
value2Desc: {
  ru: 'Берём на себя обязательства и доводим их до конечного результата, гарантируя выполнение в срок и с высоким качеством.',
  kk: 'Міндеттемелерді өз мойнымызға алып, оларды соңғы нәтижеге дейін жеткіземіз, мерзімінде және жоғары сапамен орындалуын қамтамасыз етеміз.',
  en: 'We take responsibility for our commitments and carry them through to the final result, ensuring timely delivery and high quality.',
},

value3Title: {
  ru: 'Конфиденциальность',
  kk: 'Құпиялылық',
  en: 'Confidentiality',
},
value3Desc: {
  ru: 'Обрабатываем ваши данные и документы с максимально строгим соблюдением стандартов конфиденциальности и безопасности.',
  kk: 'Сіздің деректеріңіз бен құжаттарыңызды құпиялылық пен қауіпсіздік стандарттарын қатаң сақтай отырып өңдейміз.',
  en: 'We handle your data and documents with the strictest adherence to confidentiality and security standards.',
},

value4Title: {
  ru: 'Партнёрство',
  kk: 'Серіктестік',
  en: 'Partnership',
},
value4Desc: {
  ru: 'Мы не следуем шаблонам. Смотрим на задачи глазами бизнеса и разрабатываем индивидуальные решения, ориентированные на реальные потребности клиента.',
  kk: 'Біз шаблондармен жұмыс істемейміз. Міндеттерге бизнес көзімен қарап, клиенттің нақты қажеттіліктеріне бағытталған жеке шешімдер әзірлейміз.',
  en: 'We do not follow templates. We view tasks through a business lens and develop tailored solutions focused on the client’s real needs.',
},


  ctaTitle: {   ru: 'Обсудим ваш запрос и предложим решение',
  kk: 'Сіздің сұрауыңызды талқылап, шешім ұсынамыз',
  en: 'We will discuss your request and propose a solution', },
  ctaDesc: { ru: 'Опишите свой запрос, и мы разработаем индивидуальный подход с чёткими сроками и прозрачной оценкой стоимости.',
  kk: 'Өз сұрауыңызды сипаттаңыз, біз нақты мерзімдермен және құнды ашық бағалаумен жеке тәсіл әзірлейміз.',
  en: 'Describe your request, and we will develop a tailored approach with clear timelines and transparent pricing.', },
  ctaBtn: { ru: 'Получить консультацию', kk: 'Кеңес алу', en: 'Get a consultation' },
} as const,
contacts: {
  heroTitleA: { ru: 'Связаться с Aspire Consult Kazakhstan —', kk: 'Aspire Consult Kazakhstan-пен байланысу —', en: 'Contact Aspire Consult Kazakhstan —' },
  heroTitleB: { ru: 'быстро и удобно', kk: 'тез әрі ыңғайлы', en: 'fast and convenient' },
  heroDesc: {
   ru: 'Напишите в мессенджер, отправьте письмо или оставьте заявку на консультацию — мы уточним запрос и предложим следующий шаг.',
  kk: 'Мессенджерге жазыңыз, хат жіберіңіз немесе кеңес алуға өтініш қалдырыңыз — сұрауды нақтылап, келесі қадамды ұсынамыз.',
  en: 'Message us, send an email, or request a consultation — we’ll clarify your request and propose the next step.',
  },

  stat1Big: {  ru: 'В течение 2 часов',
  kk: '2 сағат ішінде',
  en: 'Within 2 hours', },
  stat1Title: { ru: 'Ответ', kk: 'Жауап', en: 'Reply' },
  stat1Sub: { ru: 'в рабочее время', kk: 'жұмыс уақытында', en: 'during business hours' },

  leftTitle: { ru: 'Мессенджеры и контакты', kk: 'Мессенджерлер және байланыс', en: 'Messengers and contacts' },

  telegramTitle: { ru: 'Telegram', kk: 'Telegram', en: 'Telegram' },
  whatsappTitle: { ru: 'WhatsApp', kk: 'WhatsApp', en: 'WhatsApp' },
  emailTitle: { ru: 'Email', kk: 'Email', en: 'Email' },

  addrTitle: { ru: 'Адрес', kk: 'Мекенжай', en: 'Address' },
  addrLine1: { ru: 'г. Алматы, ул. Исаева 161, офис 33', kk: 'Алматы қ., Исаев көш. 161, 33-кеңсе', en: 'Almaty, Issaeva St. 161, office 33' },
  addrLine2: { ru: 'График: Пн–Пт, 09:00–18:00', kk: 'Кесте: Дс–Жм, 09:00–18:00', en: 'Hours: Mon–Fri, 09:00–18:00' },

  requestCardTitle: { ru: 'Заявка на консультацию', kk: 'Кеңес алуға өтініш', en: 'Consultation request' },
  requestCardDesc: { ru: 'Если хотите, сразу перейдите к полной форме заявки.', kk: 'Қаласаңыз, бірден толық өтінім формасына өтіңіз.', en: 'If you want, go straight to the full request form.' },
  requestBtn: { ru: 'Перейти к заявке', kk: 'Өтінімге өту', en: 'Go to request' },
  requestNote: {
    ru: 'Нажимая “Перейти к заявке”, вы соглашаетесь на обработку данных.',
    kk: '“Өтінімге өту” батырмасын басу арқылы деректерді өңдеуге келісесіз.',
    en: 'By clicking “Go to request”, you agree to data processing.',
  },
sendingBtn: { ru: 'Отправляем...', kk: 'Жіберілуде...', en: 'Sending...' },
sentOk: { ru: 'Отправлено!', kk: 'Жіберілді!', en: 'Sent!' },
sentErr: { ru: 'Не удалось отправить.', kk: 'Жіберу мүмкін болмады.', en: 'Failed to send.' },

  formTitle: { ru: 'Форма для отправки письма', kk: 'Хат жіберу формасы', en: 'Email form' },

fCompany: { ru: 'Компания', kk: 'Компания', en: 'Company' },
fCompanyPh: { ru: 'Название компании', kk: 'Компания атауы', en: 'Company name' },

fRole: { ru: 'Должность', kk: 'Лауазым', en: 'Position' },
fRolePh: { ru: 'Ваша должность', kk: 'Сіздің лауазымыңыз', en: 'Your position' },

  fName: { ru: 'Имя', kk: 'Аты', en: 'Name' },
  fNamePh: { ru: 'Ваше имя', kk: 'Атыңыз', en: 'Your name' },

  fPhone: { ru: 'Телефон', kk: 'Телефон', en: 'Phone' },
  fPhonePh: { ru: '+7 ...', kk: '+7 ...', en: '+7 ...' },

  fEmail: { ru: 'Email', kk: 'Email', en: 'Email' },
  fEmailPh: { ru: 'name@example.com', kk: 'name@example.com', en: 'name@example.com' },

  fSubject: { ru: 'Тема', kk: 'Тақырып', en: 'Subject' },
  fSubjectPh: { ru: 'Коротко о вопросе', kk: 'Сұрақты қысқаша', en: 'Briefly about the topic' },

  fMsg: { ru: 'Сообщение', kk: 'Хабарлама', en: 'Message' },
  fMsgPh: {
  ru: 'Опишите запрос: что нужно, сроки, детали...',
  kk: 'Сұрауды сипаттаңыз: не керек, мерзім, детальдар...',
  en: 'Describe your request: needs, timeline, details...',
},
  sendBtn: { ru: 'Отправить письмо', kk: 'Хат жіберу', en: 'Send email' },
  altBtn: { ru: 'Или заявка на консультацию', kk: 'Немесе кеңеске өтінім', en: 'Or consultation request' },

  fastTitle: { ru: 'Нужен быстрый ответ?', kk: 'Тез жауап керек пе?', en: 'Need a quick reply?' },
  fastDesc: {
    ru: 'Напишите в Telegram или WhatsApp — уточним задачу и подскажем, с чего начать.',
    kk: 'Telegram немесе WhatsApp-қа жазыңыз — міндетті нақтылап, неден бастау керегін айтамыз.',
    en: 'Message us on Telegram or WhatsApp — we’ll clarify and suggest where to start.',
  },
  hoursNote: {
    ru: 'Рабочие часы: Пн–Пт, 09:00–18:00 . Вне времени — ответим позже.',
    kk: 'Жұмыс уақыты: Дс–Жм, 09:00–18:00. Уақыттан тыс — кейін жауап береміз.',
    en: 'Business hours: Mon–Fri, 09:00–18:00. Outside hours — we’ll reply later.',
  },

  ctaTitle: { ru: 'Обсудим задачу и дадим понятный план', kk: 'Міндетті талқылап, түсінікті жоспар береміз', en: 'Let’s discuss and provide a clear plan' },
  ctaDesc: { ru: 'Опишите запрос — предложим формат работы, сроки и стоимость.', kk: 'Сұранысты сипаттаңыз — формат, мерзім және құнын ұсынамыз.', en: 'Describe your request — we’ll propose format, timeline, and cost.' },
  ctaBtn: { ru: 'Получить консультацию', kk: 'Кеңес алу', en: 'Get a consultation' },
} as const,

} as const;

export type Dict = typeof DICT;
