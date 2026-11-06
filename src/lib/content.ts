export type Lang = "en" | "tr";

export type Step = { title: string; body: string };
export type Group = { key: "rotables" | "engine" | "chemicals" | "expendables" | "gse"; title: string; body: string; examples: string; ata: string };
/** Part condition codes: NE new · NS new surplus · OH overhauled · SV serviceable · AR as removed. */
export type CondCode = "NE" | "NS" | "OH" | "SV" | "AR";
/** RFQ priority classes (AOG = aircraft on ground). */
export type Urgency = "AOG" | "CRITICAL" | "ROUTINE";
export type UrgencyKey = Lowercase<Urgency>;
export type Segment = { key: "commercial" | "rotary" | "business"; label: string; blurb: string; families: { maker: string; models: string[] }[] };

const en = {
  nav: {
    vision: "Vision",
    agent: "Sell your stock",
    groups: "Product groups",
    aircraft: "Aircraft",
    how: "How we work",
    contact: "Contact",
    cta: "Request a quote",
    menu: "Menu",
  },
  hero: {
    kicker: "Aircraft parts · supply & stock purchasing",
    title: "The center of aviation supply.",
    em: "center",
    lead: "Center Aero supplies aircraft parts to airlines, MROs and operators — and buys surplus inventory, from a single part to an entire lot. One center for commercial, rotary and business aviation.",
    primary: "Request a quote",
    secondary: "Sell your inventory",
    flow: ["Quote", "Supply", "Buy", "Sell"],
    flowNote: "one partner, both sides of the trade",
    scroll: "Scroll",
    drawing: {
      type: "Boeing 737-800",
      view: "Top view · not to scale",
      span: "Wingspan 35.8 m",
      length: "Length 39.5 m",
      /** Order = product groups: rotables, engine, chemicals, expendables, gse. */
      callouts: ["ATA 32 · Landing gear", "ATA 71 · 72 · Powerplant", "ATA 57 · 28 · Wing box · fuel-tank sealant", "ATA 53 · Fuselage skin · fasteners", "ATA 09 · Towing"],
    },
    /** IATA codes for the 12 hero route origins, in the same order as the route starts. */
    stations: ["IST", "ESB", "FRA", "LHR", "AMS", "CDG", "DXB", "DOH", "JFK", "MIA", "SIN", "VIE"],
    stationsTitle: "IATA airport code",
  },
  console: {
    title: "Inventory desk",
    subtitle: "Surplus lines in review",
    searching: "In review",
    matched: "Offer made",
    offers: "offers",
    qty: "Qty",
    cond: "Cond.",
    footer: "From a single part to an entire lot — NE to AR.",
    utcLabel: "Current time, UTC (Zulu)",
    stn: "STN",
    stnTitle: "Station — IATA airport code",
    ata: "ATA",
    ataTitle: "ATA 100 chapter",
    urgency: { aog: "AOG", critical: "Critical", routine: "Routine" },
    urgencyTitle: { aog: "AOG — aircraft on ground", critical: "Critical — next available flight", routine: "Routine" },
    condTitles: { NE: "New", NS: "New surplus", OH: "Overhauled", SV: "Serviceable", AR: "As removed" },
    legend: "NE new · NS new surplus · OH overhauled · SV serviceable · AR as removed",
  },
  agent: {
    kicker: "Sell your stock",
    title: "Surplus inventory? We buy it.",
    lead: "Airlines, MROs and distributors sell us single parts and entire lots — rotables, engine material, consumables and ground equipment. Send your list; our team reviews condition, trace and demand, and comes back with a firm offer.",
    points: ["Single parts, mixed lots or complete inventories", "Every line reviewed by our team — condition, tags, trace", "Outright purchase or consignment, your choice", "Send P/N, quantity, condition and tag details — an Excel list is fine"],
  },
  marquee: {
    label: "Platforms we supply",
    note: "ICAO type designators",
  },
  claims: [
    { caption: "Supply", value: "One center", label: "for every product group and platform" },
    { caption: "Purchasing", value: "We buy stock", label: "single parts to entire lots, from airlines, MROs and distributors" },
    { caption: "Documentation", value: "Trace first", label: "condition, tags and release paperwork stated on every line" },
  ],
  how: {
    kicker: "How we work",
    title: "Two sides of the trade. One partner.",
    lead: "Whether you need a part or have parts to sell, the route is the same: a clear list, a reviewed answer, a documented handover.",
    steps: [
      {
        title: "Send a request or a stock list",
        body: "A part you need, or stock you want to sell: part number, quantity, condition and the trace you hold.",
      },
      {
        title: "We review every line",
        body: "Our team checks condition codes, tags and traceability, and where each part stands in the market.",
      },
      {
        title: "Quote or firm offer",
        body: "Buying? You get options by condition and lead time. Selling? You get a firm purchase offer — or a consignment proposal.",
      },
      {
        title: "Documented handover",
        body: "Paperwork checked before anything moves; shipped with its trace, delivered to your door or collected from your stores.",
      },
    ] as Step[],
    visuals: {
      stockTitle: "Stock list",
      stockColumns: ["P/N", "Platform", "STN", "ATA", "Cond.", "Qty"],
      requestTitle: "New request",
      rfqTitle: "Line review",
      matchTitle: "Offer",
      trackTitle: "Handover",
      trackSteps: ["Offer accepted", "Paperwork checked", "Shipped", "Delivered"],
      requestFields: ["Part number", "Quantity", "Condition", "Release cert.", "ATA chapter"],
      requestValues: ["2612-0043-01", "2", "OH", "8130-3", "32 · Landing gear"],
      request: "Line",
      supplier: "Option",
      send: "Review",
      networkNote: "Reviewed by our team",
      traceTitle: "Authorised release certificate (FAA 8130-3 / EASA Form 1)",
      leadTimes: ["Ex-stock", "2 days", "5 days"],
      listBadge: "XLSX",
      offerBadge: "Firm",
      condLegend: "NE new · NS new surplus · OH overhauled · SV serviceable",
      drawingNote: "Boeing 737-800 · main landing gear · ATA 32",
      awb: "AWB issued",
    },
  },
  groups: {
    kicker: "Product groups",
    ataLabel: "ATA 100",
    title: "Every part group. One center.",
    lead: "From serialized rotables to consumable hardware and the equipment on the ramp — the full spectrum of aviation supply, supplied and bought in one place.",
    items: [
      {
        key: "rotables",
        title: "Rotables",
        body: "Serialized, repairable components that cycle between aircraft and shop: avionics, hydraulics, pneumatics, landing gear and flight-control units.",
        examples: "LRUs · actuators · valves · wheels & brakes",
        ata: "ATA 27 · 29 · 32 · 34",
      },
      {
        key: "engine",
        title: "Engine",
        body: "Engine parts and modules for turbofan, turboprop and turboshaft powerplants — from life-limited parts to accessories and QEC.",
        examples: "LLPs · blades & vanes · fuel nozzles · accessories",
        ata: "ATA 71 – 80",
      },
      {
        key: "chemicals",
        title: "Chemicals",
        body: "Sealants, adhesives, lubricants, hydraulic fluids and coatings, with the shelf-life sensitivity chemicals demand.",
        examples: "sealants · adhesives · lubricants · fluids",
        ata: "ATA 12 · 20",
      },
      {
        key: "expendables",
        title: "Expendables",
        body: "Consumable hardware in the quantities operations really use: fasteners, seals, filters, bearings and standard parts.",
        examples: "fasteners · seals · filters · bearings",
        ata: "AN · MS · NAS",
      },
      {
        key: "gse",
        title: "Ground equipment",
        body: "Equipment for the ramp and the hangar — tow bars, ground power, jacks, stands and tooling that keep turnarounds moving.",
        examples: "tow bars · GPUs · jacks · stands · tooling",
        ata: "ATA 09 · 10 · 12",
      },
    ] as Group[],
    ataTitles: {
      rotables: "ATA 100 chapters — flight controls, hydraulic power, landing gear, navigation",
      engine: "ATA 100 chapters — powerplant, engine, fuel & control, ignition, oil, starting",
      chemicals: "ATA 100 chapters — servicing, standard practices",
      expendables: "Standard-part prefixes — AN, MS, NAS hardware",
      gse: "ATA 100 chapters — towing and taxiing, parking and mooring, servicing",
    },
    plate: {
      title: "Boeing 737-800 · where each group lives on the aircraft",
      note: "Top view · not to scale · ATA 100 chapter references",
    },
    /** CFM LEAP-1B (737 MAX) fan has 18 blades — matches the 18-blade fan drawing. */
    fanCaption: "18-blade fan · LEAP-1B",
    gearCaption: "Main landing gear · ATA 32",
    /** Item legends for the IPC-style card figures (balloon number + part). */
    sealLegend: "1 fillet seal · 2 fay seal · 3 cap seal",
    fastenerLegend: "1 NAS bolt · 2 AN960 washer · 3 MS21042 nut",
    towLegend: "1 tow head · 2 shear pin · 3 wheel set",
    segmentsTitle: "Three segments, one center",
    segments: ["Commercial", "Helicopter", "Business jet"],
    rotableLoop: ["On wing", "Removed", "Overhaul", "Serviceable"],
  },
  aircraft: {
    kicker: "Aircraft platforms",
    title: "Built around the fleets you operate.",
    lead: "Commercial airliners, helicopters and business jets — the platforms we supply parts for and buy material from, from the most common families to the newest types.",
    more: "Operating a different type, or holding stock for one? Send the part number — we will tell you what we can do.",
    lineup: {
      title: "Drawn to one scale",
      note: "Silhouettes share one scale within each segment · wingspan or rotor diameter · published manufacturer figures, rounded",
      scale: "10 m",
      span: "Wingspan",
      rotor: "Rotor diameter",
    },
    typesLabel: "types",
    segments: [
      {
        key: "commercial",
        label: "Commercial",
        blurb: "Boeing and Airbus families, from narrowbody workhorses to long-haul widebodies.",
        families: [
          { maker: "Boeing", models: ["737 Classic", "737 NG", "737 MAX", "747", "757", "767", "777", "787"] },
          { maker: "Airbus", models: ["A220", "A300 / A310", "A318 / A319", "A320 / A321", "A320neo family", "A330", "A340", "A350", "A380"] },
        ],
      },
      {
        key: "rotary",
        label: "Helicopters",
        blurb: "Leonardo and Airbus Helicopters (formerly Eurocopter) models for offshore, EMS, utility and VIP missions.",
        families: [
          { maker: "Leonardo", models: ["AW109", "AW119", "AW139", "AW169", "AW189"] },
          { maker: "Airbus Helicopters · Eurocopter", models: ["H125 / AS350", "H130 / EC130", "H135 / EC135", "H145 / EC145", "H155 / EC155", "H160", "H175", "H215 / H225"] },
        ],
      },
      {
        key: "business",
        label: "Business jets",
        blurb: "Embraer, Bombardier and Dassault Falcon families across light, super-midsize and large-cabin classes.",
        families: [
          { maker: "Embraer", models: ["Phenom 100", "Phenom 300", "Praetor 500", "Praetor 600", "Legacy 450 / 500", "Legacy 600 / 650", "Lineage 1000"] },
          { maker: "Bombardier", models: ["Learjet 40 / 45", "Learjet 70 / 75", "Challenger 300 / 350", "Challenger 604 / 605 / 650", "Global 5000 / 6000", "Global 5500 / 6500", "Global 7500"] },
          { maker: "Dassault Falcon", models: ["Falcon 900", "Falcon 2000", "Falcon 7X", "Falcon 8X", "Falcon 6X"] },
        ],
      },
    ] as Segment[],
  },
  vision: {
    kicker: "Our vision",
    title: "Aviation never had a center. Now it does.",
    body:
      "Our name is our vision: to be the center of aviation supply — the place where operators find their parts and owners of surplus find a buyer. We work alongside the airlines, MROs and suppliers that keep fleets flying.",
    closing: "A partner for the whole life of a part — from first install to final teardown.",
    tagline: "Aviation, centered.",
    stand: "Stand centerline — every route ends here.",
  },
  audiences: {
    kicker: "Who it is for",
    title: "One partner, both sides of the trade.",
    buyers: {
      title: "For operators & MROs",
      body: "Airlines, helicopter operators, business-jet fleets and maintenance organisations that need the right part, with the right paperwork.",
      points: ["Quotes across every product group and platform", "Condition and trace stated on every line", "AOG requests handled first", "One contact from quote to delivery"],
      cta: "Request a quote",
      strip: "AOG · Critical · Routine",
    },
    suppliers: {
      title: "For airlines, MROs & stockists",
      body: "Owners of surplus inventory — a single rotable, a mixed lot or a full teardown — looking for a straightforward buyer.",
      points: ["We buy single parts and entire lots", "Outright purchase or consignment", "Reviewed by our team, answered with a firm offer", "Collection and paperwork handled with you"],
      cta: "Sell your inventory",
      strip: "NE · NS · OH · SV · AR",
    },
  },
  contact: {
    kicker: "Contact",
    title: "Talk to the center.",
    lead: "Send a part number you need or a stock list you want to sell. We reply with the next step.",
    formTitle: "RFQ · stock offer",
    pn: "P/N",
    fields: { name: "Name", company: "Company", email: "Work email", need: "Part number or need", message: "Message", priority: "Priority", cond: "Acceptable condition" },
    condOptions: ["NE", "NS", "OH", "SV", "AR"] as CondCode[],
    stationLabel: "Nearest airport",
    /** Geographic fact only (airport of the HQ city). Rendered behind a SHOW_STATION flag — confirm wording with the client before launch. */
    station: "ESB · Ankara Esenboğa",
    placeholders: { name: "Your name", company: "Company", email: "name@company.com", need: "e.g. 2612-0043-01 · Qty 2 · NE/OH", message: "Need a part? Tell us the fleet and urgency. Selling stock? Paste your list — P/N, qty, condition, tag." },
    submit: "Send request",
    sending: "Sending…",
    sent: "Thank you — your request has been received. We will get back to you shortly.",
    company: "Center Havacılık A.Ş.",
    address: ["Üniversiteler Mah. 1597. Cad. 3/87", "Ankara, Türkiye"],
    addressLabel: "Headquarters",
    hoursLabel: "Response",
    hours: "Every RFQ and stock list is reviewed by our team.",
  },
  footer: {
    tagline: "The center of aviation supply.",
    columns: {
      platform: "Platform",
      groups: "Product groups",
      company: "Company",
    },
    companyLinks: ["Vision", "Contact"],
    rights: "All rights reserved.",
    language: "Language",
    legend: "Condition codes — NE new · NS new surplus · OH overhauled · SV serviceable · AR as removed",
    meta: "Ankara · UTC+3",
  },
};

export type Dictionary = typeof en;

const tr: Dictionary = {
  nav: {
    vision: "Vizyon",
    agent: "Stoğunu sat",
    groups: "Ürün grupları",
    aircraft: "Uçak platformları",
    how: "Nasıl çalışıyoruz",
    contact: "İletişim",
    cta: "Teklif al",
    menu: "Menü",
  },
  hero: {
    kicker: "Uçak parçaları · tedarik ve stok alımı",
    title: "Havacılık tedarikinin merkezi.",
    em: "merkezi",
    lead: "Center Aero havayollarına, MRO'lara ve operatörlere uçak parçası tedarik eder; tek bir parçadan komple bir lota kadar fazla stok satın alır. Sivil, helikopter ve business jet için tek merkez.",
    primary: "Teklif al",
    secondary: "Stoğunu sat",
    flow: ["Teklif", "Tedarik", "Alım", "Satım"],
    flowNote: "alımda ve satımda tek ortak",
    scroll: "Kaydır",
    drawing: {
      type: "Boeing 737-800",
      view: "Üstten görünüş · ölçeksiz",
      span: "Kanat açıklığı 35,8 m",
      length: "Uzunluk 39,5 m",
      callouts: ["ATA 32 · İniş takımı", "ATA 71 · 72 · Motor grubu", "ATA 57 · 28 · Kanat kutusu · yakıt tankı sızdırmazlığı", "ATA 53 · Gövde kaplaması · bağlantı elemanları", "ATA 09 · Çekme"],
    },
    stations: ["IST", "ESB", "FRA", "LHR", "AMS", "CDG", "DXB", "DOH", "JFK", "MIA", "SIN", "VIE"],
    stationsTitle: "IATA havalimanı kodu",
  },
  console: {
    title: "Stok masası",
    subtitle: "İncelenen fazla stok kalemleri",
    searching: "İnceleniyor",
    matched: "Teklif verildi",
    offers: "teklif",
    qty: "Adet",
    cond: "Durum",
    footer: "Tek bir parçadan komple bir lota — NE'den AR'ye.",
    utcLabel: "Şu anki saat, UTC (Zulu)",
    stn: "İST",
    stnTitle: "İstasyon — IATA havalimanı kodu",
    ata: "ATA",
    ataTitle: "ATA 100 bölümü",
    urgency: { aog: "AOG", critical: "Kritik", routine: "Rutin" },
    urgencyTitle: { aog: "AOG — uçak yerde", critical: "Kritik — ilk uygun uçuş", routine: "Rutin" },
    condTitles: { NE: "Yeni", NS: "Yeni fazla stok", OH: "Revizyonlu", SV: "Kullanıma hazır", AR: "Söküldüğü gibi" },
    legend: "NE yeni · NS yeni fazla stok · OH revizyonlu · SV kullanıma hazır · AR söküldüğü gibi",
  },
  agent: {
    kicker: "Stoğunu sat",
    title: "Fazla stoğunuz mu var? Biz alırız.",
    lead: "Havayolları, MRO'lar ve distribütörler bize tek parça ya da komple lot satar: rotable, motor malzemesi, sarf ve yer ekipmanı. Listenizi gönderin; ekibimiz durum, iz ve talebi inceler, size kesin bir teklifle döner.",
    points: ["Tek parça, karışık lot ya da komple envanter", "Her kalem ekibimizce incelenir: durum, etiket, izlenebilirlik", "Doğrudan satın alma ya da konsinye, tercih sizin", "P/N, adet, durum ve etiket bilgisini gönderin; Excel listesi yeterli"],
  },
  marquee: {
    label: "Tedarik sağladığımız platformlar",
    note: "ICAO tip kodları",
  },
  claims: [
    { caption: "Tedarik", value: "Tek merkez", label: "her ürün grubu ve her platform için" },
    { caption: "Stok alımı", value: "Stok alırız", label: "tek parçadan komple lota; havayolu, MRO ve distribütörlerden" },
    { caption: "Dokümantasyon", value: "Önce iz", label: "her kalemde durum, etiket ve sertifika bilgisi" },
  ],
  how: {
    kicker: "Nasıl çalışıyoruz",
    title: "Ticaretin iki tarafı. Tek ortak.",
    lead: "İster parçaya ihtiyacınız olsun ister satacak parçanız; yol aynıdır: net bir liste, incelenmiş bir yanıt, belgeli bir teslim.",
    steps: [
      {
        title: "Talebinizi ya da stok listenizi gönderin",
        body: "İhtiyacınız olan parça ya da satmak istediğiniz stok: parça numarası, adet, durum ve elinizdeki izlenebilirlik belgeleri.",
      },
      {
        title: "Her kalemi inceleriz",
        body: "Ekibimiz durum kodlarını, etiketleri ve izlenebilirliği kontrol eder; her parçanın piyasadaki yerine bakar.",
      },
      {
        title: "Teklif ya da kesin alım teklifi",
        body: "Alıyorsanız: durum ve teslim süresine göre seçenekler. Satıyorsanız: kesin bir satın alma teklifi ya da konsinye önerisi.",
      },
      {
        title: "Belgeli teslim",
        body: "Hiçbir şey yola çıkmadan evraklar kontrol edilir; parça iziyle birlikte gönderilir, kapınıza teslim edilir ya da deponuzdan alınır.",
      },
    ],
    visuals: {
      stockTitle: "Stok listesi",
      stockColumns: ["P/N", "Platform", "İST", "ATA", "Durum", "Adet"],
      requestTitle: "Yeni talep",
      rfqTitle: "Kalem incelemesi",
      matchTitle: "Teklif",
      trackTitle: "Teslim",
      trackSteps: ["Teklif kabul edildi", "Evraklar kontrol edildi", "Yolda", "Teslim edildi"],
      requestFields: ["Parça numarası", "Adet", "Durum", "Sertifika", "ATA bölümü"],
      requestValues: ["2612-0043-01", "2", "OH", "8130-3", "32 · İniş takımı"],
      request: "Kalem",
      supplier: "Seçenek",
      send: "İncele",
      networkNote: "Ekibimiz tarafından incelenir",
      traceTitle: "Yetkili onay sertifikası (FAA 8130-3 / EASA Form 1)",
      leadTimes: ["Stoktan", "2 gün", "5 gün"],
      listBadge: "XLSX",
      offerBadge: "Kesin",
      condLegend: "NE yeni · NS yeni fazla stok · OH revizyonlu · SV kullanıma hazır",
      drawingNote: "Boeing 737-800 · ana iniş takımı · ATA 32",
      awb: "AWB kesildi",
    },
  },
  groups: {
    kicker: "Ürün grupları",
    ataLabel: "ATA 100",
    title: "Her parça grubu. Tek merkez.",
    lead: "Seri numaralı rotable'lardan sarf donanımına ve apron ekipmanına kadar havacılık tedarikinin tüm yelpazesi; tek bir yerde tedarik edilir ve satın alınır.",
    items: [
      {
        key: "rotables",
        title: "Rotable",
        body: "Uçak ile atölye arasında döngü halinde çalışan, seri numaralı ve onarılabilir bileşenler: aviyonik, hidrolik, pnömatik, iniş takımı ve uçuş kontrol üniteleri.",
        examples: "LRU · aktüatör · valf · tekerlek ve fren",
        ata: "ATA 27 · 29 · 32 · 34",
      },
      {
        key: "engine",
        title: "Motor",
        body: "Turbofan, turboprop ve turboşaft motorlar için parça ve modüller; ömür sınırlı parçalardan aksesuar ve QEC'e kadar.",
        examples: "LLP · kanatçık ve stator · yakıt nozulu · aksesuar",
        ata: "ATA 71 – 80",
      },
      {
        key: "chemicals",
        title: "Kimyasallar",
        body: "Sızdırmazlık malzemeleri, yapıştırıcılar, yağlayıcılar, hidrolik sıvılar ve kaplamalar; kimyasalların gerektirdiği raf ömrü hassasiyetiyle.",
        examples: "sızdırmazlık · yapıştırıcı · yağlayıcı · sıvılar",
        ata: "ATA 12 · 20",
      },
      {
        key: "expendables",
        title: "Sarf malzemeleri",
        body: "Operasyonun gerçekten kullandığı adetlerde sarf donanımı: bağlantı elemanları, contalar, filtreler, rulmanlar ve standart parçalar.",
        examples: "bağlantı elemanı · conta · filtre · rulman",
        ata: "AN · MS · NAS",
      },
      {
        key: "gse",
        title: "Yer ekipmanları",
        body: "Apron ve hangar için ekipman: çekme çubukları, yer güç üniteleri, krikolar, platformlar ve takımlar; turnaround'ları akışta tutar.",
        examples: "çekme çubuğu · GPU · kriko · platform · takım",
        ata: "ATA 09 · 10 · 12",
      },
    ],
    ataTitles: {
      rotables: "ATA 100 bölümleri — uçuş kontrolleri, hidrolik güç, iniş takımı, seyrüsefer",
      engine: "ATA 100 bölümleri — motor grubu, motor, yakıt ve kontrol, ateşleme, yağ, çalıştırma",
      chemicals: "ATA 100 bölümleri — servis, standart uygulamalar",
      expendables: "Standart parça ön ekleri — AN, MS, NAS donanım",
      gse: "ATA 100 bölümleri — çekme ve taksi, park ve bağlama, servis",
    },
    plate: {
      title: "Boeing 737-800 · her grubun uçaktaki yeri",
      note: "Üstten görünüş · ölçeksiz · ATA 100 bölüm referansları",
    },
    fanCaption: "18 kanatçıklı fan · LEAP-1B",
    gearCaption: "Ana iniş takımı · ATA 32",
    sealLegend: "1 kenar fitili · 2 ara yüzey sızdırmazlığı · 3 kapak sızdırmazlığı",
    fastenerLegend: "1 NAS cıvata · 2 AN960 pul · 3 MS21042 somun",
    towLegend: "1 çekme başlığı · 2 kesme pimi · 3 tekerlek takımı",
    segmentsTitle: "Üç segment, tek merkez",
    segments: ["Sivil", "Helikopter", "Business jet"],
    rotableLoop: ["Uçakta", "Söküldü", "Revizyon", "Kullanıma hazır"],
  },
  aircraft: {
    kicker: "Uçak platformları",
    title: "İşlettiğiniz filolar etrafında kurgulandı.",
    lead: "Sivil yolcu uçakları, helikopterler ve business jetler; parça tedarik ettiğimiz ve malzeme satın aldığımız platformlar, en yaygın ailelerden en yeni tiplere kadar.",
    more: "Farklı bir tip mi işletiyorsunuz ya da onun stoğu mu elinizde? Parça numarasını gönderin; neler yapabileceğimizi söyleyelim.",
    lineup: {
      title: "Tek ölçekte çizim",
      note: "Siluetler her segment içinde tek ölçeği paylaşır · kanat açıklığı ya da rotor çapı · yayımlanmış üretici değerleri, yuvarlatılmış",
      scale: "10 m",
      span: "Kanat açıklığı",
      rotor: "Rotor çapı",
    },
    typesLabel: "tip",
    segments: [
      {
        key: "commercial",
        label: "Sivil",
        blurb: "Boeing ve Airbus aileleri; dar gövdeli iş atlarından uzun menzilli geniş gövdelilere.",
        families: [
          { maker: "Boeing", models: ["737 Classic", "737 NG", "737 MAX", "747", "757", "767", "777", "787"] },
          { maker: "Airbus", models: ["A220", "A300 / A310", "A318 / A319", "A320 / A321", "A320neo ailesi", "A330", "A340", "A350", "A380"] },
        ],
      },
      {
        key: "rotary",
        label: "Helikopter",
        blurb: "Offshore, ambulans, genel maksat ve VIP görevleri için Leonardo ve Airbus Helicopters (eski adıyla Eurocopter) modelleri.",
        families: [
          { maker: "Leonardo", models: ["AW109", "AW119", "AW139", "AW169", "AW189"] },
          { maker: "Airbus Helicopters · Eurocopter", models: ["H125 / AS350", "H130 / EC130", "H135 / EC135", "H145 / EC145", "H155 / EC155", "H160", "H175", "H215 / H225"] },
        ],
      },
      {
        key: "business",
        label: "Business jet",
        blurb: "Hafif, süper orta ve geniş kabin sınıflarında Embraer, Bombardier ve Dassault Falcon aileleri.",
        families: [
          { maker: "Embraer", models: ["Phenom 100", "Phenom 300", "Praetor 500", "Praetor 600", "Legacy 450 / 500", "Legacy 600 / 650", "Lineage 1000"] },
          { maker: "Bombardier", models: ["Learjet 40 / 45", "Learjet 70 / 75", "Challenger 300 / 350", "Challenger 604 / 605 / 650", "Global 5000 / 6000", "Global 5500 / 6500", "Global 7500"] },
          { maker: "Dassault Falcon", models: ["Falcon 900", "Falcon 2000", "Falcon 7X", "Falcon 8X", "Falcon 6X"] },
        ],
      },
    ],
  },
  vision: {
    kicker: "Vizyonumuz",
    title: "Havacılığın hiç bir merkezi olmadı. Artık var.",
    body:
      "Adımız vizyonumuzdur: havacılık tedarikinin merkezi olmak; operatörlerin parçasını, fazla stok sahiplerinin alıcısını bulduğu yer. Filoları uçuran havayolları, MRO'lar ve tedarikçilerle yan yana çalışırız.",
    closing: "Bir parçanın tüm ömrü boyunca ortak: ilk montajdan son sökümüne kadar.",
    tagline: "Havacılık, merkezde.",
    stand: "Park hattı — her rota burada biter.",
  },
  audiences: {
    kicker: "Kimin için",
    title: "Tek ortak, ticaretin iki tarafı.",
    buyers: {
      title: "Operatörler ve MRO'lar için",
      body: "Doğru parçaya, doğru evrakla ihtiyaç duyan havayolları, helikopter operatörleri, business jet filoları ve bakım kuruluşları.",
      points: ["Her ürün grubu ve platform için teklif", "Her kalemde durum ve izlenebilirlik bilgisi", "AOG talepleri önce ele alınır", "Tekliften teslimata tek muhatap"],
      cta: "Teklif al",
      strip: "AOG · Kritik · Rutin",
    },
    suppliers: {
      title: "Havayolları, MRO'lar ve stokçular için",
      body: "Tek bir rotable'dan karışık bir lota ya da komple bir sökümden çıkan envantere kadar fazla stoğu olan ve net bir alıcı arayanlar.",
      points: ["Tek parça da alırız, komple lot da", "Doğrudan satın alma ya da konsinye", "Ekibimizce incelenir, kesin teklifle yanıtlanır", "Teslim alma ve evrak süreci sizinle birlikte"],
      cta: "Stoğunu sat",
      strip: "NE · NS · OH · SV · AR",
    },
  },
  contact: {
    kicker: "İletişim",
    title: "Merkezle konuşun.",
    lead: "İhtiyacınız olan parça numarasını ya da satmak istediğiniz stok listesini gönderin. Bir sonraki adımla dönelim.",
    formTitle: "RFQ · stok teklifi",
    pn: "P/N",
    fields: { name: "Ad Soyad", company: "Şirket", email: "İş e-postası", need: "Parça numarası veya ihtiyaç", message: "Mesaj", priority: "Öncelik", cond: "Kabul edilen durum" },
    condOptions: ["NE", "NS", "OH", "SV", "AR"],
    stationLabel: "En yakın havalimanı",
    station: "ESB · Ankara Esenboğa",
    placeholders: { name: "Adınız", company: "Şirket", email: "ad@sirket.com", need: "örn. 2612-0043-01 · 2 adet · NE/OH", message: "Parça mı lazım? Filoyu ve aciliyeti yazın. Stok mu satıyorsunuz? Listenizi yapıştırın: P/N, adet, durum, etiket." },
    submit: "Talep gönder",
    sending: "Gönderiliyor…",
    sent: "Teşekkürler; talebiniz alındı. Kısa süre içinde size dönüş yapacağız.",
    company: "Center Havacılık A.Ş.",
    address: ["Üniversiteler Mah. 1597. Cad. 3/87", "Ankara, Türkiye"],
    addressLabel: "Merkez",
    hoursLabel: "Yanıt",
    hours: "Her RFQ ve stok listesi ekibimizce incelenir.",
  },
  footer: {
    tagline: "Havacılık tedarikinin merkezi.",
    columns: {
      platform: "Platform",
      groups: "Ürün grupları",
      company: "Şirket",
    },
    companyLinks: ["Vizyon", "İletişim"],
    rights: "Tüm hakları saklıdır.",
    language: "Dil",
    legend: "Durum kodları — NE yeni · NS yeni fazla stok · OH revizyonlu · SV kullanıma hazır · AR söküldüğü gibi",
    meta: "Ankara · UTC+3",
  },
};

export const dictionary: Record<Lang, Dictionary> = { en, tr };

/** Language-neutral platform strip (two rows). */
export const PLATFORM_ROWS: string[][] = [
  ["Boeing 737", "Boeing 747", "Boeing 757", "Boeing 767", "Boeing 777", "Boeing 787", "Airbus A220", "Airbus A320 family", "Airbus A330", "Airbus A340", "Airbus A350", "Airbus A380"],
  ["Leonardo AW139", "Leonardo AW169", "Leonardo AW189", "Airbus H125", "Airbus H135", "Airbus H145", "Airbus H160", "Airbus H175", "Embraer Phenom 300", "Embraer Praetor 600", "Bombardier Challenger 350", "Bombardier Global 7500", "Dassault Falcon 7X", "Dassault Falcon 8X", "Dassault Falcon 6X"],
];

type ConsoleRequest = {
  pn: string;
  platform: string;
  /** IATA station of the requesting party. */
  stn: string;
  /** ATA 100 chapter, or "—" for off-aircraft ground equipment. */
  ata: string;
  qty: number;
  cond: CondCode;
  urgency: Urgency;
  offers: number;
  time: string;
};

/**
 * Illustrative requests for the hero console — part numbers, stations, quantities,
 * ATA chapters and urgencies are examples, not real inventory or real traffic.
 */
export const CONSOLE_REQUESTS = [
  { pn: "2612-0043-01", platform: "Boeing 737-800", stn: "IST", ata: "32", qty: 2, cond: "OH", urgency: "ROUTINE", offers: 5, time: "1.6s" },
  { pn: "A329-1062-01", platform: "Airbus A320neo", stn: "FRA", ata: "29", qty: 1, cond: "NE", urgency: "ROUTINE", offers: 3, time: "2.1s" },
  { pn: "5320-V0035-1", platform: "Leonardo AW139", stn: "ESB", ata: "62", qty: 4, cond: "NS", urgency: "ROUTINE", offers: 4, time: "1.9s" },
  { pn: "F7X-2210-05", platform: "Dassault Falcon 7X", stn: "DXB", ata: "27", qty: 1, cond: "SV", urgency: "ROUTINE", offers: 2, time: "2.4s" },
  { pn: "MS21042L3", platform: "Expendable · multi-platform", stn: "AMS", ata: "20", qty: 500, cond: "NE", urgency: "ROUTINE", offers: 6, time: "1.2s" },
  { pn: "GPU-28V-400", platform: "Ground equipment", stn: "LHR", ata: "—", qty: 1, cond: "NE", urgency: "ROUTINE", offers: 3, time: "2.0s" },
  { pn: "EC145-8100-3", platform: "Airbus H145", stn: "VIE", ata: "32", qty: 2, cond: "OH", urgency: "ROUTINE", offers: 4, time: "1.8s" },
  { pn: "PH300-3300-01", platform: "Embraer Phenom 300", stn: "JFK", ata: "34", qty: 1, cond: "NE", urgency: "ROUTINE", offers: 3, time: "2.2s" },
  { pn: "CH350-0871-02", platform: "Bombardier Challenger 350", stn: "DOH", ata: "27", qty: 2, cond: "SV", urgency: "ROUTINE", offers: 3, time: "1.7s" },
  { pn: "787-4410-11", platform: "Boeing 787-9", stn: "SIN", ata: "72", qty: 1, cond: "NE", urgency: "ROUTINE", offers: 4, time: "1.5s" },
] as const satisfies readonly ConsoleRequest[];
