export type Pillar = "design" | "consulting" | "review" | "evacuation" | "documentation";

export interface ServiceFaq {
  bg: { q: string; a: string };
  en: { q: string; a: string };
}

// A separately anchored part of one service page (e.g. design / installation /
// maintenance on the fire alarm page). `id` is the URL fragment.
export interface ServiceSection {
  id: string;
  title: string;
  body: string;
  items: string[];
}

interface ServiceContent {
  title: string;
  short: string;
  body: string;
  // Concrete situations in which people look for the service ("who is it for").
  situations?: string[];
  whenNeeded: string;
  whatIncludes: string[];
  // When present, rendered instead of the single "what's included" list.
  sections?: ServiceSection[];
  process: string[];
  infoNeeded: string[];
  // What the regulation requires, as a short table (e.g. area thresholds).
  requirements?: { title: string; intro: string; head: [string, string]; rows: [string, string][]; note: string };
  // What the quote depends on. No amounts: prices are given per building.
  priceFactors?: string[];
}

export interface ServiceImage {
  src: string;
  width: number;
  height: number;
  bg: { alt: string; caption: string };
  en: { alt: string; caption: string };
}

export interface Service {
  // When true, a cover exists at /services/covers/<locale>-<slug>.jpg and the
  // service card shows it (see scripts/service-covers.json).
  cover?: boolean;
  slug: string;
  pillar: Pillar;
  standard: string;
  image?: ServiceImage;
  bg: ServiceContent;
  en: ServiceContent;
  faqs: ServiceFaq[];
}

export const services: Service[] = [
  {
    slug: "chast-pozharna-bezopasnost",
    cover: true,
    pillar: "design",
    standard: "Наредба № Iз-1971",
    bg: {
      title: "Част „Пожарна безопасност“ на инвестиционен проект",
      short: "Задължителна проектна част за издаване на разрешение за строеж.",
      body: "Разработваме част „Пожарна безопасност“ (наричана често и „противопожарен проект“) на инвестиционния проект съгласно Наредба № Iз-1971 и Приложение № 3 към нея — обхваща пасивните и активните защитни мерки и приетите технически решения за пожаробезопасна експлоатация на обекта. Тази част е задължителна за повечето видове сгради според класа им по функционална пожарна опасност и е необходима за издаване на разрешение за строеж.",
      whenNeeded: "Необходима е при всеки нов строеж, надстройка, пристройка или основен ремонт на сграда, която не е сред изрично освободените по наредбата случаи — без нея не се издава разрешение за строеж.",
      whatIncludes: [
        "Обяснителна записка по част „Пожарна безопасност“",
        "Определяне на клас по функционална пожарна опасност и пожаротехническите показатели",
        "Чертежи с означени пожарни сектори, евакуационни пътища и изходи",
        "Съгласуване с останалите проектни части — архитектура, конструкции, ОВК, Ел.",
      ],
      process: [
        "Изпращате наличните архитектурни чертежи и информация за предназначението на обекта",
        "Определяме приложимите нормативни изисквания за конкретния случай",
        "Изготвяме част „Пожарна безопасност“ в координация с останалите проектанти",
        "Предаваме готовата част за подаване пред общината/ДНСК",
      ],
      infoNeeded: [
        "Архитектурен проект (поне идеен)",
        "Предназначение и капацитет на обекта",
        "Данни за възложителя и адреса на обекта",
      ],
    },
    en: {
      title: "Fire Safety Section of the Investment Project",
      short: "The mandatory design section required to obtain a building permit.",
      body: "We develop the \"Fire Safety\" section of the investment project under Regulation № Iз-1971 and its Appendix 3 — covering the passive and active protection measures and the technical solutions adopted for fire-safe operation of the building. This section is mandatory for most building types based on their functional fire hazard class and is required to obtain a building permit.",
      whenNeeded: "Required for any new construction, extension or major renovation of a building that isn't explicitly exempt under the regulation — a building permit cannot be issued without it.",
      whatIncludes: [
        "Explanatory report for the Fire Safety section",
        "Determining the functional fire hazard class and fire-technical parameters",
        "Drawings marking fire compartments, evacuation routes and exits",
        "Coordination with the other design disciplines — architecture, structures, HVAC, electrical",
      ],
      process: [
        "You send us the available architectural drawings and the building's intended use",
        "We determine the applicable regulatory requirements for the specific case",
        "We prepare the Fire Safety section in coordination with the other designers",
        "We hand over the finished section for submission to the municipality",
      ],
      infoNeeded: [
        "Architectural project (at least concept stage)",
        "Intended use and capacity of the building",
        "Client details and the building's address",
      ],
    },
    faqs: [
      {
        bg: {
          q: "Задължителна ли е част „Пожарна безопасност“ за всеки обект?",
          a: "Не за всички — например жилищни и обществено-обслужващи сгради с ниска пожарна опасност, до 200 кв.м и до два етажа, както и едноетажни производствени/складови и селскостопански сгради до 8 м височина и до 200 кв.м, са освободени от изискването. За останалите обекти частта е задължителна.",
        },
        en: {
          q: "Is the Fire Safety section mandatory for every building?",
          a: "Not for all — for example, low fire-hazard residential and public-service buildings up to 200 sq. m and two floors, and single-storey industrial/warehouse or agricultural buildings up to 8 m in height and 200 sq. m, are exempt. For all other buildings, the section is mandatory.",
        },
      },
    ],
  },
  {
    slug: "pozharoizvestyavane",
    cover: true,
    pillar: "design",
    standard: "EN 54",
    bg: {
      title: "Пожароизвестителна система — проект, монтаж и поддръжка",
      short: "Пожароизвестителна система за вашия обект — проект, монтаж и поддръжка от един екип. Член на КИИП, с разрешение от ГДПБЗН.",
      body: "Работим по пожароизвестителни системи (ПИС) на всеки етап — проектиране, изграждане и поддръжка. Можете да ни потърсите за целия цикъл или само за етапа, от който имате нужда.",
      situations: [
        "Отваряте нов обект или правите ремонт и е нужна пожароизвестителна система",
        "Имате проект на ПИС и търсите кой да изгради системата",
        "Имате изградена система, която трябва да се поддържа",
        "Не сте сигурни дали обектът ви изисква пожароизвестяване",
      ],
      whenNeeded: "Дали е задължителна, зависи от предназначението и площта на обекта — праговете са в приложение № 1 към Наредба № Iз-1971.",
      requirements: {
        title: "Кога е задължителна пожароизвестителна система",
        intro: "Най-честите случаи по приложение № 1 към Наредба № Iз-1971:",
        head: ["Вид обект", "Кога се изисква"],
        rows: [
          ["Магазини и търговски центрове", "над 500 кв. м"],
          ["Офиси и административни сгради", "над 500 кв. м"],
          ["Ресторанти и заведения", "над 500 кв. м (в подземен етаж — над 300 кв. м)"],
          ["Складове за горими материали", "над 500 кв. м (в подземен етаж — над 250 кв. м)"],
          ["Автосервизи", "над 500 кв. м"],
          ["Хотели, болници", "навсякъде, без санитарно-хигиенните помещения"],
        ],
        note: "Площта се смята между пожарозащитните прегради. Таблицата е съкратена — за вашия обект може да важи и друга точка.",
      },
      priceFactors: [
        "Площта, броят на етажите и височината на помещенията",
        "Видът на системата — конвенционална или адресируема",
        "Броят на датчиците, ръчните бутони и сирените",
        "Дали има проект или трябва да се изготви",
        "Дали обектът е в строеж, в ремонт или вече работи",
      ],
      whatIncludes: [
        "Проект на пожароизвестителната система",
        "Изграждане на системата",
        "Поддръжка на изградената система",
      ],
      sections: [
        {
          id: "proektirane",
          title: "Проектиране",
          body: "Изготвяме проект на ПИС, съобразен с типа и предназначението на обекта — от конвенционални до адресируеми решения, съгласно EN 54 и действащата нормативна уредба.",
          items: [
            "Избор на тип система — конвенционална или адресируема",
            "Разположение на пожароизвестители, сирени и модули",
            "Определяне на зоните на детекция",
            "Техническа спецификация за изпълнение по EN 54",
          ],
        },
        {
          id: "izgrazhdane",
          title: "Изграждане",
          body: "Изграждаме пожароизвестителната система по проекта на обекта.",
          items: [
            "Монтаж на оборудването според проекта",
            "Свързване и настройка на системата",
            "Проверка на работата на системата преди предаване",
          ],
        },
        {
          id: "poddrazhka",
          title: "Поддръжка",
          body: "Поддържаме изградени пожароизвестителни системи в изправно състояние.",
          items: [
            "Периодично обслужване и проверки на системата",
            "Отстраняване на констатирани неизправности",
            "Документиране на извършеното обслужване",
          ],
        },
      ],
      process: [
        "Изпращате запитване и посочвате етапа — проектиране, изграждане или поддръжка",
        "Уточняваме обекта и наличната документация",
        "Изпращаме ви оферта за съответния етап",
        "Изпълняваме договореното и ви предаваме резултата",
      ],
      infoNeeded: [
        "Вид и предназначение на обекта",
        "За проектиране — архитектурен план и предназначение на помещенията",
        "За изграждане — проектът на системата, ако вече има такъв",
        "За поддръжка — данни за изградената система (тип, производител), ако са известни",
      ],
    },
    en: {
      title: "Fire Alarm Systems — Design, Installation & Maintenance",
      short: "Fire alarm systems for your building — design, installation and maintenance.",
      body: "We work on fire alarm systems at every stage — design, installation and maintenance. You can come to us for the whole cycle or only for the stage you need.",
      situations: [
        "You're opening a new facility or renovating and need a fire alarm system",
        "You have a fire alarm design and are looking for someone to install it",
        "You have an existing system that needs maintenance",
        "You're not sure whether your building requires a fire alarm system",
      ],
      whenNeeded: "Whether it is mandatory depends on the use and area of the building — the thresholds are in Annex 1 to Regulation № Iз-1971.",
      requirements: {
        title: "When a fire alarm system is mandatory",
        intro: "The most common cases under Annex 1 to Regulation № Iз-1971:",
        head: ["Building type", "When required"],
        rows: [
          ["Shops and shopping centres", "above 500 sq. m"],
          ["Offices and administrative buildings", "above 500 sq. m"],
          ["Restaurants", "above 500 sq. m (below ground — above 300 sq. m)"],
          ["Warehouses for combustible materials", "above 500 sq. m (below ground — above 250 sq. m)"],
          ["Car repair shops", "above 500 sq. m"],
          ["Hotels, hospitals", "throughout, except sanitary rooms"],
        ],
        note: "Area is measured between fire-rated separations. The table is abridged — another item may also apply to your building.",
      },
      priceFactors: [
        "The area, number of floors and ceiling height",
        "The type of system — conventional or addressable",
        "The number of detectors, manual call points and sirens",
        "Whether a design exists or has to be prepared",
        "Whether the building is under construction, being renovated or already operating",
      ],
      whatIncludes: [
        "Fire alarm system design",
        "System installation",
        "Maintenance of the installed system",
      ],
      sections: [
        {
          id: "proektirane",
          title: "Design",
          body: "We prepare a fire alarm design tailored to the type and purpose of the building — from conventional to addressable solutions — under EN 54 and applicable regulations.",
          items: [
            "Choosing between a conventional or addressable system",
            "Placement of detectors, sounders and modules",
            "Defining the detection zones",
            "Technical specification for installation under EN 54",
          ],
        },
        {
          id: "izgrazhdane",
          title: "Installation",
          body: "We install the fire alarm system according to the building's design.",
          items: [
            "Installing the equipment according to the design",
            "Wiring and configuring the system",
            "Checking the system works before handover",
          ],
        },
        {
          id: "poddrazhka",
          title: "Maintenance",
          body: "We keep installed fire alarm systems in working order.",
          items: [
            "Periodic servicing and checks of the system",
            "Fixing identified faults",
            "Documenting the servicing carried out",
          ],
        },
      ],
      process: [
        "You send an inquiry and tell us the stage — design, installation or maintenance",
        "We clarify the building and the existing documentation",
        "We send you a quote for that stage",
        "We carry out the agreed work and hand over the result",
      ],
      infoNeeded: [
        "Type and use of the building",
        "For design — the architectural plan and the use of each room",
        "For installation — the system design, if one already exists",
        "For maintenance — details of the existing system (type, manufacturer), if known",
      ],
    },
    faqs: [
      {
        bg: {
          q: "Може ли да поръчам само проект или само поддръжка?",
          a: "Да. Можете да заявите целия цикъл — проектиране, изграждане и поддръжка — или само етапа, от който имате нужда. Посочете го във формата за запитване.",
        },
        en: {
          q: "Can I order only the design or only maintenance?",
          a: "Yes. You can request the whole cycle — design, installation and maintenance — or only the stage you need. Just select it in the inquiry form.",
        },
      },
      {
        bg: {
          q: "Не знам дали обектът ми изисква пожароизвестяване. Какво да направя?",
          a: "Изберете „Нужна ми е консултация“ във формата за запитване или ни се обадете. Опишете обекта и дейността и ще уточним какво е необходимо в конкретния случай.",
        },
        en: {
          q: "I don't know whether my building needs a fire alarm system. What should I do?",
          a: "Choose \"I need a consultation\" in the inquiry form or give us a call. Describe the building and the activity and we'll clarify what's required in your case.",
        },
      },
      {
        bg: {
          q: "Колко често трябва да се тества пожароизвестителна система по закон?",
          a: "Наредба № 8121з-647 (чл. 22) изисква поддръжката да следва инструкциите на производителя и СД CEN/TS 54-14, а обслужването да се извършва от фирма с разрешение. Документите за последната година се пазят на обекта. От 29.06.2025 г. се води и дневник на системата (чл. 13б).",
        },
        en: {
          q: "How often does a fire detection system need to be tested by law?",
          a: "Regulation № 8121з-647 (Art. 22) requires maintenance to follow the manufacturer's instructions and SD CEN/TS 54-14, carried out by a company holding a permit. The records for the past year are kept on site. Since 29 June 2025 a system logbook is also required (Art. 13b).",
        },
      },
    ],
  },
  {
    slug: "gasitelni-instalatsii",
    cover: true,
    pillar: "design",
    standard: "EN 12845",
    bg: {
      title: "Пожарогасене — пожарогасителни инсталации",
      short: "Проектиране на автоматични пожарогасителни инсталации — спринклерни, газови и пенни системи.",
      body: "Проектираме автоматични пожарогасителни инсталации — водни (спринклерни), газови и пенни системи — съобразени със спецификата на обекта и класа на пожарна опасност, с пълна техническа документация за изпълнение съгласно EN 12845.",
      situations: [
        "Нов склад, производствена хала, паркинг или търговски обект",
        "Част „Пожарна безопасност“ изисква пожарогасителна инсталация",
        "Разширявате или преустройвате обект с изградена инсталация",
        "Търсите подходящ тип система за конкретно помещение",
      ],
      whenNeeded: "Необходима е за обекти с висок клас пожарна опасност или голяма пожаротоварност — складове, производствени хали, паркинги и някои търговски обекти.",
      whatIncludes: [
        "Избор на подходящ тип система — водна, газова или пенна",
        "Хидравлично оразмеряване на спринклерната мрежа",
        "Разположение на резервоари, помпени станции и тръбна разводка",
        "Техническа документация за изпълнение по EN 12845",
      ],
      process: [
        "Изпращате информация за обекта и класа на пожарна опасност",
        "Определяме подходящия тип система",
        "Изготвяме хидравличните изчисления и чертежите",
        "Предаваме готова документация за изпълнение",
      ],
      infoNeeded: [
        "Архитектурен и технологичен план",
        "Клас на пожарна опасност, ако е известен",
        "Налично водоснабдяване на обекта",
      ],
    },
    en: {
      title: "Fire Suppression Systems",
      short: "Design of automatic fire suppression systems — sprinkler, gas and foam.",
      body: "We design automatic fire suppression systems — water-based (sprinkler), gas and foam systems — tailored to the specific building and its fire hazard classification, with full technical documentation for installation under EN 12845.",
      situations: [
        "A new warehouse, industrial hall, car park or retail building",
        "The Fire Safety section requires a suppression system",
        "You're extending or converting a building with an existing system",
        "You need the right system type for a specific room",
      ],
      whenNeeded: "Required for buildings with a high fire hazard class or heavy fire load — warehouses, industrial halls, parking structures and some retail buildings.",
      whatIncludes: [
        "Selecting the right system type — water, gas or foam",
        "Hydraulic sizing of the sprinkler network",
        "Layout of tanks, pump stations and pipework",
        "Technical documentation for installation under EN 12845",
      ],
      process: [
        "You send us information about the building and its fire hazard class",
        "We determine the appropriate system type",
        "We prepare the hydraulic calculations and drawings",
        "We hand over documentation ready for installation",
      ],
      infoNeeded: [
        "Architectural and process layout",
        "Fire hazard class, if known",
        "Available water supply on site",
      ],
    },
    faqs: [
      {
        bg: {
          q: "Какъв тип пожарогасителна инсталация е подходящ за моя обект?",
          a: "Зависи от предназначението на обекта, вида на помещенията и класа на пожарна опасност. Подходящият тип — воден (спринклерен), газов или пенен — определяме след преглед на информацията за конкретния обект.",
        },
        en: {
          q: "Which type of suppression system is right for my building?",
          a: "It depends on the building's use, the type of rooms and the fire hazard class. We determine the right type — water (sprinkler), gas or foam — after reviewing the information for your specific building.",
        },
      },
      {
        bg: {
          q: "Каква информация е нужна, за да получа оферта?",
          a: "Архитектурен и технологичен план, предназначение на помещенията и данни за водоснабдяването на обекта. Ако част от информацията липсва, опишете обекта в запитването и ще уточним как да продължим.",
        },
        en: {
          q: "What information do you need to prepare a quote?",
          a: "The architectural and process layout, the use of each room and details of the site's water supply. If some of this is missing, describe the building in your inquiry and we'll agree on how to proceed.",
        },
      },
    ],
  },
  {
    cover: true,
    slug: "pozharno-dosie",
    pillar: "documentation",
    standard: "Наредба № 8121з-647",
    bg: {
      title: "Пожарно досие и вътрешни правила",
      short: "Пожарно досие, вътрешни правила, заповеди и инструкции за действащи обекти — като една обща услуга.",
      body: "Изготвяме пожарното досие на вашия обект заедно с вътрешните правила за пожарна безопасност — като една обща услуга, съгласно Наредба № 8121з-647. Включваме заповедите, инструкциите и документацията, доказваща изпълнението на противопожарните мерки. Досието се съхранява на обекта за целите на проверка от контролните органи. Отговорността за него е на собственика или управителя на обекта — ние поемаме подготовката и текущата му актуализация вместо вас.",
      situations: [
        "Отваряте нов обект — магазин, офис, заведение, хотел или производство",
        "Обектът работи, но няма подредено досие или вътрешни правила",
        "Сменили сте дейността, управителя или разпределението на обекта",
        "Предстои ви проверка от органите по пожарна безопасност",
      ],
      whenNeeded: "Необходимо е за всеки действащ обект — хотел, магазин, офис, производство — независимо дали е нов, или вече работи от години без организирана документация.",
      priceFactors: [
        "Видът на обекта и дейността в него",
        "Площта, броят на етажите и на работещите",
        "Какви документи вече имате и дали са актуални",
        "Дали в обекта има пожароизвестяване, пожарогасене или други системи",
        "Дали ви трябват и схеми за евакуация",
      ],
      whatIncludes: [
        "Вътрешни правила за пожарна безопасност",
        "Заповеди за отговорни лица и реда при пожар",
        "Инструкции за персонала",
        "Пълния комплект документи, изисквани при проверка",
      ],
      process: [
        "Изпращате налична документация за обекта, ако има",
        "Правим оглед или интервю за организацията на обекта",
        "Изготвяме липсващите документи",
        "Предаваме готовото досие, подредено за проверка",
      ],
      infoNeeded: [
        "Вид и предназначение на обекта",
        "Брой персонал и работен режим",
        "Налична документация, ако съществува",
      ],
    },
    en: {
      title: "Fire Safety File & Internal Rules",
      short: "Fire safety file, internal rules, orders and instructions for operating facilities — as one service.",
      body: "We prepare your building's fire safety file together with its internal fire safety rules — as one combined service, under Regulation № 8121з-647. It covers the orders, instructions and documentation proving that fire safety measures are in place. The file is kept on site for inspection by the authorities. Responsibility for it rests with the owner or manager of the facility — we handle its preparation and ongoing upkeep on your behalf.",
      situations: [
        "You're opening a new facility — a shop, office, restaurant, hotel or production site",
        "The facility is operating but has no organized file or internal rules",
        "You've changed the activity, the manager or the layout of the facility",
        "You have an inspection by the fire safety authorities coming up",
      ],
      whenNeeded: "Required for every operating facility — hotel, shop, office, production site — whether it's brand new or has been running for years without organized documentation.",
      priceFactors: [
        "The type of facility and its activity",
        "The area, number of floors and number of staff",
        "Which documents you already have and whether they are current",
        "Whether the facility has fire alarm, extinguishing or other systems",
        "Whether you also need evacuation plans",
      ],
      whatIncludes: [
        "Internal fire safety rules",
        "Orders naming responsible persons and the fire procedure",
        "Staff instructions",
        "The full set of documents required during an inspection",
      ],
      process: [
        "You send us any existing documentation for the building",
        "We review the site's organization on site or by interview",
        "We prepare the missing documents",
        "We hand over the finished file, organized for inspection",
      ],
      infoNeeded: [
        "Type and use of the building",
        "Staff count and working schedule",
        "Existing documentation, if any",
      ],
    },
    faqs: [
      {
        bg: {
          q: "Кой носи отговорност за пожарното досие на обекта?",
          a: "Собственикът или управителят на обекта — досието се съхранява на място и трябва да е достъпно и актуално по всяко време за проверка от контролните органи.",
        },
        en: {
          q: "Who is responsible for a building's fire safety file?",
          a: "The owner or manager of the facility. The file is kept on site and must be accessible and up to date at all times for inspection by the authorities.",
        },
      },
      {
        bg: {
          q: "Вътрешните правила отделна услуга ли са?",
          a: "Не. Изготвяме вътрешните правила за пожарна безопасност заедно с пожарното досие — като една обща услуга.",
        },
        en: {
          q: "Are the internal rules a separate service?",
          a: "No. We prepare the internal fire safety rules together with the fire safety file — as one combined service.",
        },
      },
      {
        bg: {
          q: "Имам досие, но е старо. Може ли да го актуализирате?",
          a: "Да. Изпратете наличните документи — ще прегледаме какво трябва да се допълни или актуализира.",
        },
        en: {
          q: "I have a file, but it's outdated. Can you update it?",
          a: "Yes. Send us the existing documents and we'll review what needs to be added or updated.",
        },
      },
      {
        bg: {
          q: "Отварям нов обект. Кога да се свържа с вас?",
          a: "Колкото по-рано, толкова по-добре — още когато знаете вида на обекта и дейността. Така навреме ще изясним кои документи и мерки са нужни за вашия обект.",
        },
        en: {
          q: "I'm opening a new facility. When should I contact you?",
          a: "The earlier, the better — as soon as you know the type of facility and activity. That way we can clarify in good time which documents and measures your facility needs.",
        },
      },
    ],
  },
  {
    cover: true,
    slug: "odit-i-pregled",
    pillar: "review",
    standard: "Наредба № 8121з-647",
    bg: {
      title: "Преглед и оценка на обект по пожарна безопасност",
      short: "Независим преглед на обекта и готовност за инспекция — при поискване, не на абонамент.",
      body: "Извършваме независим преглед на съществуващи пожарни инсталации и организацията на обекта — хотели, магазини, офиси и производствени обекти — за да сте сигурни, че сте готови за проверка от контролните органи по всяко време. Прегледът е еднократна услуга при поискване и не изисква абонамент или постоянно присъствие на обекта.",
      whenNeeded: "Подходящо е, когато поемате управлението на нов обект, при съмнение за пропуски, или просто искате независима проверка преди очаквана проверка от органите.",
      whatIncludes: [
        "Оглед на място на инсталациите и организацията",
        "Списък с констатирани несъответствия",
        "Приоритизирани препоръки за отстраняване",
        "Кратък писмен доклад",
      ],
      process: [
        "Уговаряме оглед на обекта",
        "Проверяваме инсталациите, изходите и наличната документация",
        "Изготвяме доклад с констатации",
        "Обсъждаме с вас приоритетите за отстраняване",
      ],
      infoNeeded: [
        "Адрес и достъп до обекта",
        "Налична документация, ако има",
        "Предпочитана дата за оглед",
      ],
    },
    en: {
      title: "Fire Safety Review & Assessment of Existing Facilities",
      short: "An independent review of your facility and inspection-readiness — on demand, not a subscription.",
      body: "We carry out an independent review of existing fire safety installations and site organization — hotels, retail, offices and industrial facilities — so you're always ready for an official inspection. It's a one-off, on-demand service, not a subscription or a recurring site presence.",
      whenNeeded: "Useful when you take over managing a new facility, if you suspect gaps, or simply want an independent check before an expected inspection.",
      whatIncludes: [
        "On-site review of installations and organization",
        "A list of identified non-conformities",
        "Prioritized recommendations for fixing them",
        "A short written report",
      ],
      process: [
        "We schedule a site visit",
        "We check installations, exits and existing documentation",
        "We prepare a findings report",
        "We discuss priorities for fixing issues with you",
      ],
      infoNeeded: [
        "Address and access to the site",
        "Existing documentation, if any",
        "Preferred date for the visit",
      ],
    },
    faqs: [
      {
        bg: {"q":"Какво включва прегледът на обект по пожарна безопасност?","a":"Оглед на място на инсталациите, изходите и наличната документация, списък с констатираните несъответствия, приоритизирани препоръки за отстраняването им и кратък писмен доклад."},
        en: {"q":"What does a fire safety review of a site include?","a":"An on-site review of the installations, exits and available documents, a list of the non-conformities found, prioritised recommendations for fixing them and a short written report."},
      },
      {
        bg: {"q":"Кога е добре да поръчам преглед?","a":"Когато поемате управлението на нов обект, когато подозирате пропуски, или преди очаквана проверка от контролните органи — за да имате време да отстраните несъответствията."},
        en: {"q":"When should I order a review?","a":"When you take over a new site, when you suspect gaps, or ahead of an expected inspection by the authorities — so there is time to fix the non-conformities."},
      },
      {
        bg: {"q":"Трябва ли абонамент за прегледа?","a":"Не. Прегледът е еднократна услуга при поискване и не изисква абонамент или постоянно присъствие на обекта."},
        en: {"q":"Do I need a subscription for the review?","a":"No. The review is a one-off service on request and needs no subscription or permanent presence on site."},
      },
    ],
  },
  {
    slug: "vsodt",
    cover: true,
    pillar: "design",
    standard: "EN 12101",
    bg: {
      title: "ВСОДТ — вентилационни системи за отделяне на дим и топлина",
      short: "Проектиране на системи за контрол на дима при пожар за безопасна евакуация.",
      body: "Проектираме вентилационни системи за отделяне на дим и топлина (ВСОДТ), известни също като противодимна вентилация, които осигуряват видимост и безопасни пътища за евакуация при пожар — техническо решение и документация съгласно EN 12101.",
      whenNeeded: "Необходима е в сгради с големи обеми, атриуми, подземни паркинги или дълги евакуационни коридори, където естествената вентилация не е достатъчна.",
      whatIncludes: [
        "Изчисление на необходимия дебит на дим и топлина",
        "Избор на вентилатори, клапи и управляваща система",
        "Схема на въздуховодите и точките на изхвърляне",
        "Техническа документация по EN 12101",
      ],
      process: [
        "Изпращате архитектурния план и разрезите на обекта",
        "Определяме сценариите на пожар за оразмеряване",
        "Изготвяме изчисленията и проекта",
        "Предаваме готова документация за изпълнение",
      ],
      infoNeeded: [
        "Архитектурен план и разрези",
        "Предназначение на пространствата",
        "Данни за конструкцията — тавани, атриуми",
      ],
    },
    en: {
      title: "Smoke & Heat Extraction Ventilation",
      short: "Design of smoke control systems for safe evacuation during a fire.",
      body: "We design smoke and heat extraction ventilation systems that maintain visibility and safe evacuation routes during a fire — technical solution and documentation under EN 12101.",
      whenNeeded: "Required in buildings with large volumes, atriums, underground parking or long evacuation corridors, where natural ventilation isn't enough.",
      whatIncludes: [
        "Calculating the required smoke and heat extraction rate",
        "Selecting fans, dampers and the control system",
        "Ductwork layout and discharge points",
        "Technical documentation under EN 12101",
      ],
      process: [
        "You send us the architectural plan and sections of the building",
        "We determine the fire scenarios used for sizing",
        "We prepare the calculations and design",
        "We hand over documentation ready for installation",
      ],
      infoNeeded: [
        "Architectural plan and sections",
        "Intended use of the spaces",
        "Structural details — ceilings, atriums",
      ],
    },
    faqs: [
      {
        bg: {"q":"Какво е ВСОДТ?","a":"ВСОДТ са вентилационни системи за отделяне на дим и топлина, известни още като противодимна вентилация. При пожар те отвеждат дима, за да се запази видимостта и пътищата за евакуация да останат безопасни."},
        en: {"q":"What is a smoke and heat exhaust ventilation system (SHEVS)?","a":"A SHEVS removes smoke and heat during a fire — also called smoke control ventilation — so that visibility is kept and the escape routes stay safe."},
      },
      {
        bg: {"q":"В кои сгради е нужна ВСОДТ?","a":"В сгради с големи обеми, атриуми, подземни паркинги или дълги евакуационни коридори, където естествената вентилация не е достатъчна."},
        en: {"q":"Which buildings need a SHEVS?","a":"Buildings with large volumes, atriums, underground car parks or long escape corridors, where natural ventilation is not enough."},
      },
      {
        bg: {"q":"Какво ви трябва, за да проектирате ВСОДТ?","a":"Архитектурен план и разрези на обекта, предназначението на пространствата и данни за конструкцията — тавани, атриуми. Проектът включва изчисления, избор на вентилатори, клапи и управление и документация по EN 12101."},
        en: {"q":"What do you need to design a SHEVS?","a":"The architectural plan and sections, the use of each space and data about the structure — ceilings, atriums. The design covers calculations, the choice of fans, dampers and controls, and documentation to EN 12101."},
      },
    ],
  },
  {
    slug: "evakuatsionno-osvetlenie",
    cover: true,
    pillar: "design",
    standard: "EN 1838",
    bg: {
      title: "Евакуационно осветление",
      short: "Проектиране на аварийно осветление и указателни знаци за безопасна евакуация.",
      body: "Проектираме системи за евакуационно и аварийно осветление, съобразени с плана за евакуация на обекта и изискванията за видимост на изходите, съгласно EN 1838.",
      whenNeeded: "Необходимо е във всяка сграда с обществен достъп или работни места, където основното осветление може да прекъсне при авария.",
      whatIncludes: [
        "Разположение на евакуационни и аварийни осветителни тела",
        "Изчисление на нивата на осветеност по евакуационните пътища",
        "Указателни знаци за изходите",
        "Техническа документация по EN 1838",
      ],
      process: [
        "Изпращате архитектурния план на обекта",
        "Определяме евакуационните пътища и точките за осветление",
        "Изготвяме проекта",
        "Предаваме готова документация за изпълнение",
      ],
      infoNeeded: [
        "Архитектурен план",
        "План за евакуация, ако вече съществува",
      ],
    },
    en: {
      title: "Emergency Evacuation Lighting",
      short: "Design of emergency lighting and exit signage for safe evacuation.",
      body: "We design emergency and evacuation lighting systems aligned with the building's evacuation plan and exit visibility requirements, under EN 1838.",
      whenNeeded: "Required in any building with public access or workplaces where the main lighting could fail in an emergency.",
      whatIncludes: [
        "Placement of evacuation and emergency light fittings",
        "Illuminance calculations along evacuation routes",
        "Exit signage",
        "Technical documentation under EN 1838",
      ],
      process: [
        "You send us the building's architectural plan",
        "We determine evacuation routes and lighting points",
        "We prepare the design",
        "We hand over documentation ready for installation",
      ],
      infoNeeded: [
        "Architectural plan",
        "Existing evacuation plan, if any",
      ],
    },
    faqs: [
      {
        bg: {"q":"Къде е задължително евакуационното осветление?","a":"Във всяка сграда с обществен достъп или работни места, където основното осветление може да прекъсне при авария — то осветява пътищата и изходите за евакуация."},
        en: {"q":"Where is emergency escape lighting required?","a":"In every building with public access or workplaces where the main lighting could fail in an emergency — it lights the escape routes and exits."},
      },
      {
        bg: {"q":"Какво съдържа проектът за евакуационно осветление?","a":"Разположение на евакуационните и аварийните осветителни тела, изчисление на нивата на осветеност по евакуационните пътища, указателни знаци за изходите и техническа документация по EN 1838."},
        en: {"q":"What does an emergency lighting design contain?","a":"The layout of escape and emergency luminaires, a calculation of illuminance along the escape routes, exit signs and technical documentation to EN 1838."},
      },
      {
        bg: {"q":"Какво да изпратя за оферта?","a":"Архитектурния план на обекта и плана за евакуация, ако вече съществува."},
        en: {"q":"What should I send for a quote?","a":"The architectural plan of the site and the evacuation plan, if one already exists."},
      },
    ],
  },
  {
    slug: "evakuatsionni-shemi",
    cover: true,
    pillar: "evacuation",
    standard: "Наредба № 8121з-647",
    image: {
      src: "/blog/evakuatsionna-shema-primer.jpg",
      width: 2000,
      height: 1414,
      bg: {
        alt: "Пример за схема за евакуация с етажно разпределение, ситуационен план със сборен пункт, легенда и действия при пожар на български и английски",
        caption: "Пример за схема за евакуация (анонимизиран обект): етажно разпределение, ситуационен план със сборен пункт, легенда и действия при пожар на български и английски.",
      },
      en: {
        alt: "Example of an evacuation scheme with a floor layout, a site plan with an assembly point, a legend and the actions in case of fire in Bulgarian and English",
        caption: "Example of an evacuation scheme (anonymised facility): floor layout, site plan with an assembly point, a legend and the actions in case of fire in Bulgarian and English.",
      },
    },
    bg: {
      title: "Схеми и планове за евакуация — изработка",
      short: "Изработка на схеми и планове за евакуация по реалния план на вашия обект — по Наредба № 8121з-647, готови за печат и поставяне.",
      situations: [
        "Отваряте нов обект — магазин, офис, заведение, хотел или склад",
        "Правите ремонт или преустройство и разпределението се променя",
        "Наличните схеми са стари, нечетливи или не отговарят на обекта",
        "Предстои ви проверка и искате схемите да са наред",
      ],
      body: "Изготвяме индивидуални схеми (планове) за евакуация за вашия обект — ясно обозначени пътища и изходи, поставени на подходящи места съгласно нормативните изисквания и спецификата на сградата. Схемата за евакуация е графичната част на плана за евакуация по Наредба № 8121з-647 — изготвяме нея. В практиката двете понятия често се ползват като синоними.",
      whenNeeded: "За хотели, детски и здравни заведения, училища и зали се изискват независимо от броя на хората. За магазини и ресторанти — когато в обекта има над 50 души едновременно. За офиси, производства и складове — когато има поне едно помещение за над 50 души. Може да ги поръчате самостоятелно, без пълен проект.",
      requirements: {
        title: "Какво трябва да съдържа евакуационната схема",
        intro: "Основните изисквания по Наредба № 8121з-647:",
        head: ["Елемент", "Изискване"],
        rows: [
          ["Формат", "не по-малък от A3 (A4 само на вратата на стая за настаняване)"],
          ["Съдържание", "помещения, врати, пътища и изходи, противопожарно оборудване, сборен пункт, легенда"],
          ["Ориентация", "знак „Мястото, където се намирате“ според точката на поставяне"],
          ["Височина на поставяне", "от 1,4 до 2 м до най-високата част на схемата"],
          ["Език", "и на английски, когато в сградата пребивават чужденци, например в хотел"],
        ],
        note: "Евакуационна схема, схема за евакуация и евакуационен план в практиката често се използват като синоними.",
      },
      priceFactors: [
        "Броят на етажите и на различните схеми",
        "Площта и сложността на разпределението",
        "Дали имате чертеж на обекта и в какъв вид е той",
        "Дали схемите трябва да са и на английски",
      ],
      whatIncludes: [
        "Индивидуална схема на евакуация за всеки етаж/помещение",
        "Ясно означени пътища, изходи и събирателни пунктове",
        "Табла, готови за отпечатване и монтаж",
        "Съответствие с нормативните изисквания за формат и съдържание",
      ],
      process: [
        "Изпращате архитектурния план на обекта",
        "Определяме евакуационните пътища и изходи",
        "Изготвяме схемите",
        "Предаваме готовите за печат и монтаж файлове",
      ],
      infoNeeded: [
        "Архитектурен план на обекта",
        "Брой етажи и предназначение на помещенията",
        "Ако нямате чертеж — опишете обекта в запитването и ще уточним как да продължим",
      ],
    },
    en: {
      title: "Evacuation Plans",
      short: "Evacuation plans for your building — ready to print and put up.",
      situations: [
        "You're opening a new facility — a shop, office, restaurant, hotel or warehouse",
        "You're renovating or converting and the layout is changing",
        "Your existing plans are outdated, illegible or don't match the building",
        "You have an inspection coming up and want the plans in order",
      ],
      body: "We create individual evacuation plans for your building — clearly marked routes and exits, placed according to regulatory requirements and the specifics of the building. The evacuation scheme is the graphic part of the evacuation plan under Regulation № 8121з-647 — that is what we prepare.",
      whenNeeded: "Hotels, childcare and healthcare facilities, schools and halls need them regardless of the number of people. Shops and restaurants need them when over 50 people are present at once. Offices, production sites and warehouses need them when at least one room holds over 50 people. You can order them on their own, without a full design project.",
      priceFactors: [
        "The number of floors and of different plans",
        "The area and complexity of the layout",
        "Whether you have a drawing of the building, and in what form",
        "Whether the plans are also needed in English",
      ],
      whatIncludes: [
        "An individual evacuation plan for each floor/room",
        "Clearly marked routes, exits and assembly points",
        "Print-ready boards for wall mounting",
        "Compliance with regulatory format and content requirements",
      ],
      process: [
        "You send us the building's architectural plan",
        "We determine evacuation routes and exits",
        "We prepare the plans",
        "We hand over print- and installation-ready files",
      ],
      infoNeeded: [
        "Architectural plan of the building",
        "Number of floors and use of each room",
        "No drawing? Describe the building in your inquiry and we'll agree on how to proceed",
      ],
    },
    faqs: [
      {
        bg: {
          q: "Схема или план за евакуация — има ли разлика?",
          a: "Да. По Наредба № 8121з-647 планът за евакуация включва текстова и графична част, а схемата за евакуация е графичната му част. Ние изготвяме схемите — ясно обозначени пътища, изходи и събирателни пунктове за вашия обект. В практиката двете понятия често се ползват като синоними, затова ни търсят и по двата начина.",
        },
        en: {
          q: "Is there a difference between an evacuation \"scheme\" and an evacuation \"plan\"?",
          a: "Yes. Under Regulation № 8121з-647 the evacuation plan consists of a text part and a graphic part, and the evacuation scheme is its graphic part. We prepare the schemes — clearly marked routes, exits and assembly points for your building. In everyday use the two terms are often treated as synonyms, so people search for us both ways.",
        },
      },
      {
        bg: {
          q: "Какво ми трябва, за да поискам оферта?",
          a: "Най-удобно е да изпратите архитектурен план на обекта и да посочите броя етажи и предназначението на помещенията. Ако нямате план, опишете обекта в запитването и ще уточним как да продължим.",
        },
        en: {
          q: "What do I need to request a quote?",
          a: "Ideally, send us the architectural plan of the building and tell us the number of floors and the use of each room. If you don't have a plan, describe the building in your inquiry and we'll agree on how to proceed.",
        },
      },
      {
        bg: {
          q: "В какъв вид получавам схемите?",
          a: "Предаваме готови за печат файлове на схемите, които се поставят на подходящите места в обекта.",
        },
        en: {
          q: "In what form do I receive the plans?",
          a: "We hand over print-ready files of the plans, to be put up in the appropriate places in the building.",
        },
      },
    ],
  },
  {
    cover: true,
    slug: "konsultatsii-po-pozharna-bezopasnost",
    pillar: "consulting",
    standard: "Нормативно съответствие",
    bg: {
      title: "Пожарна безопасност — консултации и съдействие за обекти",
      short: "Помагаме да изясните какви мерки и документи за пожарна безопасност са нужни за вашия обект.",
      body: "Отваряте магазин, офис, заведение или друг обект? Помагаме да изясните необходимите мерки и документи за пожарна безопасност. Консултираме и по конкретни казуси — нови обекти, преустройства, промяна на предназначение на съществуваща сграда или предварителна оценка преди инвестиция. Анализираме приложимите нормативни изисквания за вашия случай и предлагаме практическо решение, преди да сте вложили средства в грешна посока.",
      situations: [
        "Отваряте нов обект и не знаете откъде да започнете",
        "Наемате или купувате помещение и искате да знаете какво ще е нужно",
        "Променяте предназначението или правите преустройство",
        "Предстои ви проверка или сте получили предписание",
        "Имате конкретен въпрос и искате компетентен отговор",
      ],
      whenNeeded: "Когато все още не сте сигурни какво точно се изисква — нов обект, преустройство, смяна на предназначение, или просто въпрос, на който искате бърз и компетентен отговор.",
      whatIncludes: [
        "Анализ на конкретния казус спрямо приложимите наредби",
        "Писмено становище или устна консултация, според нуждата",
        "Препоръка за следващи стъпки",
        "При нужда — насочване към точната последваща услуга",
      ],
      process: [
        "Описвате казуса и изпращате наличната информация",
        "Преглеждаме приложимите нормативни изисквания",
        "Обсъждаме възможните решения",
        "Получавате конкретна препоръка",
      ],
      infoNeeded: [
        "Кратко описание на казуса",
        "Налична документация за обекта, ако има",
      ],
    },
    en: {
      title: "Fire Safety Consulting & Support for Facilities",
      short: "We help you clarify which fire safety measures and documents your facility needs.",
      body: "Opening a shop, office, restaurant or another facility? We help you clarify the fire safety measures and documents you need. We also consult on specific cases — new buildings, renovations, change of use for an existing building, or a preliminary assessment before an investment decision. We analyze the applicable regulatory requirements for your situation and propose a practical solution before you've committed resources in the wrong direction.",
      situations: [
        "You're opening a new facility and don't know where to start",
        "You're renting or buying premises and want to know what will be required",
        "You're changing the use of a building or converting it",
        "You have an inspection coming up or have received an instruction to fix something",
        "You have a specific question and want a competent answer",
      ],
      whenNeeded: "When you're not yet sure what's required — a new building, a renovation, a change of use, or simply a question you want a fast, competent answer to.",
      whatIncludes: [
        "Analysis of the specific case against applicable regulations",
        "A written opinion or verbal consultation, as needed",
        "A recommendation for next steps",
        "Pointing you to the right follow-up service, if needed",
      ],
      process: [
        "You describe the case and send us the available information",
        "We review the applicable regulatory requirements",
        "We discuss the possible solutions",
        "You receive a concrete recommendation",
      ],
      infoNeeded: [
        "A short description of the case",
        "Existing documentation for the building, if any",
      ],
    },
    faqs: [
      {
        bg: {
          q: "Кога има смисъл да поискам консултация, вместо направо проект?",
          a: "Когато все още не сте сигурни какво точно е приложимо за вашия обект — например при промяна на предназначението, преустройство или в самото начало на инвестиционен процес. Консултацията изяснява картината, преди да поръчате пълен проект.",
        },
        en: {
          q: "When does it make sense to request a consultation instead of going straight to a design project?",
          a: "When you're not yet sure what applies to your building — for example with a change of use, a renovation, or at the very start of an investment process. A consultation clarifies the picture before you commission a full design project.",
        },
      },
      {
        bg: {
          q: "Не знам какво ми трябва. С какво да започна?",
          a: "Изпратете запитване с избор „Не знам какво ми трябва“ или ни се обадете. Опишете обекта и дейността — ще ви помогнем да изясните необходимите мерки и документи.",
        },
        en: {
          q: "I don't know what I need. Where do I start?",
          a: "Send an inquiry and choose \"I don't know what I need\", or give us a call. Describe the facility and the activity — we'll help you clarify the measures and documents required.",
        },
      },
    ],
  },
  {
    cover: true,
    slug: "pregled-na-proekti",
    pillar: "review",
    standard: "Наредба № Iз-1971",
    bg: {
      title: "Преглед и контрол на проекти",
      short: "Независим преглед на проект по пожарна безопасност преди съгласуване или строителство.",
      body: "Проверяваме архитектурен или инженерен проект от гледна точка на пожарната безопасност — преди реализация, съгласуване или строителство. Целта е проблемите да бъдат открити навреме, а не след като вече са довели до забавяне, преработка или допълнителни разходи. Преглеждаме евакуационни пътища и изходи, пожарни сектори, огнеустойчивост на конструкцията, димоотвеждане, пожароизвестяване и пожарогасителни системи, достъп за пожарни автомобили, както и съответствието между архитектурната и инженерните части на проекта.",
      whenNeeded: "Най-полезно е преди подаване на проекта за съгласуване, но правим преглед и на вече завършени проекти, или по време на строителството при промяна.",
      whatIncludes: [
        "Писмен доклад с констатирани несъответствия и рискове",
        "Проверка на евакуационни пътища, сектори, огнеустойчивост и инсталации",
        "Препоръки за корекция преди съгласуване или строителство",
        "При нужда — координация директно с проектантския екип",
      ],
      process: [
        "Изпращате проекта — идеен, технически или работен",
        "Преглеждаме всички засегнати части",
        "Изготвяме доклад с констатации",
        "Обсъждаме корекциите с вас или с проектантите",
      ],
      infoNeeded: [
        "Пълния комплект чертежи на проекта",
        "Предназначение и капацитет на обекта",
        "Етап на проекта — идеен, технически или работен",
      ],
    },
    en: {
      title: "Project Review & Control",
      short: "Independent fire safety review of a project before approval or construction.",
      body: "We review an architectural or engineering project from a fire safety perspective — before it's built, approved, or put out to tender. The goal is to catch problems early, before they turn into delays, rework, or extra cost. We check evacuation routes and exits, fire compartments, structural fire resistance, smoke extraction, fire detection and suppression systems, access for fire engines, and the consistency between the architectural and engineering parts of the project.",
      whenNeeded: "Most useful before submitting the project for approval, but we also review already-completed projects, or during construction when something changes.",
      whatIncludes: [
        "A written report of identified issues and risks",
        "Checking evacuation routes, compartments, fire resistance and installations",
        "Recommendations to fix issues before approval or construction",
        "Direct coordination with the design team, if needed",
      ],
      process: [
        "You send us the project — concept, technical or working stage",
        "We review all affected parts",
        "We prepare a findings report",
        "We discuss corrections with you or the design team",
      ],
      infoNeeded: [
        "The full set of project drawings",
        "Intended use and capacity of the building",
        "Project stage — concept, technical or working",
      ],
    },
    faqs: [
      {
        bg: {
          q: "На кой етап е най-добре да поискате преглед на проекта?",
          a: "Колкото по-рано, толкова по-евтино е да се коригира проблем. Най-добре е още на етап идеен или технически проект, преди подаване за съгласуване — но правим преглед и на вече готови проекти при нужда.",
        },
        en: {
          q: "At what stage is it best to request a project review?",
          a: "The earlier, the cheaper it is to fix an issue — ideally at concept or technical design stage, before submission for approval. But we also review already-completed projects when needed.",
        },
      },
    ],
  },
  {
    slug: "ognezashtita",
    cover: true,
    pillar: "consulting",
    standard: "Наредба Iз-1971",
    bg: {
      title: "Огнезащита на конструкции",
      short: "Избор и доставка на сертифицирани огнезащитни системи, вкл. огнезащитно боядисване.",
      body: "Консултираме и доставяме сертифицирани огнезащитни продукти за третиране на носещи конструкции — стоманени, дървени и други — включително огнезащитни бои и покрития (огнезащитно боядисване) — за постигане на изискуемия клас на огнеустойчивост съгласно Наредба Iз-1971. Помагаме при избора на подходящата система според конкретния казус.",
      whenNeeded: "Когато конструкцията на обекта — стоманена или дървена — трябва да отговори на конкретен клас на огнеустойчивост, определен от част „Пожарна безопасност“.",
      whatIncludes: [
        "Определяне на необходимия клас на огнеустойчивост",
        "Препоръка за подходяща сертифицирана система",
        "Доставка на продукта до обекта",
        "Техническа спецификация за изпълнение",
      ],
      process: [
        "Изпращате данни за конструкцията и изисквания клас",
        "Препоръчваме подходящата система",
        "Доставяме продукта",
        "Предоставяме техническа спецификация за изпълнението",
      ],
      infoNeeded: [
        "Тип и размери на конструкцията",
        "Изискван клас на огнеустойчивост, ако е известен",
      ],
    },
    en: {
      title: "Structural Fireproofing",
      short: "Selecting and supplying certified fireproofing systems.",
      body: "We advise on and supply certified fireproofing products for load-bearing structures — steel, timber and others — to achieve the required fire-resistance rating under applicable regulations. We help select the right system for your specific case.",
      whenNeeded: "When the building's structure — steel or timber — needs to meet a specific fire-resistance rating set by the Fire Safety section.",
      whatIncludes: [
        "Determining the required fire-resistance rating",
        "Recommending the right certified system",
        "Delivering the product to the site",
        "Technical specification for installation",
      ],
      process: [
        "You send us the structural data and required rating",
        "We recommend the right system",
        "We deliver the product",
        "We provide a technical specification for installation",
      ],
      infoNeeded: [
        "Type and dimensions of the structure",
        "Required fire-resistance rating, if known",
      ],
    },
    faqs: [
      {
        bg: {"q":"Кога конструкцията трябва да има огнезащита?","a":"Когато стоманената, дървената или друга носеща конструкция трябва да отговори на клас на огнеустойчивост, определен в част „Пожарна безопасност“ на проекта."},
        en: {"q":"When does a structure need fire protection?","a":"When the steel, timber or other load-bearing structure has to meet a fire resistance class set in the fire safety part of the design."},
      },
      {
        bg: {"q":"Включва ли услугата огнезащитно боядисване?","a":"Да — помагаме за избора на сертифицирана система, включително огнезащитни бои и покрития, доставяме продукта до обекта и даваме техническа спецификация за изпълнението."},
        en: {"q":"Does the service include intumescent painting?","a":"Yes — we help choose a certified system, including fire-protective paints and coatings, deliver the product to site and provide a technical specification for application."},
      },
      {
        bg: {"q":"Какви данни са нужни?","a":"Типът и размерите на конструкцията и изискваният клас на огнеустойчивост, ако е известен."},
        en: {"q":"What information is needed?","a":"The type and dimensions of the structure and the required fire resistance class, if known."},
      },
    ],
  },
  {
    slug: "pasivna-pozharozashtita",
    cover: true,
    pillar: "consulting",
    standard: "EN 1366",
    bg: {
      title: "Пасивна пожарозащита",
      short: "Технически решения и доставка на сертифицирани системи — до EI 240.",
      body: "Решаваме конкретни казуси по пасивна пожарозащита (firestop) на тръбни и кабелни преминавания през пожарозащитни стени и подове — консултираме за правилното техническо решение и доставяме сертифицирани системи до клас EI 240 съгласно EN 1366. Партньори сме на Red Birch — ексклузивен представител за България на британския производител Protecta — и предлагаме техните продукти директно, без посредник.",
      whenNeeded: "При всяко тръбно или кабелно преминаване през пожарозащитна стена или под — най-често пропускан детайл, който често се открива именно при проверка или одит.",
      whatIncludes: [
        "Оглед и класификация на преминаванията",
        "Препоръка за конкретната сертифицирана Protecta система",
        "Доставка на материалите",
        "Техническа спецификация и монтажни указания за изпълнителя",
      ],
      process: [
        "Изпращате снимки или чертежи на преминаванията",
        "Определяме нужния клас (до EI 240) и подходящата система",
        "Доставяме сертифицираните материали",
        "Предоставяме монтажни указания на изпълнителя",
      ],
      infoNeeded: [
        "Снимки или описание на преминаванията",
        "Тип на стената/пода — бетон, гипсокартон и др.",
        "Изискван клас на огнеустойчивост, ако е известен",
      ],
    },
    en: {
      title: "Passive Fire Protection",
      short: "Technical case-solving and supply of certified systems — up to EI 240.",
      body: "We solve specific passive fire protection cases for pipe and cable penetrations through fire-rated walls and floors — advising on the right technical solution and supplying certified systems up to EI 240 under EN 1366. We partner with Red Birch — the exclusive representative for UK manufacturer Protecta in Bulgaria — and offer their products directly, with no middleman.",
      whenNeeded: "For any pipe or cable penetration through a fire-rated wall or floor — the most commonly missed detail, often discovered only during an inspection or audit.",
      whatIncludes: [
        "Inspection and classification of the penetrations",
        "Recommending the specific certified Protecta system",
        "Delivering the materials",
        "Technical specification and installation guidance for the contractor",
      ],
      process: [
        "You send us photos or drawings of the penetrations",
        "We determine the required rating (up to EI 240) and the right system",
        "We deliver the certified materials",
        "We provide installation guidance for the contractor",
      ],
      infoNeeded: [
        "Photos or a description of the penetrations",
        "Wall/floor type — concrete, drywall, etc.",
        "Required fire-resistance rating, if known",
      ],
    },
    faqs: [
      {
        bg: {
          q: "Работите ли с конкретна марка продукти за пасивна пожарозащита?",
          a: "Да — партнираме си с Red Birch, ексклузивен представител на Protecta (Великобритания) за България, и доставяме директно техните сертифицирани по EN 1366 продукти.",
        },
        en: {
          q: "Do you work with a specific passive fire protection brand?",
          a: "Yes — we partner with Red Birch, the exclusive representative of Protecta (UK) in Bulgaria, and supply their EN 1366-certified products directly.",
        },
      },
    ],
  },
  {
    cover: true,
    slug: "otsenka-na-risk",
    pillar: "consulting",
    standard: "Наредба № 8121з-647",
    bg: {
      title: "Оценка на риска",
      short: "Анализ на пожарния риск (оценка на риска от пожар) и препоръки за минимизирането му.",
      body: "Извършваме оценка на риска от пожар (анализ на пожарния риск) за вашия обект и изготвяме конкретни препоръки за привеждане в съответствие с нормативните изисквания.",
      whenNeeded: "Подходяща е при съмнение за конкретен риск, при промяна в организацията на обекта, или като основа преди изготвяне на пожарно досие.",
      whatIncludes: [
        "Оглед на обекта и идентифициране на рисковите фактори",
        "Писмен доклад с оценка на риска",
        "Конкретни препоръки за намаляване на риска",
        "Приоритизиране на мерките според спешността",
      ],
      process: [
        "Уговаряме оглед на обекта",
        "Идентифицираме рисковите фактори",
        "Изготвяме писмения доклад",
        "Обсъждаме препоръките с вас",
      ],
      infoNeeded: [
        "Адрес и достъп до обекта",
        "Информация за дейността и персонала",
      ],
    },
    en: {
      title: "Fire Risk Assessment",
      short: "Fire risk analysis and recommendations to minimize it.",
      body: "We carry out fire risk assessments for your building and provide concrete recommendations for achieving regulatory compliance.",
      whenNeeded: "Useful when you suspect a specific risk, when the facility's organization changes, or as a basis before preparing a fire safety file.",
      whatIncludes: [
        "Site visit and identification of risk factors",
        "A written risk assessment report",
        "Concrete recommendations for reducing risk",
        "Prioritizing measures by urgency",
      ],
      process: [
        "We schedule a site visit",
        "We identify the risk factors",
        "We prepare the written report",
        "We discuss the recommendations with you",
      ],
      infoNeeded: [
        "Address and access to the site",
        "Information about the activity and staff",
      ],
    },
    faqs: [
      {
        bg: {"q":"Какво е оценка на риска от пожар?","a":"Анализ на пожарния риск в обекта: оглед, идентифициране на рисковите фактори и писмен доклад с конкретни препоръки за намаляване на риска, подредени по спешност."},
        en: {"q":"What is a fire risk assessment?","a":"An analysis of the fire risk on site: an inspection, identification of the risk factors and a written report with specific recommendations to reduce the risk, ordered by urgency."},
      },
      {
        bg: {"q":"Кога е нужна оценка на риска?","a":"При съмнение за конкретен риск, при промяна в организацията на обекта или като основа преди изготвяне на пожарно досие."},
        en: {"q":"When is a risk assessment needed?","a":"When a specific risk is suspected, when the organisation of the site changes, or as a basis before preparing the fire safety file."},
      },
      {
        bg: {"q":"Какво ви трябва от мен?","a":"Адрес и достъп до обекта и информация за дейността и персонала."},
        en: {"q":"What do you need from me?","a":"The address and access to the site and information about the activity and staff."},
      },
    ],
  },
  {
    cover: true,
    slug: "podarzhka-i-kontrol",
    pillar: "documentation",
    standard: "Наредба № 8121з-647",
    bg: {
      title: "Годишен абонамент за документация и съответствие",
      short: "Актуализация на досието и следене на нормативните промени — без месечни посещения.",
      body: "Предлагаме годишен абонамент (абонаментно обслужване) за поддържане на пожарното досие в актуално състояние и следене на нормативните промени, засягащи вашия обект. Целта е да сте винаги готови за проверка, без да е нужно постоянно физическо присъствие на обекта — комуникираме основно дистанционно и се включваме на място само при реална нужда.",
      whenNeeded: "Подходящо е за собственици, които искат досието и документацията им да остават актуални във времето, без да наемат щатен специалист или да следят промените в наредбите сами.",
      whatIncludes: [
        "Годишен преглед и актуализация на пожарното досие",
        "Проследяване на нормативни промени, засягащи обекта",
        "Дистанционна консултация при въпроси през годината",
        "Оглед на място само при реална нужда",
      ],
      process: [
        "Сключваме годишен договор",
        "Правим начален преглед на наличната документация",
        "Актуализираме досието при промяна в наредбите или обстоятелствата",
        "Оставаме на разположение за въпроси през годината",
      ],
      infoNeeded: [
        "Текущото пожарно досие, ако съществува",
        "Промени в обекта през годината, при актуализация",
      ],
    },
    en: {
      title: "Annual Compliance & Documentation Retainer",
      short: "Keeping your file up to date and tracking regulatory changes — without monthly site visits.",
      body: "We offer an annual retainer to keep your fire safety file up to date and track regulatory changes affecting your building. The goal is to keep you inspection-ready without requiring constant physical presence on site — we work remotely by default and visit only when genuinely needed.",
      whenNeeded: "Suitable for owners who want their file and documentation to stay current over time, without hiring an in-house specialist or tracking regulatory changes themselves.",
      whatIncludes: [
        "Annual review and update of the fire safety file",
        "Tracking regulatory changes affecting the building",
        "Remote consultation for questions throughout the year",
        "A site visit only when genuinely needed",
      ],
      process: [
        "We sign an annual agreement",
        "We do an initial review of existing documentation",
        "We update the file when regulations or circumstances change",
        "We stay available for questions throughout the year",
      ],
      infoNeeded: [
        "The current fire safety file, if one exists",
        "Changes to the building during the year, for updates",
      ],
    },
    faqs: [
      {
        bg: {"q":"Какво включва годишният абонамент?","a":"Годишен преглед и актуализация на пожарното досие, проследяване на нормативните промени, засягащи обекта, дистанционни консултации през годината и оглед на място само при реална нужда."},
        en: {"q":"What does the annual retainer include?","a":"An annual review and update of the fire safety file, tracking of regulatory changes affecting the site, remote advice during the year and an on-site visit only when really needed."},
      },
      {
        bg: {"q":"Ще идвате ли всеки месец на обекта?","a":"Не. Комуникираме основно дистанционно и идваме на място само при реална нужда — целта е досието да е актуално без постоянно присъствие."},
        en: {"q":"Will you visit the site every month?","a":"No. We work mainly remotely and come on site only when really needed — the aim is an up-to-date file without permanent presence."},
      },
      {
        bg: {"q":"За кого е подходящ абонаментът?","a":"За собственици, които искат документацията им да остава актуална във времето, без да наемат щатен специалист и без сами да следят промените в наредбите."},
        en: {"q":"Who is the retainer for?","a":"Owners who want their documentation to stay current over time without hiring a full-time specialist or tracking regulatory changes themselves."},
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesByPillar(pillar: Pillar) {
  return services.filter((s) => s.pillar === pillar);
}

// The five main directions, in the order they're shown on the homepage, in
// the footer and in the inquiry form. Every other service keeps its page.
export const mainServiceSlugs = [
  "evakuatsionni-shemi",
  "pozharno-dosie",
  "pozharoizvestyavane",
  "gasitelni-instalatsii",
  "konsultatsii-po-pozharna-bezopasnost",
] as const;

export type MainServiceSlug = (typeof mainServiceSlugs)[number];

export function getMainServices(): Service[] {
  return mainServiceSlugs.map((slug) => getServiceBySlug(slug)!);
}

export function getOtherServices(): Service[] {
  const main = new Set<string>(mainServiceSlugs);
  return services.filter((s) => !main.has(s.slug));
}
