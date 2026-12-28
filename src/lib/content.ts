export type Lang = "en" | "tr";

const PLATFORMS = {
  commercial: [
    ["Boeing", "737 Classic · 737 NG · 737 MAX · 747 · 757 · 767 · 777 · 787"],
    ["Airbus", "A220 · A300 / A310 · A318 / A319 · A320 / A321 · A320neo · A330 · A340 · A350 · A380"],
  ],
  rotary: [
    ["Leonardo", "AW109 · AW119 · AW139 · AW169 · AW189"],
    ["Airbus Helicopters", "H125 · H130 · H135 · H145 · H155 · H160 · H175 · H215 / H225"],
  ],
  business: [
    ["Embraer", "Phenom 100 / 300 · Praetor 500 / 600 · Legacy 450 / 500 · Legacy 600 / 650 · Lineage 1000"],
    ["Bombardier", "Learjet 40 / 45 · Learjet 70 / 75 · Challenger 300 / 350 · Challenger 600 series · Global 5000 to 7500"],
    ["Dassault", "Falcon 900 · Falcon 2000 · Falcon 6X · Falcon 7X · Falcon 8X"],
  ],
};

const en = {
  nav: { groups: "Product groups", sell: "Sell your stock", how: "How we work", platforms: "Platforms", contact: "Contact", cta: "Request a quote", menu: "Menu", language: "Language" },
  chapters: { label: "Chapters", names: ["Aircraft", "Engine", "Rotables", "Expendables", "Chemicals", "The center"] },
  hero: { a: "The ", em: "center", b: " of aviation supply.", lead: "Center Aero buys, stocks and sells aircraft parts, from a single part to an entire lot.", skip: "Skip the flight" },
  journey: {
    aircraft: { title: "Every part of it.", body: "Commercial, helicopter and business aviation." },
    engine: { title: "Engine", body: "Life-limited parts, blades and vanes, fuel nozzles, accessories." },
    rotables: { title: "Rotables", body: "Wheels, brakes, actuators, valves, avionics." },
    expendables: { title: "Expendables", body: "Fasteners, seals, filters, bearings." },
    chemicals: { title: "Chemicals and ground equipment", body: "Sealants, greases and adhesives. Tow bars, jacks and stands." },
    center: { title: "Aviation never had a center. Now it does.", body: "" },
  },
  statement: "We buy from airlines, MROs and distributors. We stock across every product group. We sell to the operators and MROs that keep fleets flying.",
  groups: {
    title: "What we supply.", all: "Browse the catalog",
    items: [
      { key: "engine", label: "Engine parts", note: "Blades, vanes, nozzles, seals" },
      { key: "rotables", label: "Rotables", note: "Wheels, brakes, valves, actuators" },
      { key: "expendables", label: "Expendables", note: "Hardware, O-rings, filters, lamps" },
      { key: "chemicals", label: "Chemicals", note: "Sealants, greases, adhesives, paint" },
      { key: "ground", label: "Ground support", note: "Tooling, GSE, test equipment" },
    ],
  },
  sell: {
    title: "Surplus inventory? We buy it.",
    points: [["Single parts to entire lots", "One rotable, a mixed lot or a complete inventory."], ["Outright or on consignment", "Your choice, on every list."], ["A firm offer on your list", "Part number, quantity and condition. An Excel file is fine."]],
    cta: "Send your stock list", subject: "Stock list for Center Aero", body: "Company:\nLocation of the parts:\n\nPlease attach the stock list (part number, quantity, condition).",
  },
  how: {
    title: "Send a list. Get an offer.",
    steps: [["Send a request or a stock list", "A part you need, or stock you want to sell."], ["We review every line", "Our team checks each part and its place in the market."], ["You get a firm offer", "Buying: options by condition and lead time. Selling: a purchase offer or a consignment proposal."], ["The parts move", "Shipped to you, or into our stock."]],
  },
  platforms: { title: "The fleets we cover.", items: [["Commercial", PLATFORMS.commercial], ["Helicopters", PLATFORMS.rotary], ["Business jets", PLATFORMS.business]] as [string, string[][]][] },
  contact: {
    title: "Talk to the center.",
    need: "I need a part", needLabel: "Part number", needPlaceholder: "Part number or description", needCta: "Search parts", needAlt: "Send a full request",
    sell: "I have stock to sell", office: "Ankara, Türkiye",
  },
  footer: { tagline: "The center of aviation supply.", company: "Company", catalog: "Catalog", allParts: "All parts", request: "Request a quote", rights: "All rights reserved." },
};

export type Dictionary = typeof en;

const tr: Dictionary = {
  nav: { groups: "Ürün grupları", sell: "Stoğunu sat", how: "Nasıl çalışıyoruz", platforms: "Platformlar", contact: "İletişim", cta: "Teklif al", menu: "Menü", language: "Dil" },
  chapters: { label: "Bölümler", names: ["Uçak", "Motor", "Rotable", "Sarf", "Kimyasal", "Merkez"] },
  hero: { a: "Havacılık tedarikinin ", em: "merkezi", b: ".", lead: "Center Aero uçak parçası alır, stoklar ve satar; tek parçadan komple lota kadar.", skip: "Uçuşu geç" },
  journey: {
    aircraft: { title: "Her parçası.", body: "Sivil havacılık, helikopter ve business jet." },
    engine: { title: "Motor", body: "Ömürlü parçalar, kanatçık ve statorlar, yakıt nozulları, aksesuarlar." },
    rotables: { title: "Rotable", body: "Tekerlek, fren, aktüatör, valf, aviyonik." },
    expendables: { title: "Sarf malzemeleri", body: "Bağlantı elemanı, conta, filtre, rulman." },
    chemicals: { title: "Kimyasallar ve yer ekipmanı", body: "Sızdırmazlık, gres ve yapıştırıcı. Çekme çubuğu, kriko ve platform." },
    center: { title: "Havacılığın hiçbir merkezi olmadı. Artık var.", body: "" },
  },
  statement: "Havayollarından, MRO'lardan ve distribütörlerden alırız. Her ürün grubunda stok tutarız. Filoları uçuran operatörlere ve MRO'lara satarız.",
  groups: {
    title: "Ne tedarik ediyoruz.", all: "Kataloğa bak",
    items: [
      { key: "engine", label: "Motor parçaları", note: "Kanatçık, stator, nozul, conta" },
      { key: "rotables", label: "Rotable", note: "Tekerlek, fren, valf, aktüatör" },
      { key: "expendables", label: "Sarf malzemeleri", note: "Bağlantı elemanı, O-ring, filtre, lamba" },
      { key: "chemicals", label: "Kimyasallar", note: "Sızdırmazlık, gres, yapıştırıcı, boya" },
      { key: "ground", label: "Yer ekipmanı", note: "Takım, GSE, test cihazı" },
    ],
  },
  sell: {
    title: "Fazla stoğunuz mu var? Biz alırız.",
    points: [["Tek parçadan komple lota", "Tek bir rotable, karışık bir lot ya da bütün envanter."], ["Doğrudan alım ya da konsinye", "Her listede tercih sizin."], ["Listenize kesin teklif", "Parça numarası, adet ve kondisyon. Excel dosyası yeterli."]],
    cta: "Stok listenizi gönderin", subject: "Center Aero için stok listesi", body: "Şirket:\nParçaların bulunduğu yer:\n\nStok listesini ekleyin (parça numarası, adet, kondisyon).",
  },
  how: {
    title: "Listeyi gönderin. Teklifi alın.",
    steps: [["Talep ya da stok listesi gönderin", "İhtiyacınız olan parça ya da satmak istediğiniz stok."], ["Her satırı inceleriz", "Ekibimiz her parçaya ve piyasadaki yerine bakar."], ["Kesin teklifi alırsınız", "Alırken: kondisyon ve termine göre seçenekler. Satarken: alım teklifi ya da konsinye önerisi."], ["Parçalar yola çıkar", "Size gönderilir ya da stoğumuza girer."]],
  },
  platforms: { title: "Kapsadığımız filolar.", items: [["Sivil", PLATFORMS.commercial], ["Helikopter", PLATFORMS.rotary], ["Business jet", PLATFORMS.business]] },
  contact: {
    title: "Merkezle konuşun.",
    need: "Parçaya ihtiyacım var", needLabel: "Parça numarası", needPlaceholder: "Parça numarası ya da açıklama", needCta: "Parça ara", needAlt: "Talep formunu aç",
    sell: "Satacak stoğum var", office: "Ankara, Türkiye",
  },
  footer: { tagline: "Havacılık tedarikinin merkezi.", company: "Şirket", catalog: "Katalog", allParts: "Bütün parçalar", request: "Teklif al", rights: "Tüm hakları saklıdır." },
};

export const dictionary: Record<Lang, Dictionary> = { en, tr };
