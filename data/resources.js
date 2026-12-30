/*
  All resources shown on the site live in this list.

  To add one, copy an existing entry, paste it at the end of the list, and change
  the values. Field guide:

  id          unique short name, letters/numbers/dashes only
  name        resource name (shown as-is in every language)
  kind        optional label: library | government | school | university | app | course |
              tutors | creator | ai | media | podcast | community | dictionary
  categories  quick-filter tags, any of: library, government, school, instagram,
              youtube, podcast, app, tutors, courses, practice, news, tv, dictionary
  region      "NL", "BE", "TW", "online", or several joined with + (e.g. "NL+BE")
  variants    "nl" (Netherlands Dutch), "be" (Belgian Dutch / Flemish) or both
  cities      cities with in-person sessions, [] if none
  formats     any of "self" (self-paced), "inperson", "online" (live online class)
  focus       any of "speaking", "listening", "reading", "writing", "grammar", "exam"
  levels      [from, to] using A0 A1 A2 B1 B2 C1 C2
  cost        [min, max] typical euros per month; [0, 0] means free;
              use null for max when the paid price is unknown
  hours       [min, max] typical hours per month the resource expects
  url         main link
  instagram / youtube   optional profile links
  logo        optional image path or URL for the logo (e.g. "assets/logos/abc.png");
              without it the site shows the website's icon, or the name's initials
  review      true = not yet reviewed by Inka; shows a "Not yet reviewed" note
  note        short description { en: "...", zh: "...", nl: "..." } (nl in simple Dutch)
  price       optional price detail { en: "...", zh: "...", nl: "..." }
*/
// Country of each city outside the Netherlands (cities not listed here count as Netherlands).
window.CITY_COUNTRIES = {
  "Antwerpen": "BE", "Gent": "BE", "Brussel": "BE", "Leuven": "BE",
  "Taipei": "TW", "Tainan": "TW"
};

window.RESOURCES = [
  {
    id: "taalhuis",
    name: "Taalhuis (Bibliotheek)",
    kind: "library",
    categories: ["library"],
    region: "NL",
    variants: ["nl"],
    cities: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Groningen", "Leiden"],
    formats: ["inperson"],
    focus: ["speaking", "reading", "writing"],
    levels: ["A0", "B1"],
    cost: [0, 0],
    hours: [2, 16],
    url: "https://www.bibliotheek.nl/",
    note: {
      en: "Most Dutch public libraries run a Taalhuis: a free drop-in desk that matches you with a course, a volunteer language buddy or a study group. Libraries can also lend NT2 textbooks.",
      zh: "荷蘭大多數公立圖書館都設有 Taalhuis（語言之家）：免費諮詢櫃台，幫你媒合課程、志工語伴或讀書會。圖書館也能借到 NT2 荷語教材。",
      nl: "De meeste bibliotheken hebben een Taalhuis. Daar krijg je gratis hulp. Ze zoeken een cursus, een taalmaatje of een groep voor je. Je kunt er ook NT2-boeken lenen."
    },
    price: { en: "Free. Library membership may be needed to borrow books.", zh: "免費。借書可能需要辦圖書證。", nl: "Gratis. Voor boeken lenen heb je soms een pasje van de bibliotheek nodig." }
  },
  {
    id: "taalcafe",
    name: "Taalcafé",
    kind: "community",
    categories: ["library", "practice"],
    region: "NL+BE",
    variants: ["nl", "be"],
    cities: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Antwerpen", "Gent", "Brussel"],
    formats: ["inperson"],
    focus: ["speaking", "listening"],
    levels: ["A1", "B2"],
    cost: [0, 0],
    hours: [2, 8],
    url: "https://rotterdamstyle.com/education/practise-dutch-at-the-taalcafe-in-rotterdam",
    note: {
      en: "Informal conversation tables run by libraries, community centres and city halls. You need some basic Dutch (around A1) to join in. Search \"taalcafé\" plus your city.",
      zh: "由圖書館、社區中心或市政府舉辦的荷語聊天聚會，氣氛輕鬆。需要一點基礎（約 A1）才能加入對話。搜尋「taalcafé + 你的城市」即可找到。",
      nl: "Hier praat je Nederlands met anderen, in een bibliotheek, buurthuis of gemeente. Je moet al een beetje Nederlands kennen (ongeveer A1). Zoek op \"taalcafé\" en je stad."
    },
    price: { en: "Usually free, no booking needed.", zh: "通常免費，不需預約。", nl: "Meestal gratis. Je hoeft niet te reserveren." }
  },
  {
    id: "inburgering-gemeente",
    name: "Inburgering via your gemeente",
    kind: "government",
    categories: ["government"],
    region: "NL",
    variants: ["nl"],
    cities: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Groningen", "Leiden"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "exam"],
    levels: ["A0", "B1"],
    cost: [0, 0],
    hours: [40, 80],
    url: "https://www.inburgeren.nl/en/",
    note: {
      en: "If you are required to complete civic integration (Wet inburgering 2021), your city hall arranges and pays for your learning route to B1. Volunteers who aren't required can sometimes join, or borrow from DUO.",
      zh: "如果你屬於需完成融入考試（Wet inburgering 2021）的對象，市政府會為你安排並支付到 B1 的學習路線。非強制者有時也能自願參加，或向 DUO 申請學習貸款。",
      nl: "Moet je inburgeren (Wet inburgering 2021)? Dan regelt en betaalt je gemeente je lessen tot B1. Moet je niet inburgeren? Soms mag je toch meedoen, of kun je geld lenen bij DUO."
    },
    price: { en: "Free if your gemeente is responsible for your integration; otherwise a DUO loan is possible.", zh: "若由市政府負責你的融入程序則免費；否則可向 DUO 申請貸款。", nl: "Gratis als je gemeente je inburgering regelt. Anders kun je geld lenen bij DUO." }
  },
  {
    id: "naar-nederland",
    name: "Naar Nederland",
    kind: "government",
    categories: ["government"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening", "reading", "speaking", "exam"],
    levels: ["A0", "A1"],
    cost: [0, 0],
    hours: [4, 30],
    url: "https://www.naarnederland.nl/",
    note: {
      en: "The Dutch government's free self-study pack for the civic integration exam abroad: a film about life in the Netherlands, practice exercises and the A1 speaking test format.",
      zh: "荷蘭政府提供的免費自學包，專為海外融入考試準備：介紹荷蘭生活的影片、練習題，以及 A1 口說考試題型。",
      nl: "Gratis lespakket van de Nederlandse overheid voor het inburgeringsexamen in het buitenland. Met een film over Nederland, oefeningen en de spreektoets op A1."
    }
  },
  {
    id: "oefenen-nl",
    name: "Oefenen.nl",
    kind: "course",
    categories: ["app"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening", "reading", "writing"],
    levels: ["A0", "A2"],
    cost: [0, 0],
    hours: [1, 30],
    url: "https://oefenen.nl/",
    note: {
      en: "Free online exercise programmes from Stichting Expertisecentrum Oefenen.nl, built for adults learning everyday Dutch. Short videos with practical topics such as doctors, shopping and work.",
      zh: "Oefenen.nl 提供的免費線上練習，專為學習日常荷語的成人設計。短片主題貼近生活，例如看醫生、購物和工作。",
      nl: "Gratis oefenprogramma's op internet voor volwassenen. Je leert Nederlands voor elke dag. Korte filmpjes over de dokter, boodschappen doen en werk."
    }
  },
  {
    id: "het-begint-met-taal",
    name: "Het Begint met Taal",
    kind: "community",
    categories: ["practice"],
    region: "NL",
    variants: ["nl"],
    cities: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Groningen", "Leiden"],
    formats: ["inperson"],
    focus: ["speaking", "listening"],
    levels: ["A1", "B1"],
    cost: [0, 0],
    hours: [4, 8],
    url: "https://hetbegintmettaal.nl/",
    note: {
      en: "A national network of organisations that pair newcomers with a volunteer taalmaatje (language buddy) for weekly conversation practice.",
      zh: "全國性的語言志工網絡，為新移民配對志工語伴（taalmaatje），每週一起練習對話。",
      nl: "Een netwerk van organisaties in heel Nederland. Ze zoeken een vrijwilliger (taalmaatje) voor je. Jullie praten elke week Nederlands."
    }
  },
  {
    id: "nos-makkelijke-taal",
    name: "NOS Journaal in Makkelijke Taal",
    kind: "media",
    categories: ["news", "tv"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening"],
    levels: ["A2", "B1"],
    cost: [0, 0],
    hours: [1, 10],
    url: "https://nos.nl/l/2536458",
    note: {
      en: "The national broadcaster's news in easy Dutch: fewer topics, slower pace and every hard word explained. Episodes are also on YouTube.",
      zh: "荷蘭國家廣播公司的簡易荷語新聞：主題較少、語速較慢，難字都會解釋。YouTube 上也看得到。",
      nl: "Het nieuws in makkelijke taal. Minder onderwerpen, rustig tempo en moeilijke woorden worden uitgelegd. Ook op YouTube."
    }
  },
  {
    id: "jeugdjournaal",
    name: "NOS Jeugdjournaal",
    kind: "media",
    categories: ["news", "tv"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening", "reading"],
    levels: ["A2", "B2"],
    cost: [0, 0],
    hours: [1, 10],
    url: "https://jeugdjournaal.nl/",
    note: {
      en: "Daily news for children, with clear speech and short articles. A favourite stepping stone between textbook Dutch and the regular news.",
      zh: "給兒童看的每日新聞，發音清楚、文章簡短。是從課本荷語過渡到一般新聞的好選擇。",
      nl: "Elke dag nieuws voor kinderen. Ze praten duidelijk en de teksten zijn kort. Een goede stap tussen het lesboek en het gewone nieuws."
    }
  },
  {
    id: "npo-start",
    name: "NPO Start",
    kind: "media",
    categories: ["tv"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening"],
    levels: ["B1", "C2"],
    cost: [0, 4],
    hours: [1, 40],
    url: "https://npo.nl/start",
    note: {
      en: "Dutch public TV on demand. Turn on Dutch subtitles to train your ear on real series, documentaries and talk shows.",
      zh: "荷蘭公共電視隨選平台。打開荷文字幕，用真實的影集、紀錄片和談話節目訓練聽力。",
      nl: "Nederlandse tv op internet. Zet de Nederlandse ondertiteling aan. Zo oefen je luisteren met echte series, documentaires en praatprogramma's."
    },
    price: { en: "Much is free. NPO Plus (no ads, longer replay, extra films and series) costs €3.49 a month, first month free.", zh: "大部分免費。NPO Plus（無廣告、可回看更久、更多電影與影集）每月 €3.49，第一個月免費。", nl: "Veel is gratis. NPO Plus kost €3,49 per maand. De eerste maand is gratis. Dan heb je geen reclame en meer films en series." }
  },
  {
    id: "vrt-max",
    name: "VRT MAX",
    kind: "media",
    categories: ["tv"],
    region: "online",
    variants: ["be"],
    cities: [],
    formats: ["self"],
    focus: ["listening"],
    levels: ["B1", "C2"],
    cost: [0, 0],
    hours: [1, 40],
    url: "https://www.vrt.be/vrtmax/",
    note: {
      en: "Flemish public TV on demand: series, documentaries, news and kids' shows in Belgian Dutch. Turn on Dutch subtitles with the CC button to train your ear.",
      zh: "法蘭德斯公共電視隨選平台，有比利時荷語的影集、紀錄片、新聞和兒童節目。按 CC 鍵開啟荷文字幕，訓練聽力。",
      nl: "Vlaamse tv op internet: series, documentaires, nieuws en programma's voor kinderen, in het Vlaams. Zet de Nederlandse ondertiteling aan met de knop CC. Zo oefen je luisteren."
    },
    price: {
      en: "Free with a free VRT profile. To watch videos you must confirm a Belgian address or Belgian nationality; without one of these you can't watch programmes outside Belgium. Podcasts and radio are open to everyone.",
      zh: "免費，只需註冊免費的 VRT 帳號。看影片須確認你住在比利時或有比利時國籍；兩者都沒有的話，在比利時境外無法觀看節目。Podcast 和廣播人人都能聽。",
      nl: "Gratis met een gratis VRT-profiel. Voor video's moet je laten zien dat je in België woont of de Belgische nationaliteit hebt. Heb je dat niet? Dan kun je buiten België geen programma's kijken. Podcasts en radio kan iedereen luisteren."
    }
  },
  {
    id: "wablieft",
    name: "Wablieft",
    kind: "media",
    categories: ["news"],
    region: "BE",
    variants: ["be"],
    cities: [],
    formats: ["self"],
    focus: ["reading"],
    levels: ["A2", "B1"],
    cost: [0, null],
    hours: [1, 10],
    url: "https://wablieft.be/nl/abonnement",
    note: {
      en: "A Flemish newspaper written in clear, simple Dutch. Good weekly reading practice if you live in Belgium or want Flemish vocabulary.",
      zh: "以清楚簡單的荷語撰寫的法蘭德斯報紙。住在比利時或想學比利時荷語詞彙的人，很適合每週閱讀練習。",
      nl: "Een Vlaamse krant in duidelijke, makkelijke taal. Goed om elke week te lezen als je in België woont of Vlaamse woorden wilt leren."
    },
    price: {
      en: "For now you can read the news for free at nieuws.wablieft.be (no new articles from 18 December to 4 January). The €20 digital subscription ran until 18 December 2026. A new offer has not been announced yet. Paper copies can no longer be ordered.",
      zh: "目前可在 nieuws.wablieft.be 暫時免費閱讀新聞（12 月 18 日至 1 月 4 日暫停更新）。€20 的數位訂閱已於 2026 年 12 月 18 日到期，新方案尚未公布。紙本已停止訂購。",
      nl: "Je kunt het nieuws nu gratis lezen op nieuws.wablieft.be. Van 18 december tot 4 januari is er geen nieuw nieuws. Het online abonnement van €20 liep tot 18 december 2026. Het nieuwe aanbod is nog niet bekend. Een papieren krant kun je niet meer bestellen."
    }
  },
  {
    id: "huis-nederlands-brussel",
    name: "Huis van het Nederlands Brussel",
    kind: "government",
    categories: ["government"],
    region: "BE",
    variants: ["be"],
    cities: ["Brussel"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing"],
    levels: ["A0", "C1"],
    cost: [0, 0],
    hours: [1, 2],
    url: "https://www.huisnederlandsbrussel.be/",
    note: {
      en: "Free advice and a placement test, then they point you to the right course in Brussels, free or paid, in person or online. They also list practice activities like theatre and conversation groups.",
      zh: "提供免費諮詢和分級測驗，再幫你找到布魯塞爾合適的課程（免費或付費、實體或線上）。也整理了戲劇、聊天小組等練習活動。",
      nl: "Je krijgt gratis advies en een niveautest. Daarna vinden ze de juiste cursus in Brussel voor je: gratis of betaald, in de klas of online. Ze geven ook tips om te oefenen, zoals theater en praatgroepen."
    },
    price: { en: "Advice is free; the courses they refer you to vary.", zh: "諮詢免費；推薦的課程費用不一。", nl: "Het advies is gratis. De prijs van de cursus is verschillend." }
  },
  {
    id: "atlas-antwerpen",
    name: "Atlas Antwerpen",
    kind: "government",
    categories: ["government"],
    region: "BE",
    variants: ["be"],
    cities: ["Antwerpen"],
    formats: ["inperson"],
    focus: ["speaking", "listening", "reading", "writing"],
    levels: ["A0", "C1"],
    cost: [0, 0],
    hours: [1, 2],
    url: "https://www.atlas-antwerpen.be/",
    note: {
      en: "Antwerp's integration and Dutch-learning centre. Book an intake to get matched with a course and practice opportunities in the city.",
      zh: "安特衛普的融入與荷語學習中心。預約諮詢後，他們會為你媒合城市裡的課程和練習機會。",
      nl: "Het centrum voor inburgering en Nederlands leren in Antwerpen. Maak een afspraak. Ze zoeken een cursus en plekken om te oefenen in de stad."
    },
    price: { en: "Intake and advice are free.", zh: "諮詢與分級免費。", nl: "Het gesprek en het advies zijn gratis." }
  },
  {
    id: "cvo-flanders",
    name: "CVO adult education centres",
    kind: "school",
    categories: ["school"],
    region: "BE",
    variants: ["be"],
    cities: ["Antwerpen", "Gent", "Brussel", "Leuven"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A0", "C1"],
    cost: [0, 72],
    hours: [16, 48],
    url: "https://www.vlaanderen.be/onderwijs-en-vorming/school-en-studiekosten/kosten-volwassenenonderwijs",
    note: {
      en: "Flemish government-funded adult education centres (Centra voor Volwassenenonderwijs) offer full NT2 courses at subsidised prices. Your Huis van het Nederlands or Atlas can refer you.",
      zh: "法蘭德斯政府補助的成人教育中心（CVO）提供完整的 NT2 荷語課程，學費有補貼。可透過 Huis van het Nederlands 或 Atlas 轉介。",
      nl: "Centra voor Volwassenenonderwijs in Vlaanderen. De overheid betaalt mee, dus de NT2-cursussen zijn goedkoop. Het Huis van het Nederlands of Atlas kan je doorsturen."
    },
    price: {
      en: "€1.50 per lesson hour at the first level (max €180 in total), €0.60 per hour at higher levels (max €300 per course per semester), €0.30 with some reductions. With an inburgering contract or certificate, the second level is free; levels 3 and 4 are free only with certain statuses; the first level is free only if you signed the contract before 1 September 2023, live in Brussels, or are 16–18. Books are extra.",
      zh: "第一級每上課時數 €1.50（總額上限 €180），較高級別每小時 €0.60（每門課每學期上限 €300），部分減免者每小時 €0.30。持有融入合約或證明者，第二級免費；第三、四級只有特定身分者免費；第一級只有在 2023 年 9 月 1 日前簽約、住在布魯塞爾或 16–18 歲時才免費。教材另計。",
      nl: "Eerste niveau: €1,50 per lesuur (samen maximaal €180). Hogere niveaus: €0,60 per uur (maximaal €300 per cursus per semester), soms €0,30. Heb je een inburgeringscontract of -attest? Dan is het tweede niveau gratis. Niveau 3 en 4 zijn alleen gratis voor sommige groepen. Het eerste niveau is alleen gratis als je het contract voor 1 september 2023 tekende, in Brussel woont of 16 tot 18 jaar bent. Boeken betaal je zelf."
    }
  },
  {
    id: "vdab-nederlands",
    name: "VDAB Nederlands leren",
    kind: "government",
    categories: ["government"],
    region: "BE",
    variants: ["be"],
    cities: ["Antwerpen", "Gent", "Leuven"],
    formats: ["self", "inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing"],
    levels: ["A0", "B2"],
    cost: [0, 0],
    hours: [10, 60],
    url: "https://www.vdab.be/anderstalig/nederlands",
    note: {
      en: "The Flemish employment service offers free Dutch courses for jobseekers, including a track for highly educated newcomers (Hogerop NT2).",
      zh: "法蘭德斯就業服務局為求職者提供免費荷語課程，也有為高學歷新移民設計的路線（Hogerop NT2）。",
      nl: "De Vlaamse dienst voor werk (VDAB) geeft gratis cursussen Nederlands aan werkzoekenden. Er is ook een cursus voor hoogopgeleide nieuwkomers (Hogerop NT2)."
    },
    price: { en: "Free for registered jobseekers.", zh: "已登記的求職者免費。", nl: "Gratis als je ingeschreven bent als werkzoekende." }
  },
  {
    id: "oefenkansen-be",
    name: "Oefenkansen",
    kind: "community",
    categories: ["practice"],
    region: "BE",
    variants: ["be"],
    cities: ["Antwerpen", "Gent", "Brussel", "Leuven"],
    formats: ["inperson"],
    focus: ["speaking", "listening"],
    levels: ["A1", "B2"],
    cost: [0, 0],
    hours: [2, 8],
    url: "https://www.oefenkansen.be/",
    note: {
      en: "A free Flemish guide to informal practice opportunities: no lessons, just ideas and places to use your Dutch in clubs, cafés and volunteering.",
      zh: "法蘭德斯的免費練習機會指南：不是上課，而是提供在社團、咖啡館和志工活動中使用荷語的點子與地點。",
      nl: "Een gratis Vlaamse gids met plekken om Nederlands te oefenen. Geen lessen, wel ideeën: in clubs, cafés en als vrijwilliger."
    }
  },
  {
    id: "volksuniversiteit",
    name: "Volksuniversiteit",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Groningen", "Leiden"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A0", "B2"],
    cost: [130, 180],
    hours: [10, 16],
    url: "https://www.volksuniversiteit.nl/",
    note: {
      en: "Affordable evening group courses run by local non-profits in most Dutch cities. Prices and schedules differ per city.",
      zh: "由各地非營利機構開設的平價晚間團體班，荷蘭大多數城市都有。價格和時間依城市而異。",
      nl: "Goedkope groepscursussen in de avond, in de meeste Nederlandse steden. Prijzen en lestijden zijn per stad anders."
    },
    price: { en: "Den Haag A1: €265 for 8 × 3 h (January 2027). Amsterdam A0–A1 (January 2027, 12 × 2.5 h): €542.50 in class, €423.50 online.", zh: "海牙 A1：8 堂 × 3 小時共 €265（2027 年 1 月）。阿姆斯特丹 A0–A1（2027 年 1 月，12 堂 × 2.5 小時）：實體 €542.50，線上 €423.50。", nl: "Den Haag A1: €265 voor 8 lessen van 3 uur (januari 2027). Amsterdam A0–A1 (januari 2027, 12 lessen van 2,5 uur): €542,50 in de klas, €423,50 online." }
  },
  {
    id: "uva-talen",
    name: "UvA Talen",
    kind: "university",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Amsterdam"],
    formats: ["self", "inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "B2"],
    cost: [100, 410],
    hours: [10, 40],
    url: "https://www.uvatalen.nl/nederlands",
    note: {
      en: "The University of Amsterdam's language centre, open to everyone. Courses from beginner to B2, e-learning, writing and fluency courses, and Staatsexamen preparation.",
      zh: "阿姆斯特丹大學語言中心，對所有人開放。提供入門到 B2 的課程、線上自學、寫作與流利度課程，以及國家考試準備班。",
      nl: "Het talencentrum van de Universiteit van Amsterdam. Iedereen mag meedoen. Cursussen van beginner tot B2, online leren, schrijven, vloeiend spreken en voorbereiding op het Staatsexamen."
    },
    price: {
      en: "Per course: e-learning from €195, Staatsexamen prep and Fluency Skills from €485, Writing Skills from €710, Beginners intensive (A0–A2) from €815. Materials €40–52 extra.",
      zh: "每期課程：線上自學 €195 起，國家考試準備班與流利度課程 €485 起，寫作課 €710 起，入門密集班（A0–A2）€815 起。教材另計 €40–52。",
      nl: "Per cursus: online leren vanaf €195. Staatsexamen en Fluency Skills vanaf €485. Writing Skills vanaf €710. Beginners intensief (A0–A2) vanaf €815. Boeken €40–52 extra."
    }
  },
  {
    id: "babel-utrecht",
    name: "Babel (Utrecht)",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Utrecht"],
    formats: ["self", "inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "C1"],
    cost: [110, 565],
    hours: [8, 40],
    url: "https://www.babel.nl/cursus/",
    note: {
      en: "A language school in Utrecht with Dutch courses from beginner to C1, in the classroom or a virtual classroom, plus conversation courses, e-learning and Staatsexamen training.",
      zh: "烏特勒支的語言學校，提供入門到 C1 的荷語課程（實體或線上教室），另有會話課、線上自學和國家考試訓練。",
      nl: "Een taalschool in Utrecht. Cursussen van beginner tot C1, in de klas of online. Ook praatcursussen, online leren en training voor het Staatsexamen."
    },
    price: {
      en: "Per course: e-learning from €99, conversation €495, A0–A1 or A1–A2 €575, advanced B2+ courses €795, full A0–A2, A2–B1 or B1–B2 €1,125, Staatsexamen training €595.",
      zh: "每期課程：線上自學 €99 起、會話課 €495、A0–A1 或 A1–A2 €575、高級課程（B2 以上）€795、完整 A0–A2、A2–B1 或 B1–B2 €1,125、國家考試訓練 €595。",
      nl: "Per cursus: online leren vanaf €99, praatcursus €495, A0–A1 of A1–A2 €575, cursus voor gevorderden (vanaf B2) €795, A0–A2, A2–B1 of B1–B2 €1.125, Staatsexamen €595."
    }
  },
  {
    id: "eur-language-centre",
    name: "EUR Language & Training Centre",
    kind: "university",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Rotterdam"],
    formats: ["inperson"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A0", "B2"],
    cost: [25, 185],
    hours: [10, 24],
    url: "https://www.eur.nl/onderwijs/taal-trainingscentrum/nederlands/nederlands-a1-beginners",
    note: {
      en: "Erasmus University Rotterdam's Dutch courses, open to all. International EUR students pay a heavily reduced fee once, at A1.",
      zh: "鹿特丹伊拉斯謨大學的荷語課程，對外開放。EUR 國際學生在 A1 可享一次大幅優惠價。",
      nl: "Cursussen Nederlands van de Erasmus Universiteit Rotterdam. Iedereen mag meedoen. Internationale studenten van de EUR betalen veel minder, één keer, voor A1."
    },
    price: { en: "A1 course (10 weeks): €50 once for international EUR students (e-book included), €299 for EUR students and staff, €425 for others. Materials about €50 extra. All groups are full and the waiting list is closed.", zh: "A1 課程（10 週）：EUR 國際學生限一次 €50（含電子書），EUR 學生和員工 €299，其他人 €425。教材約 €50 另計。目前所有班級已額滿，候補名單也已關閉。", nl: "Cursus A1 (10 weken): €50 voor internationale EUR-studenten (één keer, met e-book). €299 voor studenten en medewerkers van de EUR. €425 voor anderen. Boeken ongeveer €50 extra. Alle groepen zijn nu vol. De wachtlijst is ook dicht." }
  },
  {
    id: "wur-into",
    name: "In'to Languages (Wageningen)",
    kind: "university",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Wageningen"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing"],
    levels: ["A0", "B2"],
    cost: [100, 300],
    hours: [10, 40],
    url: "https://www.wur.nl/nl/onderwijs/into-languages",
    note: {
      en: "Wageningen University's language centre, including social Dutch courses and intensive summer courses.",
      zh: "瓦赫寧恩大學語言中心，提供生活荷語課程和暑期密集班。",
      nl: "Het talencentrum van Wageningen University. Met cursussen Nederlands voor het dagelijks leven en intensieve zomercursussen."
    }
  },
  {
    id: "kuleuven-ilt",
    name: "KU Leuven ILT",
    kind: "university",
    categories: ["school"],
    region: "BE",
    variants: ["be"],
    cities: ["Leuven"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "C2"],
    cost: [0, 320],
    hours: [16, 40],
    url: "https://ilt.kuleuven.be/cursus/nt2_prijs_voorwaarden.php",
    note: {
      en: "KU Leuven's Institute for Living Languages teaches Dutch in six levels in small groups, plus pronunciation and online writing classes and a summer course. Open to adults outside the university.",
      zh: "魯汶大學現代語言學院以小班教授六個級別的荷語，另有發音課、線上寫作課和暑期課程，校外成人也能報名。",
      nl: "Het talencentrum van de KU Leuven. Nederlands in 6 niveaus, in kleine groepen. Ook lessen uitspraak, online schrijven en een zomercursus. Ook voor volwassenen die niet aan de universiteit studeren."
    },
    price: {
      en: "Per module: €300 (levels 1–3) or €320 (levels 4–6) for external students, €175–195 for KU Leuven students and staff. Syllabus included at levels 4–6; at levels 1–3 the book is extra (€35–68). Summer course €460–480. Free for Erasmus students (textbook €29–39).",
      zh: "每個模組：校外學員 €300（1–3 級）或 €320（4–6 級），KU Leuven 學生與教職員 €175–195。4–6 級含講義；1–3 級課本另計（€35–68）。暑期課程 €460–480。Erasmus 學生免費（課本 €29–39）。",
      nl: "Per module: €300 (niveau 1–3) of €320 (niveau 4–6). Studenten en personeel van de KU Leuven: €175–195. Niveau 4–6: boek inbegrepen. Niveau 1–3: boek extra (€35–68). Zomercursus €460–480. Gratis voor Erasmusstudenten (boek €29–39)."
    }
  },
  {
    id: "ugent-uct",
    name: "UCT Gent",
    kind: "university",
    categories: ["school"],
    region: "BE",
    variants: ["be"],
    cities: ["Gent"],
    formats: ["inperson"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A1", "C1"],
    cost: [200, 676],
    hours: [16, 40],
    url: "https://www.uct.ugent.be/en",
    note: {
      en: "Ghent University's language centre teaches Dutch from level 1 (A1) to level 6 (C1), as intensive day courses or evening courses, open to residents as well as students.",
      zh: "根特大學語言中心教授 1 級（A1）到 6 級（C1）荷語，有密集日間班和晚間班，居民與學生皆可報名。",
      nl: "Het talencentrum van de Universiteit Gent. Nederlands van niveau 1 (A1) tot niveau 6 (C1). Intensief overdag of in de avond. Ook voor mensen die in Gent wonen."
    },
    price: {
      en: "Per course: €588 standard, €520 for UGent staff and PhD students, €400 for UGent students. Level 1 costs more: €676 standard, €598 staff and PhD students, €463 UGent students.",
      zh: "每期課程：一般學員 €588、UGent 教職員與博士生 €520、UGent 學生 €400。1 級較貴：一般學員 €676、教職員與博士生 €598、UGent 學生 €463。",
      nl: "Per cursus: €588. Personeel en doctoraatsstudenten van de UGent: €520. Studenten van de UGent: €400. Niveau 1 kost meer: €676, €598 voor personeel en doctoraatsstudenten, €463 voor studenten."
    }
  },
  {
    id: "linguapolis",
    name: "Linguapolis (University of Antwerp)",
    kind: "university",
    categories: ["school"],
    region: "BE",
    variants: ["be"],
    cities: ["Antwerpen"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A0", "C1"],
    cost: [150, 750],
    hours: [16, 45],
    url: "https://www.uantwerpen.be/en/centres/linguapolis/language-courses/languages/dutch/tariffs-and-subsidies2/",
    note: {
      en: "The University of Antwerp's language institute, with Dutch courses for students, expats and professionals, plus a one-year academic Dutch programme.",
      zh: "安特衛普大學語言中心，為學生、外派人士與上班族開設荷語課程，另有一年制學術荷語預科。",
      nl: "Het talencentrum van de Universiteit Antwerpen. Cursussen Nederlands voor studenten, expats en mensen die werken. Er is ook een jaar Nederlands voor de universiteit."
    },
    price: {
      en: "Standard rate €555 for a 45-hour course, €750 for 90 hours (2026–2027). A Flemish training voucher can cover up to €125; level 1 may qualify for a Flemish grant.",
      zh: "一般價格：45 小時課程 €555、90 小時 €750（2026–2027）。法蘭德斯培訓券最多可抵 €125；第 1 級可能申請法蘭德斯獎助。",
      nl: "€555 voor een cursus van 45 uur, €750 voor 90 uur (2026–2027). Met een Vlaamse opleidingscheque krijg je tot €125 terug. Voor niveau 1 kun je soms een beurs krijgen."
    }
  },
  {
    id: "regina-coeli",
    name: "Regina Coeli",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Vught", "Eindhoven"],
    formats: ["inperson"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A0", "C1"],
    cost: [585, 5485],
    hours: [16, 50],
    url: "https://www.reginacoeli.com/language-courses/fees.html",
    note: {
      en: "A well-known residential language institute in Vught: full-immersion training, mostly one-to-one, often paid for by employers. Also runs small evening groups at High Tech Campus Eindhoven.",
      zh: "位於 Vught 的知名住宿式語言學校：以一對一為主的全沉浸式訓練，通常由公司支付。另在恩荷芬 High Tech Campus 開設小班晚間課。",
      nl: "Een bekend talencentrum in Vught. Je woont er en leert de hele dag, meestal alleen met een docent. Vaak betaalt de werkgever. Er zijn ook kleine avondgroepen op de High Tech Campus in Eindhoven."
    },
    price: {
      en: "Intensive week (5 days) €5,485 excl. VAT, overnight stay extra. Evening course in Eindhoven €1,170 excl. VAT (€1,285 if VAT-exempt) for 12 two-hour lessons over 6 weeks, groups of 5.",
      zh: "一週密集班（5 天）€5,485（未稅），住宿另計。恩荷芬晚間課 12 堂 × 2 小時、為期 6 週、5 人小班，€1,170（未稅；免稅身分 €1,285）。",
      nl: "Intensieve week (5 dagen): €5.485 zonder btw. Overnachten kost extra. Avondcursus in Eindhoven: €1.170 zonder btw (€1.285 als je geen btw betaalt), 12 lessen van 2 uur in 6 weken, groepen van 5."
    }
  },
  {
    id: "direct-dutch",
    name: "Direct Dutch Institute",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Den Haag"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "writing", "grammar"],
    levels: ["A0", "B2"],
    cost: [240, 1395],
    hours: [12, 60],
    url: "https://directdutch.com/courses/",
    note: {
      en: "A private language school in The Hague for expats, with in-person and online group courses from A0 to B2, a B1+ writing course and two-week intensives.",
      zh: "位於海牙、以外派人士為主的私人語言學校，提供 A0 到 B2 的實體與線上團體課、B1+ 寫作課，以及兩週密集班。",
      nl: "Een taalschool in Den Haag voor expats. Groepscursussen van A0 tot B2, in de klas en online. Ook een schrijfcursus (B1+) en intensieve cursussen van 2 weken."
    },
    price: {
      en: "A1 or A2 in person €645 for 7 weeks. B1 online or B2 €780 for 12 weeks. A2+ and B1+ writing €480 for 8 weeks. Two-week intensives €865–€1,395. Course material included.",
      zh: "A1 或 A2 實體課 7 週 €645。B1 線上或 B2 課程 12 週 €780。A2+ 與 B1+ 寫作課 8 週 €480。兩週密集班 €865–€1,395。皆含教材。",
      nl: "A1 of A2 in de klas: €645 voor 7 weken. B1 online of B2: €780 voor 12 weken. Schrijven A2+ en B1+: €480 voor 8 weken. Intensief 2 weken: €865–1.395. Lesmateriaal inbegrepen."
    }
  },
  {
    id: "koentact",
    name: "Koentact",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Amsterdam"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "B2"],
    cost: [320, 975],
    hours: [20, 33],
    url: "https://koentact.nl/",
    note: {
      en: "An Amsterdam language school with small group courses (5–12 students), a conversation course and one-week intensives (max 6 students).",
      zh: "阿姆斯特丹的語言學校，提供小班團體課（5–12 人）、會話課，以及一週密集班（最多 6 人）。",
      nl: "Een taalschool in Amsterdam. Kleine groepen (5–12 mensen), een praatcursus en intensieve weken (maximaal 6 mensen)."
    },
    price: {
      en: "Morning group course €525 (8 lessons + 2 field trips in 4 weeks). Evening group course €525 (10 lessons + 2 field trips in 5 weeks). Online evening course €420 (25 hours in 5 weeks). Conversation course (A2–B1) €320. Intensive week €975 (33 hours in 6 days). Discount when you prepay 3 courses.",
      zh: "早上團體班 €525（4 週內 8 堂課＋2 次校外教學）。晚上團體班 €525（5 週內 10 堂課＋2 次校外教學）。線上晚間班 €420（5 週共 25 小時）。會話課（A2–B1）€320。一週密集班 €975（6 天共 33 小時）。一次預付 3 期有折扣。",
      nl: "Groepscursus in de ochtend: €525 (8 lessen en 2 uitjes in 4 weken). Groepscursus in de avond: €525 (10 lessen en 2 uitjes in 5 weken). Online cursus in de avond: €420 (25 uur in 5 weken). Praatcursus (A2–B1): €320. Intensieve week: €975 (33 uur in 6 dagen). Korting als je 3 cursussen tegelijk betaalt."
    }
  },
  {
    id: "futurelearn-rug",
    name: "Introduction to Dutch (University of Groningen)",
    kind: "course",
    categories: ["school", "app", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["reading", "listening", "grammar"],
    levels: ["A0", "A1"],
    cost: [0, 0],
    hours: [3, 12],
    url: "https://www.futurelearn.com/courses/dutch",
    note: {
      en: "A free beginner MOOC on FutureLearn from the University of Groningen, covering basic words, sentences and Dutch culture.",
      zh: "格羅寧根大學在 FutureLearn 上的免費入門 MOOC，涵蓋基本詞彙、句型與荷蘭文化。",
      nl: "Een gratis online cursus voor beginners van de Rijksuniversiteit Groningen, op FutureLearn. Je leert eerste woorden, zinnen en over de Nederlandse cultuur."
    },
    price: { en: "Free to audit; paid upgrade for unlimited access and a certificate.", zh: "旁聽免費；付費升級可無限期觀看並取得證書。", nl: "Gratis. Wil je alles blijven zien en een certificaat? Dan betaal je." }
  },
  {
    id: "tudelft",
    name: "TU Delft Dutch courses",
    kind: "university",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Delft"],
    formats: ["self", "inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "C1"],
    cost: [0, 455],
    hours: [4, 40],
    url: "https://www.tudelft.nl/tbm/itav/onderwijs/nederlands-nt2/nederlandse-cursussen",
    note: {
      en: "TU Delft's language centre runs Dutch courses from beginner to advanced, a summer school, NT2 State Exam preparation and a free online beginners course. Open to non-students too.",
      zh: "台夫特理工大學語言中心開設入門到高級的荷語課程、暑期班、NT2 國家考試準備，以及免費的線上入門課程，非學生也能報名。",
      nl: "Het talencentrum van de TU Delft. Cursussen van beginner tot gevorderd, een zomerschool, voorbereiding op het Staatsexamen NT2 en een gratis online cursus voor beginners. Ook voor mensen die geen student zijn."
    },
    price: {
      en: "Online beginners course free. Semi-intensive courses €455–€485, intensive courses €910, summer school €560 per level (materials extra). Some levels free for TU Delft students in English-taught programmes.",
      zh: "線上入門課程免費。半密集課程 €455–€485，密集班 €910，暑期班每級 €560（教材另計）。就讀英語授課學程的 TU Delft 學生部分級別免費。",
      nl: "Online cursus voor beginners: gratis. Halfintensieve cursussen €455–485, intensieve cursussen €910, zomerschool €560 per niveau (boeken extra). Sommige niveaus gratis voor studenten van de TU Delft in Engelstalige opleidingen."
    }
  },
  {
    id: "staatsexamen-nt2",
    name: "Staatsexamen NT2 practice exams",
    kind: "government",
    categories: ["government"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["exam", "reading", "listening", "writing", "speaking"],
    levels: ["A2", "C1"],
    cost: [0, 0],
    hours: [2, 20],
    url: "https://www.staatsexamensnt2.nl/",
    note: {
      en: "Official free practice exams for the State Exam Dutch as a Second Language (programme I at B1, programme II at B2). Essential if a job or university needs the certificate.",
      zh: "荷語作為第二語言國家考試（Staatsexamen NT2）的官方免費模擬試題，第一級為 B1、第二級為 B2。工作或大學要求證書時必備。",
      nl: "Gratis oefenexamens voor het Staatsexamen Nederlands als tweede taal (programma I op B1, programma II op B2). Belangrijk als je het diploma nodig hebt voor werk of studie."
    },
    price: { en: "Practice material is free; taking the exam costs a fee per part.", zh: "練習題免費；正式考試每科需付報名費。", nl: "Oefenen is gratis. Voor het examen betaal je per onderdeel." }
  },
  {
    id: "dutchgrammar",
    name: "DutchGrammar.com",
    kind: "course",
    categories: ["app"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["grammar", "reading"],
    levels: ["A1", "B2"],
    cost: [0, 10],
    hours: [1, 20],
    url: "https://www.dutchgrammar.com/",
    note: {
      en: "Clear grammar explanations in English with exercises. The go-to reference when a rule in class doesn't click.",
      zh: "用英文清楚解釋荷語文法並附練習題。上課聽不懂某個規則時，最常被推薦的查詢網站。",
      nl: "Duidelijke uitleg over grammatica, in het Engels, met oefeningen. Handig als je een regel uit de les niet begrijpt."
    },
    price: { en: "Explanations are free; optional paid e-book and course.", zh: "說明免費；另有付費電子書和課程。", nl: "De uitleg is gratis. Er is ook een e-book en een cursus waarvoor je betaalt." }
  },
  {
    id: "duolingo",
    name: "Duolingo",
    kind: "app",
    categories: ["app"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["reading", "listening", "writing"],
    levels: ["A0", "A2"],
    cost: [0, 13],
    hours: [2, 15],
    url: "https://www.duolingo.com/course/nl/en/Learn-Dutch",
    note: {
      en: "A game-style daily habit for vocabulary and basic sentences. Great for getting started; pair it with speaking practice to progress past A2.",
      zh: "遊戲化的每日練習，適合累積單字和基本句型。入門很好用，但想超過 A2 需要搭配口說練習。",
      nl: "Een app als een spel. Elke dag een beetje woorden en korte zinnen leren. Goed om te beginnen. Wil je verder dan A2? Oefen dan ook met spreken."
    },
    price: { en: "Free with ads; Super is about €7–13 a month.", zh: "免費版有廣告；Super 約每月 €7–13。", nl: "Gratis met reclame. Super kost ongeveer €7–13 per maand." }
  },
  {
    id: "babbel",
    name: "Babbel",
    kind: "app",
    categories: ["app"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["reading", "listening", "speaking", "grammar"],
    levels: ["A0", "B1"],
    cost: [7, 15],
    hours: [3, 15],
    url: "https://www.babbel.com/learn-dutch",
    note: {
      en: "Short structured lessons with dialogues and grammar tips, taught from English. More grammar than Duolingo.",
      zh: "以英文教學的短課程，包含對話與文法說明，文法比 Duolingo 多。",
      nl: "Korte lessen met gesprekken en tips over grammatica. De uitleg is in het Engels. Meer grammatica dan Duolingo."
    },
    price: { en: "Roughly €7–15 a month depending on plan length.", zh: "依方案長短約每月 €7–15。", nl: "Ongeveer €7–15 per maand. Hoe langer je abonnement, hoe goedkoper." }
  },
  {
    id: "dutchpod101",
    name: "DutchPod101",
    kind: "podcast",
    categories: ["podcast", "app"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening", "speaking"],
    levels: ["A0", "B2"],
    cost: [0, null],
    hours: [2, 20],
    url: "https://www.dutchpod101.com/",
    note: {
      en: "Audio and video lessons organised by level, with transcripts and vocabulary lists. Good for learning on a commute.",
      zh: "依程度分類的音訊與影片課程，附逐字稿和單字表，適合通勤時學習。",
      nl: "Lessen met audio en video, per niveau. Met de tekst en woordenlijsten erbij. Goed om te luisteren onderweg."
    },
    price: {
      en: "Free account to start. Check the website for the paid service.",
      zh: "可免費註冊開始使用。付費方案請至官網查看。",
      nl: "Je begint met een gratis account. Kijk op de website voor de prijs van het betaalde deel."
    }
  },
  {
    id: "italki",
    name: "italki",
    kind: "tutors",
    categories: ["tutors"],
    region: "online",
    variants: ["nl", "be"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "listening", "writing", "grammar", "exam"],
    levels: ["A0", "C2"],
    cost: [40, 240],
    hours: [2, 12],
    url: "https://www.italki.com/en/teachers/dutch",
    note: {
      en: "Book one-to-one video lessons with Dutch and Flemish tutors. Filter by price and specialty, such as inburgering or Staatsexamen prep.",
      zh: "預約荷蘭或比利時老師的一對一視訊課。可依價格與專長篩選，例如融入考試或國家考試準備。",
      nl: "Boek lessen met een eigen docent via video. Er zijn docenten uit Nederland en Vlaanderen. Zoek op prijs of op onderwerp, zoals inburgering of het Staatsexamen."
    },
    price: { en: "Tutors set their own rates, roughly €12–35 per hour.", zh: "老師自訂價格，約每小時 €12–35。", nl: "Elke docent kiest zijn eigen prijs: ongeveer €12–35 per uur." }
  },
  {
    id: "preply",
    name: "Preply",
    kind: "tutors",
    categories: ["tutors"],
    region: "online",
    variants: ["nl", "be"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "listening", "writing", "grammar"],
    levels: ["A0", "C2"],
    cost: [40, 240],
    hours: [2, 12],
    url: "https://preply.com/en/online/dutch-tutors",
    note: {
      en: "Another large tutor marketplace with many Dutch teachers. Trial lessons are discounted, so it's easy to try a few teachers.",
      zh: "另一個大型家教平台，荷語老師很多。試聽課有折扣，方便多試幾位老師。",
      nl: "Nog een grote website met veel docenten Nederlands. De eerste les is goedkoper. Zo kun je makkelijk een paar docenten proberen."
    },
    price: { en: "Tutors set their own rates, roughly €10–35 per hour.", zh: "老師自訂價格，約每小時 €10–35。", nl: "Elke docent kiest zijn eigen prijs: ongeveer €10–35 per uur." }
  },
  {
    id: "tandem",
    name: "Tandem",
    kind: "community",
    categories: ["app", "practice"],
    region: "online",
    variants: ["nl", "be"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "writing"],
    levels: ["A1", "C1"],
    cost: [0, 10],
    hours: [1, 20],
    url: "https://tandem.net/language-exchange/netherlands",
    note: {
      en: "A language-exchange app: chat with Dutch speakers who want to learn your language. Free practice in writing and, once you're braver, voice and video calls.",
      zh: "語言交換 App：和想學你母語的荷語母語者聊天。免費練習寫作，敢開口後還能語音或視訊通話。",
      nl: "Een app om talen te ruilen. Je chat met Nederlanders die jouw taal willen leren. Gratis oefenen met schrijven, en later ook met bellen of videobellen."
    },
    price: { en: "Free; optional premium.", zh: "免費；可選付費進階版。", nl: "Gratis. Je kunt extra's kopen." }
  },
  {
    id: "hellotalk",
    name: "HelloTalk",
    kind: "community",
    categories: ["app", "practice"],
    region: "online",
    variants: ["nl", "be"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "writing"],
    levels: ["A1", "C1"],
    cost: [0, 10],
    hours: [1, 20],
    url: "https://www.hellotalk.com/en/learn/dutch",
    note: {
      en: "A language-exchange app: chat with Dutch speakers who are learning your language, with built-in translation and corrections. You can also post short updates for native speakers to correct.",
      zh: "語言交換 App：和正在學你母語的荷語母語者聊天，內建翻譯與修改功能。也可以發短文動態，讓母語者幫你訂正。",
      nl: "Een app om talen te ruilen. Je chat met Nederlanders die jouw taal leren. De app kan vertalen en verbeteren. Je kunt ook korte berichten plaatsen. Nederlanders verbeteren dan je fouten."
    },
    price: { en: "Free; optional premium.", zh: "免費；可選付費進階版。", nl: "Gratis. Je kunt extra's kopen." }
  },
  {
    id: "meetup-exchange",
    name: "Dutch language exchange meetups",
    kind: "community",
    categories: ["practice"],
    region: "NL+BE",
    variants: ["nl", "be"],
    cities: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Brussel", "Antwerpen", "Gent"],
    formats: ["inperson"],
    focus: ["speaking", "listening"],
    levels: ["A2", "C1"],
    cost: [0, 10],
    hours: [2, 8],
    url: "https://www.meetup.com/topics/dutch-language/",
    note: {
      en: "Evening language exchanges in bars and cafés, organised on Meetup. Good for building confidence once you can hold a basic conversation.",
      zh: "在酒吧或咖啡館舉行的晚間語言交換活動，透過 Meetup 報名。能進行基本對話後，很適合建立開口的自信。",
      nl: "Avonden in een café of bar om talen te oefenen, via Meetup. Goed voor meer zelfvertrouwen als je al een eenvoudig gesprek kunt voeren."
    },
    price: { en: "Usually free or a small fee; you buy your own drinks.", zh: "通常免費或酌收小額費用，飲料自費。", nl: "Meestal gratis of goedkoop. Je drankjes betaal je zelf." }
  },
  {
    id: "bart-de-pau",
    name: "Learn Dutch with Bart de Pau",
    kind: "creator",
    categories: ["youtube", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["listening", "grammar", "speaking"],
    levels: ["A0", "B1"],
    cost: [0, 200],
    hours: [1, 20],
    url: "https://www.learndutch.org/",
    youtube: "https://www.youtube.com/@LearndutchOrg",
    note: {
      en: "One of the biggest Dutch-learning YouTube channels (200K+ subscribers): an animated soap opera, culture interviews and grammar videos. Free online lessons on his website, plus premium courses and virtual classrooms.",
      zh: "最大的荷語學習 YouTube 頻道之一（超過 20 萬訂閱）：動畫肥皂劇、文化訪談和文法影片。網站有免費線上課程，另有付費進階課程與線上教室。",
      nl: "Een van de grootste YouTube-kanalen om Nederlands te leren (meer dan 200.000 abonnees). Met een tekenfilmserie, interviews over cultuur en video's over grammatica. Gratis lessen op zijn website, en betaalde cursussen en online klassen."
    },
    price: {
      en: "YouTube and basic lessons are free. Premium #dutchgrammar course €49 for one year (discounted from €79, plus VAT in the EU). Live course €495 per level (intro + 9 sessions), book extra.",
      zh: "YouTube 和基礎課程免費。進階課程 #dutchgrammar 一年 €49（原價 €79，歐盟需另加增值稅）。直播課每級 €495（介紹課＋9 堂），教材另計。",
      nl: "YouTube en de eerste lessen zijn gratis. Premium #dutchgrammar-cursus: €49 voor een jaar (eerst €79, plus btw in de EU). Live cursus: €495 per niveau (intro + 9 lessen), boek extra."
    }
  },
  {
    id: "dutchies-to-be",
    name: "Dutchies to be (Kim)",
    kind: "creator",
    categories: ["youtube", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening", "speaking", "grammar"],
    levels: ["A0", "B1"],
    cost: [0, 40],
    hours: [4, 15],
    url: "https://www.learndutchwithkim.com/course/courses",
    youtube: "https://www.youtube.com/@learndutchwithkim",
    note: {
      en: "Kim teaches Dutch through acted, funny everyday scenes followed by the grammar behind them. Free YouTube videos, plus self-paced 3-month courses per level with lifetime access.",
      zh: "Kim 用生活情境短劇教荷語，劇情好笑，接著講解背後的文法。YouTube 影片免費，另有各級三個月自學課程，可終身觀看。",
      nl: "Kim speelt grappige scènes uit het dagelijks leven. Daarna legt ze de grammatica uit. Gratis video's op YouTube. Ook cursussen van 3 maanden per niveau, in je eigen tempo, en je mag ze altijd blijven gebruiken."
    },
    price: {
      en: "One-time (sale prices, normally €119–139): A1 or A2 course €89, B1 €109, A0–B1 package €299. Online community €39.99 a month. Live lessons not included.",
      zh: "一次付清（優惠價，原價 €119–139）：A1 或 A2 課程 €89、B1 €109、A0–B1 全套 €299。線上社群每月 €39.99。不含直播課。",
      nl: "Eén keer betalen (nu in de aanbieding, normaal €119–139): A1 of A2 €89, B1 €109, pakket A0–B1 €299. Online groep: €39,99 per maand. Live lessen zitten er niet bij."
    }
  },
  {
    id: "easy-dutch",
    name: "Easy Dutch",
    kind: "creator",
    categories: ["youtube", "podcast"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["listening", "speaking"],
    levels: ["A2", "C1"],
    cost: [0, 35],
    hours: [1, 10],
    url: "https://www.youtube.com/@EasyDutch",
    youtube: "https://www.youtube.com/@EasyDutch",
    note: {
      en: "Street interviews with real Dutch people, subtitled in Dutch and English. Great for hearing how people actually talk. Paid memberships add podcasts, transcripts and conversation sessions.",
      zh: "街頭訪問真實的荷蘭人，附荷文與英文字幕，最能聽到荷蘭人平常怎麼說話。付費會員另有 Podcast、逐字稿與會話練習。",
      nl: "Interviews op straat met echte Nederlanders, met ondertiteling in het Nederlands en Engels. Zo hoor je hoe mensen echt praten. Met een betaald lidmaatschap krijg je podcasts, teksten en gesprekken."
    },
    price: {
      en: "Videos are free on YouTube. Memberships: Basic €8, Multimedia €16, Conversation €35 a month (about 15% less per month if you pay yearly).",
      zh: "YouTube 影片免費。會員方案：基本 €8、多媒體 €16、會話 €35（每月；年繳每月約便宜 15%）。",
      nl: "Video's zijn gratis op YouTube. Lidmaatschap per maand: Basic €8, Multimedia €16, Conversation €35. Per jaar betalen is ongeveer 15% goedkoper."
    }
  },
  {
    id: "learn-dutch-now",
    name: "Learn Dutch Now",
    kind: "creator",
    categories: ["instagram", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["exam", "reading", "listening", "grammar"],
    levels: ["A0", "B2"],
    cost: [0, 65],
    hours: [4, 20],
    url: "https://learndutchnow.shop/",
    instagram: "https://www.instagram.com/learn_dutch_now/",
    note: {
      en: "A large Instagram account (130K+ followers) with bite-sized vocabulary posts, plus downloadable courses and exam packs for the inburgering exam (A2) and Staatsexamen NT2 (B1). Also some live online classes and an A2 speaking exam masterclass.",
      zh: "大型 Instagram 帳號（超過 13 萬追蹤），提供精簡的單字貼文，另販售可下載的課程，以及融入考試（A2）和國家考試 NT2（B1）的備考包。另有部分線上直播課，以及 A2 口說考試大師班。",
      nl: "Een groot Instagram-account (meer dan 130.000 volgers) met korte posts over woorden. Ook cursussen en oefenpakketten om te downloaden, voor het inburgeringsexamen (A2) en het Staatsexamen NT2 (B1). Er zijn ook live lessen online en een masterclass voor het A2-spreekexamen."
    },
    price: {
      en: "One-time, lifetime access: Starter course €75, B1 course €75, both €135, Starter course + A2 exam package €199, single exam parts from €24.99.",
      zh: "一次付清、終身使用：入門課程 €75、B1 課程 €75、兩者合購 €135、入門課程＋A2 考試包 €199，單科考試資料 €24.99 起。",
      nl: "Eén keer betalen, voor altijd: Starter-cursus €75, B1-cursus €75, samen €135, Starter-cursus + A2-examenpakket €199, losse examendelen vanaf €24,99."
    }
  },
  {
    id: "learn-dutch-with-yas",
    name: "Learn Dutch with Yas",
    kind: "creator",
    categories: ["instagram", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "grammar"],
    levels: ["A0", "C2"],
    cost: [0, 340],
    hours: [4, 12],
    url: "https://learndutchwithyas.com/learn-dutch/group-classes-a0-a2",
    instagram: "https://www.instagram.com/learndutchwithyas/",
    note: {
      en: "Yasmine teaches all levels: 13-week live online group classes (max 6 students), B2+ conversation classes, self-paced courses and private packages of 10 one-hour lessons.",
      zh: "Yasmine 教授各級程度：13 週線上直播團體課（最多 6 人）、B2+ 會話課、自學課程，以及 10 堂一小時的一對一套裝課。",
      nl: "Yasmine geeft les op alle niveaus: online groepslessen van 13 weken (maximaal 6 mensen), praatlessen vanaf B2, cursussen in je eigen tempo en privélessen (10 lessen van 1 uur)."
    },
    price: {
      en: "Instagram tips are free. 13-week group classes with Dutch Mastery Academy access: €395 incl. VAT until 6 January (from 7 January €425), or 3 × €149 or 6 × €79 in instalments. Private package of 10 one-hour lessons: €679 incl. VAT.",
      zh: "Instagram 內容免費。13 週團體課＋Dutch Mastery Academy：€395（含稅，至 1 月 6 日；1 月 7 日起 €425），或分期 3 × €149、6 × €79。一對一套裝課 10 堂一小時：€679（含稅）。",
      nl: "Tips op Instagram zijn gratis. Groepslessen van 13 weken met toegang tot de Dutch Mastery Academy: €395 met btw tot 6 januari (vanaf 7 januari €425), of 3 × €149, of 6 × €79. Privéles: 10 lessen van 1 uur voor €679 met btw."
    }
  },
  {
    id: "your-dutch-friend",
    name: "Learn Dutch with Charlotte",
    kind: "creator",
    categories: ["instagram", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "B1"],
    cost: [0, 85],
    hours: [4, 15],
    url: "https://yourdutchfriend.org/",
    instagram: "https://www.instagram.com/your.dutchfriend/",
    note: {
      en: "Charlotte posts everyday spoken Dutch on Instagram as \"your Dutch friend\" and runs self-paced video courses (A0–A1, A1–A2, A2–B1) and live online group classes.",
      zh: "Charlotte 以「你的荷蘭朋友」身分在 Instagram 分享日常口語荷語，並開設自學影片課程（A0–A1、A1–A2、A2–B1）和線上團體直播課。",
      nl: "Charlotte laat op Instagram zien hoe Nederlanders elke dag praten. Ze heeft videocursussen in je eigen tempo (A0–A1, A1–A2, A2–B1) en live online groepslessen."
    },
    price: {
      en: "Video course €250 per level (one-time, often on sale for €199). Group classes €200 for a pack of 10. Grammar e-book €12.50.",
      zh: "影片課程每級 €250（一次付清，常有 €199 特價）。團體課 10 堂 €200。文法電子書 €12.50。",
      nl: "Videocursus: €250 per niveau (één keer betalen, vaak in de aanbieding voor €199). Groepslessen: €200 voor 10 lessen. E-book grammatica: €12,50."
    }
  },
  {
    id: "going-dutch",
    name: "Going Dutch Community",
    kind: "creator",
    categories: ["instagram", "youtube", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online", "inperson"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "B2"],
    cost: [0, 285],
    hours: [8, 40],
    url: "https://www.goingdutchcommunity.com/store",
    instagram: "https://www.instagram.com/goingdutchcommunity/",
    note: {
      en: "A large Instagram community (230K+ followers) with a paid \"Road to Dutch Fluency\" subscription that includes daily live classes at different levels, plus in-person events.",
      zh: "大型 Instagram 社群（超過 23 萬追蹤），付費訂閱「Road to Dutch Fluency」包含每日不同程度的直播課，另有實體活動。",
      nl: "Een grote groep op Instagram (meer dan 230.000 volgers). Met een betaald abonnement (Road to Dutch Fluency) krijg je elke dag live lessen op verschillende niveaus. Ook activiteiten in het echt."
    },
    price: {
      en: "Subscription €119 a month. 8 private classes €399. 6-month package with 24 private classes €1,699.",
      zh: "訂閱每月 €119。8 堂私人課 €399。含 24 堂私人課的 6 個月套裝 €1,699。",
      nl: "Abonnement: €119 per maand. 8 privélessen: €399. Pakket van 6 maanden met 24 privélessen: €1.699."
    }
  },
  {
    id: "abc-dutch",
    name: "ABC Dutch",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Den Haag", "Rotterdam"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "C1"],
    cost: [113, 1245],
    hours: [8, 80],
    url: "https://www.abcdutch.com/",
    note: {
      en: "A language school in The Hague and Rotterdam with evening and day group courses, intensive weeks, summer courses and civic integration exam preparation. Private lessons in person or on Zoom.",
      zh: "位於海牙與鹿特丹的語言學校，提供晚間與日間團體課、密集週課程、暑期班和融入考試準備。另有實體或 Zoom 一對一課。",
      nl: "Een taalschool in Den Haag en Rotterdam. Groepscursussen in de avond en overdag, intensieve weken, zomercursussen en voorbereiding op het inburgeringsexamen. Ook privéles in de klas of via Zoom."
    },
    price: {
      en: "Group courses €270–295, civic integration exam courses €275–330, day courses €225–335 (books extra). Intensive A2 in The Hague and Rotterdam €275 a week or €1,245 for 5 weeks. Private lessons on request.",
      zh: "團體課 €270–295，融入考試課程 €275–330，日間課程 €225–335（書籍另計）。海牙和鹿特丹 A2 密集班每週 €275，5 週套裝 €1,245。一對一課程價格請洽詢。",
      nl: "Groepscursussen €270–295. Cursussen voor het inburgeringsexamen €275–330. Dagcursussen €225–335 (boeken extra). Intensief A2 in Den Haag en Rotterdam: €275 per week of €1.245 voor 5 weken. Privéles: vraag de prijs."
    }
  },
  {
    id: "sagenn",
    name: "Sagènn Educatie",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Rotterdam", "Zaandam", "Alphen aan den Rijn", "Gouda", "Utrecht", "Haarlem", "'s-Hertogenbosch"],
    formats: ["inperson"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "B2"],
    cost: [0, 615],
    hours: [16, 50],
    url: "https://www.sagenn.nl/educatie",
    note: {
      en: "An adult education provider with Dutch courses from A0 to B2, literacy classes, civic integration routes and Staatsexamen preparation. Each course ends with a level test.",
      zh: "成人教育機構，提供 A0 到 B2 的荷語課程、識字班、融入考試路線和國家考試準備。每期課程結束都有程度測驗。",
      nl: "Een school voor volwassenen. Cursussen Nederlands van A0 tot B2, lessen lezen en schrijven, inburgering en voorbereiding op het Staatsexamen. Na elke cursus doe je een niveautest."
    },
    price: {
      en: "€415 a month for 2 lessons a week, €515 for 3, €615 for 4, from 3 months. Includes intake test, personal advice and materials. Labour market orientation course €315 a month. DUO loan possible if you're required to do inburgering. Free lessons if you aren't, in Alphen aan den Rijn, Midden-Holland, Midden-Utrecht, Zaanstreek-Waterland, Zuid-Kennemerland/IJmond, Rotterdam Rijnmond and Noordoost-Brabant.",
      zh: "每月 €415（每週 2 堂）、€515（3 堂）或 €615（4 堂），至少報名 3 個月，含入學測驗、個人諮詢與教材。荷蘭就業市場導向課程每月 €315。融入義務者可申請 DUO 貸款。非融入義務者在 Alphen aan den Rijn、Midden-Holland、Midden-Utrecht、Zaanstreek-Waterland、Zuid-Kennemerland/IJmond、鹿特丹大區與 Noordoost-Brabant 可免費上課。",
      nl: "€415 per maand voor 2 lessen per week, €515 voor 3, €615 voor 4. Minimaal 3 maanden. Met test, advies en lesmateriaal. Cursus over werk (ONA): €315 per maand. Moet je inburgeren? Dan kun je lenen bij DUO. Moet je niet inburgeren? Dan zijn de lessen gratis in Alphen aan den Rijn, Midden-Holland, Midden-Utrecht, Zaanstreek-Waterland, Zuid-Kennemerland/IJmond, Rotterdam Rijnmond en Noordoost-Brabant."
    }
  },
  {
    id: "nltraining",
    name: "NLtraining",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Rotterdam", "Leiden", "Almere", "Lelystad", "Zwolle", "Gouda", "Hoorn", "Zaandam", "Barendrecht", "Hellevoetsluis", "Spijkenisse"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "B2"],
    cost: [0, 260],
    hours: [8, 40],
    url: "https://www.nltraining.nl/cursussen",
    note: {
      en: "Dutch courses at every level in several cities and online, including free municipality-funded courses for people who aren't required to do inburgering, and paid inburgering courses.",
      zh: "在多個城市與線上開設各級荷語課程，包括由市政府出資、給非融入義務者的免費課程，以及付費的融入課程。",
      nl: "Cursussen Nederlands op elk niveau, in verschillende steden en online. Gratis cursussen (betaald door de gemeente) voor mensen die niet moeten inburgeren. Ook betaalde inburgeringscursussen."
    },
    price: {
      en: "Online course €599 per 12-week module, plus €50 for materials. Inburgering courses €16.25 per hour (DUO loan possible). Free \"Verbeter je Nederlands\" courses if you aren't required to do inburgering: Rotterdam (10–20 weeks), Leiden (12 months), and Flevoland online, Almere or Lelystad (40 weeks). Morning, afternoon or evening classes.",
      zh: "線上課程每 12 週模組 €599，教材另加 €50。融入課程每小時 €16.25（可申請 DUO 貸款）。非融入義務者可免費參加「Verbeter je Nederlands」課程：鹿特丹（10–20 週）、萊登（12 個月），以及 Flevoland 線上、Almere 或 Lelystad（40 週）。上午、下午或晚上上課。",
      nl: "Online cursus: €599 per blok van 12 weken, plus €50 voor de boeken. Inburgeringscursus: €16,25 per uur (lenen bij DUO kan). Gratis cursus \"Verbeter je Nederlands\" als je niet moet inburgeren: Rotterdam (10–20 weken), Leiden (12 maanden), en Flevoland online, Almere of Lelystad (40 weken). Les in de ochtend, middag of avond."
    }
  },
  {
    id: "dutch-approach",
    name: "Dutch Approach",
    kind: "school",
    categories: ["school", "courses"],
    region: "NL+TW",
    variants: ["nl"],
    cities: ["Amsterdam", "Eindhoven", "Taipei", "Tainan"],
    formats: ["online", "inperson"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "B2"],
    cost: [148, 156],
    hours: [8, 8],
    url: "https://dutch-approach.nl/netherlands/",
    note: {
      en: "Small-group Dutch courses from beginner to B2, online and in classrooms in Amsterdam, Eindhoven, Taipei and Tainan: 10 weekly 2-hour classes per level, plus CNaVT exam preparation. Teaching in English and Mandarin, a good fit for learners from Taiwan.",
      zh: "從入門到 B2 的荷語小班課，可線上或在阿姆斯特丹、恩荷芬、台北、台南的教室上課：每級 10 週、每週一堂 2 小時，另有 CNaVT 荷語檢定準備。以英文與中文教學，很適合來自台灣的學習者。",
      nl: "Cursussen in kleine groepen, van beginner tot B2. Online en in de klas in Amsterdam, Eindhoven, Taipei en Tainan. Per niveau 10 lessen van 2 uur, één keer per week. Ook voorbereiding op het CNaVT-examen. Uitleg in het Engels en Chinees, goed voor mensen uit Taiwan."
    },
    price: {
      en: "€339 per 10-week course, plus €30.50–50.50 for textbook and website (depends on the level). In Taiwan about €300 per course (NT$10,900), plus NT$1,250 for textbook and website. Check the course pages for the current term.",
      zh: "每期 10 週課程 €339，另加課本與網站費 €30.50–50.50（依程度而定）。台灣課程每期約 €300（NT$10,900），另加課本與網站費 NT$1,250。最新學期資訊請見各課程頁面。",
      nl: "€339 per cursus van 10 weken, plus €30,50–50,50 voor boek en website (hangt af van het niveau). In Taiwan ongeveer €300 per cursus (NT$10.900), plus NT$1.250 voor boek en website. Kijk op de website voor de nieuwe cursussen."
    }
  },
  {
    id: "learn-with-lucas",
    name: "Learn with Lucas",
    kind: "creator",
    categories: ["youtube", "courses", "practice"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "listening", "grammar", "exam"],
    levels: ["A1", "B2"],
    cost: [12, 100],
    hours: [4, 12],
    url: "https://learnwithlucas.com/nl/",
    youtube: "https://www.youtube.com/@realdutchwithlucas",
    note: {
      en: "Lucas runs online Dutch courses, a live supported-speaking café in the evenings and private lessons for speaking, grammar or the inburgering exam. Free videos on YouTube.",
      zh: "Lucas 開設線上荷語課程、晚間線上口說咖啡館，以及口說、文法或融入考試的一對一課程。YouTube 有免費影片。",
      nl: "Lucas heeft online cursussen, een live praatcafé in de avond en privélessen voor spreken, grammatica of het inburgeringsexamen. Gratis video's op YouTube."
    },
    price: {
      en: "Live speaking lessons (on WhatsApp, Monday and Wednesday evening): €11.99 a month for 1 a week or €19.99 for both, or €119.90 / €199.90 a year. Trial private lesson (30 min) €28. Speaking package 4 hours €219 (with 3 months of group lessons), 10 hours €469 (with 6 months). Online course Inburgering A2 €69.",
      zh: "線上口說課（WhatsApp，週一和週三晚上）：每週 1 次每月 €11.99，兩次都上 €19.99，或每年 €119.90 / €199.90。一對一試上課（30 分鐘）€28。口說套裝 4 小時 €219（含 3 個月團體課），10 小時 €469（含 6 個月）。線上課程 Inburgering A2 €69。",
      nl: "Spreekles in een groep (via WhatsApp, maandag- en woensdagavond): €11,99 per maand voor 1 les per week, €19,99 voor 2. Per jaar €119,90 of €199,90. Proefles privé (30 minuten): €28. Spreekpakket 4 uur: €219 (met 3 maanden groepslessen). 10 uur: €469 (met 6 maanden). Online cursus Inburgering A2: €69."
    }
  },
  {
    id: "vivo-dutch",
    name: "Vivo Dutch (Vivian)",
    kind: "creator",
    categories: ["instagram", "youtube", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "listening", "grammar", "exam"],
    levels: ["A0", "B1"],
    cost: [0, 150],
    hours: [4, 20],
    url: "https://www.vivodutch.com/",
    instagram: "https://www.instagram.com/vivodutch/",
    youtube: "https://www.youtube.com/@vivodutch",
    note: {
      en: "Vivian, a certified teacher since 2015 and former inburgering exam assessor, shares free lessons on Instagram (60K followers) and YouTube and runs 8-week online courses for A1, A2 and B1.",
      zh: "Vivian 自 2015 年起為合格荷語教師，曾任融入考試評分員。在 Instagram（6 萬追蹤）與 YouTube 分享免費教學，並開設 A1、A2、B1 的 8 週線上課程。",
      nl: "Vivian is sinds 2015 bevoegd docent en was examinator voor het inburgeringsexamen. Ze deelt gratis lessen op Instagram (60.000 volgers) en YouTube. Ze heeft online cursussen van 8 weken voor A1, A2 en B1."
    },
    price: {
      en: "Online course per level: DIY €197 or DIY Plus €247 (excl. VAT, 3 installments possible). Colloquial Dutch course €37.",
      zh: "每級線上課程：DIY €197 或 DIY Plus €247（未稅，可分 3 期）。口語荷語課程 €37。",
      nl: "Online cursus per niveau: DIY €197 of DIY Plus €247 (zonder btw, betalen in 3 keer kan). Cursus spreektaal: €37."
    }
  },
  {
    id: "jedutchy",
    name: "JeDutchy",
    kind: "creator",
    categories: ["instagram", "youtube", "podcast", "courses", "practice"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "listening", "grammar", "writing", "exam"],
    levels: ["A0", "C1"],
    cost: [0, 750],
    hours: [4, 15],
    url: "https://jedutchy.com/",
    instagram: "https://www.instagram.com/jedutchy/",
    youtube: "https://www.youtube.com/playlist?list=PL7drhxb9NXujvRqecL7D9R4qFHiTp6FnQ",
    note: {
      en: "A native Dutch teacher offering online group courses, private lessons and a conversation-training subscription. The free podcast Slow Dutch with JeDutchy on YouTube has short listening episodes at A1–A2 level about daily life, Dutch culture and fairy tales, spoken slowly.",
      zh: "以荷語為母語的老師，提供線上團體課、一對一課程與會話訓練訂閱。YouTube 上的免費 Podcast「Slow Dutch with JeDutchy」提供 A1–A2 程度的短篇聽力單元，以慢速荷語介紹日常生活、荷蘭文化和童話故事。",
      nl: "Een docent met Nederlands als moedertaal. Online groepscursussen, privélessen en een abonnement om te oefenen met praten. Op YouTube is er ook een gratis podcast: Slow Dutch with JeDutchy. Korte afleveringen op niveau A1–A2 over het dagelijks leven, Nederland en sprookjes. Er wordt langzaam gepraat."
    },
    price: {
      en: "Slow Dutch podcast free. Group courses €650. Private lesson bundles: 1 month with 4 × 60 min €495 or 4 × 90 min €749, 2 months with 8 × 60 min €975 or 8 × 90 min €1,099. Trial lesson €50 (with a €25 discount code for a course). Conversation training €100 a month (8 sessions).",
      zh: "Slow Dutch Podcast 免費。團體課 €650。一對一套裝課：1 個月 4 × 60 分鐘 €495 或 4 × 90 分鐘 €749，2 個月 8 × 60 分鐘 €975 或 8 × 90 分鐘 €1,099。試聽課 €50（附 €25 課程折扣碼）。會話訓練每月 €100（8 堂）。",
      nl: "Podcast Slow Dutch: gratis. Groepscursus €650. Privélessen: 1 maand met 4 × 60 minuten €495 of 4 × 90 minuten €749. 2 maanden met 8 × 60 minuten €975 of 8 × 90 minuten €1.099. Proefles €50 (je krijgt €25 korting op een cursus). Praattraining €100 per maand (8 keer)."
    }
  },
  {
    id: "dutch-speaking-academy",
    name: "Dutch Speaking Academy",
    kind: "creator",
    categories: ["instagram", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "listening", "grammar", "exam"],
    levels: ["A0", "B2"],
    cost: [15, 1850],
    hours: [2, 30],
    url: "https://dutchspeakingacademy.nl/",
    instagram: "https://www.instagram.com/the.dutchspeakingacademy/",
    note: {
      en: "Speaking-focused video courses (beginners, inburgering A2, grammar, Dutch for parents, Dutch for social life), group conversation programmes and 1:1 coaching.",
      zh: "以口說為主的影片課程（入門、融入考試 A2、文法、給家長的荷語、社交荷語），另有團體會話課程與一對一教練。",
      nl: "Videocursussen met veel aandacht voor spreken (beginners, inburgering A2, grammatica, Nederlands voor ouders, Nederlands voor sociale contacten). Ook praatgroepen en persoonlijke coaching."
    },
    price: {
      en: "Video courses: inburgering A2 €47, Beginners €147, Dutch for Parents or Grammar €333, Dutch for Social Life €444. Group conversation course about €3,333. 1:1 programme from €5,555 for 3 months. Speaking challenge €15.",
      zh: "影片課程：融入考試 A2 €47、入門 €147、給家長的荷語或文法 €333、社交荷語 €444。團體會話課程約 €3,333。一對一課程 3 個月 €5,555 起。口說挑戰 €15。",
      nl: "Videocursussen: inburgering A2 €47, beginners €147, ouders of grammatica €333, sociale contacten €444. Praatgroep ongeveer €3.333. Persoonlijke coaching vanaf €5.555 voor 3 maanden. Spreekchallenge €15."
    }
  },
  {
    id: "easy-dutch-learning",
    name: "Easy Dutch Learning (Sanne)",
    kind: "creator",
    categories: ["instagram", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "listening", "reading", "grammar", "exam"],
    levels: ["A0", "C1"],
    cost: [0, 220],
    hours: [4, 20],
    url: "https://easydutchlearning.nl/",
    instagram: "https://www.instagram.com/easydutchlearning/",
    note: {
      en: "Sanne shares Dutch tips on Instagram (42K followers) and sells self-paced online courses for every level from A1 to C1, including NT2 and inburgering exam preparation, with a students' Instagram community. There are also small live online groups with a native Dutch teacher, recorded so you never miss a class.",
      zh: "Sanne 在 Instagram（4.2 萬追蹤）分享荷語技巧，並販售 A1 到 C1 各級自學線上課程，包含 NT2 與融入考試準備，學員可加入 Instagram 學習社群。另有由荷語母語老師帶領的線上直播小班課，每堂課都會錄影，不怕錯過。",
      nl: "Sanne deelt tips op Instagram (42.000 volgers). Ze verkoopt online cursussen in je eigen tempo, van A1 tot C1, ook voor NT2 en het inburgeringsexamen. Met een Instagram-groep voor studenten. Er zijn ook kleine groepen met live les online, met een docent met Nederlands als moedertaal. Elke les wordt opgenomen, dus je mist niets."
    },
    price: {
      en: "Online courses, one-time per level: €397. A1 + A2 package €794. All five levels €1,985. Kids' courses €397 (open in January). No subscription. Live group lessons: €500 for 20 lessons in 10 weeks (€450 early bird until 31 December).",
      zh: "線上課程每級一次付清：€397。A1 + A2 套裝 €794。五級全套 €1,985。兒童課程 €397（1 月開放）。無訂閱制。線上團體課：10 週 20 堂 €500（12 月 31 日前早鳥價 €450）。",
      nl: "Online cursus: één keer betalen per niveau, €397. A1 en A2 samen €794. Alle vijf niveaus samen €1.985. Cursussen voor kinderen €397 (vanaf januari). Geen abonnement. Groepsles live: €500 voor 20 lessen in 10 weken (€450 tot 31 december)."
    }
  },
  {
    id: "hart-voor-nederlands",
    name: "Hart voor Nederlands",
    kind: "creator",
    categories: ["instagram", "podcast", "courses", "practice"],
    region: "online",
    variants: ["nl", "be"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "reading", "grammar"],
    levels: ["A1", "C1"],
    cost: [90, 600],
    hours: [4, 20],
    url: "https://hartvoornederlands.com/",
    instagram: "https://www.instagram.com/hartvoornederlands/",
    note: {
      en: "A Dutch teacher offering 1-on-1 coaching programmes (Taaltraject) for people who already speak Dutch but want to speak naturally and confidently, plus private and duo lessons, B2 group courses, an online book club, conversation clubs and a podcast.",
      zh: "荷語教師，提供一對一口說教練課程（Taaltraject），適合已經會說荷語、但想說得更自然、更有自信的人；另有一對一與雙人課程、B2 團體課、線上讀書會、會話俱樂部與 Podcast。",
      nl: "Een docent Nederlands met taaltrajecten: 1-op-1-begeleiding voor wie al Nederlands spreekt, maar natuurlijker en met meer zelfvertrouwen wil praten. Ook privélessen en duolessen, groepscursussen B2, een online leesclub, praatclubs en een podcast."
    },
    price: {
      en: "1-on-1 coaching (90-minute sessions with feedback and assignments in between): 3 months with 7 sessions €1,295, 5 months with 10 sessions €2,095, 6 months with 12 sessions €2,995. Private lessons incl. VAT: 10 h €1,028 (use within 3 months), 15 h €1,306 (6 months), 20 h €1,573 (9 months). Duo lessons €320–450 per person. B2 group course €450 excl. VAT. Book club €200 for 8 online sessions. Conversation club: 12 weeks, 4 lessons a month in groups of up to 4; the price is not on the website.",
      zh: "一對一口說教練課程（每次 90 分鐘，課與課之間有回饋與作業）：3 個月 7 次 €1,295、5 個月 10 次 €2,095、6 個月 12 次 €2,995。一對一課（含稅）：10 小時 €1,028（3 個月內用完）、15 小時 €1,306（6 個月）、20 小時 €1,573（9 個月）。雙人課每人 €320–450。B2 團體課 €450（未稅）。讀書會 8 堂線上課 €200。會話俱樂部：為期 12 週，每月 4 堂，每組最多 4 人；網站未公布價格。",
      nl: "Taaltraject (1-op-1, sessies van 90 minuten, met feedback en opdrachten tussendoor): 3 maanden met 7 sessies €1.295, 5 maanden met 10 sessies €2.095, 6 maanden met 12 sessies €2.995. Privéles met btw: 10 uur €1.028 (binnen 3 maanden), 15 uur €1.306 (6 maanden), 20 uur €1.573 (9 maanden). Duoles €320–450 per persoon. Groepscursus B2 €450 zonder btw. Leesclub €200 voor 8 online keren. Praatclub: 12 weken, 4 lessen per maand, maximaal 4 mensen. De prijs staat niet op de website."
    }
  },
  {
    id: "sociataal",
    name: "SociaTaal",
    kind: "creator",
    categories: ["instagram", "youtube", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "B2"],
    cost: [95, 325],
    hours: [4, 24],
    url: "https://www.sociataal.com/",
    instagram: "https://www.instagram.com/sociataal/",
    youtube: "https://www.youtube.com/c/LearnDutchOfficial",
    note: {
      en: "Interactive online group courses in small groups (4–6 students, one 2-hour live class a week for 6 weeks, morning or evening), plus self-paced courses for levels 1–4 (A0–A2+).",
      zh: "互動式線上小班課（4–6 人，每週一堂 2 小時直播課，為期 6 週，早上或晚上），另有 1–4 級（A0–A2+）自學課程。",
      nl: "Online groepscursussen in kleine groepen (4–6 mensen). Eén live les van 2 uur per week, 6 weken lang, in de ochtend of de avond. Ook cursussen in je eigen tempo voor niveau 1–4 (A0–A2+)."
    },
    price: {
      en: "Group course €325 per level. Self-paced course €95 per level, or €295 for all 4 levels (one-time, lifetime access).",
      zh: "團體課每級 €325。自學課程每級 €95，4 級全套 €295（一次付清，終身使用）。",
      nl: "Groepscursus €325 per niveau. Cursus in je eigen tempo €95 per niveau, of €295 voor alle 4 niveaus (één keer betalen, je mag hem altijd blijven gebruiken)."
    }
  },
  {
    id: "your-dutch-teacher",
    name: "Your Dutch Teacher (Emeraude)",
    kind: "creator",
    categories: ["instagram", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "B2"],
    cost: [99, 199],
    hours: [12, 12],
    url: "https://yourdutchteacher.nl/",
    instagram: "https://www.instagram.com/yourdutchteacher/",
    note: {
      en: "Emeraude has taught Dutch since 2009. Small online groups of 3–6 students meet twice a week for 1.5 hours, one level in 4 weeks. Private classes are not offered at the moment.",
      zh: "Emeraude 自 2009 年起教荷語。線上小班 3–6 人，每週兩次、每次 1.5 小時，4 週完成一個級別。目前不提供私人課程。",
      nl: "Emeraude geeft sinds 2009 les. Kleine online groepen van 3–6 mensen, twee keer per week 1,5 uur. Eén niveau in 4 weken. Privéles is er nu niet."
    },
    price: {
      en: "Group course €199 per level (4 weeks). Advanced B1–B2 group €99 per 4-week block (once a week). No private classes at the moment.",
      zh: "團體課每級 €199（4 週）。B1–B2 進階班每 4 週 €99（每週 1 次）。目前沒有私人課程。",
      nl: "Groepscursus €199 per niveau (4 weken). Groep B1–B2: €99 per 4 weken (1 keer per week). Nu geen privéles."
    }
  },
  {
    id: "active-dutch",
    name: "Active Dutch",
    kind: "school",
    categories: ["instagram", "youtube", "courses", "practice"],
    region: "NL",
    variants: ["nl"],
    cities: ["Alphen aan den Rijn"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "B2"],
    cost: [0, 1200],
    hours: [6, 15],
    url: "https://activedutch.nl/",
    instagram: "https://www.instagram.com/activedutch/",
    note: {
      en: "Dutch for expats in Alphen aan den Rijn and online: a beginners' group course, private lessons, the Keep Talking Dutch conversation club, plus a free trial lesson and a free 5-day speaking challenge.",
      zh: "為外派人士開設的荷語課程，在 Alphen aan den Rijn 與線上上課：入門團體課、一對一課程、Keep Talking Dutch 會話俱樂部，另有免費試聽課與 5 天免費口說挑戰。",
      nl: "Nederlands voor expats in Alphen aan den Rijn en online. Een groepscursus voor beginners, privélessen en de praatclub Keep Talking Dutch. Ook een gratis proefles en een gratis spreekchallenge van 5 dagen."
    },
    price: {
      en: "Beginners' group course €900 for 12 weeks (€850 early bird), plus book (€51.95). Keep Talking Dutch €145 for a month (4 sessions), €250 for 2 months, €350 for 3. Private lessons 10 × 90 min €1,200.",
      zh: "入門團體課 12 週 €900（早鳥價 €850），教材另計（€51.95）。Keep Talking Dutch 1 個月（4 堂）€145、2 個月 €250、3 個月 €350。一對一課 10 堂 × 90 分鐘 €1,200。",
      nl: "Groepscursus voor beginners €900 voor 12 weken (vroeg boeken: €850), plus boek (€51,95). Keep Talking Dutch: €145 voor 1 maand (4 keer), €250 voor 2 maanden, €350 voor 3. Privéles 10 × 90 minuten €1.200."
    }
  },
  {
    id: "dutch-today",
    name: "Dutch Today (Martijn)",
    kind: "creator",
    categories: ["youtube", "podcast"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening", "reading"],
    levels: ["A2", "B2"],
    cost: [0, 5],
    hours: [1, 10],
    url: "https://www.youtube.com/@dutchtoday",
    youtube: "https://www.youtube.com/@dutchtoday",
    note: {
      en: "Martijn's weekly Dutch lessons on YouTube and the podcast \"Dutch Today: leer Nederlands met Martijn\", with episodes marked by level.",
      zh: "Martijn 每週在 YouTube 和 Podcast「Dutch Today: leer Nederlands met Martijn」發布荷語課程，每集標示程度。",
      nl: "Martijn maakt elke week lessen Nederlands op YouTube en de podcast \"Dutch Today: leer Nederlands met Martijn\". Bij elke aflevering staat het niveau."
    },
    price: {
      en: "Free on YouTube and podcast apps. Patreon €5 a month for transcripts, exercises, word lists and extra episodes.",
      zh: "YouTube 與 Podcast 免費。Patreon 每月 €5，提供逐字稿、練習、單字表與額外集數。",
      nl: "Gratis op YouTube en in podcast-apps. Patreon: €5 per maand voor teksten, oefeningen, woordenlijsten en extra afleveringen."
    }
  },
  {
    id: "master-dutch",
    name: "Master Dutch (Kees)",
    kind: "creator",
    categories: ["instagram", "courses", "tutors"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "grammar"],
    levels: ["A1", "B2"],
    cost: [35, 480],
    hours: [6, 20],
    url: "https://masterdutch.com/group-classes/",
    instagram: "https://www.instagram.com/master_dutch_/",
    note: {
      en: "Kees teaches with his Three Pillar Method in three formats: group classes (A1 to B+, max. 8 people, 8 weekly 90-minute sessions), 1-on-1 lesson packs and an all-in-one subscription.",
      zh: "Kees 以「三支柱教學法」提供三種方案：團體課（A1 到 B+，最多 8 人，8 週、每週一堂 90 分鐘）、一對一課程套裝，以及全方位訂閱方案。",
      nl: "Kees geeft les met zijn Three Pillar Method, op drie manieren: groepslessen (A1 tot B+, maximaal 8 mensen, 8 lessen van 90 minuten, één keer per week), pakketten privélessen en een abonnement met alles erin."
    },
    price: {
      en: "Group classes €255 per 8-week course. 1-on-1 lessons: 4-hour pack €260, 16-hour pack €960. All-in-one subscription €34.95 a month.",
      zh: "團體課每期 8 週 €255。一對一課：4 小時套裝 €260、16 小時套裝 €960。全方位訂閱方案每月 €34.95。",
      nl: "Groepslessen €255 per cursus van 8 weken. Privéles: 4 uur €260, 16 uur €960. Abonnement met alles: €34,95 per maand."
    }
  },
  {
    id: "nederlessen",
    name: "Nederlessen (Joram)",
    kind: "creator",
    categories: ["instagram", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "reading", "grammar", "exam"],
    levels: ["A1", "B2"],
    cost: [0, 250],
    hours: [2, 16],
    url: "https://www.nederlessen.nl/",
    instagram: "https://www.instagram.com/nederlessen/",
    note: {
      en: "Joram teaches small online groups (max. 4) and private speaking lessons, including help with inburgering and the Staatsexamen NT2. He also sells self-study PDFs: graded story readers with grammar (A1–B1+), speaking guides, a verb guide and a KNM exam practice book, plus free cheat sheets.",
      zh: "Joram 開設線上小班（最多 4 人）與一對一口說課，也協助準備融入考試與國家考試 NT2。另販售自學 PDF：附文法的分級故事讀本（A1–B1+）、口說指南、動詞指南與 KNM 考試練習書，還有免費速查表。",
      nl: "Joram geeft online les in kleine groepen (maximaal 4) en privélessen spreken, ook voor inburgering en het Staatsexamen NT2. Hij verkoopt ook pdf's om zelf te leren: verhalen met grammatica (A1–B1+), gidsen voor spreken, een gids voor werkwoorden en een oefenboek voor het KNM-examen. Er zijn ook gratis spiekbriefjes."
    },
    price: {
      en: "Small group €249 for 8 sessions. Private speaking lessons €55 per hour, or €50 each in a plan of 25 lessons (€1,250). Self-study PDFs €5–19.50 (KNM book €9.99), with two free guides.",
      zh: "小班課 8 堂 €249。一對一口說課每小時 €55，或 25 堂方案每堂 €50（共 €1,250）。自學 PDF €5–19.50（KNM 書 €9.99），另有兩份免費指南。",
      nl: "Kleine groep: €249 voor 8 lessen. Privéles spreken: €55 per uur, of €50 per les als je 25 lessen koopt (€1.250). Pdf's €5–19,50 (KNM-boek €9,99), en twee gratis gidsen."
    }
  },
  {
    id: "dutch-first",
    name: "Dutch First",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Utrecht"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "B2"],
    cost: [175, 1159],
    hours: [8, 96],
    url: "https://dutchfirst.nl/",
    note: {
      en: "A language school in Utrecht with group courses from beginner to B1, intensive summer courses, conversation courses, inburgering courses and individual lessons in class or on Zoom.",
      zh: "位於烏特勒支的語言學校，提供入門到 B1 的團體課、暑期密集班、會話課、融入課程，以及實體或 Zoom 一對一課。",
      nl: "Een taalschool in Utrecht. Groepscursussen van beginner tot B1, intensieve zomercursussen, praatcursussen, inburgeringscursussen en privéles in de klas of via Zoom."
    },
    price: {
      en: "Group courses from €350 (books extra). Summer intensives €350 for 24 hours up to €1,159 for 96 hours. Inburgering courses €17 an hour, materials included (120 lesson hours for A0–A2 and 120 for B1). Individual lessons in packages of 5 or more.",
      zh: "團體課 €350 起（教材另計）。暑期密集班 24 小時 €350 到 96 小時 €1,159。融入課程每小時 €17，含教材（A0–A2 為 120 課時，B1 也是 120 課時）。一對一課以 5 堂以上套裝購買。",
      nl: "Groepscursus vanaf €350 (boeken extra). Zomer intensief: €350 voor 24 uur tot €1.159 voor 96 uur. Inburgeringscursus: €17 per uur, met lesmateriaal (120 lesuren voor A0–A2 en 120 voor B1). Privéles in pakketten van 5 lessen of meer."
    }
  },
  {
    id: "better-understanding",
    name: "Better Understanding",
    kind: "creator",
    categories: ["instagram", "courses", "tutors"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A1", "B2"],
    cost: [320, 600],
    hours: [10, 12],
    url: "https://betterunderstanding.nl/",
    instagram: "https://www.instagram.com/betterunderstandingnl/",
    note: {
      en: "Online Dutch group courses from A1 to B2 in groups of 4–8 (9 weeks, two 1.5-hour classes a week), private and duo lessons, and in-company training.",
      zh: "A1 到 B2 的線上荷語小班課，每班 4–8 人（9 週、每週兩堂 1.5 小時），另有一對一、雙人課程與企業內訓。",
      nl: "Online groepscursussen van A1 tot B2, in groepen van 4–8 mensen (9 weken, twee lessen van 1,5 uur per week). Ook privélessen, duolessen en lessen op je werk."
    },
    price: {
      en: "Group course €675 for 27 hours plus €50.50 for the textbook. Private lessons €600 for 10 one-hour lessons (€62.50 for one). Duo lessons €670 for 10 (€335 per person).",
      zh: "團體課 27 小時 €675，課本另計 €50.50。一對一課 10 堂一小時 €600（單堂 €62.50）。雙人課 10 堂 €670（每人 €335）。",
      nl: "Groepscursus €675 voor 27 uur, plus €50,50 voor het boek. Privéles €600 voor 10 lessen van 1 uur (1 les €62,50). Duoles €670 voor 10 lessen (€335 per persoon)."
    }
  },
  {
    id: "nederlands-zonder-stress",
    name: "Hallo Nederlands zonder stress",
    kind: "creator",
    categories: ["instagram", "courses", "tutors"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["online"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "B2"],
    cost: [100, 200],
    hours: [4, 6],
    url: "https://tidycal.com/hallonederlandszonderstress",
    instagram: "https://www.instagram.com/dutchwithoutstress/",
    note: {
      en: "A Dutch teacher offering online one-to-one lessons of 60 minutes: a 10-week speaking course and a flexible package (from B2). There is also a small online group course for beginners. Book directly through the online calendar.",
      zh: "荷語老師，提供每堂 60 分鐘的線上一對一課程：10 週口說課程和彈性套裝（B2 以上）。另有給初學者的線上小班團體課。可直接透過線上行事曆預約。",
      nl: "Een docent Nederlands met online privélessen van 60 minuten: een spreekcursus van 10 weken en een flexpakket (vanaf B2). Er is ook een kleine online groep voor beginners. Boek direct in de online agenda."
    },
    price: {
      en: "Trial lesson €25 (30 min). Flex package €279 for 5 private lessons in 3 months (B2 and higher). 10-week speaking course €499 for 10 private lessons. Former students: maintenance subscription €49 a month. Online group course for beginners (4–6 students, 10 weeks, 90 minutes a week, from January 2027): €295.",
      zh: "試聽課 €25（30 分鐘）。彈性套裝 5 堂一對一課 €279，3 個月內上完（限 B2 以上）。10 週口說課程 10 堂一對一課 €499。舊學員：每月 €49 的維持方案。初學者線上團體課（4–6 人，10 週，每週 90 分鐘，2027 年 1 月開課）：€295。",
      nl: "Proefles €25 (30 minuten). Flexpakket: €279 voor 5 privélessen in 3 maanden (vanaf B2). Spreekcursus van 10 weken: €499 voor 10 privélessen. Voor oud-leerlingen: abonnement van €49 per maand. Online groepscursus voor beginners (4–6 mensen, 10 weken, 90 minuten per week, vanaf januari 2027): €295."
    }
  },
  {
    id: "dive-into-dutch",
    name: "Dive into Dutch",
    kind: "creator",
    categories: ["instagram", "tutors", "courses"],
    region: "online",
    variants: ["nl"],
    cities: ["Den Haag", "Leiden", "Delft", "Alphen aan den Rijn"],
    formats: ["online", "inperson"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A1", "B2"],
    cost: [15, 500],
    hours: [3, 8],
    url: "https://www.diveintodutch.nl/",
    instagram: "https://www.instagram.com/diveintodutch/",
    note: {
      en: "Calm, personal 1:1 coaching for 4 or 6 months: 14 or 21 online sessions of 50 minutes, a weekly check-in, small preparation tasks and a coursebook with online platform. Coffee sessions in The Hague, Leiden, Delft or Alphen aan den Rijn are optional. Also weekly online group courses: Dip into Dutch (A0–A2, max. 20 people) and Spreekflow (speaking, A2–B2, max. 4 people), plus Deep Dive, a monthly online class on one tricky topic (A2+).",
      zh: "平穩、個人化的一對一教練課程，為期 4 或 6 個月：14 或 21 堂 50 分鐘線上課，附每週一次進度確認、課前小任務，以及課本與線上練習平台。可加選在海牙、萊登、台夫特或 Alphen aan den Rijn 的咖啡課。另有每週一次的線上團體課：Dip into Dutch（A0–A2，最多 20 人）與 Spreekflow（口說課，A2–B2，最多 4 人），以及每月一次、專講一個難點的線上課 Deep Dive（A2 以上）。",
      nl: "Rustige, persoonlijke coaching van 4 of 6 maanden, alleen met de docent: 14 of 21 online lessen van 50 minuten. Met elke week een check-in, kleine opdrachten en een boek met website. Je kunt ook samen koffie drinken in Den Haag, Leiden, Delft of Alphen aan den Rijn. Er zijn ook online groepslessen, één keer per week: Dip into Dutch (A0–A2, maximaal 20 mensen) en Spreekflow (spreken, A2–B2, maximaal 4 mensen). Deep Dive is een online les per maand over één moeilijk onderwerp (vanaf A2)."
    },
    price: {
      en: "1:1 coaching: 4 months €1,899 or 6 months €2,749, coursebook included (€1,999 or €2,899 with 2 or 3 coffee sessions). Dip into Dutch: €99 for 5 weekly lessons, €179 for 10. Spreekflow: €149 for 5 weekly lessons, €279 for 10. Deep Dive: €14.99 per class, or €129 for 12.",
      zh: "一對一教練課程：4 個月 €1,899 或 6 個月 €2,749，含課本（含 2 或 3 次咖啡課為 €1,999 或 €2,899）。Dip into Dutch：5 堂（每週一堂）€99，10 堂 €179。Spreekflow：5 堂（每週一堂）€149，10 堂 €279。Deep Dive：每堂 €14.99，12 堂 €129。",
      nl: "Coaching: 4 maanden €1.899 of 6 maanden €2.749, met boek (met 2 of 3 koffieafspraken: €1.999 of €2.899). Dip into Dutch: €99 voor 5 lessen, €179 voor 10. Spreekflow: €149 voor 5 lessen, €279 voor 10. Deep Dive: €14,99 per les of €129 voor 12 lessen."
    }
  },
  {
    id: "zeg-maar-nederlands",
    name: "Zeg maar Nederlands",
    kind: "ai",
    categories: ["youtube"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["listening", "speaking"],
    levels: ["A1", "C1"],
    cost: [0, 0],
    hours: [1, 10],
    url: "https://www.youtube.com/@ZegmaarNederlands",
    youtube: "https://www.youtube.com/@ZegmaarNederlands",
    note: {
      en: "A YouTube channel about how Dutch people really speak in everyday life: recognisable dialogues, practical language tips, clear lessons and Dutch culture. The content is AI-generated: the presenters (Ling, Sam, Marieke, Jenny, Mateo and friends) are not real teachers. For beginners to advanced learners.",
      zh: "介紹荷蘭人日常生活中真正怎麼說話的 YouTube 頻道：貼近生活的對話、實用語言技巧、清楚的課程與荷蘭文化。內容由 AI 生成：主持人（Ling、Sam、Marieke、Jenny、Mateo 等）並非真人老師。適合初學者到進階學習者。",
      nl: "Een YouTube-kanaal over hoe Nederlanders echt praten: herkenbare gesprekken, handige tips, duidelijke lessen en Nederlandse cultuur. De video's zijn gemaakt met AI: de presentatoren (Ling, Sam, Marieke, Jenny, Mateo en anderen) zijn geen echte docenten. Voor beginners en gevorderden."
    },
    price: { en: "Free on YouTube.", zh: "YouTube 免費觀看。", nl: "Gratis op YouTube." }
  },
  {
    id: "strooptaal",
    name: "StroopTaal",
    kind: "app",
    categories: ["app"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["speaking", "listening", "reading", "grammar", "exam"],
    levels: ["A0", "C1"],
    cost: [0, 13],
    hours: [2, 20],
    url: "https://strooptaal.app/",
    note: {
      en: "An app for people living in the Netherlands, covering A0 to C1: a lesson path, word games, flashcards with daily reviews, podcasts and a culture quiz. Premium adds AI voice conversations, pronunciation scores and inburgering exam practice. Independent, not run by DUO; the interface is available in several languages.",
      zh: "為住在荷蘭的人設計的 App，涵蓋 A0 到 C1：循序課程、單字遊戲、每日複習的單字卡、Podcast 與文化測驗。Premium 另有 AI 語音對話、發音評分與融入考試練習。為獨立 App，非 DUO 官方；介面提供多種語言。",
      nl: "Een app voor mensen die in Nederland wonen, van A0 tot C1. Met lessen, woordspelletjes, flashcards om elke dag te herhalen, podcasts en een quiz over cultuur. Premium heeft ook gesprekken met AI, een score voor je uitspraak en oefenen voor het inburgeringsexamen. Niet van DUO. De app is er in verschillende talen."
    },
    price: {
      en: "Free basics. Premium €12.99 a month or €79.99 a year (7 days free).",
      zh: "基本功能免費。Premium 每月 €12.99 或每年 €79.99（免費試用 7 天）。",
      nl: "Basis gratis. Premium: €12,99 per maand of €79,99 per jaar (7 dagen gratis)."
    }
  },
  {
    id: "dutch-in-utrecht",
    name: "Dutch in Utrecht",
    categories: ["tutors"],
    region: "NL",
    variants: ["nl"],
    cities: ["Utrecht"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "C2"],
    cost: [110, 360],
    hours: [4, 12],
    url: "http://dutchinutrecht.nl/",
    note: {
      en: "A Dutch teacher offering classes at every level, in person in Utrecht or live online: beginner and intermediate courses, custom courses built around your needs, and inburgering exam preparation. Learn alone or with friends.",
      zh: "在烏特勒支實體授課、也提供線上直播課的荷語老師，涵蓋所有程度：初級與中級課程、依需求量身打造的課程，以及融入考試準備。可單獨上課，也可與朋友一起上。",
      nl: "Een docent Nederlands voor alle niveaus, in de klas in Utrecht of live online. Cursussen voor beginners en gevorderden, cursussen op maat en voorbereiding op het inburgeringsexamen. Leer alleen of met vrienden."
    },
    price: {
      en: "€27.50 an hour for beginner, intermediate and inburgering courses; €30 an hour for custom courses. The second and third student in a group get 40% off.",
      zh: "初級、中級與融入考試課程每小時 €27.50；客製化課程每小時 €30。兩人以上同班，第二與第三位學員享 6 折優惠。",
      nl: "€27,50 per uur voor beginners, gevorderden en inburgering. €30 per uur voor cursussen op maat. De tweede en derde student in een groep krijgen 40% korting."
    }
  },
  {
    id: "lest-best",
    name: "Lest Best",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Utrecht", "Rotterdam"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "C1"],
    cost: [265, 750],
    hours: [10, 60],
    url: "https://lestbest.nl/cursussen-overzicht/",
    note: {
      en: "A language school for highly educated learners in Utrecht, Rotterdam and online, with courses from A0 to C1. Choose intensive (6 weeks), semi-intensive (9 weeks) or the once-a-week \"Nederlands in de praktijk\" courses (13 weeks) for everyday Dutch at work and socially. Also NT2 exam training and private lessons from B1.",
      zh: "位於烏特勒支、鹿特丹並提供線上課程的語言學校，對象為高學歷學習者，課程從 A0 到 C1。可選擇密集班（6 週）、半密集班（9 週），或每週一次、為期 13 週的「Nederlands in de praktijk」實用課，練習工作與社交中的日常荷語。也有 NT2 考試訓練，以及 B1 以上的一對一課程。",
      nl: "Een taalschool voor hoogopgeleiden in Utrecht, Rotterdam en online. Cursussen van A0 tot C1. Kies intensief (6 weken), half-intensief (9 weken) of \"Nederlands in de praktijk\" (13 weken, één keer per week): Nederlands voor werk en vrije tijd. Ook examentraining NT2 en privéles vanaf B1."
    },
    price: {
      en: "Nederlands in de praktijk €795 (13 weeks, once a week). Intensive (6 weeks) or semi-intensive (9 weeks) courses €1,099; evening programme or Summer School also €1,099. NT2 exam training €875. Private lessons from €130 per lesson hour (at least 10 sessions of 1.5 hours, €1,950). €50 off each follow-up course, up to €150. Books extra.",
      zh: "Nederlands in de praktijk 實用課 €795（13 週，每週一次）。密集班（6 週）或半密集班（9 週）€1,099；晚間班或暑期班同樣 €1,099。NT2 考試訓練 €875。一對一課每堂課時 €130 起（至少 10 次、每次 1.5 小時，€1,950）。每報名下一期課程折 €50，最多折 €150。教材另計。",
      nl: "Nederlands in de praktijk: €795 (13 weken, één keer per week). Intensief (6 weken) of half-intensief (9 weken): €1.099. Avondprogramma of Summer School: ook €1.099. Examentraining NT2: €875. Privéles vanaf €130 per lesuur (minimaal 10 lessen van 1,5 uur, €1.950). €50 korting op elke volgende cursus, tot €150. Boeken betaal je zelf."
    }
  },
  {
    id: "flowently",
    name: "Flowently: Daily Dutch in 30h",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: [],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "A1"],
    cost: [40, 1050],
    hours: [8, 30],
    url: "https://flowently.com/language-sessions/daily-dutch-in-30-h-explained/",
    note: {
      en: "A 30-hour beginner programme with a private tutor, online or in person: you often meet in a café and practise ordering, shopping and small talk on the spot. Covers your first 1,000 words, basic grammar and pronunciation. Sessions 7 days a week, 8:00–22:00.",
      zh: "與私人家教一起上的 30 小時初學者課程，可線上或實體上課：常約在咖啡館見面，當場練習點餐、購物和閒聊。內容包括最初的 1,000 個單字、基礎文法與發音。每週 7 天、08:00–22:00 都能上課。",
      nl: "Een cursus van 30 uur voor beginners, met een eigen docent. Online of in het echt: vaak spreek je af in een café en oefen je meteen met bestellen, winkelen en praten. Je leert je eerste 1.000 woorden, grammatica en uitspraak. Les op alle dagen, van 8:00 tot 22:00."
    },
    price: {
      en: "Trial session of 1 hour €40 (€50 for two people). Solo packages: 5 hours €390 (€78 an hour), 10 hours €750 (€75 an hour), 30 hours €2,100 (€70 an hour). Duo packages with a friend: 5 hours €490, 10 hours €940, 30 hours €2,625 (€44–49 an hour each). Valid for 1 year. Drinks during café sessions are extra.",
      zh: "1 小時體驗課 €40（兩人 €50）。個人方案：5 小時 €390（每小時 €78）、10 小時 €750（每小時 €75）、30 小時 €2,100（每小時 €70）。與朋友一起的雙人方案：5 小時 €490、10 小時 €940、30 小時 €2,625（每人每小時 €44–49）。效期 1 年。在咖啡館上課的飲料費另計。",
      nl: "Proefles van 1 uur: €40 (€50 voor 2 mensen). Alleen: 5 uur €390 (€78 per uur), 10 uur €750 (€75 per uur), 30 uur €2.100 (€70 per uur). Met een vriend (duo): 5 uur €490, 10 uur €940, 30 uur €2.625 (€44–49 per uur per persoon). 1 jaar geldig. Drankjes in het café betaal je zelf."
    }
  },
  {
    id: "kickstart-school",
    name: "Kickstart School",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Den Haag"],
    formats: ["self", "inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A0", "C1"],
    cost: [0, 900],
    hours: [12, 40],
    url: "https://www.kickstartschool.nl/dutch-group-courses",
    note: {
      en: "A language school in The Hague with group courses from beginner to advanced, in the classroom (max. 10), online (max. 8) or hybrid. Once a week or semi-intensive twice a week. Also a free Kickstart School toolkit with vocabulary, grammar tips, worksheets and links to practise.",
      zh: "位於海牙的語言學校，提供從初級到高級的團體課，可選實體（最多 10 人）、線上（最多 8 人）或混合上課，每週一次或每週兩次的半密集班。另有免費的 Kickstart School 學習工具包，包含單字、文法技巧、練習單與練習資源連結。",
      nl: "Een taalschool in Den Haag. Groepscursussen van beginner tot gevorderd: in de klas (maximaal 10), online (maximaal 8) of allebei. Eén keer per week of twee keer per week (half-intensief). Ook een gratis toolkit met woorden, tips over grammatica, werkbladen en links om te oefenen."
    },
    price: {
      en: "Free toolkit. Once-a-week group course €450 for 24 hours, book extra (about €50). Intensive A0–A2 in 2 weeks (48 hours): €840 on the course page, €900 in the overview, book extra. Basic Dutch for au pairs €410 with materials. Students and au pairs get €40 off some courses.",
      zh: "學習工具包免費。每週一次的團體班 24 小時 €450，教材另計（約 €50）。A0–A2 兩週密集班（48 小時）：課程頁標價 €840，總覽頁標價 €900，教材另計。互惠生（au pair）基礎荷語班 €410，含教材。部分課程學生與互惠生可折 €40。",
      nl: "Toolkit gratis. Groepscursus één keer per week: €450 voor 24 uur, boek extra (ongeveer €50). Intensief A0–A2 in 2 weken (48 uur): €840 op de pagina van de cursus, €900 in het overzicht, boek extra. Basiscursus voor au pairs: €410, met boek. Studenten en au pairs krijgen bij sommige cursussen €40 korting."
    }
  },
  {
    id: "dutch-on-track",
    name: "Dutch on Track",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Eindhoven"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "grammar"],
    levels: ["A0", "B1"],
    cost: [150, 200],
    hours: [8, 16],
    url: "https://dutchontrack.nl/",
    note: {
      en: "Dutch courses for expats in Eindhoven, Tilburg and online, with a focus on speaking and understanding. Groups of 8–10 meet once a week for 2 hours: evenings in Eindhoven, afternoons online. New courses start every quarter, plus a one-year track from A0 to B1 and a conversation course from A2.",
      zh: "為外籍人士開設的荷語課程，地點在恩荷芬、蒂爾堡與線上，著重口說和聽力。8–10 人一班，每週一次、每次 2 小時：恩荷芬為晚上，線上為下午。每季開新班，另有從 A0 到 B1 的一年課程，以及 A2 以上的會話課。",
      nl: "Cursussen Nederlands voor expats in Eindhoven, Tilburg en online. Veel aandacht voor spreken en luisteren. Groepen van 8–10 mensen, één keer per week 2 uur: in Eindhoven in de avond, online in de middag. Elk kwartaal starten nieuwe cursussen. Ook een jaar van A0 tot B1 en een praatcursus vanaf A2."
    },
    price: {
      en: "A0–A1 or A1–A2 €500 each (11 lessons of 2 hours). A2–B1 €985 (21 lessons), or 3 × €341 in instalments (€1,023). One year A0–B1 €1,786.50 paid upfront, or €1,850 in three parts. Study materials included.",
      zh: "A0–A1 或 A1–A2 各 €500（11 堂、每堂 2 小時）。A2–B1 €985（21 堂），或分 3 期每期 €341（共 €1,023）。A0–B1 一年課程一次付清 €1,786.50，或分三期共 €1,850。皆含教材。",
      nl: "A0–A1 of A1–A2: €500 (11 lessen van 2 uur). A2–B1: €985 (21 lessen), of 3 × €341 (samen €1.023). Een jaar A0–B1: €1.786,50 in één keer, of €1.850 in drie delen. Lesmateriaal inbegrepen."
    }
  },
  {
    id: "taalboost",
    name: "TaalBoost",
    kind: "school",
    categories: ["school"],
    region: "NL",
    variants: ["nl"],
    cities: ["Amsterdam"],
    formats: ["inperson", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar"],
    levels: ["A0", "C1"],
    cost: [160, 550],
    hours: [12, 40],
    url: "https://www.taalboost.nl/",
    instagram: "https://www.instagram.com/taalboost/",
    note: {
      en: "A language school in Amsterdam (Chasséstraat) and online, with 30-hour courses from beginner to C1: evening, morning or Saturday classes online, evening classes in Amsterdam, and an intensive week for A1–A2. Also an online conversation course from B1, and private or duo lessons.",
      zh: "位於阿姆斯特丹（Chasséstraat）並提供線上課程的語言學校，30 小時的課程從初級到 C1：線上有晚間、早上或週六班，阿姆斯特丹有實體晚間班，另有 A1–A2 的一週密集班。也有 B1 以上的線上會話課，以及一對一或兩人小班課。",
      nl: "Een taalschool in Amsterdam (Chasséstraat) en online. Cursussen van 30 uur, van beginner tot C1: online in de avond, de ochtend of op zaterdag, in de avond in Amsterdam, en een intensieve week voor A1–A2. Ook een online praatcursus vanaf B1, en privé- of duolessen."
    },
    price: {
      en: "Online evening, morning or Saturday course €399 (30 hours in 6 or 10 weeks). Evening course in Amsterdam €549 (30 hours in 6 weeks). Intensive week in Amsterdam €549 (30 hours in 6 days). Online conversation course from B1 €249 (15 hours). Private and duo lessons: ask for a quote.",
      zh: "線上晚間、早上或週六班 €399（6 或 10 週共 30 小時）。阿姆斯特丹實體晚間班 €549（6 週共 30 小時）。阿姆斯特丹一週密集班 €549（6 天共 30 小時）。B1 以上線上會話課 €249（15 小時）。一對一與兩人小班課需另外報價。",
      nl: "Online in de avond, ochtend of op zaterdag: €399 (30 uur in 6 of 10 weken). Avondcursus in Amsterdam: €549 (30 uur in 6 weken). Intensieve week in Amsterdam: €549 (30 uur in 6 dagen). Online praatcursus vanaf B1: €249 (15 uur). Privé- en duolessen: vraag de prijs."
    }
  },
  {
    id: "glosbe",
    name: "Glosbe",
    kind: "dictionary",
    categories: ["dictionary"],
    region: "online",
    variants: ["nl", "be"],
    cities: [],
    formats: ["self"],
    focus: ["reading", "grammar"],
    levels: ["A0", "C2"],
    cost: [0, 0],
    hours: [1, 4],
    url: "https://glosbe.com/nl/en",
    note: {
      en: "A free online dictionary between Dutch and almost any language, including English and Chinese. Besides translations it shows dozens of example sentences, so you can see how a word is really used, and you can listen to the pronunciation.",
      zh: "免費的線上字典，荷語可對照幾乎所有語言，包括英文和中文。除了翻譯，還提供大量例句，讓你看到單字實際怎麼用，也可以聽發音。",
      nl: "Een gratis woordenboek op internet. Van Nederlands naar bijna elke taal, ook Engels en Chinees. Je ziet niet alleen de vertaling, maar ook veel voorbeeldzinnen. Zo zie je hoe je een woord echt gebruikt. Je kunt ook luisteren hoe je het uitspreekt."
    }
  },
  {
    id: "woordenlijst",
    name: "Woordenlijst Nederlandse Taal",
    kind: "dictionary",
    categories: ["dictionary"],
    region: "online",
    variants: ["nl", "be"],
    cities: [],
    formats: ["self"],
    focus: ["grammar"],
    levels: ["A0", "C2"],
    cost: [0, 0],
    hours: [1, 4],
    url: "https://woordenlijst.org/",
    note: {
      en: "The official Dutch spelling list (\"het Groene Boekje\") from the Dutch Language Union, used in the Netherlands and Flanders. It has no translations, but shows the correct spelling, articles (de/het), plurals and verb forms of every word.",
      zh: "荷蘭語聯盟（Taalunie）出版的官方荷語拼字表（俗稱「綠皮書」），荷蘭和法蘭德斯通用。沒有翻譯，但能查到每個單字的正確拼法、冠詞（de/het）、複數和動詞變化。",
      nl: "De officiële lijst met de juiste spelling (\"het Groene Boekje\") van de Taalunie, voor Nederland en Vlaanderen. Er staan geen vertalingen in. Je vindt wel de spelling, het lidwoord (de of het), het meervoud en de vormen van werkwoorden."
    }
  },
  {
    id: "reverso",
    name: "Reverso Dictionary",
    kind: "dictionary",
    categories: ["dictionary"],
    region: "online",
    variants: ["nl", "be"],
    cities: [],
    formats: ["self"],
    focus: ["reading", "grammar"],
    levels: ["A0", "C2"],
    cost: [0, 0],
    hours: [1, 4],
    url: "https://dictionary.reverso.net/",
    note: {
      en: "A free online dictionary between Dutch and English and other languages, with example sentences from real translated texts, articles and film subtitles. You can hear how words are pronounced by native speakers.",
      zh: "免費的線上字典，提供荷語與英文及其他語言的對照，例句取自真實的翻譯文本、文章和電影字幕。可以聽母語者的發音。",
      nl: "Een gratis woordenboek op internet: Nederlands en Engels, en ook andere talen. Met voorbeeldzinnen uit echte teksten, artikelen en ondertitels van films. Je kunt luisteren hoe Nederlanders een woord uitspreken."
    }
  },
  {
    id: "dutch-fluency",
    name: "Dutch Fluency",
    kind: "app",
    categories: ["podcast", "app", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "B2"],
    cost: [0, 29],
    hours: [2, 15],
    url: "https://www.dutchfluency.com/",
    note: {
      en: "An online platform built only for Dutch: interactive podcasts in native Dutch voices with transcripts and translations, apps for grammar, verbs and de/het, a journal (Dagboek) that an AI tutor called Rick corrects, speaking practice with Rick, and mock exams for inburgering, Staatsexamen NT2 and CNaVT. Starts with a free level test and a 7-day plan.",
      zh: "專為荷語打造的線上學習平台：由荷語母語者錄製的互動 Podcast（附逐字稿與翻譯）、文法、動詞和 de/het 練習 App，可由 AI 家教 Rick 批改的荷語日記（Dagboek）、與 Rick 的口說練習，以及入籍考試（inburgering）、Staatsexamen NT2 和 CNaVT 的模擬考。先做免費的程度測驗，並取得 7 天學習計畫。",
      nl: "Een website en apps alleen voor Nederlands. Er zijn podcasts met echte Nederlandse stemmen, met de tekst en een vertaling erbij. Er zijn apps voor grammatica, werkwoorden en de of het. Je schrijft in een dagboek (Dagboek) en een AI-docent, Rick, verbetert je tekst. Je kunt ook hardop met Rick praten. Er zijn proefexamens voor inburgering, Staatsexamen NT2 en CNaVT. Je begint met een gratis niveautest en een plan voor 7 dagen."
    },
    price: {
      en: "Free plan: level test, 10 chats with Rick and 10 app puzzles a day, 1 journal entry a day, 1 dictation a week. Mock exams are Pro only. Pro: normally €29 a month (3 days free); Christmas deal until 31 December 2026: €9 a month for as long as you stay. Or €99 a year (7 days free). Pro has all podcasts, apps and mock exams and 20 minutes a week of speaking with Rick (extra 60 minutes €9). Pro Family for up to 6 people: €249 a year.",
      zh: "免費方案：程度測驗、每天與 Rick 聊天 10 則和 10 題 App 練習、每天寫 1 篇日記，每週 1 次聽寫。模擬考僅限 Pro。Pro：原價每月 €29（免費試用 3 天）；聖誕優惠至 2026 年 12 月 31 日：每月 €9，只要持續訂閱就維持此價。或每年 €99（免費試用 7 天）。Pro 可使用所有 Podcast、App 和模擬考，每週並有 20 分鐘與 Rick 口說練習（加購 60 分鐘 €9）。Pro 家庭方案最多 6 人：每年 €249。",
      nl: "Gratis: niveautest, elke dag 10 berichten met Rick, 10 puzzels in de apps en 1 stukje in je dagboek. Elke week 1 dictee. Proefexamens zijn alleen voor Pro. Pro: normaal €29 per maand (3 dagen gratis). Kerstactie tot 31 december 2026: €9 per maand, zo lang je blijft. Of €99 per jaar (7 dagen gratis). Met Pro heb je alle podcasts, apps en proefexamens, en elke week 20 minuten praten met Rick (60 minuten extra: €9). Pro Family voor maximaal 6 mensen: €249 per jaar."
    }
  },
  {
    id: "dutch-online-academy",
    name: "The Dutch Online Academy",
    kind: "course",
    categories: ["podcast", "app", "courses"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self", "online"],
    focus: ["speaking", "listening", "reading", "writing", "grammar", "exam"],
    levels: ["A0", "C1"],
    cost: [0, 200],
    hours: [2, 15],
    url: "https://thedutchonlineacademy.com/en",
    note: {
      en: "Free grammar guides explained in English, a Learn Dutch podcast (A1–B2, 150+ episodes with transcripts), vocabulary flashcards with audio and a daily Dutch Wordle. The Learn Dutch app has guided paths from A0 to B2 and for Inburgering A2/B1 and Staatsexamen NT2 I/II, with practice exams. Small live group courses on Zoom with a Dutch teacher, from A2 conversation to B2/C1.",
      zh: "免費的英文文法解說、Learn Dutch Podcast（A1–B2，超過 150 集，附逐字稿）、附發音的單字卡，以及每日荷語 Wordle 猜字遊戲。Learn Dutch App 提供 A0 到 B2 的學習路線，以及入籍考試 A2/B1 和 Staatsexamen NT2 I/II 的路線與模擬考。另有由荷語老師在 Zoom 上授課的小班團體課，從 A2 會話到 B2/C1。",
      nl: "Gratis uitleg over grammatica in het Engels, een podcast (A1–B2, meer dan 150 afleveringen met de tekst erbij), woordkaarten met geluid en elke dag een Nederlandse Wordle. In de app Learn Dutch volg je een route van A0 tot B2, of voor Inburgering A2/B1 en Staatsexamen NT2 I/II, met proefexamens. Er zijn ook kleine groepslessen via Zoom met een docent, van A2 (praten) tot B2/C1."
    },
    price: {
      en: "Free: grammar guides, free podcast episodes, flashcards, Wordle and the first steps in the app. Pro: €10 a month or €80 a year (7 days free), with the full app, practice exams, Pro podcasts with word lists and the video courses. Live group courses €110–€159 per course (5–6 lessons), reading club €13 a session. Private lessons €65 per lesson (55 minutes), 5 for €279 or 10 for €539; trial lesson (30 minutes) €12.50.",
      zh: "免費：文法解說、免費 Podcast 單集、單字卡、Wordle 和 App 的入門部分。Pro：每月 €10 或每年 €80（免費試用 7 天），包含完整 App、模擬考、附單字表的 Pro Podcast 和影片課程。線上團體課每期 €110–€159（5–6 堂），讀書會每次 €13。一對一課每堂 €65（55 分鐘），5 堂 €279，10 堂 €539；試上課（30 分鐘）€12.50。",
      nl: "Gratis: uitleg over grammatica, gratis afleveringen van de podcast, woordkaarten, Wordle en het begin van de app. Pro: €10 per maand of €80 per jaar (7 dagen gratis). Dan heb je de hele app, proefexamens, Pro-podcasts met woordenlijsten en de videocursussen. Groepscursus online: €110–€159 per cursus (5–6 lessen). Leesclub: €13 per keer. Privéles: €65 per les (55 minuten), 5 lessen voor €279 of 10 lessen voor €539. Proefles (30 minuten): €12,50."
    }
  },
  {
    id: "inburgering-mock",
    name: "InburgeringMock",
    kind: "app",
    categories: ["practice"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["exam"],
    levels: ["A1", "A2"],
    cost: [0, 7],
    hours: [2, 8],
    url: "https://inburgeringmock.com/",
    note: {
      en: "Practice exams for the inburgering exam at A2: KNM (knowledge of Dutch society, 8 themes) and Reading (Lezen). Questions are in Dutch, with explanations in English. Start with a free 10-question test, no login needed. Not an official DUO site.",
      zh: "入籍考試（inburgering）A2 程度的模擬考：KNM（荷蘭社會知識，8 個主題）和閱讀（Lezen）。題目是荷語，附英文解說。可以先做免費的 10 題測驗，不需註冊。這不是 DUO 官方網站。",
      nl: "Proefexamens voor het inburgeringsexamen op A2: KNM (kennis van de Nederlandse maatschappij, 8 thema's) en Lezen. De vragen zijn in het Nederlands. De uitleg is in het Engels. Begin met een gratis test van 10 vragen. Je hoeft niet in te loggen. Dit is geen website van DUO."
    },
    price: {
      en: "Free: a 10-question test (KNM and Reading). One-time payment, no subscription: $19 for 90 days with 6 timed mock exams (3 KNM, 3 Reading), or $29 for a year with a KNM summary guide.",
      zh: "免費：10 題測驗（KNM 和閱讀）。一次付費，不是訂閱制：$19 可使用 90 天，含 6 份計時模擬考（3 份 KNM、3 份閱讀）；或 $29 可使用一年，另附 KNM 重點整理。",
      nl: "Gratis: een test van 10 vragen (KNM en Lezen). Je betaalt één keer, geen abonnement: $19 voor 90 dagen, met 6 proefexamens met tijd (3 KNM, 3 Lezen). Of $29 voor een jaar, met een samenvatting van KNM."
    }
  },
  {
    id: "chickytutor",
    name: "ChickyTutor",
    kind: "ai",
    categories: ["app", "practice"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["speaking"],
    levels: ["A1", "C1"],
    cost: [0, 15],
    hours: [1, 8],
    url: "https://www.chickytutor.com/impromptu/dutch",
    note: {
      en: "An AI speaking partner for many languages, including Dutch. In the impromptu practice you pick one of 32 Dutch topics, answer out loud for up to 90 seconds without preparing, and get a report with your transcript, scores for grammar, vocabulary and structure, pronunciation and one thing to improve. Then you try again.",
      zh: "支援多種語言（包括荷語）的 AI 口說練習夥伴。在即興練習中，從 32 個荷語題目中選一個，不準備、直接開口回答最多 90 秒，之後會收到報告：你的逐字稿、文法、詞彙和結構的分數、發音，以及一個可以改進的地方。然後再試一次。",
      nl: "Een AI-partner om te spreken, in veel talen, ook in het Nederlands. Je kiest een van de 32 onderwerpen en je antwoordt hardop, zonder voorbereiding, tot 90 seconden. Je krijgt een verslag: wat je zei, punten voor grammatica, woorden en opbouw, je uitspraak en één tip. Daarna probeer je het nog een keer."
    },
    price: {
      en: "Free: limited speaking practice. Unlimited: €8 a week, €15 a month, €100 a year, or €270 once for life (sometimes €180).",
      zh: "免費：有限次數的口說練習。無限使用：每週 €8、每月 €15、每年 €100，或一次付 €270 終身使用（有時優惠價 €180）。",
      nl: "Gratis: een beetje oefenen met spreken. Onbeperkt: €8 per week, €15 per maand, €100 per jaar, of één keer €270 voor altijd (soms €180)."
    }
  },
  {
    id: "inburgerify",
    name: "Inburgerify",
    kind: "app",
    categories: ["app", "practice"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["exam"],
    levels: ["A0", "B1"],
    cost: [0, 8],
    hours: [4, 20],
    url: "https://inburgerify.nl/en/premium",
    note: {
      en: "An app to prepare for the basic exam abroad (A1), the inburgering exam (A2) and Staatsexamen NT2 Programme I (B1), with KNM and KNS. 75 lessons from A0 to B1, over 3,500 exercises for reading, listening, writing and speaking with instant feedback, 2,000 words with flashcards, a study plan and 3 full mock exams for each route. Explanations in English, Spanish, Ukrainian, Arabic and Turkish. Works on phone and computer.",
      zh: "準備海外基礎考試（A1）、入籍考試（inburgering，A2）和 Staatsexamen NT2 Programme I（B1）的 App，包含 KNM 和 KNS。75 堂課從 A0 到 B1，超過 3,500 題閱讀、聽力、寫作和口說練習，答題後立即回饋；2,000 個單字附單字卡、學習計畫，每條路線各有 3 份完整模擬考。解說提供英文、西班牙文、烏克蘭文、阿拉伯文和土耳其文。手機和電腦都能用。",
      nl: "Een app om te oefenen voor het basisexamen in het buitenland (A1), het inburgeringsexamen (A2) en Staatsexamen NT2 Programma I (B1). Ook KNM en KNS. Er zijn 75 lessen van A0 tot B1. Er zijn meer dan 3.500 oefeningen voor lezen, luisteren, schrijven en spreken. Je krijgt meteen feedback. Je leert 2.000 woorden met flashcards. Er is een studieplan en voor elk examen 3 proefexamens. De uitleg is ook in het Engels, Spaans, Oekraïens, Arabisch en Turks. Het werkt op je telefoon en computer."
    },
    price: {
      en: "Free to try. Premium (all lessons, exercises and mock exams): €7.99 a month, €19.99 for 3 months or €59.99 a year. December 2026 offer: 50% off for as long as you stay (€3.99, €9.99 or €29.99), first payment on 1 January 2027.",
      zh: "可免費試用。Premium（所有課程、練習和模擬考）：每月 €7.99、3 個月 €19.99 或每年 €59.99。2026 年 12 月優惠：只要持續訂閱就享 5 折（€3.99、€9.99 或 €29.99），2027 年 1 月 1 日才開始扣款。",
      nl: "Je kunt het gratis proberen. Premium (alle lessen, oefeningen en proefexamens): €7,99 per maand, €19,99 voor 3 maanden of €59,99 per jaar. Actie in december 2026: 50% korting zo lang je blijft (€3,99, €9,99 of €29,99). Je betaalt pas op 1 januari 2027."
    }
  },
  {
    id: "radio-biz",
    name: "Radio Biz",
    kind: "media",
    categories: ["news"],
    region: "online",
    variants: ["be"],
    cities: [],
    formats: ["self"],
    focus: ["listening"],
    levels: ["B1", "C2"],
    cost: [0, 0],
    hours: [1, 40],
    url: "https://radio-biz.be/nl/",
    note: {
      en: "Listen to Belgian radio online for free, without an account: over 140 Dutch-language stations, from VRT (Radio 1, Radio 2, Studio Brussel, MNM, Klara) to local Flemish stations. Filter by language (Nederlands), genre, news and talk, or city to hear Flemish Dutch from your region. Talk radio is at native speed, so it suits B1 and up; music stations are easy background listening at any level.",
      zh: "免費在線收聽比利時電台，不需註冊：超過 140 個荷語電台，從 VRT（Radio 1、Radio 2、Studio Brussel、MNM、Klara）到法蘭德斯各地的地方電台。可以依語言（Nederlands）、音樂類型、新聞與談話節目或城市篩選，聽聽你所在地區的法蘭德斯荷語。談話節目是母語者的正常語速，適合 B1 以上；音樂電台則適合任何程度當背景音聽。",
      nl: "Luister gratis naar Belgische radio op internet. Je hoeft geen account te maken. Er zijn meer dan 140 zenders in het Nederlands, van VRT (Radio 1, Radio 2, Studio Brussel, MNM, Klara) tot lokale zenders in Vlaanderen. Kies een taal (Nederlands), een soort muziek, nieuws en gesprekken, of een stad. Zo hoor je het Vlaams uit je regio. Op praatradio praten ze snel, dus dat is goed vanaf B1. Muziekzenders kun je op elk niveau op de achtergrond aanzetten."
    },
    price: { en: "Free, no registration needed.", zh: "免費，不需註冊。", nl: "Gratis. Je hoeft je niet te registreren." }
  },
  {
    id: "dutchgo",
    name: "DutchGo",
    kind: "app",
    categories: ["app", "practice"],
    region: "online",
    variants: ["nl"],
    cities: [],
    formats: ["self"],
    focus: ["reading", "listening", "grammar", "writing", "exam"],
    levels: ["A1", "C2"],
    cost: [0, 0],
    hours: [2, 20],
    url: "https://dutchgo.pages.dev/",
    note: {
      en: "A free Dutch study website. Reading lessons from beginner to proficient, each with Dutch audio, tap-a-word English meanings, a grammar box and a short quiz. Also a grammar lab with worked examples where you build and check your own sentences, KNM practice for the inburgering exam, and writing practice for inburgering A2 and Staatsexamen NT2 B1 with templates and model answers. No account needed.",
      zh: "免費的荷語自學網站。閱讀課從初學到精通程度，每課都有荷語音檔、點一下單字就能看英文意思、文法說明和小測驗。另有文法練習區（附例句解說，可以自己造句並檢查）、入籍考試的 KNM 練習，以及針對入籍考試 A2 和 Staatsexamen NT2 B1 寫作的練習，附範本和範例答案。不需註冊。",
      nl: "Een gratis website om Nederlands te leren. Er zijn leesteksten van beginner tot gevorderd. Bij elke tekst hoort Nederlandse audio. Je klikt op een woord en ziet de Engelse betekenis. Er is ook een stukje grammatica en een korte quiz. Verder is er een grammaticalab: je leest voorbeelden en maakt zelf zinnen. Er is oefening voor KNM (inburgering) en voor schrijven op A2 (inburgering) en B1 (Staatsexamen NT2), met voorbeelden. Je hebt geen account nodig."
    },
    price: { en: "Free.", zh: "免費。", nl: "Gratis." }
  }
];
