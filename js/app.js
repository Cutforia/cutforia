/* ---------- Einstellungen ----------
   PRICE: Preis pro Hose in CHF.
   PHOTOS: Hier könnt ihr pro Modell ein eigenes Foto eintragen (URL oder Dateiname, z. B. "chino.jpg").
   Leer lassen = gezeichnete Hose. */
const PRICE = 89;
/* Längenbereich der fertigen Hose. LEN_MAX = Innenbeinlänge der ungekürzten Hose vom Lieferanten (bitte mit dem Lieferanten bestätigen). */
const LEN_MIN = 60, LEN_MAX = 100;
/* Angaben zum Model auf den Fotos, z.B. {height: "1,78 m", wears: "88 cm"}. Leer lassen, solange unbekannt. */
const MODEL_INFO = {height: "", wears: ""};
const LOGO = "images/brand/logo-mark.png";
/* Welche Ansicht läuft: class="web" auf <html> = Website. Setzt index.html je nach Gerät (Handy = App), computer.html immer, handy.html nie */
const WEB = document.documentElement.classList.contains("web");
/* Datenschutz-Hinweis (bleibt auf der Startseite, bis man OK drückt) und Startanimation: für Website und App getrennt gemerkt */
const NOTICE_KEY = WEB ? "privacyOkWeb" : "privacyOk", SPLASH_KEY = WEB ? "seenSplashWeb" : "seenSplash";
const PHOTOS = {
  "Chino Classic": "images/photos/chino-classic.jpg",
  "Denim Straight": "images/photos/denim-straight.jpg",
  "Cargo Field": "images/photos/cargo-field.jpg",
  "Cord Retro": "images/photos/cord-retro.jpg",
  "Wool Office": "images/photos/wool-office.jpg",
  "Wide Leg": "images/photos/wide-leg.jpg",
  "Linen Breeze": "images/photos/linen-breeze.jpg",
  "Tailored Straight": "images/photos/tailored-straight.jpg",
  "Relaxed Denim": "images/photos/relaxed-denim.jpg",
  "Utility Workwear": "images/photos/utility-workwear.jpg"
};

/* Startseite und Warenkorb: Produktbild der Hose (flach liegend, von vorne) */
const CARD = {
  "Chino Classic": "images/card/chino-classic.jpg",
  "Denim Straight": "images/card/denim-straight.jpg",
  "Cargo Field": "images/card/cargo-field.jpg",
  "Cord Retro": "images/card/cord-retro.jpg",
  "Wool Office": "images/card/wool-office.jpg",
  "Wide Leg": "images/card/wide-leg.jpg",
  "Linen Breeze": "images/card/linen-breeze.jpg",
  "Tailored Straight": "images/card/tailored-straight.jpg",
  "Relaxed Denim": "images/card/relaxed-denim.jpg",
  "Utility Workwear": "images/card/utility-workwear.jpg"
};

/* Bilder mit anderen Schuhen: gleiches Format wie VIEWS, pro Modell und Schuh, z.B.
   VIEWS_SHOE["Chino Classic"] = {flat: {seq:[...], crotch:51, hem:85, ar:"534/690", bg:"#..."}, heel: {...}}.
   Fehlt ein Eintrag, zeigt die App die Sneaker-Bilder mit dem Hinweis «Im Bild: Sneaker». */
const VIEWS_SHOE = {};

/* Einzelansichten pro Modell für die Drehung auf der Produktseite.
   Entweder 3 Bilder (vorne, Seite, hinten; die zweite Seite wird gespiegelt)
   oder ein Objekt mit 8 Bildern in 45°-Schritten (f) bzw. einer ganzen Drehung aus einem Video (seq), plus Schritt- und Saumhöhe in %. */
const VIEWS = {
  "Chino Classic": {seq: ["images/views/chino-classic.jpg", "images/views/chino-classic-2.jpg", "images/views/chino-classic-3.jpg", "images/views/chino-classic-4.jpg", "images/views/chino-classic-5.jpg", "images/views/chino-classic-6.jpg", "images/views/chino-classic-7.jpg", "images/views/chino-classic-8.jpg", "images/views/chino-classic-9.jpg", "images/views/chino-classic-10.jpg", "images/views/chino-classic-11.jpg", "images/views/chino-classic-12.jpg", "images/views/chino-classic-13.jpg", "images/views/chino-classic-14.jpg", "images/views/chino-classic-15.jpg", "images/views/chino-classic-16.jpg", "images/views/chino-classic-17.jpg", "images/views/chino-classic-18.jpg", "images/views/chino-classic-19.jpg", "images/views/chino-classic-20.jpg", "images/views/chino-classic-21.jpg", "images/views/chino-classic-22.jpg", "images/views/chino-classic-23.jpg", "images/views/chino-classic-24.jpg", "images/views/chino-classic-25.jpg", "images/views/chino-classic-26.jpg", "images/views/chino-classic-27.jpg", "images/views/chino-classic-28.jpg", "images/views/chino-classic-29.jpg", "images/views/chino-classic-30.jpg", "images/views/chino-classic-31.jpg", "images/views/chino-classic-32.jpg", "images/views/chino-classic-33.jpg", "images/views/chino-classic-34.jpg", "images/views/chino-classic-35.jpg", "images/views/chino-classic-36.jpg", "images/views/chino-classic-37.jpg", "images/views/chino-classic-38.jpg", "images/views/chino-classic-39.jpg", "images/views/chino-classic-40.jpg"], crotch: 51, hem: 85, ar: "534/690", bg: "#A29991"},
  "Denim Straight": {seq: ["images/views/denim-straight.jpg", "images/views/denim-straight-2.jpg", "images/views/denim-straight-3.jpg", "images/views/denim-straight-4.jpg", "images/views/denim-straight-5.jpg", "images/views/denim-straight-6.jpg", "images/views/denim-straight-7.jpg", "images/views/denim-straight-8.jpg", "images/views/denim-straight-9.jpg", "images/views/denim-straight-10.jpg", "images/views/denim-straight-11.jpg", "images/views/denim-straight-12.jpg", "images/views/denim-straight-13.jpg", "images/views/denim-straight-14.jpg", "images/views/denim-straight-15.jpg", "images/views/denim-straight-16.jpg", "images/views/denim-straight-17.jpg", "images/views/denim-straight-18.jpg", "images/views/denim-straight-19.jpg", "images/views/denim-straight-20.jpg", "images/views/denim-straight-21.jpg", "images/views/denim-straight-22.jpg", "images/views/denim-straight-23.jpg", "images/views/denim-straight-24.jpg", "images/views/denim-straight-25.jpg", "images/views/denim-straight-26.jpg", "images/views/denim-straight-27.jpg", "images/views/denim-straight-28.jpg", "images/views/denim-straight-29.jpg", "images/views/denim-straight-30.jpg", "images/views/denim-straight-31.jpg", "images/views/denim-straight-32.jpg", "images/views/denim-straight-33.jpg", "images/views/denim-straight-34.jpg", "images/views/denim-straight-35.jpg", "images/views/denim-straight-36.jpg", "images/views/denim-straight-37.jpg", "images/views/denim-straight-38.jpg", "images/views/denim-straight-39.jpg", "images/views/denim-straight-40.jpg"], crotch: 51, hem: 85, ar: "534/690", bg: "#A19D97"},
  "Cargo Field": {seq: ["images/views/cargo-field.jpg", "images/views/cargo-field-2.jpg", "images/views/cargo-field-3.jpg", "images/views/cargo-field-4.jpg", "images/views/cargo-field-5.jpg", "images/views/cargo-field-6.jpg", "images/views/cargo-field-7.jpg", "images/views/cargo-field-8.jpg", "images/views/cargo-field-9.jpg", "images/views/cargo-field-10.jpg", "images/views/cargo-field-11.jpg", "images/views/cargo-field-12.jpg", "images/views/cargo-field-13.jpg", "images/views/cargo-field-14.jpg", "images/views/cargo-field-15.jpg", "images/views/cargo-field-16.jpg", "images/views/cargo-field-17.jpg", "images/views/cargo-field-18.jpg", "images/views/cargo-field-19.jpg", "images/views/cargo-field-20.jpg", "images/views/cargo-field-21.jpg", "images/views/cargo-field-22.jpg", "images/views/cargo-field-23.jpg", "images/views/cargo-field-24.jpg", "images/views/cargo-field-25.jpg", "images/views/cargo-field-26.jpg", "images/views/cargo-field-27.jpg", "images/views/cargo-field-28.jpg", "images/views/cargo-field-29.jpg", "images/views/cargo-field-30.jpg", "images/views/cargo-field-31.jpg", "images/views/cargo-field-32.jpg", "images/views/cargo-field-33.jpg", "images/views/cargo-field-34.jpg", "images/views/cargo-field-35.jpg", "images/views/cargo-field-36.jpg", "images/views/cargo-field-37.jpg", "images/views/cargo-field-38.jpg", "images/views/cargo-field-39.jpg", "images/views/cargo-field-40.jpg"], crotch: 51, hem: 85, ar: "534/690", bg: "#9C978F"},
  "Cord Retro": {seq: ["images/views/cord-retro.jpg", "images/views/cord-retro-2.jpg", "images/views/cord-retro-3.jpg", "images/views/cord-retro-4.jpg", "images/views/cord-retro-5.jpg", "images/views/cord-retro-6.jpg", "images/views/cord-retro-7.jpg", "images/views/cord-retro-8.jpg", "images/views/cord-retro-9.jpg", "images/views/cord-retro-10.jpg", "images/views/cord-retro-11.jpg", "images/views/cord-retro-12.jpg", "images/views/cord-retro-13.jpg", "images/views/cord-retro-14.jpg", "images/views/cord-retro-15.jpg", "images/views/cord-retro-16.jpg", "images/views/cord-retro-17.jpg", "images/views/cord-retro-18.jpg", "images/views/cord-retro-19.jpg", "images/views/cord-retro-20.jpg", "images/views/cord-retro-21.jpg", "images/views/cord-retro-22.jpg", "images/views/cord-retro-23.jpg", "images/views/cord-retro-24.jpg", "images/views/cord-retro-25.jpg", "images/views/cord-retro-26.jpg", "images/views/cord-retro-27.jpg", "images/views/cord-retro-28.jpg", "images/views/cord-retro-29.jpg", "images/views/cord-retro-30.jpg", "images/views/cord-retro-31.jpg", "images/views/cord-retro-32.jpg", "images/views/cord-retro-33.jpg", "images/views/cord-retro-34.jpg", "images/views/cord-retro-35.jpg", "images/views/cord-retro-36.jpg", "images/views/cord-retro-37.jpg", "images/views/cord-retro-38.jpg", "images/views/cord-retro-39.jpg", "images/views/cord-retro-40.jpg"], crotch: 51, hem: 85, ar: "534/690", bg: "#9C978F"},
  "Wool Office": {seq: ["images/views/wool-office.jpg", "images/views/wool-office-2.jpg", "images/views/wool-office-3.jpg", "images/views/wool-office-4.jpg", "images/views/wool-office-5.jpg", "images/views/wool-office-6.jpg", "images/views/wool-office-7.jpg", "images/views/wool-office-8.jpg", "images/views/wool-office-9.jpg", "images/views/wool-office-10.jpg", "images/views/wool-office-11.jpg", "images/views/wool-office-12.jpg", "images/views/wool-office-13.jpg", "images/views/wool-office-14.jpg", "images/views/wool-office-15.jpg", "images/views/wool-office-16.jpg", "images/views/wool-office-17.jpg", "images/views/wool-office-18.jpg", "images/views/wool-office-19.jpg", "images/views/wool-office-20.jpg", "images/views/wool-office-21.jpg", "images/views/wool-office-22.jpg", "images/views/wool-office-23.jpg", "images/views/wool-office-24.jpg", "images/views/wool-office-25.jpg", "images/views/wool-office-26.jpg", "images/views/wool-office-27.jpg", "images/views/wool-office-28.jpg", "images/views/wool-office-29.jpg", "images/views/wool-office-30.jpg", "images/views/wool-office-31.jpg", "images/views/wool-office-32.jpg", "images/views/wool-office-33.jpg", "images/views/wool-office-34.jpg", "images/views/wool-office-35.jpg", "images/views/wool-office-36.jpg", "images/views/wool-office-37.jpg", "images/views/wool-office-38.jpg", "images/views/wool-office-39.jpg", "images/views/wool-office-40.jpg"], crotch: 51, hem: 85, ar: "534/690", bg: "#AEAAA3"},
  "Wide Leg": {seq: ["images/views/wide-leg.jpg", "images/views/wide-leg-2.jpg", "images/views/wide-leg-3.jpg", "images/views/wide-leg-4.jpg", "images/views/wide-leg-5.jpg", "images/views/wide-leg-6.jpg", "images/views/wide-leg-7.jpg", "images/views/wide-leg-8.jpg", "images/views/wide-leg-9.jpg", "images/views/wide-leg-10.jpg", "images/views/wide-leg-11.jpg", "images/views/wide-leg-12.jpg", "images/views/wide-leg-13.jpg", "images/views/wide-leg-14.jpg", "images/views/wide-leg-15.jpg", "images/views/wide-leg-16.jpg", "images/views/wide-leg-17.jpg", "images/views/wide-leg-18.jpg", "images/views/wide-leg-19.jpg", "images/views/wide-leg-20.jpg", "images/views/wide-leg-21.jpg", "images/views/wide-leg-22.jpg", "images/views/wide-leg-23.jpg", "images/views/wide-leg-24.jpg", "images/views/wide-leg-25.jpg", "images/views/wide-leg-26.jpg", "images/views/wide-leg-27.jpg", "images/views/wide-leg-28.jpg", "images/views/wide-leg-29.jpg", "images/views/wide-leg-30.jpg", "images/views/wide-leg-31.jpg", "images/views/wide-leg-32.jpg", "images/views/wide-leg-33.jpg", "images/views/wide-leg-34.jpg", "images/views/wide-leg-35.jpg", "images/views/wide-leg-36.jpg", "images/views/wide-leg-37.jpg", "images/views/wide-leg-38.jpg", "images/views/wide-leg-39.jpg", "images/views/wide-leg-40.jpg"], crotch: 51, hem: 85, ar: "534/690", bg: "#9F9C96"},
  "Linen Breeze": {seq: ["images/views/linen-breeze.jpg", "images/views/linen-breeze-2.jpg", "images/views/linen-breeze-3.jpg", "images/views/linen-breeze-4.jpg", "images/views/linen-breeze-5.jpg", "images/views/linen-breeze-6.jpg", "images/views/linen-breeze-7.jpg", "images/views/linen-breeze-8.jpg", "images/views/linen-breeze-9.jpg", "images/views/linen-breeze-10.jpg", "images/views/linen-breeze-11.jpg", "images/views/linen-breeze-12.jpg", "images/views/linen-breeze-13.jpg", "images/views/linen-breeze-14.jpg", "images/views/linen-breeze-15.jpg", "images/views/linen-breeze-16.jpg", "images/views/linen-breeze-17.jpg", "images/views/linen-breeze-18.jpg", "images/views/linen-breeze-19.jpg", "images/views/linen-breeze-20.jpg", "images/views/linen-breeze-21.jpg", "images/views/linen-breeze-22.jpg", "images/views/linen-breeze-23.jpg", "images/views/linen-breeze-24.jpg", "images/views/linen-breeze-25.jpg", "images/views/linen-breeze-26.jpg", "images/views/linen-breeze-27.jpg", "images/views/linen-breeze-28.jpg", "images/views/linen-breeze-29.jpg", "images/views/linen-breeze-30.jpg", "images/views/linen-breeze-31.jpg", "images/views/linen-breeze-32.jpg", "images/views/linen-breeze-33.jpg", "images/views/linen-breeze-34.jpg", "images/views/linen-breeze-35.jpg", "images/views/linen-breeze-36.jpg", "images/views/linen-breeze-37.jpg", "images/views/linen-breeze-38.jpg", "images/views/linen-breeze-39.jpg", "images/views/linen-breeze-40.jpg"], crotch: 51, hem: 85, ar: "534/690", bg: "#9C9890"},
  "Tailored Straight": ["images/views/tailored-straight.jpg", "images/views/tailored-straight-2.jpg", "images/views/tailored-straight-3.jpg"],
  "Relaxed Denim": ["images/views/relaxed-denim.jpg", "images/views/relaxed-denim-2.jpg", "images/views/relaxed-denim-3.jpg"],
  "Utility Workwear": {seq: ["images/views/utility-workwear.jpg", "images/views/utility-workwear-2.jpg", "images/views/utility-workwear-3.jpg", "images/views/utility-workwear-4.jpg", "images/views/utility-workwear-5.jpg", "images/views/utility-workwear-6.jpg", "images/views/utility-workwear-7.jpg", "images/views/utility-workwear-8.jpg", "images/views/utility-workwear-9.jpg", "images/views/utility-workwear-10.jpg", "images/views/utility-workwear-11.jpg", "images/views/utility-workwear-12.jpg", "images/views/utility-workwear-13.jpg", "images/views/utility-workwear-14.jpg", "images/views/utility-workwear-15.jpg", "images/views/utility-workwear-16.jpg", "images/views/utility-workwear-17.jpg", "images/views/utility-workwear-18.jpg", "images/views/utility-workwear-19.jpg", "images/views/utility-workwear-20.jpg", "images/views/utility-workwear-21.jpg", "images/views/utility-workwear-22.jpg", "images/views/utility-workwear-23.jpg", "images/views/utility-workwear-24.jpg", "images/views/utility-workwear-25.jpg", "images/views/utility-workwear-26.jpg", "images/views/utility-workwear-27.jpg", "images/views/utility-workwear-28.jpg", "images/views/utility-workwear-29.jpg", "images/views/utility-workwear-30.jpg", "images/views/utility-workwear-31.jpg", "images/views/utility-workwear-32.jpg", "images/views/utility-workwear-33.jpg", "images/views/utility-workwear-34.jpg", "images/views/utility-workwear-35.jpg", "images/views/utility-workwear-36.jpg", "images/views/utility-workwear-37.jpg", "images/views/utility-workwear-38.jpg", "images/views/utility-workwear-39.jpg", "images/views/utility-workwear-40.jpg"], crotch: 51, hem: 85, ar: "534/690", bg: "#A7A39D"}
};

/* comp = Stoffzusammensetzung in %, fit = Schnitt, rise/thigh/hem = Leibhöhe, Oberschenkelweite, Fussweite in cm (Grösse 38),
   gsm = Stoffgewicht, care = Pflege. ALL_M = alle Modelle; im Prototyp zeigt der Shop nur SHOWN_MODELS (community.js). */
const ALL_M = [
  {n:"Chino Classic",     c:"#CDBBA0", t:"chino",     cat:["Chinos & Cord"],     f:"Baumwoll-Twill",    comp:[["Baumwolle",97],["Elastan",3]],  fit:"Wide Leg, gerade fallend, Bundfalten", rise:30, thigh:36, hem:31, gsm:"260 g/m², leichter Stretch", care:"30 °C Schonwaschgang, auf links"},
  {n:"Denim Straight",    c:"#8FAACB", t:"denim",     cat:["Jeans"],      f:"Denim, 12 oz",      comp:[["Baumwolle",98],["Elastan",2]],  fit:"Wide Leg, gerade fallend, hohe Leibhöhe", rise:31, thigh:35, hem:30, gsm:"12 oz (ca. 400 g/m²)", care:"30 °C, auf links, nicht in den Trockner"},
  {n:"Cargo Field",       c:"#5E6544", t:"cargo",     cat:["Cargo & Utility"],     f:"Baumwoll-Canvas",   comp:[["Baumwolle",100]],               fit:"Wide Leg, gerade fallend, Seitentaschen", rise:30, thigh:37, hem:32, gsm:"280 g/m²", care:"40 °C"},
  {n:"Cord Retro",        c:"#6B4428", t:"cord",      cat:["Chinos & Cord"], f:"Feincord",          comp:[["Baumwolle",98],["Elastan",2]],  fit:"Wide Leg, gerade fallend, mittlere Leibhöhe", rise:30, thigh:36, hem:31, gsm:"300 g/m², 16 Wale", care:"30 °C, auf links"},
  {n:"Wool Office",       c:"#2E2E30", t:"office",    cat:["Stoffhosen"], f:"Wollmischung",      comp:[["Polyester",54],["Schurwolle",44],["Elastan",2]], fit:"Wide Leg, gerade fallend, Bundfalten", rise:30, thigh:36, hem:31, gsm:"230 g/m²", care:"Handwäsche oder Reinigung"},
  {n:"Wide Leg",          c:"#1E1D1E", t:"wide",      cat:["Stoffhosen"], f:"Viskose-Crêpe",     comp:[["Viskose",100]],                 fit:"Wide Leg, gerade fallend, hohe Leibhöhe", rise:32, thigh:38, hem:34, gsm:"180 g/m², fliessend", care:"30 °C Handwäsche"},
  {n:"Linen Breeze",      c:"#D9CFBF", t:"wide",  tex:"linen", cat:["Leinen"], f:"Leinen", comp:[["Leinen",100]],          fit:"Wide Leg, gerade fallend, Bundfalten", rise:31, thigh:37, hem:33, gsm:"190 g/m²", care:"30 °C, feucht bügeln"},
  {n:"Tailored Straight", c:"#1F2433", t:"office",    cat:["Stoffhosen"], f:"Stretch-Gabardine", comp:[["Polyester",64],["Viskose",32],["Elastan",4]], fit:"Wide Leg, gerade fallend, mit Bügelfalte", rise:30, thigh:34, hem:29, gsm:"240 g/m², Stretch", care:"30 °C, wenig bügeln"},
  {n:"Relaxed Denim",     c:"#5F7FA8", t:"denim",     cat:["Jeans"],      f:"Denim, 13 oz",      comp:[["Baumwolle",100]],               fit:"Wide Leg, gerade fallend, lockerer Schnitt", rise:31, thigh:37, hem:32, gsm:"13 oz (ca. 440 g/m²)", care:"30 °C, auf links, nicht in den Trockner"},
  {n:"Utility Workwear",  c:"#E8E1D2", t:"carpenter", cat:["Cargo & Utility"], f:"Canvas",        comp:[["Baumwolle",100]],               fit:"Wide Leg, gerade fallend, Seitentasche", rise:30, thigh:37, hem:32, gsm:"320 g/m²", care:"40 °C"}
];
const M = ALL_M.filter(m => shownModel(m.n));
/* Grössentabelle (EU-Damengrössen): Taille und Hüfte in cm */
const SIZES = [["34",66,92],["36",70,96],["38",74,100],["40",78,104],["42",82,108],["44",86,112]];
const FIBRE = {Baumwolle:"#C9A98E",Elastan:"#3A302C",Polyester:"#8A8580",Leinen:"#D9CBB0",Viskose:"#B9826B",Schurwolle:"#6B5B53"};
const sdiff = () => SIZES.findIndex(s=>s[0]===S.sz) - 2;   // Stufen gegenüber Grösse 38
const compTxt = m => m.comp.map(([k,v])=>v+" % "+k).join(", ");
/* Jedes Modell gehört zu genau einer Kategorie (wie im Modehandel üblich) */
/* Englische Texte. Schlüssel = deutscher Text. # = Zahl, @ = Modellname, * = beliebiger Text (wird selbst übersetzt). */
const I18N_EN = {
...(typeof COMMUNITY_EN !== "undefined" ? COMMUNITY_EN : {}),   /* Community-Texte (js/community.js); Einträge unten haben Vorrang */
// Start, Shop
"Für grosse und kleine Frauen": "For tall and petite women",
"Endlich Hosen, die wirklich passen.": "Finally, trousers that really fit.",
"Ob # m oder # m: Wir kürzen jede Hose auf den Zentimeter genau auf deine Länge.": "Whether you're # m or # m: we shorten every pair to your exact length, to the centimetre.",
"Länge messen": "Measure length",
"Wir kürzen": "We shorten",
"In #–# Tagen da": "With you in #–# days",
"Meine passende Hose finden": "Find my perfect pair",
"✓ # Tage Passform-Garantie": "✓ #-day fit guarantee",
"✓ Gekürzt in der Schweiz": "✓ Shortened in Switzerland",
"✓ # Modelle": "✓ # styles",
"Unsere Modelle": "Our styles",
"Alle": "All",
"Chinos & Cord": "Chinos & Cord",
"Stoffhosen": "Tailored trousers",
"Cargo & Utility": "Cargo & Utility",
"Leinen": "Linen",
"# Modelle": "# styles",
"# Modell": "# style",
"* für «*»": "* for «*»",
"Beliebt": "Popular",
"Neu": "New",
"Sommer": "Summer",
"Das sagen Kundinnen": "What customers say",
"«Mit # m endlich keine Hochwasserhosen mehr. Die Länge stimmt sogar mit Sneakern.»": "«At # m, no more trousers that are too short. The length is right even with sneakers.»",
"Mit # m endlich keine Hochwasserhosen mehr. Die Länge stimmt sogar mit Sneakern.": "At # m, no more trousers that are too short. The length is right even with sneakers.",
"Anna, # m": "Anna, # m",
"Lea, # m": "Lea, # m",
"· trägt @": "· wears @",
"«Sonst lasse ich jede Hose kürzen. Diesmal kam sie direkt richtig an.»": "«I usually have every pair shortened. This time it arrived just right.»",
"Sonst lasse ich jede Hose kürzen. Diesmal kam sie direkt richtig an.": "I usually have every pair shortened. This time it arrived just right.",
"Beispieltexte für den Prototyp": "Sample texts for the prototype",
"AGB": "T&Cs",
"Datenschutz": "Privacy",
"Impressum": "Legal notice",
"Diese App speichert deine Angaben nur auf diesem Gerät. Es gibt kein Tracking.": "This app stores your details only on this device. There is no tracking.",
"Diese Website speichert deine Angaben nur auf diesem Gerät. Es gibt kein Tracking.": "This website stores your details only on this device. There is no tracking.",
"Deine Daten bei Cutforia": "Your data at Cutforia",
"Masse, Favoriten und Warenkorb bleiben auf diesem Gerät.": "Measurements, favourites and bag stay on this device.",
"Das Kamerabild beim Längen-Scan wird nur auf deinem Gerät ausgewertet und nicht gespeichert.": "The camera image from the length scan is analysed only on your device and is not saved.",
"Wir verkaufen deine Daten nicht und nutzen deine Masse nicht für Werbung.": "We don't sell your data and don't use your measurements for advertising.",
"Datenschutzerklärung lesen ›": "Read the privacy policy ›",
"Datenschutzerklärung schliessen": "Close the privacy policy",
"Ich akzeptiere die Datenschutzerklärung.": "I accept the privacy policy.",
"Akzeptieren und weiter": "Accept and continue",
"Favoriten": "Favourites",
"Messen": "Measure",
"Warenkorb": "Bag",
"Profil": "Profile",
"Hosen, auf deine Länge gekürzt.": "Trousers, shortened to your length.",
"Tippen zum Starten": "Tap to start",
"Startseite": "Home",
"Suchen, z.B. schwarz, Büro, Stretch": "Search, e.g. black, office, stretch",
"Modelle durchsuchen": "Search styles",
"Suche leeren": "Clear search",
"Ansicht": "View",
"Zwei nebeneinander": "Two per row",
"Gross, eins pro Zeile": "Large, one per row",
"@ von vorne": "@ from the front",
"Drei Frauen unterschiedlicher Grösse in @, @ und @": "Three women of different heights in @, @ and @",
"@ merken": "Save @",
"@ ansehen": "View @",
"Model in @": "Model wearing @",
"Kundenstimmen": "Customer reviews",
"Hauptnavigation": "Main navigation",
"Nach oben": "Back to top",
"Start: tippen zum Öffnen": "Start: tap to open",
"Grössen #–#": "Sizes #–#",
"Länge #–# cm": "Length #–# cm",
"Nach unten scrollen für weitere Modelle ↓": "Scroll down for more styles ↓",
"Keine Hose gefunden in «*». Probiere es mit:": "No trousers found in «*». Try:",
"Keine Hose gefunden. Probiere es mit:": "No trousers found. Try:",
"schwarz": "black", "blau": "blue", "Büro": "office", "hohe Leibhöhe": "high rise",
"Aus robustem Denim, für jeden Tag.": "Made from sturdy denim, for every day.",
"Elegante Hosen aus feinen oder fliessenden Stoffen wie Wolle oder Viskose, mit Bügel- oder Bundfalte. Fürs Büro und für Anlässe.": "Elegant trousers in fine or fluid fabrics such as wool or viscose, with a crease or pleats. For the office and special occasions.",
"Lässige Hosen aus festem Baumwoll-Twill oder Cord, mit schrägen Taschen. Für Alltag und Freizeit.": "Relaxed trousers in sturdy cotton twill or corduroy, with slanted pockets. For everyday and leisure.",
"Aus festem Canvas mit aufgesetzten Taschen, im Workwear-Stil.": "Sturdy canvas with patch pockets, in workwear style.",
"Leicht und luftig für warme Tage. Leinen knittert schnell, das gehört dazu.": "Light and airy for warm days. Linen creases easily, that's part of its charm.",
// Material
"Baumwolle": "cotton", "Elastan": "elastane", "Polyester": "polyester", "Viskose": "viscose", "Schurwolle": "virgin wool",
"# % Baumwolle": "# % cotton", "# % Elastan": "# % elastane", "# % Polyester": "# % polyester", "# % Viskose": "# % viscose", "# % Leinen": "# % linen", "# % Schurwolle": "# % virgin wool",
"Baumwoll-Twill": "Cotton twill", "Baumwoll-Canvas": "Cotton canvas", "Feincord": "Fine corduroy", "Wollmischung": "Wool blend", "Viskose-Crêpe": "Viscose crêpe", "Stretch-Gabardine": "Stretch gabardine", "Canvas": "Canvas",
"Denim, # oz": "Denim, # oz",
"Baumwoll-Twill, mittelschwer mit Stretch": "Cotton twill, medium weight with stretch",
"Denim, # oz, fest mit Stretch": "Denim, # oz, sturdy with stretch",
"Denim, # oz, fest": "Denim, # oz, sturdy",
"Baumwoll-Canvas, mittelschwer": "Cotton canvas, medium weight",
"Feincord, fest mit Stretch": "Fine corduroy, sturdy with stretch",
"Wollmischung, mittelschwer mit Stretch": "Wool blend, medium weight with stretch",
"Viskose-Crêpe, leicht": "Viscose crêpe, light",
"Leinen, leicht, knittert natürlich": "Linen, light, creases naturally",
"Stretch-Gabardine, mittelschwer mit Stretch": "Stretch gabardine, medium weight with stretch",
"Canvas, fest": "Canvas, sturdy",
"mittelschwer": "medium weight", "mit Stretch": "with stretch", "leicht": "light", "fest": "sturdy", "mittel": "medium",
"Passt für Alltag und Büro": "Suits everyday and office",
"Passt für Alltag und Freizeit": "Suits everyday and leisure",
"Passt für Freizeit und Reisen": "Suits leisure and travel",
"Passt für Büro und Anlässe": "Suits office and occasions",
"Passt für Sommer und Ferien": "Suits summer and holidays",
"Alltag und Büro": "everyday and office", "Alltag und Freizeit": "everyday and leisure", "Freizeit und Reisen": "leisure and travel", "Büro und Anlässe": "office and occasions", "Sommer und Ferien": "summer and holidays",
"# g/m², leichter Stretch": "# g/m², slight stretch",
"# oz (ca. # g/m²)": "# oz (approx. # g/m²)",
"# g/m², # Wale": "# g/m², # wale",
"# g/m², fliessend": "# g/m², fluid",
"# g/m², Stretch": "# g/m², stretch",
"# g/m²": "# g/m²",
"# °C Schonwaschgang, auf links": "# °C gentle cycle, inside out",
"# °C, auf links, nicht in den Trockner": "# °C, inside out, do not tumble dry",
"# °C, auf links": "# °C, inside out",
"# °C Handwäsche": "# °C hand wash",
"# °C, feucht bügeln": "# °C, iron damp",
"# °C, wenig bügeln": "# °C, little ironing needed",
"# °C": "# °C",
"Handwäsche oder Reinigung": "Hand wash or dry clean",
"@, gerade fallend, Bundfalten": "@, straight fall, pleats",
"@, gerade fallend, hohe Leibhöhe": "@, straight fall, high rise",
"@, gerade fallend, Seitentaschen": "@, straight fall, side pockets",
"@, gerade fallend, mittlere Leibhöhe": "@, straight fall, mid rise",
"@, gerade fallend, mit Bügelfalte": "@, straight fall, with crease",
"@, gerade fallend, lockerer Schnitt": "@, straight fall, relaxed cut",
"@, gerade fallend, Seitentasche": "@, straight fall, side pocket",
"gerade fallend": "straight fall", "Bundfalten": "pleats", "Seitentaschen": "side pockets", "mittlere Leibhöhe": "mid rise", "mit Bügelfalte": "with crease", "lockerer Schnitt": "relaxed cut", "Seitentasche": "side pocket",
// Produktseite
"‹ Zurück": "‹ Back",
"Zurück": "Back",
"Vorne": "Front",
"Schräg vorne": "Front angle",
"Schräg hinten": "Back angle",
"Hinten": "Back",
"Seite": "Side",
"Nächstes Bild": "Next image",
"Vorheriges Bild": "Previous image",
"↻ Ziehen zum Drehen": "↻ Drag to rotate",
"Fertige": "Finished",
"Innenbeinlänge": "Inseam",
"Schuhe": "Shoes",
"Flach": "Flat",
"Absatz # cm": "Heel # cm",
"Absatz ca. # cm": "Heel approx. # cm",
"Länge": "Length",
"Knöchellang": "Ankle length",
"Über Boden": "Above floor",
"Bodenlang": "Floor length",
"Knapp über dem Boden": "Just above the floor",
"knapp über dem Boden": "just above the floor",
"knöchellang": "ankle length",
"bodenlang": "floor length",
"flach": "flat",
"absatz ca. # cm": "heel approx. # cm",
"endet am Knöchel": "ends at the ankle",
"endet etwa # cm über dem Boden": "ends about # cm above the floor",
"berührt hinten leicht den Boden": "lightly touches the floor at the back",
"Auf deine Länge gekürzt in Winterthur · # Tage Passform-Garantie": "Shortened to your length in Winterthur · #-day fit guarantee",
"Heute bestellt, bei dir": "Order today, with you",
"* bis *": "* to *",
"ab *": "from *",
"Versand": "Shipping",
"Stoff": "Fabric", "Bund": "Waistband", "Tasche": "Pocket", "Saum": "Hem",
"Stoff gross anzeigen": "Show fabric larger", "Bund gross anzeigen": "Show waistband larger", "Tasche gross anzeigen": "Show pocket larger", "Saum gross anzeigen": "Show hem larger",
"@: Stoff": "@: fabric", "@: Bund": "@: waistband", "@: Tasche": "@: pocket", "@: Saum": "@: hem",
"@: Stoff, Ausschnitt": "@: fabric, close-up", "@: Bund, Ausschnitt": "@: waistband, close-up", "@: Tasche, Ausschnitt": "@: pocket, close-up", "@: Saum, Ausschnitt": "@: hem, close-up",
"Deine Länge": "Your length",
"Mit dem Längen-Scan oder deiner bekannten Hosenlänge berechnen wir die Länge für jedes Modell automatisch. Sonst stellst du sie direkt unter dem Bild selbst ein, zusammen mit Schuhen und Wunschlänge.": "With the length scan or the trouser length you already know, we calculate the length for every style automatically. Otherwise, set it yourself right below the image, together with shoes and preferred length.",
"Ich kenne meine Länge (cm oder L-Grösse) ›": "I know my length (cm or L size) ›",
"Längen-Scan: Länge messen lassen": "Length scan: have your length measured",
"Deine Grösse": "Your size",
"Taille": "Waist",
"Hüfte": "Hips",
"Mit dem Messband an der schmalsten Stelle der Taille und an der breitesten Stelle der Hüfte messen.": "Measure with a tape at the narrowest point of your waist and the widest point of your hips.",
"Passform-Garantie · # Tage": "Fit guarantee · # days",
"Passt Länge oder Grösse nicht, bekommst du eine neue Hose oder dein Geld zurück. Auch wenn du dich beim Messen vertan hast.": "If the length or size doesn't fit, you get a new pair or your money back. Even if you made a mistake when measuring.",
"Bedingungen": "Conditions",
"So sitzt die Hose": "How it fits",
"Sitzt knapp unter der Taille": "Sits just below the waist",
"Sitzt auf der Taille (hohe Leibhöhe)": "Sits on the waist (high rise)",
"Hüfte und Po": "Hips and bottom",
"Liegt an, ohne zu spannen": "Close-fitting without pulling",
"Schritt": "Crotch",
"Normal": "Regular",
"Leicht locker": "Slightly loose",
"Körpernah": "Close to the body",
"Locker, sitzt etwa # cm tiefer": "Loose, sits about # cm lower",
"Bein": "Leg",
"Weit, fällt ab der Hüfte gerade nach unten": "Wide, falls straight down from the hips",
"Knapp über dem Boden: endet etwa # cm über dem Boden": "Just above the floor: ends about # cm above the floor",
"Knöchellang: endet am Knöchel": "Ankle length: ends at the ankle",
"Bodenlang: berührt hinten leicht den Boden": "Floor length: lightly touches the floor at the back",
"Baumwolle kann nach den ersten Wäschen #–# cm kürzer werden. Darum geben wir beim Kürzen automatisch # cm dazu. Wasche die Hose wie empfohlen (*) und nicht im Trockner, dann bleibt die Länge stabil.": "Cotton can get #–# cm shorter after the first washes. That's why we automatically add # cm when shortening. Wash the trousers as recommended (*) and don't tumble dry them, and the length stays stable.",
"Leinen kann nach den ersten Wäschen #–# cm kürzer werden. Darum geben wir beim Kürzen automatisch # cm dazu. Wasche die Hose wie empfohlen (*) und nicht im Trockner, dann bleibt die Länge stabil.": "Linen can get #–# cm shorter after the first washes. That's why we automatically add # cm when shortening. Wash the trousers as recommended (*) and don't tumble dry them, and the length stays stable.",
"Dieser Stoff läuft kaum ein. Wir geben nur # cm dazu. Wasche die Hose wie empfohlen (*) und nicht im Trockner, dann bleibt die Länge stabil.": "This fabric hardly shrinks. We only add # cm. Wash the trousers as recommended (*) and don't tumble dry them, and the length stays stable.",
"Heller, leichter Stoff: Hautfarbene Unterwäsche ist am unauffälligsten.": "Light, pale fabric: skin-tone underwear is the least visible.",
"Stoff und Pflege": "Fabric and care",
"Elastizität": "Stretch", "kein Stretch": "no stretch", "viel Stretch": "lots of stretch",
"Stoffdicke": "Thickness", "Blickdichte": "Opacity", "leicht durchscheinend": "slightly sheer", "blickdicht": "opaque",
"Knittert": "Creasing", "kaum": "hardly", "stark": "a lot",
"Elastizität: # von #": "Stretch: # of #", "Stoffdicke: # von #": "Thickness: # of #", "Blickdichte: # von #": "Opacity: # of #", "Knittert: # von #": "Creasing: # of #",
"Geschätzt aus Material, Gewicht und Farbe.": "Estimated from material, weight and colour.",
"Gewicht": "Weight", "Pflege": "Care",
"Masse in Grösse #": "Measurements in size #",
"Masse und Grössentabelle": "Measurements and size chart", "Passform und Länge": "Fit and length",
"So berechnen wir deine Länge": "How we calculate your length", "Wie wird deine Länge berechnet? ›": "How is your length calculated? ›",
"# Tage Passform-Garantie": "#-day fit guarantee",
"Schnitt": "Cut", "Bundweite": "Waist width", "Leibhöhe": "Rise", "Oberschenkelweite": "Thigh width", "Fussweite": "Leg opening",
"Grössentabelle": "Size chart", "Grösse": "Size",
"Die Länge wählst du separat, die Grösse richtet sich nur nach Taille und Hüfte.": "You choose the length separately. The size depends only on waist and hips.",
"cm · Gr. #": "cm · size #",
"CHF # · ✓ Passform-Garantie": "CHF # · ✓ fit guarantee",
"In den Warenkorb": "Add to bag",
"@, zum Drehen ziehen": "@, drag to rotate",
"Fertige Innenbeinlänge in cm": "Finished inseam in cm",
"Fertige Innenbeinlänge": "Finished inseam",
"Stimmt die Länge?": "Is the length right?",
"Du hast deine Länge noch nicht gemessen. Eingestellt sind": "You haven't measured your length yet. It's currently set to",
". Wir kürzen genau auf diesen Wert.": ". We'll shorten to exactly this value.",
"Mit der Kamera messen": "Measure with the camera",
"Ich kenne meine Länge": "I know my length",
"Mit # cm in den Warenkorb": "Add to bag with # cm",
"Länge prüfen": "Check length",
"Miss die Innenbeinlänge einer Hose, die dir gut passt: an der Innennaht vom Schritt bis zum Saum. Oder wähle deine L-Grösse, z.B. L# bei Tall-Marken.": "Measure the inseam of a pair of trousers that fits you well: along the inside seam from the crotch to the hem. Or choose your L size, e.g. L# for tall brands.",
"Hosenlänge": "Trouser length",
"oder L-Grösse": "or L size",
"L# · # cm": "L# · # cm",
"Welche Schuhe trägst du zu dieser Hose? Wir nehmen deine Auswahl oben (*).": "Which shoes will you wear with these trousers? We use your choice above (*).",
"Abbrechen": "Cancel",
"Übernehmen": "Apply",
"Empfohlen: Grösse #": "Recommended: size #",
"Grösse # übernehmen": "Choose size #",
"So sitzt @ in Grösse # an dir": "How @ in size # fits you",
"# cm Luft, sitzt bequem.": "# cm room, comfortable fit.",
"# cm Bewegungsfreiheit.": "# cm room to move.",
"Liegt an, wenig Bewegungsfreiheit.": "Close-fitting, little room to move.",
"Liegt eng an, ohne Spielraum.": "Tight fit, no room to spare.",
"Oberschenkel": "Thighs",
"Fällt weit und locker, das Bein ist ab der Hüfte gerade.": "Wide and loose, the leg falls straight from the hips.",
"Noch keine Länge gemessen.": "No length measured yet.",
". Deine Masse liegen über unserer Grössentabelle, schreib uns gerne für eine Beratung.": ". Your measurements are above our size chart. Feel free to write to us for advice.",
"# cm zu eng. Nimm eine Grösse grösser.": "# cm too tight. Choose one size up.",
"Spannt um # cm. Nimm eine Grösse grösser.": "Pulls by # cm. Choose one size up.",
"# cm Luft, eher locker. Eine Grösse kleiner oder ein Gürtel.": "# cm room, rather loose. One size down or a belt.",
". Deine Taille passt zu #, die Hüfte zu #. Wir empfehlen die grössere Grösse, damit die Hose an der Hüfte nicht spannt.": ". Your waist fits size #, your hips size #. We recommend the larger size so the trousers don't pull at the hips.",
"Dieses Modell hat schon eine hohe Leibhöhe.": "This style already has a high rise.",
"Für mehr Höhe am Bund passen Modelle mit hoher Leibhöhe besser.": "For a higher waistband, high-rise styles fit better.",
"Bei # cm Körpergrösse sitzt der Bund etwas höher, etwa # cm über der Taille. Das wirkt bei @ meist gewollt und streckt das Bein.": "At a height of # cm, the waistband sits a little higher, about # cm above the waist. With @ this usually looks intentional and lengthens the leg.",
"Bei # cm Körpergrösse sitzt der Bund etwas tiefer, etwa # cm unter der Taille.": "At a height of # cm, the waistband sits a little lower, about # cm below the waist.",
"berechnet": "calculated",
"angepasst": "adjusted",
"Deine Körper-Innenbeinlänge (Scan)": "Your body inseam (scan)",
"Deine Körper-Innenbeinlänge (von Hand)": "Your body inseam (entered)",
"Deine Körper-Innenbeinlänge (aus deiner Hosenlänge)": "Your body inseam (from your trouser length)",
"Wunschlänge": "Preferred length",
"Einlaufzugabe für *": "Shrinkage allowance for *",
"Schritt dieses Modells": "Crotch of this style",
"Länge, Schuhe und Wunschlänge stellst du direkt unter dem Bild ein.": "Set length, shoes and preferred length right below the image.",
"# cm, endet etwa # cm über dem Boden mit Sneaker.": "# cm, ends about # cm above the floor with sneakers.",
"# cm, endet etwa # cm über dem Boden mit *.": "# cm, ends about # cm above the floor with *.",
"Sneaker": "Sneakers",
// Bekannte Länge
"Hosenlänge, selbst eingegeben": "Trouser length, entered by you",
"aus deiner Hosenlänge": "from your trouser length",
"Körper-Innenbeinlänge aus dem Scan": "Body inseam from the scan",
"Übernommen: # cm für @": "Applied: # cm for @",
"Gespeichert. Wir berechnen die Länge jetzt für jedes Modell.": "Saved. We'll now calculate the length for every style.",
"Innenbeinlänge zwischen # und # cm eingeben": "Enter an inseam between # and # cm",
"Bitte eine Länge zwischen # und # cm eingeben": "Please enter a length between # and # cm",
// Einwilligung, Scan
"‹ Abbrechen": "‹ Cancel",
"Bevor du scannst": "Before you scan",
"Kurz, was mit deinem Bild und deinen Massen passiert.": "In short, what happens to your image and your measurements.",
"Dein Bild bleibt auf deinem Gerät.": "Your image stays on your device.",
"Die Erkennung läuft direkt im Browser. Das Kamerabild wird weder hochgeladen noch gespeichert.": "Detection runs directly in the browser. The camera image is neither uploaded nor stored.",
"Wir speichern nur die Masse.": "We only store the measurements.",
"Beinlänge, Körpergrösse und die daraus berechnete Länge, und zwar auf diesem Gerät.": "Leg length, height and the length calculated from them, on this device.",
"Nur fürs Kürzen.": "Only for shortening.",
"Bei einer Bestellung erhält unser Schneider Modell, Grösse und Länge. Keine Werbung, kein Verkauf deiner Daten.": "When you order, our tailor receives style, size and length. No advertising, no selling of your data.",
"Jederzeit löschbar.": "Delete any time.",
"Im Profil unter «Alle meine Daten löschen».": "In your profile under «Delete all my data».",
"Ich akzeptiere die": "I accept the",
"und bin einverstanden, dass meine Körpermasse wie in der": "and agree that my body measurements are processed as described in the",
"Datenschutzerklärung": "Privacy Policy",
"beschrieben bearbeitet werden.": ".",
"schwarz dunkel": "black dark",
"Weiter zum Scan": "Continue to scan",
"AGB lesen": "Read T&Cs",
"Datenschutz lesen": "Read privacy policy",
"Längen-Scan": "Length scan",
"Längen-Scan starten": "Start length scan",
"Länge mit der Kamera messen": "Measure length with the camera",
"Die App sagt dir, wo du stehen sollst, und misst von selbst, sobald alles passt.": "The app tells you where to stand and measures by itself as soon as everything is right.",
"Hüfthöhe": "Hip height",
"#–# m": "#–# m",
"Handy aufrecht auf Hüfthöhe hinstellen, z.B. an Bücher gelehnt": "Stand your phone upright at hip height, e.g. leaning against books",
"#–# m zurücktreten, Kopf bis Füsse im Bild": "Step back #–# m, head to feet in the picture",
"Enge Hose, Leggings oder Shorts, barfuss": "Tight trousers, leggings or shorts, barefoot",
"Füsse hüftbreit, damit zwischen den Beinen eine Lücke ist": "Feet hip-width apart, so there is a gap between your legs",
"Deine Körpergrösse (Pflicht)": "Your height (required)",
"Scan starten": "Start scan",
"Foto aufnehmen": "Take photo",
"Foto hochladen": "Upload photo","Erkennungsmodell wird geladen …": "Loading detection model …",
"Erkennungsmodell konnte nicht geladen werden. Internetverbindung prüfen und neu versuchen.": "The detection model couldn't be loaded. Check your internet connection and try again.",
"Bereit. Körpergrösse eingeben, dann «Scan starten».": "Ready. Enter your height, then tap «Start scan».","Das Foto konnte nicht ausgewertet werden. Bitte nochmals versuchen.": "The photo couldn't be analysed. Please try again.",
"Bild wird ausgewertet …": "Analysing image …",
"Bitte zuerst deine Körpergrösse eingeben (#–# cm). Sie ist der Massstab für die Messung.": "Please enter your height first (#–# cm). It's the scale for the measurement.",
"Dieses Bild lässt sich nicht öffnen. Bitte ein JPG oder PNG wählen.": "This image can't be opened. Please choose a JPG or PNG.",
"* Bitte ein neues Foto machen.": "* Please take a new photo.",
"Kamera wechseln": "Switch camera",
"Ton an": "Sound on",
"Ton aus": "Sound off",
"Beispiel: Handy steht auf Hüfthöhe, Person steht # bis # Meter entfernt gerade und barfuss": "Example: phone stands at hip height, person stands # to # metres away, upright and barefoot",
"Ganzer Körper": "Whole body", "Abstand und Mitte": "Distance and centre", "Frontal, Knie gestreckt": "Facing camera, knees straight", "Füsse auseinander": "Feet apart", "Stillstehen": "Stand still",
"✓ Ganzer Körper": "✓ Whole body", "○ Ganzer Körper": "○ Whole body",
"✓ Abstand und Mitte": "✓ Distance and centre", "○ Abstand und Mitte": "○ Distance and centre",
"✓ Frontal, Knie gestreckt": "✓ Facing camera, knees straight", "○ Frontal, Knie gestreckt": "○ Facing camera, knees straight",
"✓ Füsse auseinander": "✓ Feet apart", "○ Füsse auseinander": "○ Feet apart",
"✓ Stillstehen": "✓ Stand still", "○ Stillstehen": "○ Stand still",
"Stell dich vor die Kamera": "Stand in front of the camera",
"Geh weiter zurück": "Step further back",
"Geh weiter zurück – dein Kopf fehlt": "Step further back – your head is cut off",
"Geh weiter zurück – deine Füsse fehlen": "Step further back – your feet are cut off",
"Dein Kopf fehlt": "Your head is cut off",
"Deine Füsse fehlen": "Your feet are cut off",
"Geh weiter zurück: dein Kopf fehlt": "Step further back: your head is cut off",
"Geh weiter zurück: deine Füsse fehlen": "Step further back: your feet are cut off",
"Komm etwas näher": "Come a little closer",
"Geh einen Schritt zurück": "Take one step back",
"Stell dich in die Bildmitte": "Stand in the centre of the picture",
"Dreh dich gerade zur Kamera": "Turn to face the camera straight on",
"Knie durchstrecken – gerade stehen": "Straighten your knees – stand up straight",
"Knie durchstrecken": "Straighten your knees",
"Gerade stehen": "Stand up straight",
"Knie durchstrecken: gerade stehen": "Straighten your knees: stand up straight",
"Stell die Füsse etwas weiter auseinander": "Move your feet a little further apart",
"Steh still": "Stand still",
"Gut so – nicht bewegen": "Good – don't move",
"Perfekt – nicht bewegen": "Perfect – don't move",
"Gut so": "Good", "Perfekt": "Perfect", "Nicht bewegen": "Don't move",
"Geh zwei bis drei Meter zurück und stell dich vor die Kamera.": "Step back two to three metres and stand in front of the camera.",
"Fertig. Deine Hosenlänge ist # Zentimeter.": "Done. Your trouser length is # centimetres.",
"Kamera nur über https erlaubt.": "Camera only allowed over https.",
"Alternativ: «Foto aufnehmen» nutzen.": "Alternatively, use «Take photo».",
"* Alternativ: «Foto aufnehmen» nutzen.": "* Alternatively, use «Take photo».",
"Im geteilten Link ist die Live-Kamera nicht erlaubt. Tippe auf «Foto aufnehmen», dann öffnet sich die Kamera deines Handys.": "The live camera isn't allowed in the shared link. Tap «Take photo» to open your phone's camera.",
"Dieser Browser bzw. diese Vorschau erlaubt keinen Kamerazugriff. Öffne die Datei direkt in Chrome, Edge oder Safari.": "This browser or preview doesn't allow camera access. Open the file directly in Chrome, Edge or Safari.",
"Kamerazugriff wurde blockiert. In der Adressleiste die Kamera erlauben und neu laden.": "Camera access was blocked. Allow the camera in the address bar and reload.",
"Keine Kamera gefunden.": "No camera found.",
"Die Kamera liess sich nicht starten. Andere Programme mit Kamera (Zoom, Teams, FaceTime) schliessen und Kamerazugriff für den Browser erlauben.": "The camera couldn't be started. Close other apps using the camera (Zoom, Teams, FaceTime) and allow camera access for the browser.",
"Die Kamera wird gerade von einem anderen Programm benutzt.": "The camera is being used by another app.",
"Kein Kamerazugriff (*).": "No camera access (*).",
"Deine Hosenlänge · @": "Your trouser length · @",
"Körper-Innenbeinlänge # cm · Messqualität *": "Body inseam # cm · measurement quality *",
"Körper-Innenbeinlänge # cm, Mittel aus # Messungen · Messqualität *": "Body inseam # cm, average of # measurements · measurement quality *",
"Das Ergebnis ist unsicher. Bitte nochmals messen. Unter «Details» steht, was nicht gepasst hat.": "The result is uncertain. Please measure again. «Details» shows what wasn't right.",
"Länge übernehmen": "Use this length",
"Nochmals messen (genauer)": "Measure again (more accurate)",
"Nochmals messen": "Measure again",
"Details": "Details",
// Ergebnis
"Scan abgeschlossen": "Scan complete",
"Noch kein Scan": "No scan yet",
"Kalibriert auf # cm Körpergrösse · # gute Bilder": "Calibrated to # cm height · # good frames",
"Kalibriert auf # cm Körpergrösse · # gutes Bild": "Calibrated to # cm height · # good frame",
"Kalibriert auf # cm Körpergrösse · # gute Bilder, # unscharfe verworfen": "Calibrated to # cm height · # good frames, # blurry ones discarded",
"Körper-Innenbeinlänge (Schritt bis Boden)": "Body inseam (crotch to floor)",
"von dir korrigiert, Scan: # cm": "corrected by you, scan: # cm",
"Fertige Länge für @": "Finished length for @",
"Messqualität": "Measurement quality",
"gut": "good", "unsicher": "uncertain",
"Mittel aus # Messungen": "Average of # measurements",
"Bein links / rechts (Hüfte bis Ferse)": "Leg left / right (hip to heel)",
"Oberschenkel L / R": "Thigh L / R",
"Unterschenkel L / R": "Lower leg L / R",
"So entsteht deine Länge": "How your length is calculated",
"Körper erkennen": "Detect the body",
"In # Bildern hat die App deinen Umriss und deine Gelenkpunkte erkannt.": "In # frames, the app detected your outline and your joints.",
"In # Bild hat die App deinen Umriss und deine Gelenkpunkte erkannt.": "In # frame, the app detected your outline and your joints.",
"Massstab setzen": "Set the scale",
"Vom Scheitel bis zum Boden sind es # cm, deine Körpergrösse. Damit werden die Abstände im Bild in Zentimeter umgerechnet.": "From the top of your head to the floor is # cm, your height. This converts distances in the image into centimetres.",
"Schritt bis Boden messen": "Measure crotch to floor",
"Der Schritt ist das obere Ende der Lücke zwischen deinen Beinen, der Boden die Unterkante deiner Füsse. Im Mittel # cm: # cm Körper-Innenbeinlänge.": "The crotch is the top of the gap between your legs, the floor is the bottom edge of your feet. On average # cm: # cm body inseam.",
"Der Schritt ist das obere Ende der Lücke zwischen deinen Beinen, der Boden die Unterkante deiner Füsse. Im Mittel # cm, nach Team-Kalibrierung * cm: # cm Körper-Innenbeinlänge.": "The crotch is the top of the gap between your legs, the floor is the bottom edge of your feet. On average # cm, after team calibration * cm: # cm body inseam.",
"Der Schritt ist das obere Ende der Lücke zwischen deinen Beinen, der Boden die Unterkante deiner Füsse. Im Mittel # cm: # cm Körper-Innenbeinlänge, von dir auf # cm korrigiert.": "The crotch is the top of the gap between your legs, the floor is the bottom edge of your feet. On average # cm: # cm body inseam, corrected by you to # cm.",
"Hose berechnen": "Calculate the trousers",
"Für @ kommen Schuhe, Wunschlänge, Einlaufzugabe und Schritt des Modells dazu: # cm.": "For @, shoes, preferred length, shrinkage allowance and the style's crotch are added: # cm.",
"Kennst du deine Länge vom Messband? Dann korrigiere sie oben mit − und +.": "Know your length from a tape measure? Then correct it above with − and +.",
"Haltung": "Posture",
"Nur Bilder mit frontaler Haltung, gestreckten Knien und Lücke zwischen den Beinen gezählt": "Only frames facing the camera, with straight knees and a gap between the legs, were counted",
"Beinlänge passt zur Körpergrösse": "Leg length matches height",
"# % der Körpergrösse, üblich sind #–# %": "# % of height, usual is #–# %",
"Linkes und rechtes Bein ähnlich": "Left and right leg similar",
"Unterschied # cm, erlaubt bis # cm": "Difference # cm, allowed up to # cm",
"Messung stabil": "Measurement stable",
"Schwankung zwischen den Bildern ±# cm": "Variation between frames ±# cm",
"Schwankung zwischen den Bildern ±# cm, zwischen den Messungen # cm": "Variation between frames ±# cm, between measurements # cm",
"Für ein genaueres Ergebnis ein zweites Mal messen. Wir mitteln die Messungen.": "For a more accurate result, measure a second time. We average the measurements.",
"Bitte nochmals messen, am besten mit der Kamera statt einem Foto.": "Please measure again, ideally with the camera instead of a photo.",
"Die Messqualität sagt, wie sauber die Bilder waren. Sie ist keine Garantie: Die Länge kann trotzdem um etwa # cm abweichen. Passt sie nicht, greift die Passform-Garantie.": "Measurement quality shows how clean the frames were. It's not a guarantee: the length can still be off by about # cm. If it doesn't fit, the fit guarantee applies.",
"Für ein genaueres Ergebnis ein zweites Mal messen. Wir mitteln die Messungen. Die Messqualität sagt, wie sauber die Bilder waren. Sie ist keine Garantie: Die Länge kann trotzdem um etwa # cm abweichen. Passt sie nicht, greift die Passform-Garantie.": "For a more accurate result, measure a second time. We average the measurements. Measurement quality shows how clean the frames were. It's not a guarantee: the length can still be off by about # cm. If it doesn't fit, the fit guarantee applies.",
"Bitte nochmals messen, am besten mit der Kamera statt einem Foto. Die Messqualität sagt, wie sauber die Bilder waren. Sie ist keine Garantie: Die Länge kann trotzdem um etwa # cm abweichen. Passt sie nicht, greift die Passform-Garantie.": "Please measure again, ideally with the camera instead of a photo. Measurement quality shows how clean the frames were. It's not a guarantee: the length can still be off by about # cm. If it doesn't fit, the fit guarantee applies.",
"@ wird auf": "@ will be shortened to",
"gekürzt (mit *). Für jedes andere Modell rechnen wir die Länge automatisch neu. Schuhe und Wunschlänge kannst du auf der Produktseite ändern.": "(with *). For every other style, we recalculate the length automatically. You can change shoes and preferred length on the product page.",
"Zweite Messung (genauer)": "Second measurement (more accurate)",
"Dritte Messung (genauer)": "Third measurement (more accurate)",
"Nochmals scannen": "Scan again",
"Erkannte Gelenkpunkte · ziehen zum Drehen": "Detected joints · drag to rotate",
"# cm kürzer": "# cm shorter",
"# cm länger": "# cm longer",
// Warenkorb
"‹ Weiter stöbern": "‹ Keep browsing",
"Dein Warenkorb ist leer. Wähle ein Modell und lege deine Länge fest.": "Your bag is empty. Choose a style and set your length.",
"Alle Modelle ansehen": "View all styles",
"Beliebt bei Kundinnen": "Popular with customers",
"Grösse # · gekürzt auf # cm": "Size # · shortened to # cm",
"Grösse #": "Size #",
"gekürzt auf # cm": "shortened to # cm",
"inkl. # cm Einlaufzugabe": "incl. # cm shrinkage allowance",
"Länge selbst gewählt": "length chosen by you",
"Bearbeiten": "Edit", "Entfernen": "Remove",
"Rabattcode": "Discount code", "Einlösen": "Redeem",
"Zwischensumme (# Hosen)": "Subtotal (# pairs)",
"Zwischensumme (# Hose)": "Subtotal (# pair)",
"Zwischensumme": "Subtotal",
"Versand mit der Post (Economy)": "Shipping with Swiss Post (Economy)",
"Versand mit der Post (Priority)": "Shipping with Swiss Post (Priority)",
"Gratis": "Free",
"Noch CHF # bis zum Gratisversand.": "CHF # more for free shipping.",
"noch nicht gemessen": "not measured yet",
"Lieferzeiten, Versand und Rückgabe ›": "Delivery times, shipping and returns ›",
"Gesamt": "Total",
"inkl. CHF # MWST (# %)": "incl. CHF # VAT (# %)",
"Die Einlaufzugabe ist schon eingerechnet: Baumwolle und Leinen werden nach den ersten Wäschen #–# cm kürzer.": "The shrinkage allowance is already included: cotton and linen get #–# cm shorter after the first washes.",
"Zur Kasse": "Checkout",
"Hinzugefügt: @, # cm": "Added: @, # cm",
"Menge": "Quantity", "Weniger": "Fewer", "Mehr": "More",
"z.B. WARTELISTE#": "e.g. WARTELISTE#",
"Schliessen": "Close",
"Fertig": "Done",
"Länge @ in cm": "Length @ in cm",
"✓ WARTELISTE#: # % für die Warteliste": "✓ WARTELISTE#: # % for the waiting list",
"# % für die Warteliste": "# % for the waiting list",
"Rabatt WARTELISTE#": "Discount WARTELISTE#",
"Dieser Code ist nicht gültig.": "This code isn't valid.",
"@ entfernt": "@ removed",
"Rückgängig": "Undo",
"Aus Favoriten entfernt": "Removed from favourites",
"In Favoriten gemerkt": "Saved to favourites",
"Noch nichts gemerkt. Tippe bei einem Modell auf das Herz, dann findest du es hier wieder.": "Nothing saved yet. Tap the heart on a style to find it here again.",
"# gemerkte Modelle. Tippe auf ein Modell, um deine Länge einzustellen.": "# saved styles. Tap a style to set your length.",
"# gemerktes Modell. Tippe auf ein Modell, um deine Länge einzustellen.": "# saved style. Tap a style to set your length.",
"@ aus Favoriten entfernen": "Remove @ from favourites",
// Profil
"Gastkonto · Prototyp": "Guest account · prototype",
"Angemeldet · Demo": "Signed in · demo",
"Meine Masse": "My measurements",
"Körper-Innenbeinlänge": "Body inseam",
"# cm · aus Scan": "# cm · from scan",
"# cm · von Hand": "# cm · entered",
"# cm · aus deiner Hosenlänge": "# cm · from your trouser length",
"Körpergrösse": "Height",
"Taille / Hüfte": "Waist / hips",
"# · empfohlen #": "# · recommended #",
"Schuhe und Länge": "Shoes and length",
"Neu scannen": "Scan again",
"Scan-Verlauf": "Scan history",
"# · # cm Körpergrösse": "# · # cm height",
"# cm · *": "# cm · *",
"Deine Masse nutzen wir nur, um deine Hosen zu kürzen. Sie sind nur auf diesem Gerät gespeichert.": "We only use your measurements to shorten your trousers. They're stored only on this device.",
"Mehr dazu": "Learn more",
"Grösse finden": "Find size",
"Bestellungen": "Orders",
"Noch keine Bestellungen.": "No orders yet.",
"Konto erstellen": "Create account",
"Anmelden": "Sign in",
"Angemeldet": "Signed in",
"Konto erstellt": "Account created",
"Abmelden": "Sign out",
"Vorname": "First name",
"E-Mail": "Email",
"Passwort": "Password",
"Demo: Es wird kein echtes Konto angelegt und kein Passwort gespeichert. Deine Angaben bleiben auf diesem Gerät.": "Demo: no real account is created and no password is stored. Your details stay on this device.",
"Speichere deine Masse und Bestellungen in einem Konto.": "Save your measurements and orders in an account.",
"Hallo *": "Hello *",
"Gilt für": "Applies to", "Länge und Grösse": "Length and size", "Frist": "Deadline", "# Tage ab Lieferung": "# days from delivery",
"Du wählst": "You choose", "Neue Hose oder Geld zurück": "New pair or money back", "Auch bei": "Also for", "eigenen Messfehlern": "your own measuring mistakes",
"Zustand": "Condition", "Ungewaschen, nur anprobiert, mit Etikett": "Unwashed, only tried on, with label",
"Rücksendung": "Return", "Gratis mit Rücksende-Etikett": "Free with return label",
"Zurückgeschickte Hosen werfen wir nicht weg. Eine zu lange Hose kürzen wir für eine kleinere Kundin und verkaufen sie weiter.": "We don't throw away returned trousers. A pair that's too long gets shortened for a shorter customer and resold.",
"Meine Daten": "My data",
"Alles, was du hier eingibst, ist nur auf diesem Gerät gespeichert.": "Everything you enter here is stored only on this device.",
"Alle meine Daten löschen": "Delete all my data",
"Alle Daten auf diesem Gerät gelöscht": "All data on this device deleted",
"Versand und Rückgabe": "Shipping and returns",
"Adressen": "Addresses",
"Hilfe und Kontakt": "Help and contact",
"Zahlungsarten": "Payment methods",
"Benachrichtigungen": "Notifications",
"Sprache": "Language",
"Grösse # ist ausgewählt.": "Size # is selected.",
"Masse gespeichert": "Measurements saved",
"Messung gespeichert": "Measurement saved",
"Masse bearbeiten": "Edit measurements",
"Körpergrösse (cm)": "Height (cm)",
"Taille (cm)": "Waist (cm)",
"Hüfte (cm)": "Hips (cm)",
"Speichern": "Save",
"Im Prototyp noch nicht verfügbar": "Not yet available in the prototype",
"Kopiert": "Copied",
"Kopieren nicht möglich, bitte Werte abschreiben": "Copying isn't possible, please write the values down",
"Kopieren nicht möglich, bitte von Hand abschreiben": "Copying isn't possible, please write it down by hand",
"Bitte einen Wert zwischen # und # cm eingeben": "Please enter a value between # and # cm",
// Team-Kalibrierung
"Scan kalibrieren (Team)": "Calibrate scan (team)",
"Nach einem Scan die Innenbeinlänge mit dem Messband messen: barfuss, vom Schritt bis zum Boden. Ab # Personen rechnet der Scan mit eurem Mittelwert.": "After a scan, measure the inseam with a tape: barefoot, from the crotch to the floor. From # people on, the scan uses your average.",
"Letzter Scan, Schritt bis Boden": "Last scan, crotch to floor",
"Messband": "Tape measure",
"Zuerst einen Scan machen.": "Do a scan first.",
"Person #: Scan # cm · Messband # cm": "Person #: scan # cm · tape # cm",
"Korrektur *": "Correction *",
"Korrektur, mit der der Scan rechnet": "Correction the scan uses",
"keine": "none",
"* · aus # Messungen": "* · from # measurements",
"* · Standard": "* · default",
"Werte kopieren": "Copy values",
"Zurücksetzen": "Reset",
// Checkout
"‹ Warenkorb": "‹ Bag",
"Kasse": "Checkout",
"Adresse": "Address", "Lieferung": "Delivery", "Zahlung": "Payment", "Übersicht": "Summary",
"Schritt # von #": "Step # of #",
"Lieferadresse": "Delivery address",
"Nachname": "Last name",
"Strasse und Nr.": "Street and no.",
"PLZ": "Postcode",
"Ort": "Town",
"E-Mail für die Bestätigung": "Email for the confirmation",
"Telefon (optional, für die Post)": "Phone (optional, for Swiss Post)",
"Wir liefern im Moment nur in die Schweiz.": "We currently deliver only within Switzerland.",
"Weiter zu Lieferung": "Continue to delivery",
"Bitte Vor- und Nachnamen angeben.": "Please enter your first and last name.",
"Bitte Strasse mit Hausnummer angeben.": "Please enter your street with house number.",
"Bitte eine Schweizer PLZ mit # Ziffern angeben.": "Please enter a Swiss postcode with # digits.",
"Bitte den Ort angeben.": "Please enter your town.",
"Bitte eine gültige E-Mail angeben, dorthin schicken wir die Bestätigung.": "Please enter a valid email, we'll send the confirmation there.",
"Bitte AGB und Datenschutzerklärung bestätigen.": "Please confirm the T&Cs and privacy policy.",
"PostPac Economy": "PostPac Economy",
"Kürzen und Lieferung in #–# Arbeitstagen": "Shortening and delivery in #–# working days",
"PostPac Priority": "PostPac Priority",
"Abholen in Winterthur": "Pick up in Winterthur",
"Beim Schneider, ab # Arbeitstagen, gratis": "At the tailor, from # working days, free",
"Jede Hose wird nach deiner Bestellung in Winterthur auf deine Länge gekürzt. Das braucht etwa einen Arbeitstag.": "Every pair is shortened to your length in Winterthur after you order. That takes about one working day.",
"Weiter zu Zahlung": "Continue to payment",
"Zahlungsart": "Payment method",
"Bezahlen in der TWINT-App": "Pay in the TWINT app",
"Kredit- oder Debitkarte": "Credit or debit card",
"PostFinance Card oder E-Finance": "PostFinance Card or E-Finance",
"Rechnung": "Invoice",
"Zahlbar innert # Tagen": "Payable within # days",
"Demo: Es wird nichts belastet und keine Kartendaten werden erfasst.": "Demo: nothing is charged and no card details are collected.",
"Weiter zu Übersicht": "Continue to summary",
"Deine Hosen": "Your trousers",
"Ändern": "Change",
"@ · Gr. # · # cm": "@ · size # · # cm",
"#–# Arbeitstagen": "#–# working days",
"#–# Arbeitstage": "#–# working days",
"ab # Arbeitstagen": "from # working days",
"Versand (*)": "Shipping (*)",
"Ich habe die": "I have read the",
"und die": "and the",
"gelesen. Gekürzte Hosen sind auf meine Länge angefertigt, es gilt die Passform-Garantie.": ". Shortened trousers are made to my length; the fit guarantee applies.",
"Zahlungspflichtig bestellen · CHF #": "Place order and pay · CHF #",
"Demo: Es wird nichts belastet.": "Demo: nothing is charged.",
"TWINT wird geöffnet …": "Opening TWINT …",
"Demo, es wird nichts belastet.": "Demo, nothing is charged.",
"Zahlung wird bestätigt …": "Confirming payment …",
"Bestellung wird erfasst …": "Placing order …",
"Karte wird geprüft …": "Checking card …",
"PostFinance wird geöffnet …": "Opening PostFinance …",
"Rechnung wird erstellt …": "Creating invoice …",
"Bitte eine Zahlungsart wählen.": "Please choose a payment method.",
"Danke, *!": "Thank you, *!",
"Danke!": "Thank you!",
"Bestellung CF-# ist eingegangen. Die Bestätigung ist an * unterwegs.": "Order CF-# has been received. The confirmation is on its way to *.",
"Voraussichtliche Lieferung": "Estimated delivery",
"Voraussichtliche Lieferung:": "Estimated delivery:",
"Abholbereit": "Ready for pick-up",
"Abgeholt": "Picked up",
"* · an *": "* · to *",
"*, an *": "*, to *",
"So geht es weiter": "What happens next",
"Heute": "Today",
"Wir prüfen deine Masse und geben die Hose zum Kürzen frei.": "We check your measurements and release the trousers for shortening.",
"Nächster Arbeitstag": "Next working day",
"Unser Schneider in Winterthur kürzt und säumt deine Hose.": "Our tailor in Winterthur shortens and hems your trousers.",
"Danach": "Then",
"Die Post bringt sie dir. Die Sendungsnummer bekommst du per E-Mail.": "Swiss Post delivers them. You'll get the tracking number by email.",
"Sobald die Hose bereit ist, schicken wir dir eine E-Mail mit der Abholadresse.": "As soon as the trousers are ready, we'll email you the pick-up address.",
"Lieferung und Zahlung": "Delivery and payment",
"Lieferart": "Delivery method",
"Bestellung verfolgen": "Track order",
"E-Mail ansehen": "View email",
"Weiter einkaufen": "Continue shopping",
"E-Mail-Vorschau": "Email preview",
"So sieht die Bestätigung aus, die * bekommt. Echter Versand braucht später einen Mail-Dienst.": "This is the confirmation * receives. Real sending will need an email service later.",
"Von": "From", "An": "To", "Betreff": "Subject",
"Deine Bestellung CF-# ist eingegangen": "Your order CF-# has been received",
"Danke für deine Bestellung. Wir kürzen deine Hose jetzt genau auf deine Länge.": "Thank you for your order. We're now shortening your trousers to exactly your length.",
"Sobald die Hose bei der Post ist, schicken wir dir die Sendungsnummer.": "As soon as the trousers are with Swiss Post, we'll send you the tracking number.",
"Tipp: Baumwolle und Leinen werden nach den ersten Wäschen #–# cm kürzer. Diese Zugabe haben wir schon eingerechnet. Bitte nicht in den Trockner.": "Tip: cotton and linen get #–# cm shorter after the first washes. We've already included this allowance. Please don't tumble dry.",
"Passform-Garantie: Passt Länge oder Grösse nicht, bekommst du eine neue Hose oder dein Geld zurück. Auch wenn du dich beim Messen vertan hast. Du hast dafür # Tage Zeit, die Rücksendung ist gratis.": "Fit guarantee: if the length or size doesn't fit, you get a new pair or your money back. Even if you made a mistake when measuring. You have # days, and returns are free.",
"Herzliche Grüsse": "Kind regards",
"Dein Cutforia-Team": "Your Cutforia team",
"Keine Bestellung": "No order",
"‹ Profil": "‹ Profile",
"Bestellung CF-#": "Order CF-#",
"Sendungsnummer Post:": "Swiss Post tracking number:",
"Status": "Status",
"Bestellt": "Ordered",
"Wird in Winterthur gekürzt": "Being shortened in Winterthur",
"als Nächstes": "next",
"Unterwegs": "On its way",
"Unterwegs mit der Post": "On its way with Swiss Post",
"Geliefert": "Delivered",
"Zugestellt": "Delivered",
"Bereit zur Abholung": "Ready for pick-up",
"Demo: Status weiterschalten": "Demo: advance status",
"Mit einer echten Sendungsnummer führt dieser Bereich später direkt zur Sendungsverfolgung der Post.": "With a real tracking number, this area will later link directly to Swiss Post tracking.",
"Bestätigung ansehen": "View confirmation",
"@ · Grösse # · gekürzt auf # cm": "@ · size # · shortened to # cm",
"· mit WARTELISTE#": "· with WARTELISTE#",
"Details und Sendung ›": "Details and tracking ›",
// Versand, Hilfe
"Jede Hose wird nach deiner Bestellung in Winterthur auf deine Länge gekürzt und dann verschickt. Wir liefern im Moment nur in die Schweiz.": "Every pair is shortened to your length in Winterthur after you order, then shipped. We currently deliver only within Switzerland.",
"Lieferzeiten und Kosten": "Delivery times and costs",
"Dauer": "Duration", "Kosten": "Cost",
"Ab CHF # ist der Economy-Versand gratis, Priority kostet dann CHF #. Die Dauer zählt ab Bestellung und enthält das Kürzen (etwa ein Arbeitstag).": "From CHF #, Economy shipping is free and Priority then costs CHF #. The duration counts from the order and includes the shortening (about one working day).",
"So läuft es ab": "How it works",
"Bestellung": "Order",
"Du wählst Modell, Grösse und Länge.": "You choose style, size and length.",
"Kürzen": "Shortening",
"Unser Schneider in Winterthur kürzt und säumt die Hose.": "Our tailor in Winterthur shortens and hems the trousers.",
"Die Post bringt sie dir, die Sendungsnummer kommt per E-Mail.": "Swiss Post delivers them; the tracking number comes by email.",
"Passform-Garantie und Rückgabe": "Fit guarantee and returns",
"So gehts: Melde dich unter": "How it works: contact us at",
", wir schicken dir ein Rücksende-Etikett per E-Mail. Hose einpacken und zur Post bringen.": ", and we'll email you a return label. Pack the trousers and take them to the post office.",
"Entwurf für den Prototyp. Fristen und Bedingungen bitte vor dem Start mit euren AGB abgleichen.": "Draft for the prototype. Please check deadlines and conditions against your T&Cs before launch.",
"Standardadresse": "Default address",
"Diese Adresse wird im Checkout automatisch eingesetzt. Sie ist nur auf diesem Gerät gespeichert.": "This address is filled in automatically at checkout. It's stored only on this device.",
"Wir liefern im Moment nur in die Schweiz. Die Adresse wird im Checkout automatisch eingesetzt.": "We currently deliver only within Switzerland. The address is filled in automatically at checkout.",
"Adresse gespeichert": "Address saved",
"Die häufigsten Fragen. Findest du keine Antwort, schreib uns.": "The most common questions. If you can't find an answer, write to us.",
"Wie finde ich meine Länge?": "How do I find my length?",
"Am einfachsten mit dem Längen-Scan: Handy auf Hüfthöhe hinstellen, #–# m zurücktreten, # Sekunden stillstehen. Oder du gibst die Innenbeinlänge einer Hose ein, die dir gut passt, in cm oder als L-Grösse.": "The easiest way is the length scan: stand your phone at hip height, step back #–# m, stand still for # seconds. Or enter the inseam of a pair of trousers that fits you well, in cm or as an L size.",
"Wie genau ist der Längen-Scan?": "How accurate is the length scan?",
"Der Scan erkennt deinen Umriss, misst vom Schritt bis zum Boden und rechnet mit deiner Körpergrösse als Massstab. Rechne mit einer Abweichung von etwa # cm. Mit einer zweiten Messung wird das Ergebnis stabiler, und du kannst es auf der Ergebnisseite in #-cm-Schritten korrigieren.": "The scan detects your outline, measures from the crotch to the floor and uses your height as the scale. Expect a deviation of about # cm. A second measurement makes the result more stable, and you can correct it on the results page in #-cm steps.",
"Was, wenn Länge oder Grösse nicht passen?": "What if the length or size doesn't fit?",
"Passt Länge oder Grösse nicht, bekommst du eine neue Hose oder dein Geld zurück. Auch wenn du dich beim Messen vertan hast. Du hast # Tage Zeit, die Rücksendung ist gratis. Die Hose sollte ungewaschen und mit Etikett sein.": "If the length or size doesn't fit, you get a new pair or your money back. Even if you made a mistake when measuring. You have # days, and returns are free. The trousers should be unwashed and have the label attached.",
"Welche Längen sind möglich?": "Which lengths are possible?",
"Von # bis # cm Innenbeinlänge, auf den Zentimeter genau. Brauchst du mehr oder weniger, schreib uns. Wir suchen eine Lösung.": "From # to # cm inseam, to the centimetre. If you need more or less, write to us. We'll find a solution.",
"Läuft die Hose beim Waschen ein?": "Will the trousers shrink in the wash?",
"Baumwolle und Leinen werden nach den ersten Wäschen #–# cm kürzer. Diese Zugabe rechnen wir beim Kürzen automatisch ein. Bitte nicht in den Trockner.": "Cotton and linen get #–# cm shorter after the first washes. We include this allowance automatically when shortening. Please don't tumble dry.",
"Wie lange dauert die Lieferung?": "How long does delivery take?",
"Mit PostPac Economy #–# Arbeitstage, mit Priority #–# Arbeitstage. Darin ist das Kürzen schon enthalten. Ab CHF # ist der Versand gratis.": "With PostPac Economy #–# working days, with Priority #–# working days. Shortening is already included. Shipping is free from CHF #.",
"Kann ich die Hose abholen?": "Can I pick up the trousers?",
"Ja, gratis beim Schneider in Winterthur, ab # Arbeitstagen. Wir schicken dir eine E-Mail, sobald sie bereit ist.": "Yes, free of charge at the tailor in Winterthur, from # working days. We'll email you as soon as they're ready.",
"Kann ich meine Bestellung noch ändern?": "Can I still change my order?",
"Schreib uns so schnell wie möglich. Ist die Hose noch nicht gekürzt, ändern wir Länge oder Grösse gerne.": "Write to us as soon as possible. If the trousers haven't been shortened yet, we're happy to change the length or size.",
"Was passiert mit meinen Daten?": "What happens to my data?",
"Das Kamerabild beim Scan bleibt auf deinem Gerät. Deine Masse nutzen wir nur zum Kürzen. Mehr in der": "The camera image during the scan stays on your device. We only use your measurements for shortening. More in the",
"Kontakt": "Contact", "Antwort": "Response", "[innert # Arbeitstag]": "[within # working day]",
"E-Mail schreiben": "Write email", "Adresse kopieren": "Copy address",
"Hast du schon bestellt? Nenne uns deine Bestellnummer (CF-…), dann geht es schneller.": "Already ordered? Give us your order number (CF-…) and it'll be quicker.",
"Passt etwas nicht?": "Something doesn't fit?",
"Schreib uns mit Bestellnummer, was nicht passt: Länge (zu lang oder zu kurz, um wie viel?) oder Grösse (Bund zu eng oder zu weit?). Wir schicken dir ein Rücksende-Etikett und machen dir eine neue Hose oder erstatten den Preis.": "Write to us with your order number and tell us what doesn't fit: length (too long or too short, by how much?) or size (waistband too tight or too loose?). We'll send you a return label and make you a new pair or refund the price.",
"Alle Bedingungen der Passform-Garantie ›": "All fit guarantee conditions ›",
"Gespeichert:": "Saved:",
"Körper-Innenbeinlänge aus dem Scan ·": "Body inseam from the scan ·",
"ändern": "change",
// Rechtliches
"Allgemeine Geschäftsbedingungen": "General Terms and Conditions",
"Entwurf für den Prototyp, vor dem Start juristisch prüfen lassen. Angaben in [Klammern] ergänzen.": "Draft for the prototype; have it legally reviewed before launch. Fill in details in [brackets].",
"Die englische Fassung dient der Information. Massgebend ist die deutsche Fassung.": "The English version is for information. The German version is binding.",
"#. Geltung": "#. Scope",
"Diese AGB gelten für alle Bestellungen über die Cutforia-App und den Online-Shop von [Firmenname, z.B. Cutforia GmbH] («Cutforia»). Wir liefern nur in die Schweiz.": "These T&Cs apply to all orders via the Cutforia app and the online shop of [company name, e.g. Cutforia GmbH] («Cutforia»). We deliver only within Switzerland.",
"#. Vertrag": "#. Contract",
"Mit «Zahlungspflichtig bestellen» gibst du ein verbindliches Angebot ab. Der Vertrag kommt mit unserer Bestellbestätigung per E-Mail zustande.": "By tapping «Place order and pay», you submit a binding offer. The contract is concluded with our order confirmation by email.",
"#. Anfertigung auf deine Länge": "#. Made to your length",
"Jede Hose wird nach deinen Angaben gekürzt. Du bist für korrekte Angaben verantwortlich (Körpergrösse, Messung, Schuhe und Wunschlänge). Der Längen-Scan schätzt die Beinlänge aus erkannten Gelenkpunkten und kann um etwa # cm abweichen. Baumwolle und Leinen können nach dem Waschen #–# cm einlaufen, dafür geben wir eine Zugabe dazu.": "Every pair is shortened according to your details. You are responsible for correct details (height, measurement, shoes and preferred length). The length scan estimates leg length from the detected body and can be off by about # cm. Cotton and linen can shrink #–# cm after washing; we add an allowance for this.",
"#. Preise": "#. Prices",
"Alle Preise in Schweizer Franken inkl. # % MWST. Versandkosten werden vor der Bestellung angezeigt (Economy CHF #, ab CHF # gratis).": "All prices in Swiss francs incl. # % VAT. Shipping costs are shown before ordering (Economy CHF #, free from CHF #).",
"#. Zahlung": "#. Payment",
"TWINT, Kredit- oder Debitkarte, PostFinance oder Rechnung (zahlbar innert # Tagen). Bei Zahlungsverzug können wir eine Mahngebühr von [CHF xx] verlangen.": "TWINT, credit or debit card, PostFinance or invoice (payable within # days). For late payment, we may charge a reminder fee of [CHF xx].",
"#. Lieferung": "#. Delivery",
"Die angegebenen Lieferzeiten sind Richtwerte. Verzögert sich eine Lieferung deutlich, informieren wir dich per E-Mail.": "Stated delivery times are estimates. If a delivery is significantly delayed, we'll inform you by email.",
"#. Passform-Garantie und Rückgabe": "#. Fit guarantee and returns",
"Weil jede Hose auf deine Länge angefertigt wird, gibt es kein allgemeines Rückgaberecht für Hosen, die passen. Passt die Länge oder die Grösse nicht, bekommst du innert # Tagen ab Lieferung nach deiner Wahl eine neue Hose in passender Länge und Grösse oder den vollen Kaufpreis zurück. Das gilt auch, wenn du dich beim Messen oder bei der Eingabe vertan hast. Die Hose muss ungewaschen, nur anprobiert und mit Etikett zurückkommen. Die Rücksendung ist für dich gratis.": "Because every pair is made to your length, there is no general right of return for trousers that fit. If the length or size doesn't fit, within # days of delivery you get, at your choice, a new pair in the right length and size or the full purchase price back. This also applies if you made a mistake when measuring or entering details. The trousers must be returned unwashed, only tried on and with the label attached. Returns are free for you.",
"#. Mängel": "#. Defects",
"Hat die Hose einen Mangel (z.B. Naht offen, Stofffehler), melde ihn bitte sofort nach Entdeckung. Wir reparieren, ersetzen oder erstatten den Preis. Es gilt die gesetzliche Gewährleistung von # Jahren.": "If the trousers have a defect (e.g. open seam, fabric flaw), please report it immediately after discovering it. We'll repair, replace or refund the price. The statutory warranty of # years applies.",
"#. Haftung": "#. Liability",
"Wir haften für Schäden, die wir absichtlich oder grobfahrlässig verursachen. Die Haftung für leichte Fahrlässigkeit ist ausgeschlossen, soweit gesetzlich erlaubt.": "We are liable for damage we cause intentionally or through gross negligence. Liability for slight negligence is excluded to the extent permitted by law.",
"#. Datenschutz": "#. Data protection",
"Wie wir deine Daten bearbeiten, steht in der Datenschutzerklärung.": "How we process your data is described in the privacy policy.",
"#. Recht und Gerichtsstand": "#. Law and jurisdiction",
"Es gilt Schweizer Recht. Gerichtsstand ist Winterthur. Als Konsumentin kannst du auch an deinem Wohnsitz klagen.": "Swiss law applies. The place of jurisdiction is Winterthur. As a consumer, you can also bring an action at your place of residence.",
"Stand: [Datum]": "Version: [date]",
"Uns ist wichtig, dass du weisst, was mit deinen Daten passiert. Diese Erklärung gilt für die Cutforia-App und den Online-Shop.": "It's important to us that you know what happens to your data. This policy applies to the Cutforia app and the online shop.",
"#. Verantwortlich": "#. Controller",
"[Firmenname, z.B. Cutforia GmbH], [Strasse Nr.], [PLZ] Winterthur, Schweiz. E-Mail: [E-Mail]. Bei Fragen zum Datenschutz kannst du uns jederzeit schreiben.": "[Company name, e.g. Cutforia GmbH], [street no.], [postcode] Winterthur, Switzerland. Email: [email]. You can write to us with data protection questions at any time.",
"#. Welche Daten wir bearbeiten": "#. What data we process",
"Körpermasse:": "Body measurements:",
"Körpergrösse, Innenbeinlänge, Ober- und Unterschenkel, Taille, Hüfte, Grösse sowie Schuhe und Wunschlänge.": "Height, inseam, thighs and lower legs, waist, hips, size, shoes and preferred length.",
"Kamerabild beim Längen-Scan:": "Camera image during the length scan:",
"Das Bild wird nur auf deinem Gerät ausgewertet. Es wird weder hochgeladen noch gespeichert. Gespeichert werden nur die berechneten Masse.": "The image is analysed only on your device. It is neither uploaded nor stored. Only the calculated measurements are stored.",
"Bestelldaten:": "Order data:",
"Name, Lieferadresse, E-Mail, optional Telefon, bestellte Hosen, Zahlungsart und Zahlungsstatus. Kartendaten erhalten wir nicht, sie gehen direkt an den Zahlungsanbieter.": "Name, delivery address, email, optional phone, ordered trousers, payment method and payment status. We don't receive card details; they go directly to the payment provider.",
"Konto und Favoriten:": "Account and favourites:",
"Vorname, E-Mail, gemerkte Modelle, Warenkorb.": "First name, email, saved styles, bag.",
"#. Wofür": "#. Purpose",
"Um deine Hose auf die richtige Länge zu kürzen, deine Bestellung abzuwickeln und zu liefern, dich über den Status zu informieren und die Passform-Garantie zu erfüllen. Wir verkaufen deine Daten nicht und nutzen deine Masse nicht für Werbung.": "To shorten your trousers to the right length, process and deliver your order, inform you about its status and fulfil the fit guarantee. We don't sell your data and don't use your measurements for advertising.",
"#. Wer die Daten erhält": "#. Who receives the data",
"Unser Schneider in Winterthur: Modell, Grösse und Länge, damit er die Hose kürzen kann.": "Our tailor in Winterthur: style, size and length, so the trousers can be shortened.",
"Die Schweizerische Post: Name, Adresse und Telefon für den Versand.": "Swiss Post: name, address and phone for shipping.",
"Unser Zahlungsanbieter [Name]: Angaben zur Zahlung.": "Our payment provider [name]: payment details.",
"Unser E-Mail-Dienst [Name]: für Bestellbestätigung und Versandinfos.": "Our email service [name]: for order confirmations and shipping information.",
"#. Daten im Ausland": "#. Data abroad",
"Die App lädt Schriften von Google Fonts und für den Längen-Scan ein Erkennungsprogramm von jsDelivr. Dabei wird technisch deine IP-Adresse an diese Anbieter übermittelt, auch in die USA. [Bei Bedarf: Schriften und Programm selbst hosten, dann entfällt das.] Werden weitere Daten ins Ausland übermittelt, geben wir das Land und die Garantien hier an.": "The app loads fonts from Google Fonts and, for the length scan, a detection program from jsDelivr. This technically transmits your IP address to these providers, including in the USA. [If needed: self-host fonts and program, then this no longer applies.] If further data is transferred abroad, we state the country and safeguards here.",
"#. Wo und wie lange": "#. Where and how long",
"In der App bleiben deine Angaben auf deinem Gerät, bis du sie im Profil unter «Alle meine Daten löschen» entfernst. Bestell- und Buchungsdaten bewahren wir # Jahre auf, weil das Gesetz es verlangt. Deine Masse löschen wir spätestens [# Monate] nach deiner letzten Bestellung.": "In the app, your details stay on your device until you remove them in your profile under «Delete all my data». We keep order and accounting data for # years because the law requires it. We delete your measurements no later than [# months] after your last order.",
"#. Deine Rechte": "#. Your rights",
"Du kannst jederzeit Auskunft über deine Daten verlangen, sie berichtigen, löschen oder herausgeben lassen und der Bearbeitung widersprechen. Schreib dafür an [E-Mail]. Du kannst dich auch an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden.": "You can request information about your data at any time, have it corrected, deleted or handed over, and object to its processing. Write to [email]. You can also contact the Federal Data Protection and Information Commissioner (FDPIC).",
"#. Sicherheit": "#. Security",
"Wir schützen deine Daten mit angemessenen technischen und organisatorischen Massnahmen. Die Verbindung zum Shop ist verschlüsselt (https).": "We protect your data with appropriate technical and organisational measures. The connection to the shop is encrypted (https).",
"Firma": "Company",
"[Firmenname, z.B. Cutforia GmbH]": "[Company name, e.g. Cutforia GmbH]",
"[Strasse Nr.], [PLZ] Winterthur": "[Street no.], [postcode] Winterthur",
"[E-Mail]": "[email]",
"Telefon": "Phone",
"[Schweizer Telefonnummer]": "[Swiss phone number]",
"Vertreten durch": "Represented by",
"[Namen der Gründerinnen]": "[names of the founders]",
"UID": "UID",
"Die Angaben müssen gemäss UWG klar und vollständig sein: Name wie im Handelsregister, Postadresse mit Strasse (kein Postfach) und E-Mail. Eine Schweizer Telefonnummer empfiehlt der Handelsverband.": "Under the Swiss Unfair Competition Act (UWG), details must be clear and complete: name as in the commercial register, postal address with street (no PO box) and email. The retail association recommends a Swiss phone number.",
"Diese App ist ein Prototyp aus dem MBA Entrepreneurship & Innovation an der ZHAW. Bilder der Hosen sind Visualisierungen.": "This app is a prototype from the MBA Entrepreneurship & Innovation at ZHAW. Images of the trousers are visualisations.",
"Ausgewählt": "Selected",
"beige": "beige", "sand": "sand", "hell": "light", "hellblau": "light blue", "jeans": "jeans", "oliv": "olive", "grün": "green", "khaki": "khaki", "braun": "brown", "cognac": "cognac", "anthrazit": "anthracite", "grau": "grey", "dunkel": "dark", "creme": "cream", "natur": "natural", "navy": "navy", "dunkelblau": "dark blue", "mittelblau": "mid blue", "ecru": "ecru", "weiss": "white"
};
/* Muster (mit *): werden geprüft, wenn kein exakter Eintrag passt */
const I18N_EN_SPLIT = [" · ", ", "];


/* ---------- Sprache (Deutsch / English) ----------
   Im Code stehen alle Texte auf Deutsch. Ist Englisch gewählt, übersetzt I18N jeden angezeigten Text beim Erscheinen
   mit dem Wörterbuch I18N_EN (auch Meldungen, die erst später auftauchen, z.B. beim Scan). Zahlen und Modellnamen werden übernommen.
   Neuer Text in der App: deutschen Text als Schlüssel in I18N_EN eintragen. Fehlt ein Eintrag, bleibt der Text deutsch.
   Die Wahl wird auf dem Gerät gespeichert; beim ersten Öffnen gilt die Sprache des Browsers. */
const LANGS = [["de", "Deutsch"], ["en", "English"]];
let LANG = (() => { try { const l = localStorage.getItem("cf_lang"); if (LANGS.some(x => x[0] === l)) return l; } catch(e){} return /^de/i.test(navigator.language || "de") ? "de" : "en"; })();
const EN = () => LANG === "en";
const LOC = () => EN() ? "en-GB" : "de-CH";
const I18N = (() => {
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const exact = new Map(), pats = [], cache = new Map();
  for (const [k, v] of Object.entries(I18N_EN)){
    if (k.includes("*")) pats.push([new RegExp("^" + esc(k).replace(/\\\*/g, "(.+?)") + "$"), v]);
    else exact.set(k, v);
  }
  let slotRe = null;
  const slots = () => slotRe || (slotRe = new RegExp("(" + M.map(m => m.n).sort((a, b) => b.length - a.length).map(esc).join("|") + "|\\d+(?:['’.,:/]\\d+)*)", "g"));
  function tk(key, depth){
    if (depth > 5 || !key) return null;
    if (exact.has(key)) return exact.get(key);
    for (const [r, v] of pats){ const m = key.match(r); if (m){ let i = 1; return v.replace(/\*/g, () => { const part = m[i++]; return tk(part, depth + 1) ?? part; }); } }
    if (key.endsWith(".") && !key.endsWith("..")){ const x = tk(key.slice(0, -1), depth + 1); if (x != null) return x + "."; }
    for (const sep of I18N_EN_SPLIT){
      if (!key.includes(sep)) continue;
      const parts = key.split(sep), tr = parts.map(p => tk(p, depth + 1));
      if (tr.some(x => x != null)) return tr.map((x, k) => x ?? parts[k]).join(sep);
    }
    return null;
  }
  function t(s){
    if (!EN() || !s || !/[A-Za-zÄÖÜäöüß]{2}/.test(s)) return s;
    if (cache.has(s)) return cache.get(s);
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2].replace(/\s+/g, " "), nums = [], names = [];
    const key = core.replace(/@/g, "").replace(/#/g, "").replace(slots(), x => { if (/\d/.test(x[0])){ nums.push(x); return "#"; } names.push(x); return "@"; });
    const out = tk(key, 0);
    let res = s;
    if (out != null){
      const body = out.replace(/[#@]/g, c => c === "#" ? (nums.length ? nums.shift().replace(/^(\d+),(\d+)$/, "$1.$2") : "#") : (names.shift() ?? "@"))
        .replace(//g, "@").replace(//g, "#");
      res = (/^[.,;:!?)]/.test(body) ? "" : m[1]) + body + m[3];
    }
    cache.set(s, res); cache.set(res, res);
    return res;
  }
  /* Angezeigte Texte übersetzen und die deutschen Originale merken (für den Wechsel zurück) */
  const ATTRS = ["placeholder", "aria-label", "title", "alt"], seen = new WeakMap(), origT = new Map(), origA = new Map();
  const skip = n => { const p = n.nodeType === 3 ? n.parentNode : n; return !p || p.nodeName === "SCRIPT" || p.nodeName === "STYLE" || p.nodeName === "TEXTAREA" || (p.closest && p.closest("[data-noi18n]")); };
  function text(n){
    if (skip(n) || seen.get(n) === n.data) return;
    const r = t(n.data);
    if (r !== n.data){ if (origT.size > 4000) for (const k of origT.keys()) if (!k.isConnected) origT.delete(k); origT.set(n, n.data); n.data = r; }
    seen.set(n, n.data);
  }
  function attrs(el){
    if (skip(el)) return;
    for (const a of ATTRS){ const v = el.getAttribute(a); if (!v) continue; const r = t(v); if (r !== v){ const o = origA.get(el) || {}; o[a] = v; origA.set(el, o); el.setAttribute(a, r); } }
  }
  function tree(root){
    if (!EN() || !root) return;
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1 || skip(root)) return;
    attrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n; while ((n = w.nextNode())) n.nodeType === 3 ? text(n) : attrs(n);
  }
  function restore(){
    for (const [n, v] of origT) if (n.isConnected) n.data = v;
    for (const [el, o] of origA) if (el.isConnected) for (const a in o) el.setAttribute(a, o[a]);
    origT.clear(); origA.clear();
  }
  let obs = null;
  function start(){
    document.documentElement.lang = LANG;
    if (!obs){
      obs = new MutationObserver(ms => { if (!EN()) return;
        for (const m of ms){ if (m.type === "characterData") text(m.target); else if (m.type === "attributes") attrs(m.target); else m.addedNodes.forEach(tree); } });
      obs.observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
    }
    tree(document.body);
  }
  return {t, start, restore, tree};
})();
const tr = s => I18N.t(s);
function setLang(l){
  if (l === LANG){ closeLang(); return; }
  if (EN()) I18N.restore();
  LANG = l; try { localStorage.setItem("cf_lang", l); } catch(e){}
  closeLang(); document.documentElement.lang = l; render(); I18N.start();
}
function closeLang(){ const a = document.getElementById("langsheet"); if (a) a.remove(); }
function langSheet(){
  closeLang(); const d = document.createElement("div"); d.id = "langsheet"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Sprache / Language"); d.setAttribute("data-noi18n", "");
  d.onclick = e => { if (e.target === d) closeLang(); };
  d.innerHTML = `<div class="asksheet"><h3>Sprache / Language</h3>
    ${LANGS.map(([k, n]) => `<button class="langopt ${k === LANG ? "on" : ""}" onclick="setLang('${k}')" aria-pressed="${k === LANG}"><span>${n}</span><i aria-hidden="true">${k === LANG ? "✓" : ""}</i></button>`).join("")}</div>`;
  document.body.appendChild(d);
  d.querySelector(".langopt.on")?.focus();
}
const GLOBE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
const langBtn = () => `<button class="langbtn" onclick="langSheet()" aria-label="Sprache / Language" data-noi18n>${GLOBE}<span>${LANG.toUpperCase()}</span></button>`;

const CATS = ["Alle", ...["Jeans","Chinos & Cord","Stoffhosen","Cargo & Utility","Leinen"].filter(c => M.some(m => m.cat.includes(c)))];
const CAT_INFO = {
  "Jeans": "Aus robustem Denim, für jeden Tag.",
  "Chinos & Cord": "Lässige Hosen aus festem Baumwoll-Twill oder Cord, mit schrägen Taschen. Für Alltag und Freizeit.",
  "Stoffhosen": "Elegante Hosen aus feinen oder fliessenden Stoffen wie Wolle oder Viskose, mit Bügel- oder Bundfalte. Fürs Büro und für Anlässe.",
  "Cargo & Utility": "Aus festem Canvas mit aufgesetzten Taschen, im Workwear-Stil.",
  "Leinen": "Leicht und luftig für warme Tage. Leinen knittert schnell, das gehört dazu."
};
const fmt = n => "CHF " + n.toFixed(2);
let S = {v:"shop", i:0, len:84, scanned:false, manual:false, sz:"38", shoe:"sneaker", style:"above", waist:"", hip:"", cart:[], toast:"", cat:"Alle", fav:[], orders:[]};
const $ = s => document.querySelector(s);
let uid = 0;

function shade(hex, p){ const n=parseInt(hex.slice(1),16); let r=n>>16,g=n>>8&255,b=n&255;
  const f=v=>Math.max(0,Math.min(255,Math.round(p<0? v*(1+p/100) : v+(255-v)*p/100)));
  return "#"+[f(r),f(g),f(b)].map(x=>x.toString(16).padStart(2,"0")).join(""); }

/* Realistisch gezeichnete Hose. len = Innenbeinlänge in cm (66–92). ruler = Massband anzeigen */
function pants(m, len, ruler){
  const T = {chino:[20,20],denim:[20,20],cargo:[21,21],jogger:[20,20],wide:[21,21],cord:[20,20],slim:[19,19],office:[20,20],carpenter:[21,21]}[m.t];  /* alle Wide Leg, gerade fallend */
  const [kw,hw] = T, id = "p"+(uid++), c = m.c;
  const hy = 140 + (len-66)/26*88, cr = 80;
  const cL = 41 - Math.max(0,(hw-16))*0.35;
  const L = {xoK:cL-kw, xiK:Math.min(58.5,cL+kw), xoH:cL-hw, xiH:Math.min(59,cL+hw)};
  const leg = (s) => { const X = x => s ? 120-x : x;
    return `M${X(24)} 21 Q${X(19)} 70 ${X(L.xoK)} 140 L${X(L.xoH)} ${hy} L${X(L.xiH)} ${hy} L${X(L.xiK)} 140 Q${X(57.5)} 100 ${X(60)} ${cr} L${X(60)} 21Z`; };
  const dark = shade(c,-30), stitch = m.t==="denim"||m.t==="carpenter" ? "#C98A3C" : shade(c,-22);
  let tex = "";
  if (m.t==="denim") tex = `<pattern id="${id}t" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="3" height="3" fill="none"/><path d="M0 0.8H3" stroke="#fff" stroke-opacity=".12" stroke-width=".7"/></pattern>`;
  else if (m.tex==="linen") tex = `<pattern id="${id}t" width="6" height="4" patternUnits="userSpaceOnUse"><path d="M0 1H6M0 3.1H4" stroke="#7a6a55" stroke-opacity=".10" stroke-width=".5"/><path d="M1 0V4M4.3 0V4" stroke="#fff" stroke-opacity=".18" stroke-width=".4"/></pattern>`;
  else if (m.t==="cord") tex = `<pattern id="${id}t" width="2.2" height="4" patternUnits="userSpaceOnUse"><path d="M1.1 0V4" stroke="#000" stroke-opacity=".16" stroke-width=".7"/></pattern>`;
  else tex = `<pattern id="${id}t" width="2" height="2" patternUnits="userSpaceOnUse"><path d="M0 0.5H2" stroke="#000" stroke-opacity=".035" stroke-width=".4"/></pattern>`;
  const grad = (gid, flip) => `<linearGradient id="${gid}" x1="${flip?1:0}" x2="${flip?0:1}" y1="0" y2="0">
    <stop offset="0" stop-color="${shade(c,-14)}"/><stop offset=".38" stop-color="${c}"/><stop offset=".55" stop-color="${shade(c,9)}"/><stop offset="1" stop-color="${shade(c,-24)}"/></linearGradient>`;
  let det = "";
  // waistband
  if (m.t==="jogger"){
    det += `<path d="M24 11H96V22H24Z" fill="${shade(c,-6)}"/>` + Array.from({length:18},(_,k)=>`<path d="M${26+k*4} 12V21" stroke="${shade(c,-20)}" stroke-width=".5" opacity=".6"/>`).join("")
      + `<path d="M57 22Q55 32 53 38M63 22Q65 32 67 38" stroke="#f3eee8" stroke-width="1.1" fill="none"/>`;
  } else {
    det += `<path d="M24 11H96V21H24Z" fill="${shade(c,-8)}"/><path d="M24 21H96" stroke="${dark}" stroke-width=".5" opacity=".6"/>`
      + [30,45,75,90].map(x=>`<rect x="${x}" y="9.5" width="3" height="13" rx="1" fill="${shade(c,-3)}" stroke="${shade(c,-25)}" stroke-width=".3"/>`).join("")
      + `<circle cx="60" cy="16" r="2.1" fill="${m.t==='denim'?'#B07A45':shade(c,-35)}"/>`
      + `<path d="M60 21V58Q60 66 53 70" stroke="${stitch}" stroke-width=".7" fill="none" ${m.t==='denim'?'stroke-dasharray="1.4 1"':''}/>`
      + `<path d="M29 21Q33 35 43 39M91 21Q87 35 77 39" stroke="${stitch}" stroke-width=".7" fill="none" ${m.t==='denim'?'stroke-dasharray="1.4 1"':''}/>`;
  }
  if (m.t==="denim") det += `<path d="M78 26H86V33H78Z" fill="none" stroke="#C98A3C" stroke-width=".5" stroke-dasharray="1.2 .9"/><circle cx="43" cy="39" r=".9" fill="#B07A45"/><circle cx="77" cy="39" r=".9" fill="#B07A45"/>`;
  if (m.t==="cargo"){ [cL, 120-cL].forEach((x,k)=>{ det += `<rect x="${x-10}" y="96" width="20" height="26" rx="2" fill="${shade(c,-4)}" stroke="${dark}" stroke-width=".5"/><path d="M${x-11} 96H${x+11}V103H${x-11}Z" fill="${shade(c,-10)}" stroke="${dark}" stroke-width=".5"/><circle cx="${x}" cy="100" r=".9" fill="${dark}"/>`; }); }
  if (m.t==="carpenter") det += `<rect x="${L.xoK+2}" y="84" width="4" height="22" rx="1" fill="${shade(c,-6)}" stroke="#C98A3C" stroke-width=".4"/><rect x="${120-cL-7}" y="88" width="13" height="18" rx="1" fill="none" stroke="#C98A3C" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
  if (m.t==="office"||m.t==="chino"||m.t==="slim") [cL,120-cL].forEach(x=>{ det += `<path d="M${x} 42L${x} ${hy-1}" stroke="${shade(c,18)}" stroke-width=".8" opacity=".8"/><path d="M${x+.8} 42L${x+.8} ${hy-1}" stroke="${shade(c,-20)}" stroke-width=".4" opacity=".6"/>`; });
  if (m.t==="denim"||m.t==="carpenter") [0,1].forEach(s=>{ const X=x=>s?120-x:x; det += `<path d="M${X(L.xoH+1)} ${hy-3}L${X(L.xiH-1)} ${hy-3}" stroke="#C98A3C" stroke-width=".5" stroke-dasharray="1.2 .9"/>`; });
  // folds
  const folds = [0,1].map(s=>{ const X=x=>s?120-x:x; const a=L.xoH+3, b=L.xiH-3;
    return `<path d="M${X(a)} ${hy-16}Q${X(cL)} ${hy-23} ${X(b)} ${hy-13}" stroke="${shade(c,-22)}" stroke-width=".8" fill="none" opacity=".45"/><path d="M${X(a+2)} ${hy-30}Q${X(cL+2)} ${hy-35} ${X(b-1)} ${hy-27}" stroke="${shade(c,-18)}" stroke-width=".6" fill="none" opacity=".3"/><path d="M${X(L.xoK+3)} 112Q${X(cL)} 108 ${X(L.xiK-3)} 115" stroke="${shade(c,12)}" stroke-width=".7" fill="none" opacity=".4"/>`; }).join("");
  let rul = "";
  if (ruler){ rul = `<path d="M112 ${cr}V${hy}" stroke="#9F6653" stroke-width="1.4"/><path d="M108 ${cr}H116M108 ${hy}H116" stroke="#9F6653" stroke-width="1.4"/>`
    + Array.from({length:Math.floor((hy-cr)/6)},(_,k)=>`<path d="M112 ${cr+6*(k+1)}H${k%2?114:115.5}" stroke="#9F6653" stroke-width=".5"/>`).join(""); }
  const vbw = ruler ? 122 : 120;
  return `<svg viewBox="0 0 ${vbw} 236" style="height:100%;width:auto;display:block" role="img" aria-label="${m.n}, Innenbeinlänge ${len} cm">
   <defs>${grad(id+"a",0)}${grad(id+"b",1)}${tex}</defs>
   <ellipse cx="60" cy="${hy+3}" rx="${Math.max(36,hw*2+12)}" ry="3.2" fill="#3A302C" opacity=".08"/>
   <path d="${leg(0)}" fill="url(#${id}a)"/><path d="${leg(1)}" fill="url(#${id}b)"/>
   <path d="${leg(0)}" fill="url(#${id}t)"/><path d="${leg(1)}" fill="url(#${id}t)"/>
   <path d="${leg(0)}" fill="none" stroke="${shade(c,-35)}" stroke-width=".5" opacity=".5"/><path d="${leg(1)}" fill="none" stroke="${shade(c,-35)}" stroke-width=".5" opacity=".5"/>
   ${folds}${det}${rul}</svg>`;
}

/* ---------- 3D-Hosen (three.js) ----------
   Jede Hose wird aus den Massen im Datensatz oben als 3D-Modell gebaut (Leibhöhe, Oberschenkel-, Fussweite, Länge, Grösse).
   Auf der Produktseite kann man sie mit Finger oder Maus drehen. Ohne three.js fällt die App auf die gezeichneten Hosen zurück. */
const V3 = (() => {
  if (!window.THREE) return null;
  const T3 = THREE, TAU = Math.PI * 2;
  const lin = hex => new T3.Color(hex).convertSRGBToLinear();
  const ease = t => t*t*(3-2*t);
  const texCache = {};

  /* Stoffstruktur als kleine Textur: Denim-Köper, Cord-Rippen, Leinen, feiner Twill */
  function fabric(kind){
    if (texCache[kind]) return texCache[kind];
    const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0,0,128,128);
    if (kind === "denim"){ g.strokeStyle = "rgba(0,0,0,.22)"; g.lineWidth = 1.4; for(let i=-128;i<256;i+=4){ g.beginPath(); g.moveTo(i,0); g.lineTo(i+128,128); g.stroke(); }
      for(let i=0;i<500;i++){ g.fillStyle = `rgba(255,255,255,${Math.random()*.25})`; g.fillRect(Math.random()*128,Math.random()*128,2,1); } }
    else if (kind === "cord"){ for(let x=0;x<128;x+=8){ const gr=g.createLinearGradient(x,0,x+8,0); gr.addColorStop(0,"rgba(0,0,0,.35)"); gr.addColorStop(.5,"rgba(255,255,255,.1)"); gr.addColorStop(1,"rgba(0,0,0,.35)"); g.fillStyle=gr; g.fillRect(x,0,8,128); } }
    else if (kind === "linen"){ for(let i=0;i<90;i++){ g.fillStyle = `rgba(120,100,80,${.02+Math.random()*.05})`; g.fillRect(0,Math.random()*128,128,1+Math.random()*1.5); g.fillStyle = `rgba(120,100,80,${.02+Math.random()*.03})`; g.fillRect(Math.random()*128,0,1,128); } }
    else if (kind === "knit"){ for(let y=0;y<128;y+=3){ g.fillStyle="rgba(0,0,0,.08)"; g.fillRect(0,y,128,1); } for(let i=0;i<900;i++){ g.fillStyle=`rgba(0,0,0,${Math.random()*.07})`; g.fillRect(Math.random()*128,Math.random()*128,1,1); } }
    else { g.strokeStyle = "rgba(0,0,0,.07)"; for(let i=-128;i<256;i+=3){ g.beginPath(); g.moveTo(i,0); g.lineTo(i+128,128); g.stroke(); } }
    const t = new T3.CanvasTexture(c); t.wrapS = t.wrapT = T3.RepeatWrapping; t.encoding = T3.sRGBEncoding; t.anisotropy = 4;
    return texCache[kind] = t;
  }
  let shadowTex;
  function shadow(){
    if (shadowTex) return shadowTex;
    const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
    const gr = g.createRadialGradient(64,64,0,64,64,64); gr.addColorStop(0,"rgba(58,48,44,.32)"); gr.addColorStop(1,"rgba(58,48,44,0)");
    g.fillStyle = gr; g.fillRect(0,0,128,128); return shadowTex = new T3.CanvasTexture(c);
  }

  function lathe(prof, seg){ return new T3.LatheGeometry(prof.map(([r,y]) => new T3.Vector2(Math.max(.01,r), y)), seg || 56); }
  function tube(pts, r, mat){ return new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), 40, r, 5, false), mat); }

  /* Baut eine Hose. Masse in cm, Bund oben bei y = 0.
     Alle Modelle sind Wide Leg, gerade fallend: Ab 24 cm unter dem Schritt bleibt das Bein gleich weit.
     Beim Kürzen fällt also nur unten etwas weg, die Form bleibt identisch. */
    function strip(ys, N, fn, mat, flip){
    const pos = [], uv = [], idx = [], col = [];
    ys.forEach(y => { for (let i = 0; i <= N; i++){ const p = fn(y, i/N); pos.push(p[0], p[1], p[2]); uv.push(p[3] ?? i/N*7, p[4] ?? -y/14); const a = Math.max(.45, Math.min(1.12, p[5] ?? 1)); col.push(a, a, a); } });
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < N; i++){ const a = j*(N+1) + i, b = a + N + 1; flip ? idx.push(a, a+1, b, b, a+1, b+1) : idx.push(a, b, a+1, b, b+1, a+1); }
    const geo = new T3.BufferGeometry(); geo.setAttribute("position", new T3.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new T3.Float32BufferAttribute(uv, 2)); geo.setAttribute("color", new T3.Float32BufferAttribute(col, 3));
    geo.setIndex(idx); geo.computeVertexNormals();
    const n = geo.attributes.normal; /* Naht am Umfang glätten */
    for (let j = 0; j < ys.length; j++){ const a = j*(N+1), b = a + N; const v = new T3.Vector3(n.getX(a)+n.getX(b), n.getY(a)+n.getY(b), n.getZ(a)+n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
    return new T3.Mesh(geo, mat);
  }
  function build(m, len, sz){
    const grp = new T3.Group();
    const si = SIZES.find(s => s[0] === sz) || SIZES[2], d = SIZES.indexOf(si) - 2;
    const rise = m.rise + d*.5, yc = -rise;
    const rW = si[1]/TAU, rHp = si[2]/TAU, SX = 1.2, SZF = .74, SZB = .93;
    const kind = m.t === "denim" || m.t === "carpenter" ? "denim" : m.t === "cord" ? "cord" : m.tex === "linen" ? "linen" : m.t === "jogger" ? "knit" : "twill";
    const tex = fabric(kind).clone(); tex.needsUpdate = true;
    tex.repeat.set(kind === "cord" ? 2 : 1, kind === "cord" ? .3 : 1);
    const rough = {denim:.85, cord:.95, linen:.9, knit:.95, twill:.78}[kind] - (m.f.includes("Viskose") || m.f.includes("Gabardine") ? .22 : 0);
    const base = lin(m.c);
    const cloth = new T3.MeshStandardMaterial({color: base, roughness: rough, metalness: 0, map: tex, bumpMap: tex, bumpScale: kind==="cord" ? .12 : kind==="linen" ? .02 : .05, side: T3.DoubleSide, vertexColors: true});
    const darker = cloth.clone(); darker.vertexColors = false; darker.color = base.clone().multiplyScalar(.8);
    const inner = new T3.MeshStandardMaterial({color: base.clone().multiplyScalar(.55), roughness: 1, side: T3.DoubleSide});
    const stitch = new T3.MeshStandardMaterial({color: kind === "denim" ? lin("#C98A3C") : base.clone().multiplyScalar(.62), roughness: .9});
    const seam = new T3.MeshStandardMaterial({color: base.clone().multiplyScalar(.7), roughness: .9});
    const metal = new T3.MeshStandardMaterial({color: lin(kind==="denim" ? "#B07A45" : "#3A302C"), roughness: .35, metalness: .7});

    /* Hüfte: vorne flacher, hinten voller */
    const hipR = y => { const t = Math.min(1, -y/rise); return t < .6 ? rW + (rHp - rW)*ease(t/.6) : rHp; };  /* ab Hüfthöhe gerade nach unten, keine Hip Dips */
    const zs = sn => sn >= 0 ? SZF : SZB;
    /* Po: zwei weiche Rundungen hinten, grösste Stelle etwa auf Hüfthöhe, in der Mitte leicht eingezogen */
    const seatY = yc*.68, BA = 3.4 + d*.2;
    const butt = (y, a) => { const v = (y - seatY)/(y > seatY ? 9.5 : 6.5); return BA*Math.exp(-v*v)*(.18 + .82*Math.exp(-(((a - .62)/.5)**2))); };
    const P = (x, y, off, back) => { const r = hipR(y), A = SX*r, q = Math.min(1, Math.abs(x)/A);
      if (!back) return new T3.Vector3(x, y, SZF*r*Math.sqrt(1 - q*q) + (off || .08));
      return new T3.Vector3(x, y, -(SZB*r*Math.sqrt(1 - q*q) + butt(y, Math.asin(q)) + (off || .08))); };

    /* Bein: vom Schritt bis zum Knie leicht schmaler, danach gerade */
    /* Wide Leg, gerade fallend: Bein ist oben so breit wie die Hüfte und ab 24 cm unter dem Schritt gleich weit */
    const KNEE_D = 24;
    const rT = (m.thigh + d)/Math.PI, rK = (m.hem + d*.5)/Math.PI;
    const legR = dd => dd <= 0 ? rT : dd < KNEE_D ? rT + (rK - rT)*ease(dd/KNEE_D) : rK;
    const xT = SX*rHp + .35 - rT, xK = Math.max(rK + 1.1, xT + rT - rK + .4);
    const legX = dd => dd <= 0 ? xT : dd < KNEE_D ? xT + (xK - xT)*ease(dd/KNEE_D) : xK;
    /* Weiche Längsfalten, die zum Saum hin stärker werden (hängen nur von der Höhe ab, nicht von der Länge) */
    const soft = m.f.includes("Viskose") || m.tex === "linen" ? 1.25 : m.t === "denim" || m.t === "carpenter" || m.t === "cargo" ? .7 : 1;
    const fseed = m.n.length*.7;
    const folds = (dd, ph) => { if (dd < 6) return 0; const A = 1.15*soft*ease(Math.min(1, (dd - 6)/50));
      return A*(.5*Math.sin(5*ph + fseed) + .32*Math.sin(8*ph + 2.1*fseed + dd*.015) + .28*Math.sin(3*ph + .5*fseed)); };
    const legPt = (s, dd, ph, grow) => { const f = folds(dd, ph), rr = legR(dd) + f + (grow||0), xc = legX(dd);
      const inner = Math.max(0, -Math.cos(ph)), ao = (1 - .38*inner*Math.exp(-Math.max(0, dd)/22)) * (1 + .22*Math.max(-1, Math.min(1, f/(.85*soft + .01))));
      return [s*(xc + rr*Math.cos(ph)), rr*Math.sin(ph)*.93, ao]; };

    const ys = []; for (let k = 0; k <= 20; k++) ys.push(yc*k/20);
    const lrows = Math.max(30, Math.round(len/2)); for (let k = 1; k <= lrows; k++) ys.push(yc - len*k/lrows);
    const surf = (s, y, u, grow) => {
      const dd = yc - y, w = y >= yc + 4 ? 1 : y <= yc - 8 ? 0 : ease((y - (yc - 8))/12);
      const R = hipR(Math.max(y, yc)) + (grow||0), yb = Math.max(y, yc - 4);
      const ph = u < .7 ? -Math.PI/2 + u/.7*Math.PI : Math.PI/2 + (u - .7)/.3*Math.PI;
      const L = legPt(1, dd, ph, grow), lx = L[0], lz = L[1] - (Math.sin(ph) < 0 ? butt(yb, ph + Math.PI/2)*Math.max(0, 1 - Math.max(0, dd)/9) : 0);
      const hx = u < .7 ? SX*R*Math.cos(ph) : .02;
      const hz = u < .7 ? zs(Math.sin(ph))*R*Math.sin(ph) - (Math.sin(ph) < 0 ? butt(yb, ph + Math.PI/2) : 0) : (u < .85 ? SZF*R*(1 - (u - .7)/.15) : -(SZB*R + butt(yb, 0))*(u - .85)/.15);
      const crotch = Math.exp(-(((y - yc)/5)**2))*(u > .7 ? .3 : 0), back = Math.sin(ph) < 0 ? Math.exp(-(((y - (yc - 1))/3)**2))*.18*Math.max(0, -Math.sin(ph)) : 0;
      const ao = (L[2] + (1 - L[2])*w)*(1 - crotch - back);
      return [s*(lx + (hx - lx)*w), y, lz + (hz - lz)*w, undefined, undefined, ao];
    };
    [-1, 1].forEach(s => {
      grp.add(strip(ys, 72, (y, u) => surf(s, y, u), cloth, s > 0));
      /* Saum: sauber umgeschlagene Kante mit Stoffdicke */
      const yh = yc - len, hp = (u, g, y) => { const q = legPt(s, yc - y, -Math.PI/2 + u*TAU, g); return [q[0], y, q[1], undefined, undefined, q[2]]; };
      grp.add(strip([yh + 3.2, yh + .15, yh, yh + .01], 96, (y, u) => hp(u, y > yh + .2 ? .07 : y === yh ? .03 : -.2, y), cloth, s > 0));
      grp.add(strip([yh + .01, yh + 2.5], 96, (y, u) => hp(u, -.22, y), inner, s > 0));
      /* Seitennaht und Innennaht */
      const side = [], ins = [];
      for (let k = 0; k <= 24; k++){ const y = -4 + (yh + 3.3 + 4)*k/24; const p = surf(s, y, .35, .06); side.push(new T3.Vector3(p[0], p[1], p[2])); }
      for (let k = 0; k <= 20; k++){ const y = yc - 7 - (len - 10.5)*k/20; const p = surf(s, y, .85, .06); ins.push(new T3.Vector3(p[0], p[1], p[2])); }
      grp.add(tube(side, .07, seam)); grp.add(tube(ins, .06, seam));
      /* Bügelfalte */
      if (["office","chino","slim"].includes(m.t)){ const cr = []; for (let k = 0; k <= 20; k++){ const y = yc - 3 - (len - 6.5)*k/20; const p = surf(s, y, .5, .05); cr.push(new T3.Vector3(p[0] - s*.6, p[1], p[2])); } grp.add(tube(cr, .07, new T3.MeshStandardMaterial({color: base.clone().multiplyScalar(.72), roughness: .8}))); }
      if (m.t === "cargo"){
        const y0 = yc - 14, p = surf(s, y0, .35, 0), ox = s*.3;
        const plain = cloth.clone(); plain.vertexColors = false; const pk = new T3.Mesh(new T3.BoxGeometry(1, 15, 11), plain); pk.position.set(p[0] + ox, y0, p[2]); grp.add(pk);
        const fl = new T3.Mesh(new T3.BoxGeometry(1.5, 4, 11.8), darker); fl.position.set(p[0] + ox*1.5, y0 + 6.5, p[2]); grp.add(fl);
        const bt = new T3.Mesh(new T3.SphereGeometry(.45, 12, 8), metal); bt.position.set(p[0] + ox*4, y0 + 6, p[2]); grp.add(bt);
      }
      if (m.t === "carpenter" && s < 0){ const y0 = yc - 8, p = surf(s, y0, .35, 0); const lo = new T3.Mesh(new T3.BoxGeometry(1, 13, 2.6), darker); lo.position.set(p[0] - .4, y0, p[2] + 1.5); grp.add(lo); }
      if (kind === "denim"){ const hs = []; for (let k = 0; k <= 72; k++){ const q = hp(k/72, .1, yh + 2.2); hs.push(new T3.Vector3(q[0], q[1], q[2])); } grp.add(tube(hs, .07, stitch)); }
      /* Gesässtaschen */
      if (m.t !== "jogger"){
        const cx = s*SX*rHp*.47, y1 = -11.5, y2 = y1 - Math.min(13.5, rise*.5), wdt = 5.6;
        const pts = [P(cx - s*wdt, y1, .12, 1), P(cx - s*wdt*.95, y1 - (y1 - y2)*.5, .12, 1), P(cx - s*wdt*.85, y2 + 2.2, .12, 1), P(cx, y2, .12, 1), P(cx + s*wdt*.85, y2 + 2.2, .12, 1), P(cx + s*wdt*.95, y1 - (y1 - y2)*.5, .12, 1), P(cx + s*wdt, y1, .12, 1)];
        grp.add(tube(pts, kind === "denim" ? .1 : .08, kind === "denim" ? stitch : seam));
        grp.add(tube([P(cx - s*wdt, y1, .12, 1), P(cx, y1 + .3, .12, 1), P(cx + s*wdt, y1, .12, 1)], .1, kind === "denim" ? stitch : seam));
      }
    });

    /* Bund */
    const bh = m.t === "jogger" ? 5 : 4;
    const band = strip([-bh, -bh + .25, -.25, 0, -.4], 72, (y, u) => { const ph = u*TAU, g = y === -.4 ? .05 : y === 0 || y === -bh ? .3 : .5, R = rW + (y === -.4 ? 0 : g);
      return [SX*R*Math.cos(ph), y, zs(Math.sin(ph))*R*Math.sin(ph)]; }, m.t === "jogger" ? cloth : darker);
    grp.add(band);
    const onBand = (ph, y, off) => { const R = rW + .5 + (off||0); return new T3.Vector3(SX*R*Math.cos(ph), y, zs(Math.sin(ph))*R*Math.sin(ph)); };
    if (m.t === "jogger"){
      [-1.6, 1.6].forEach((x, k) => grp.add(tube([P(x, -2.5, .7), P(x*1.4, -8, .8), P(x*1.1 + (k ? 1 : -1), -15, .7)], .22, new T3.MeshStandardMaterial({color: lin("#F3EEE8"), roughness: .9}))));
      for (let k = 0; k < 40; k++){ const ph = k/40*TAU; grp.add(tube([onBand(ph, -.6, -.15), onBand(ph, -bh + .6, -.15)], .05, seam)); }
    } else {
      [Math.PI/2 + .55, Math.PI/2 + 1.3, Math.PI/2 - .55, Math.PI/2 - 1.3, -Math.PI/2 + .45, -Math.PI/2 - .45, -Math.PI/2].forEach(ph => {
        const p = onBand(ph, -2, .2), loop = new T3.Mesh(new T3.BoxGeometry(1.1, 5.4, .45), darker);
        loop.position.copy(p); loop.lookAt(p.x*2, p.y, p.z*2); grp.add(loop); });
      const btn = new T3.Mesh(new T3.CylinderGeometry(.9, .9, .45, 20), metal); btn.rotation.x = Math.PI/2; btn.position.set(0, -2, (rW + .5)*SZF + .25); grp.add(btn);
      const fy = Math.min(-14, yc*.62);
      grp.add(tube([P(-3, -4.2), P(-3, (fy - 4)/2), P(-3, fy), P(-1.4, fy - 2.8), P(0, fy - 3.6)], .09, stitch));
      grp.add(tube([P(0, -4.2), P(0, (yc - 4)/2), P(0, yc + 1)], .07, seam));
      grp.add(tube([P(0, -4.2, .08, 1), P(0, (yc - 4)/2, .08, 1), P(0, yc + 1, .08, 1)], .07, seam));
      [-1, 1].forEach(s => { const pts = []; for (let k = 0; k <= 6; k++){ const t = k/6, y = -4.2 - t*8.5; pts.push(P(s*SX*hipR(y)*(.56 + .43*ease(t)), y, .06)); } grp.add(tube(pts, .09, kind === "denim" ? stitch : seam)); });
      if (kind === "denim"){ [-1, 1].forEach(s => grp.add(tube([P(s*.3, -10, .08, 1), P(s*SX*rHp*.45, -8.6, .08, 1), P(s*SX*hipR(-7)*.96, -7, .03, 1)], .08, stitch))); }
    }

    const sh = new T3.Mesh(new T3.PlaneGeometry(80, 28), new T3.MeshBasicMaterial({map: shadow(), transparent: true, depthWrite: false}));
    sh.rotation.x = -Math.PI/2; sh.position.y = yc - len - .4; grp.add(sh);
    grp.traverse(c => { if (c.isMesh && c !== sh){ c.castShadow = true; c.receiveShadow = c.geometry.type === "BufferGeometry"; } });
    grp.userData = {yc, yHem: yc - len, xMax: legX(len) + rK + 1};
    return grp;
  }

  function dispose(o){ o.traverse(c => { if (c.geometry) c.geometry.dispose(); if (c.material){ if (c.material.map && c.material.map !== shadowTex) c.material.map.dispose(); c.material.dispose(); } }); }

  /* Szene mit fester Kamera: kürzere Hosen sehen dadurch auch wirklich kürzer aus */
  function stage(w, h){
    const scene = new T3.Scene();
    scene.add(new T3.HemisphereLight(0xfff6ee, 0x9a8478, .95));
    const key = new T3.DirectionalLight(0xfff1e6, .9); key.position.set(-70, 110, 140); key.target.position.set(0, -60, 0); scene.add(key, key.target);
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, {left: -70, right: 70, top: 80, bottom: -80, near: 50, far: 450}); key.shadow.bias = -.0004; key.shadow.normalBias = .35; key.shadow.radius = 4;
    const rim = new T3.DirectionalLight(0xffe4d6, .45); rim.position.set(90, 40, -80); scene.add(rim);
    const cam = new T3.PerspectiveCamera(26, w/h, 10, 1000);
    const ty = -57, dist = 68/Math.tan(13*Math.PI/180);
    cam.position.set(0, ty + 30, dist); cam.lookAt(0, ty, 0);
    return {scene, cam};
  }
  function ruler(u, len){
    const g = new T3.Group(), mat = new T3.MeshBasicMaterial({color: lin("#9F6653")});
    const x = Math.max(30, u.xMax + 7), top = u.yc, bot = u.yHem;
    const bar = new T3.Mesh(new T3.BoxGeometry(.45, top - bot, .45), mat); bar.position.set(x, (top + bot)/2, 0); g.add(bar);
    [top, bot].forEach(y => { const t = new T3.Mesh(new T3.BoxGeometry(4.5,.45,.45), mat); t.position.set(x, y, 0); g.add(t); });
    for (let c = 10; c < len; c += 10){ const t = new T3.Mesh(new T3.BoxGeometry(2,.3,.3), mat); t.position.set(x+.9, top - (top-bot)*c/len, 0); g.add(t); }
    return g;
  }

  /* Live-Ansicht (eine Instanz, wird in die jeweilige Seite eingehängt) */
  const L = {yaw: -.45, auto: true, idle: 0, key: "", raf: 0};
  function ensure(){
    if (L.r) return;
    L.r = new T3.WebGLRenderer({antialias: true, alpha: true});
    L.r.outputEncoding = T3.sRGBEncoding; L.r.shadowMap.enabled = true; L.r.shadowMap.type = T3.PCFSoftShadowMap; L.r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    const cv = L.r.domElement; cv.className = "v3c"; cv.tabIndex = 0; cv.setAttribute("aria-label", "3D-Ansicht, zum Drehen ziehen oder Pfeiltasten benutzen");
    let x0 = null;
    cv.addEventListener("pointerdown", e => { x0 = e.clientX; L.auto = false; cv.setPointerCapture(e.pointerId); hideHint(); });
    cv.addEventListener("pointermove", e => { if (x0 === null) return; L.yaw += (e.clientX - x0)*.011; x0 = e.clientX; });
    const up = () => { x0 = null; L.idle = performance.now(); };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("keydown", e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight"){ L.yaw += e.key === "ArrowLeft" ? -.25 : .25; L.auto = false; L.idle = performance.now(); hideHint(); e.preventDefault(); } });
    new ResizeObserver(() => size()).observe(cv);
  }
  function hideHint(){ const h = document.querySelector(".rot"); if (h) h.classList.add("off"); }
  function size(){ const el = L.r && L.r.domElement.parentElement; if (!el) return; const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    L.r.setSize(w, h, false); if (L.cam){ L.cam.aspect = w/h; L.cam.updateProjectionMatrix(); } }
  function loop(){
    L.raf = 0; const cv = L.r.domElement; if (!document.body.contains(cv)) return;
    if (!L.auto && performance.now() - L.idle > 3500) L.auto = true;
    if (L.auto && !matchMedia("(prefers-reduced-motion: reduce)").matches) L.yaw += .006;
    L.grp.rotation.y = L.yaw; L.r.render(L.scene, L.cam); L.raf = requestAnimationFrame(loop);
  }
  function mount(){
    const el = document.querySelector(".v3d"); if (!el) return;
    ensure(); el.appendChild(L.r.domElement);
    const i = +el.dataset.i, len = +el.dataset.len, sz = el.dataset.sz, key = i + "|" + len + "|" + sz;
    if (!L.scene){ Object.assign(L, stage(el.clientWidth || 360, el.clientHeight || 320)); }
    if (key !== L.key){
      if (L.grp){ L.scene.remove(L.grp); dispose(L.grp); } if (L.rul){ L.scene.remove(L.rul); dispose(L.rul); }
      L.grp = build(M[i], len, sz); L.scene.add(L.grp);
      if (el.dataset.ruler === "1"){ L.rul = ruler(L.grp.userData, len); L.scene.add(L.rul); } else L.rul = null;
      L.key = key;
    }
    size(); if (!L.raf) L.raf = requestAnimationFrame(loop);
  }
  function setLen(len){ const el = document.querySelector(".v3d"); if (el){ el.dataset.len = len; mount(); } }

  /* Standbilder für Übersicht und Warenkorb (ein Renderer, Bilder werden zwischengespeichert) */
  const snaps = {}; let SR, SS;
  function snap(i, len, sz){
    const key = i + "|" + len + "|" + sz; if (snaps[key]) return snaps[key];
    if (!SR){ SR = new T3.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true}); SR.outputEncoding = T3.sRGBEncoding; SR.shadowMap.enabled = true; SR.shadowMap.type = T3.PCFSoftShadowMap; SR.setPixelRatio(2); SR.setSize(340, 300, false); SS = stage(340, 300); }
    const g = build(M[i], len, sz); g.rotation.y = -.5; SS.scene.add(g); SR.render(SS.scene, SS.cam);
    const url = SR.domElement.toDataURL("image/png"); SS.scene.remove(g); dispose(g);
    return snaps[key] = url;
  }
  return {mount, setLen, snap};
})();


/* ---------- Drehung mit Fotos ----------
   Vier Ansichten (vorne, Seite, hinten, Seite gespiegelt). Ziehen dreht in Vierteldrehungen, sonst dreht sich das Modell langsam von selbst.
   Die Innenbeinlänge wird als Schnittlinie auf der Hose gezeigt. CROTCH und HEM sind die Höhe von Schritt und Saum im Foto (in % der Bildhöhe),
   das Foto entspricht der maximalen Länge (LEN_MAX). */
const TT = (() => {
  const MAXL = LEN_MAX, L4 = ["Vorne", "Seite", "Hinten", "Seite"], L8 = ["Vorne", "Schräg vorne", "Seite", "Schräg hinten", "Hinten", "Schräg hinten", "Seite", "Schräg vorne"];
  const st = {yaw: 0, target: 0, drag: null, next: 0, raf: 0, n: 4, lab: L4};
  let CROTCH = 52, HEM = 89.5;
  const cutY = len => CROTCH + (HEM - CROTCH)*len/MAXL;
  /* Körpergrösse des Models aus der fertigen Länge: Körper-Innenbeinlänge ≈ 47 % der Körpergrösse. Das Bild wird entsprechend skaliert (Model auf dem Foto ≈ REF_H). */
  const REF_H = 176;
  const modelH = len => Math.round(Math.max(150, Math.min(195, (len - pick(SHOES,S.shoe)[2] - pick(STYLES,S.style)[2] - .5)/.47)));
  const hTxt = h => (h/100).toFixed(2).replace(".", ",") + " m";
  function html(m, len){
    const SV = (VIEWS_SHOE[m.n] || {})[S.shoe], V = SV || VIEWS[m.n], eight = !Array.isArray(V);
    const shoeNote = !SV && S.shoe !== "sneaker" ? `<span class="shoenote">Im Bild: Sneaker</span>` : "";
    const h = modelH(len);
    CROTCH = eight ? V.crotch : 52; HEM = eight ? V.hem : 89.5;
    const fr = eight ? (V.seq || V.f).map(u => [u, ""]) : [[V[0], ""], [V[1], ""], [V[2], ""], [V[1], "mir"]];
    st.n = fr.length; st.lab = eight && !V.seq ? L8 : L4; st.seq = !!(eight && V.seq);
    const imgs = fr.map((f, k) => `<img${f[1] ? ' class="mir"' : ""} src="${f[0]}" alt="${k ? "" : m.n}">`).join("");
    const y = cutY(len);
    let ticks = ""; for (let c = 10; c < len; c += 10) ticks += `<i style="top:${(c/len*100).toFixed(2)}%"></i>`;
    return `<div class="tt" aria-label="${m.n}, zum Drehen ziehen"${eight ? ` style="background:${V.bg}"` : ""}>
      <div class="ttw${st.seq ? (V.narrow ? " wsq" : " wv") : eight ? " w8" : ""}" style="${eight ? `aspect-ratio:${V.ar};` : ""}transform:scale(${(h/REF_H).toFixed(3)})">
        ${imgs}
        <div class="ttcut" style="top:${y}%;height:${Math.max(0, HEM + 1 - y)}%"></div>
        <div class="ttline" style="top:${y}%"></div>
        <div class="ttrul" style="top:${CROTCH}%;height:${y - CROTCH}%">${ticks}<b>${len} cm</b></div>
      </div>
      <span class="ttv">Vorne</span><span class="rot">↻ Ziehen zum Drehen</span>${shoeNote}</div>`;
  }
  function setLen(len){
    const w = document.querySelector(".tt .ttw"); if (!w) return; const y = cutY(len);
    w.querySelector(".ttcut").style.cssText = `top:${y}%;height:${Math.max(0, HEM + 1 - y)}%`;
    w.querySelector(".ttline").style.top = y + "%";
    const r = w.querySelector(".ttrul"); r.style.top = CROTCH + "%"; r.style.height = (y - CROTCH) + "%";
    let t = ""; for (let c = 10; c < len; c += 10) t += `<i style="top:${(c/len*100).toFixed(2)}%"></i>`; r.innerHTML = t + `<b>${len} cm</b>`;
    const h = modelH(len); w.style.transform = `scale(${(h/REF_H).toFixed(3)})`; const lb = document.getElementById("tth"); if (lb) lb.textContent = `Model ca. ${hTxt(h)}`;
  }
  function paint(el){
    const imgs = el.querySelectorAll(".ttw img"), step = 360/st.n, a = ((st.yaw % 360) + 360) % 360, h = step/2;
    if (st.seq){ const cur = Math.round(a/step) % st.n; imgs.forEach((im, k) => im.style.opacity = k === cur ? 1 : 0);
      return; }
    imgs.forEach((im, k) => { let d = Math.abs(a - k*step); d = Math.min(d, 360 - d); im.style.opacity = Math.max(0, Math.min(1, .5 + (h - d)/(step*.2))); });
    el.querySelector(".ttv").textContent = st.lab[Math.round(a/step) % st.n];
  }
  function loop(t){
    st.raf = 0; const el = document.querySelector(".tt"); if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (st.seq){ if (st.drag === null && !still && t > st.next){ st.yaw += 36*Math.min(50, t - (st.lt || t))/1000; } st.lt = t; }
    else {
      if (st.drag === null && !still && t > st.next){ st.target += 360/st.n; st.next = t + (st.n > 4 ? 1300 : 2200); }
      if (st.drag === null) st.yaw += (st.target - st.yaw)*.12;
    }
    paint(el); st.raf = requestAnimationFrame(loop);
  }
  function mount(){
    const el = document.querySelector(".tt"); if (!el || el.dataset.on) return; el.dataset.on = 1;
    let x0 = 0;
    el.addEventListener("pointerdown", e => { st.drag = e.clientX; x0 = e.clientX; el.setPointerCapture(e.pointerId); const h = el.querySelector(".rot"); if (h) h.classList.add("off"); });
    el.addEventListener("pointermove", e => { if (st.drag === null) return; st.yaw -= (e.clientX - st.drag)*(st.seq ? 1.4 : st.n > 4 ? 1.1 : .75); st.drag = e.clientX; });
    const up = () => { if (st.drag === null) return; st.drag = null; const sp = 360/st.n; st.target = st.seq ? st.yaw : Math.round(st.yaw/sp)*sp; st.next = performance.now() + (st.seq ? 2500 : 4000); };
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    st.yaw = st.target = st.seq ? 0 : Math.round(st.yaw/(360/st.n))*(360/st.n); st.next = performance.now() + 1500; paint(el);
    if (!st.raf) st.raf = requestAnimationFrame(loop);
  }
  return {html, setLen, mount};
})();

/* Bildwahl: eigenes Foto > 3D-Modell > gezeichnete Hose. ruler = Produktseite mit drehbarer Live-Ansicht */
function art(m, len, ruler, sz, force3d){
  const p = PHOTOS[m.n];
  if (ruler && VIEWS[m.n] && !force3d && S.view !== "3d") return TT.html(m, len);
  if (!ruler && CARD[m.n]) return `<img class="pant" loading="lazy" decoding="async" src="${CARD[m.n]}" alt="${m.n} von vorne">`; if (p && !(ruler && V3 && (force3d || S.view === "3d"))) return `<img class="photo" loading="lazy" decoding="async" src="${p}" alt="${m.n}, Vorder-, Seiten- und Rückansicht">`;
  if (V3){ const i = M.indexOf(m);
    if (ruler) return `<div class="v3d" data-i="${i}" data-len="${len}" data-sz="${S.sz}" data-ruler="1"></div><span class="rot">↻ Ziehen zum Drehen</span>`;
    try { return `<img class="snap" src="${V3.snap(i, len, sz || S.sz)}" alt="${m.n}, 3D-Ansicht">`; } catch(e){} }
  return pants(m, len, ruler);
}

const hd = () => `<header><button class="logo" onclick="replaySplash()" aria-label="Startseite"><img src="${LOGO}" alt=""><span style="color:var(--ink);font-weight:700">CUT</span><span>FORIA</span></button><div class="hbtns">${langBtn()}</div></header>`;
function go(v,i){ if(S.v==="scan"&&v!=="scan") scStop(); if(v==="scan"&&S.v!=="scan"){ S.consentNow=false; if(S.v!=="legal") S.from=S.v; } S.v=v; if(i!==undefined){ S.i=i; S.manual=false; } if(v==='detail') autoLen(); render(); }
function toast(t){ S.toast=t; render(); setTimeout(()=>{ S.toast=""; render(); },1900); }
function setCat(c){
  const row = document.querySelector(".chips.crow"), x = row ? row.scrollLeft : 0;
  S.cat = CATS.includes(c) ? c : "Alle"; render();
  /* bei «Unsere Modelle» bleiben statt nach ganz oben zu springen */
  const mm = document.querySelector("main"), h = document.getElementById("models");
  if (mm && h) mm.scrollTop = h.offsetTop - mm.offsetTop - 8;
  const r2 = document.querySelector(".chips.crow"); if (r2) r2.scrollLeft = x;
}

function shop(){
  const b = bodyLen();
  return hd()+`<main class="${S.grid===false?"feed":""}">
  <section class="vp">
    <span class="eyebrow">Für grosse und kleine Frauen</span>
    <h1 class="vph">Endlich Hosen, die wirklich passen.</h1>
    <p class="vps">Ob 1,50 m oder 1,90 m: Wir kürzen jede Hose auf den Zentimeter genau auf deine Länge.</p>
    <ol class="vsteps"><li>Länge messen</li><li>Wir kürzen</li><li>In 3–4 Tagen da</li></ol>
    ${b != null
      ? `<button class="cta rose" onclick="go('scan')">${S.knownFrom && S.bodyManual ? "Länge mit der Kamera messen" : "Neu scannen"}</button>
         <p class="mynote">Gespeichert: <b>${cmTxt(S.knownFrom && S.bodyManual ? S.knownFrom : b)}</b> ${S.knownFrom && S.bodyManual ? "Hosenlänge, selbst eingegeben" : "Körper-Innenbeinlänge aus dem Scan"} · <button class="linkbtn inl" onclick="go('profile')">ändern</button></p>`
      : `<button class="cta rose" onclick="S.findOpen=!S.findOpen;S.knownOpen=false;keep(()=>0)" aria-expanded="${!!S.findOpen}">Meine passende Hose finden</button>
         ${S.findOpen ? `<div class="finder"><p class="sub" style="margin:0 0 8px;font-size:13.5px">Wie möchtest du deine Länge bestimmen?</p>
           <button class="fopt" onclick="S.findOpen=false;go('scan')"><b>Mit der Kamera messen</b><span>Etwa 1 Minute, das Bild bleibt auf deinem Gerät</span></button>
           ${S.knownOpen ? knownBox() : `<button class="fopt" onclick="S.knownOpen=true;keep(()=>0)"><b>Ich kenne meine Länge</b><span>Innenbeinlänge einer passenden Hose in cm oder als L-Grösse</span></button>`}
           <button class="linkbtn" style="margin-top:4px" onclick="S.findOpen=false;keep(()=>0);document.getElementById('models').scrollIntoView({behavior:'smooth'})">Zuerst stöbern ›</button></div>` : ""}`}
    <div class="trust"><span>✓ ${GUAR.days} Tage Passform-Garantie</span><span>✓ Gekürzt in der Schweiz</span><span>✓ ${M.length} Modelle</span></div>
    <div class="vpimg"><img src="images/photos/hero-gruppe.jpg" alt="Drei Frauen unterschiedlicher Grösse in Wide Leg, Denim Straight und Linen Breeze" decoding="async"></div>
  </section>
  <h2 class="sech" id="models">Unsere Modelle</h2>
  <div class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
    <input id="q" type="search" value="${(S.q||"").replace(/"/g,"&quot;")}" placeholder="Suchen, z.B. schwarz, Büro, Stretch" aria-label="Modelle durchsuchen" autocomplete="off" oninput="S.q=this.value;document.getElementById('mlist').innerHTML=shopList()">
    ${S.q ? `<button class="sclear" aria-label="Suche leeren" onclick="S.q='';keep(()=>0)">×</button>` : ""}</div>
  <div class="chips crow">${CATS.map(c=>`<button class="chip ${S.cat===c?'on':''}" onclick="setCat('${c}')">${c}</button>`).join("")}</div>
  ${CAT_INFO[S.cat] ? `<p class="catinfo">${CAT_INFO[S.cat]}</p>` : ""}
  <div id="mlist">${shopList()}</div>${commTeaser()}${legalLinks()}</main>
  `;
}
function sizeTable(){ return `<table class="sz"><thead><tr><th>Grösse</th><th>Taille</th><th>Hüfte</th></tr></thead><tbody>${SIZES.map(s=>`<tr class="${s[0]===S.sz?'on':''}"><td>${s[0]}</td><td>${s[1]} cm</td><td>${s[2]} cm</td></tr>`).join("")}</tbody></table>`; }
function detail(){ const m=M[S.i], p=lenParts(m);
  const chips = (arr, key) => arr.map(x => `<button class="chip ${S[key]===x[0]?"on":""}" onclick="setOpt('${key}','${x[0]}')">${x[1]}</button>`).join("");
  /* Kurze Beschriftungen, damit je drei Optionen auf eine Zeile passen */
  const QL = {heel: "Absatz 5 cm", above: "Über Boden"};
  const qchips = (arr, key) => arr.map(x => `<button class="chip ${S[key]===x[0]?"on":""}" title="${x[1]}" aria-label="${x[1]}" onclick="setOpt('${key}','${x[0]}')">${QL[x[0]] || x[1]}</button>`).join("");
  return `<button class="back" onclick="go('shop')">‹ Zurück</button><main><div class="hero" id="hero">${art(m,S.len,true)}<span class="tag">${m.f}</span>${favBtn(S.i)}${MODEL_INFO.height ? `<span class="minfo">Model ${MODEL_INFO.height} · trägt ${MODEL_INFO.wears}</span>` : ""}</div>
  <div class="lenquick"><div class="row lqhead"><span class="lbl"><span class="lqf">Fertige </span>Innenbeinlänge</span>${p?`<span class="badge" id="lb">${S.manual?"angepasst":"berechnet"}</span>`:""}<span class="len"><span id="lv">${S.len}</span> <small>cm</small></span></div>
    <input class="sl" type="range" min="${LEN_MIN}" max="${LEN_MAX}" value="${S.len}" id="lenSlider" oninput="setLen(+this.value)" aria-label="Fertige Innenbeinlänge in cm">
    <div class="lqrow"><span class="lbl">Schuhe</span><div class="chips">${qchips(SHOES,"shoe")}</div></div>
    <div class="lqrow"><span class="lbl">Länge</span><div class="chips">${qchips(STYLES,"style")}</div></div>
    ${p && p.over ? `<p class="lwarn" role="alert">Deine berechnete Länge wäre ${p.raw} cm. Unsere Hosen gehen bis ${LEN_MAX} cm, wir kürzen also nicht. Wähle flachere Schuhe oder «Knapp über dem Boden», oder <button class="linkbtn inl" onclick="openHelp()">schreib uns</button>, dann suchen wir eine Lösung.</p>` : ""}
    ${p && p.under ? `<p class="lwarn" role="alert">Deine berechnete Länge wäre ${p.raw} cm. Kürzer als ${LEN_MIN} cm schneiden wir nicht, weil die Hose sonst ihre Form verliert. Wähle «Bodenlang» oder <button class="linkbtn inl" onclick="openHelp()">schreib uns</button>.</p>` : ""}
    <div class="lqfoot">${p ? `<button class="linkbtn" onclick="openFold('fit')">Wie wird deine Länge berechnet? ›</button>`
      : `<button class="cta rose" onclick="go('scan')">Längen-Scan: Länge messen lassen</button>${knownBox()}`}</div></div>
  <div class="row"><h1 style="margin:0">${m.n}</h1><span class="price">${fmt(PRICE)}</span></div>
  <ul class="usp">
    <li><b>${feel(m)}</b></li>
    <li>Passt für ${USE[m.cat[0]] || "jeden Tag"}</li>
    <li>Heute bestellt, bei dir <b>${eta({})}</b> · <button class="linkbtn inl" onclick="S.shipFrom='detail';go('ship')">${GUAR.days} Tage Passform-Garantie</button></li></ul>
  ${detailStrip(m)}
  <div class="box"><h3>Deine Grösse</h3>
    <div class="opts">${SIZES.map(s=>s[0]).map(z=>`<button class="${S.sz==z?'on':''}" onclick="keep(()=>S.sz='${z}')">${z}</button>`).join("")}</div>
    ${sizeFinder()}</div>
  ${fold("fit", "Passform und Länge", `${fitOnMe(m)}${fitBox(m).replace(/^<div class="box"><h3>So sitzt die Hose<\/h3>/, "").replace(/<\/div>$/, "")}
    <div class="lbl" style="margin-top:14px">So berechnen wir deine Länge</div>
    ${p ? `<div class="calc"><div><span>Deine Körper-Innenbeinlänge (${S.knownFrom && S.bodyManual ? "aus deiner Hosenlänge" : S.bodyManual ? "von Hand" : "Scan"})</span><b>${cmTxt(p.body)}</b></div><div><span>Schuhe</span><b>${sign(p.shoe)}</b></div><div><span>Wunschlänge</span><b>${sign(p.style)}</b></div><div><span>Einlaufzugabe für ${m.f}</span><b>${sign(p.shrink)}</b></div><div><span>Schritt dieses Modells</span><b>${sign(-p.drop)}</b></div></div>`
        : `<p class="sub" style="font-size:13px">Mit dem Längen-Scan oder deiner bekannten Hosenlänge berechnen wir die Länge für jedes Modell automatisch. Sonst stellst du sie direkt unter dem Bild selbst ein, zusammen mit Schuhen und Wunschlänge.</p>`}
    ${p ? knownBox() : ""}`, false)}
  ${fitReviews(m)}
  ${questionsBox(m)}
  ${fold("mat", "Stoff und Pflege", `${fabricCard(m)}
    <div class="comp">${m.comp.map(([k,v])=>`<i style="width:${v}%;background:${FIBRE[k]}"></i>`).join("")}</div>
    <div class="legend">${m.comp.map(([k,v])=>`<span><em style="background:${FIBRE[k]}"></em><b>${v} %</b> ${k}</span>`).join("")}</div>
    <div class="kv"><span>Stoff</span><b>${m.f}</b></div><div class="kv"><span>Gewicht</span><b>${m.gsm}</b></div><div class="kv"><span>Pflege</span><b>${m.care}</b></div>`, false)}
  ${fold("dims", "Masse und Grössentabelle", `
    <div class="lbl">Masse in Grösse ${S.sz}</div>
    <div class="kv"><span>Schnitt</span><b>${m.fit}</b></div>
    <div class="kv"><span>Innenbeinlänge</span><b id="mi">${S.len} cm</b></div>
    <div class="kv"><span>Bundweite</span><b>${SIZES.find(s=>s[0]===S.sz)[1]} cm</b></div>
    <div class="kv"><span>Leibhöhe</span><b>${(m.rise+sdiff()*0.5).toFixed(1).replace('.0','')} cm</b></div>
    <div class="kv"><span>Oberschenkelweite</span><b>${(m.thigh+sdiff()*1).toFixed(0)} cm</b></div>
    <div class="kv"><span>Fussweite</span><b>${(m.hem+sdiff()*0.5).toFixed(1).replace('.0','')} cm</b></div>
    <div class="lbl" style="margin-top:14px">Grössentabelle</div>
    ${sizeTable()}<p class="sub" style="margin:8px 0 0;font-size:12.5px">Die Länge wählst du separat, die Grösse richtet sich nur nach Taille und Hüfte.</p>`, false)}</main>
  <div class="buybar"><div><b><span id="bbLen">${S.len}</span> cm · Gr. ${S.sz}</b><small>${fmt(PRICE)} · ✓ Passform-Garantie</small></div><button class="cta" onclick="add()">In den Warenkorb</button></div>`;
}
/* ---------- Länge und Grösse ----------
   Fertige Innenbeinlänge = Körper-Innenbeinlänge (Schritt bis Boden, barfuss)
     + Schuhe + Wunschlänge + Einlaufzugabe (je nach Stoff) − Schrittzugabe (je nach Modell, lockerer Schritt hängt tiefer).
   Körper-Innenbeinlänge aus dem Scan = direkt gemessen (Schritt bis Boden). Nach der Team-Kalibrierung (ab 2 Personen) wird der mittlere Unterschied zum Messband abgezogen. */
const SHOES = [["flat","Flach",1],["sneaker","Sneaker",2.5],["heel","Absatz ca. 5 cm",5]];
const STYLES = [["ankle","Knöchellang",-6,"endet am Knöchel"],["above","Knapp über dem Boden",-1,"endet etwa 1 cm über dem Boden"],["floor","Bodenlang",.5,"berührt hinten leicht den Boden"]];
const OFFSET_DEFAULT = 0;
const lc = t => t[0].toLowerCase() + t.slice(1);
const pick = (arr, k) => arr.find(x => x[0] === k) || arr[1];
function shrinkOf(m){ const c = Object.fromEntries(m.comp); if (c.Leinen) return 2; if ((c.Baumwolle || 0) >= 90) return 1.5; return .5; }
function dropOf(m){ if (m.fit.includes("locker")) return 2; return {office:.5, slim:.5, chino:1, denim:1, cord:1, jogger:1, wide:1.5, cargo:1.5, carpenter:1.5}[m.t] ?? 1; }
const cmTxt = x => (Math.round(x*10)/10).toString().replace(".", ",") + " cm";
const sign = x => (x >= 0 ? "+ " : "− ") + cmTxt(Math.abs(x));
function calib(){ try { return JSON.parse(localStorage.getItem("cf_calib2") || "[]"); } catch(e){ return SC.calib || []; } }
function saveCalib(a){ SC.calib = a; try { localStorage.setItem("cf_calib2", JSON.stringify(a)); } catch(e){} }
function offsetBody(){ const c = calib(); return c.length >= 2 ? c.reduce((a, x) => a + (x.scan - x.tape), 0)/c.length : OFFSET_DEFAULT; }
function bodyLen(){ if (S.bodyManual > 0) return S.bodyManual; if (!SC.res || !SC.hist?.length) return null; return SC.hist.reduce((a, x) => a + x, 0)/SC.hist.length - offsetBody(); }
function lenParts(m, shoeK, styleK){
  const body = bodyLen(); if (body == null) return null;
  const shoe = pick(SHOES, shoeK || S.shoe)[2], style = pick(STYLES, styleK || S.style)[2], shrink = shrinkOf(m), drop = dropOf(m);
  const raw = Math.round(body + shoe + style + shrink - drop);
  return {body, shoe, style, shrink, drop, raw, over: raw > LEN_MAX, under: raw < LEN_MIN, total: Math.max(LEN_MIN, Math.min(LEN_MAX, raw))};
}
function autoLen(){ const p = lenParts(M[S.i]); if (p && !S.manual) S.len = p.total; }
function setLen(v){ S.len = v; S.manual = true; const lv = document.getElementById("lv"); if (!lv) return;
  lv.textContent = v; document.getElementById("mi").textContent = v + " cm"; const bb = document.getElementById("bbLen"); if (bb) bb.textContent = v; const b = document.getElementById("lb"); if (b) b.textContent = "angepasst";
  if (document.querySelector(".tt")) TT.setLen(v); }
function recSize(){
  const w = parseFloat(S.waist), h = parseFloat(S.hip); if (!(w > 40) || !(h > 50)) return null;
  const idx = (val, col) => { const k = SIZES.findIndex(z => z[col] >= val - 1); return k < 0 ? SIZES.length - 1 : k; };
  const iw = idx(w, 1), ih = idx(h, 2), k = Math.max(iw, ih);
  const outside = w > SIZES[SIZES.length-1][1] + 2 || h > SIZES[SIZES.length-1][2] + 2;
  return {size: SIZES[k][0], waistSize: SIZES[iw][0], hipSize: SIZES[ih][0], between: iw !== ih, outside};
}
function sizeFinder(){
  const r = recSize();
  return `<div class="szf"><div class="szin"><label>Taille<span><input id="inWaist" type="number" inputmode="decimal" min="50" max="130" value="${S.waist}" placeholder="74" onchange="S.waist=this.value;keep(()=>0)"> cm</span></label>
    <label>Hüfte<span><input id="inHip" type="number" inputmode="decimal" min="70" max="150" value="${S.hip}" placeholder="100" onchange="S.hip=this.value;keep(()=>0)"> cm</span></label></div>
    ${r ? `<p class="szr"><b>Empfohlen: Grösse ${r.size}</b>${r.between ? `. Deine Taille passt zu ${r.waistSize}, die Hüfte zu ${r.hipSize}. Wir empfehlen die grössere Grösse, damit die Hose an der Hüfte nicht spannt.` : "."}${r.outside ? " Deine Masse liegen über unserer Grössentabelle, schreib uns gerne für eine Beratung." : ""}</p>
      ${r.size !== S.sz ? `<button class="ghost" onclick="keep(()=>S.sz='${r.size}')">Grösse ${r.size} übernehmen</button>` : `<p class="sub" style="margin:0;font-size:12.5px">Grösse ${r.size} ist ausgewählt.</p>`}`
      : `<p class="sub" style="margin:0;font-size:12.5px">Mit dem Messband an der schmalsten Stelle der Taille und an der breitesten Stelle der Hüfte messen.</p>`}</div>`;
}
function fitBox(m){
  const st = pick(STYLES, S.style), sh = shrinkOf(m), dr = dropOf(m);
  return `<div class="box"><h3>So sitzt die Hose</h3>
    <div class="kv"><span>Bund</span><b>${m.rise >= 31 ? "Sitzt auf der Taille (hohe Leibhöhe)" : "Sitzt knapp unter der Taille"}</b></div>
    <div class="kv"><span>Hüfte und Po</span><b>Liegt an, ohne zu spannen</b></div>
    <div class="kv"><span>Schritt</span><b>${dr >= 2 ? "Locker, sitzt etwa 2 cm tiefer" : dr >= 1.5 ? "Leicht locker" : dr >= 1 ? "Normal" : "Körpernah"}</b></div>
    <div class="kv"><span>Bein</span><b>Weit, fällt ab der Hüfte gerade nach unten</b></div>
    <div class="kv"><span>Saum</span><b>${st[1]}: ${st[3]}</b></div>
    <p class="sub" style="margin:10px 0 0;font-size:13px">${sh >= 1.5 ? `${m.comp.find(c=>c[0]==="Leinen") ? "Leinen" : "Baumwolle"} kann nach den ersten Wäschen 1–2 cm kürzer werden. Darum geben wir beim Kürzen automatisch ${cmTxt(sh)} dazu.` : `Dieser Stoff läuft kaum ein. Wir geben nur ${cmTxt(sh)} dazu.`} Wasche die Hose wie empfohlen (${m.care}) und nicht im Trockner, dann bleibt die Länge stabil.</p></div>`;
}


/* «Ich kenne meine Länge»: Innenbeinlänge einer gut passenden Hose, in cm oder als L-Grösse (Zoll). 1 Zoll = 2,54 cm.
   Daraus wird die Körperlänge zurückgerechnet, damit die Länge für jedes Modell, jede Schuhwahl und jeden Stoff stimmt.
   Keine Einlaufzugabe abziehen: die bisherige Hose ist schon eingelaufen, die neue bekommt die Zugabe. */
const L_SIZES = [28,29,30,31,32,33,34,35,36,37,38];
function knownBox(where){
  if (!S.knownOpen) return `<button class="linkbtn" style="margin:2px 0 8px" onclick="S.knownOpen=true;keep(()=>0)">Ich kenne meine Länge (cm oder L-Grösse) ›</button>`;
  return `<div class="known"><p class="sub" style="margin:0 0 8px;font-size:13px">Miss die Innenbeinlänge einer Hose, die dir gut passt: an der Innennaht vom Schritt bis zum Saum. Oder wähle deine L-Grösse, z.B. L36 bei Tall-Marken.</p>
    <div class="szin"><label>Hosenlänge<span><input id="knCm" type="number" inputmode="decimal" step=".5" min="55" max="105" placeholder="88"> cm</span></label>
      <label>oder L-Grösse<select id="knL" onchange="if(this.value)document.getElementById('knCm').value=(this.value*2.54).toFixed(1)"><option value="">–</option>${L_SIZES.map(l=>`<option value="${l}">L${l} · ${(l*2.54).toFixed(1).replace(".",",")} cm</option>`).join("")}</select></label></div>
    <p class="sub" style="margin:8px 0;font-size:12.5px">Welche Schuhe trägst du zu dieser Hose? Wir nehmen deine Auswahl oben (${pick(SHOES,S.shoe)[1]}, ${lc(pick(STYLES,S.style)[1])}).</p>
    <div class="row" style="gap:8px"><button class="ghost" onclick="S.knownOpen=false;keep(()=>0)">Abbrechen</button><button class="cta" onclick="useKnown()">Übernehmen</button></div></div>`;
}
function useKnown(){
  const v = parseFloat(document.getElementById("knCm").value);
  if (!(v >= 55 && v <= 105)){ toast("Bitte eine Länge zwischen 55 und 105 cm eingeben"); return; }
  S.bodyManual = Math.round((v - pick(SHOES,S.shoe)[2] - pick(STYLES,S.style)[2] + 1)*10)/10;
  S.knownFrom = v; S.knownOpen = false; S.findOpen = false; S.manual = false; autoLen(); keep(()=>0);
  toast(S.v === "detail" ? `Übernommen: ${S.len} cm für ${M[S.i].n}` : "Gespeichert. Wir berechnen die Länge jetzt für jedes Modell.");
}


/* ---------- So sitzt die Hose an dir ----------
   Vergleicht deine Masse mit der Hose in der gewählten Grösse. Bundweite = Taille der Grössentabelle, Hüftweite der Hose = Hüfte + 4 cm (Wide Leg).
   Leibhöhe: als Faustregel passt eine Leibhöhe von etwa 16,5 % der Körpergrösse; weicht sie mehr als 1,5 cm ab, gibt es einen Hinweis. */
const HIP_EASE = 4;
const myHeight = () => parseFloat(SC.h || SC.res?.height || 0) || 0;
function fitOnMe(m){
  const w = parseFloat(S.waist), h = parseFloat(S.hip), z = SIZES.find(x => x[0] === S.sz); if (!(w > 40) || !(h > 50)) return "";
  const dw = z[1] - w, dh = z[2] + HIP_EASE - h;
  const bund = dw < -1 ? ["warn", `${cmTxt(-dw)} zu eng. Nimm eine Grösse grösser.`] : dw < 1 ? ["ok", "Liegt eng an, ohne Spielraum."] : dw <= 4 ? ["ok", `${cmTxt(dw)} Luft, sitzt bequem.`] : ["warn", `${cmTxt(dw)} Luft, eher locker. Eine Grösse kleiner oder ein Gürtel.`];
  const hip = dh < 0 ? ["warn", `Spannt um ${cmTxt(-dh)}. Nimm eine Grösse grösser.`] : dh < 2 ? ["ok", "Liegt an, wenig Bewegungsfreiheit."] : ["ok", `${cmTxt(dh)} Bewegungsfreiheit.`];
  const p = lenParts(m), st = pick(STYLES, S.style);
  const rows = [["Bund", ...bund], ["Hüfte und Po", ...hip], ["Oberschenkel", "ok", "Fällt weit und locker, das Bein ist ab der Hüfte gerade."],
    ["Länge", p ? (p.over || p.under ? "warn" : "ok") : "ok", p ? `${S.len} cm, ${lc(st[3])} mit ${pick(SHOES,S.shoe)[1]}.` : "Noch keine Länge gemessen."]];
  const lh = riseNote(m);
  if (lh) rows.push(["Leibhöhe", "info", lh]);
  return `<div class="onme"><div class="lbl">So sitzt ${m.n} in Grösse ${S.sz} an dir</div>${rows.map(([k,c,t])=>`<div class="omr ${c}"><i>${c==="warn"?"!":c==="info"?"i":"✓"}</i><span><b>${k}</b>${t}</span></div>`).join("")}</div>`;
}
function riseNote(m){
  const ht = myHeight(); if (!ht) return "";
  const z = sdiff(), rise = m.rise + z*.5, ideal = ht*.165, d = rise - ideal;
  if (d < -1.5) return `Bei ${ht} cm Körpergrösse sitzt der Bund etwas tiefer als bei kleineren Frauen, etwa ${cmTxt(-d)} unter der Taille. ${m.rise >= 31 ? "Dieses Modell hat schon eine hohe Leibhöhe." : "Für mehr Höhe am Bund passen Modelle mit hoher Leibhöhe besser."}`;
  if (d > 4){ const low = M.filter(x => x.rise < m.rise).sort((a,b)=>a.rise-b.rise).slice(0,2).map(x=>x.n);
    return `Bei ${ht} cm Körpergrösse sitzt der Bund deutlich höher, etwa ${cmTxt(d)} über der Taille.${low.length ? ` Wenn du ihn lieber an der Taille trägst, passen ${low.join(" oder ")} mit tieferer Leibhöhe besser.` : ""}`; }
  if (d > 1.5) return `Bei ${ht} cm Körpergrösse sitzt der Bund etwas höher, etwa ${cmTxt(d)} über der Taille. Das wirkt bei Wide Leg meist gewollt und streckt das Bein.`;
  return `Die Leibhöhe von ${cmTxt(rise)} passt gut zu deiner Körpergrösse.`;
}



/* ---------- Suche ----------
   Durchsucht Name, Stoff, Schnitt, Kategorie, Anlass, Farbe und Eigenschaften. Alle Suchwörter müssen passen. */
const COLOR = {"Chino Classic":"beige sand hell","Denim Straight":"hellblau blau jeans","Cargo Field":"oliv grün khaki","Cord Retro":"braun cognac","Wool Office":"anthrazit grau dunkel","Wide Leg":"schwarz dunkel","Linen Breeze":"beige creme natur hell","Tailored Straight":"navy dunkelblau blau dunkel","Relaxed Denim":"blau mittelblau jeans","Utility Workwear":"creme ecru weiss hell"};
const norm = t => (t||"").toLowerCase().replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u00df/g, "ss");
function hay(m){ const c = Object.fromEntries(m.comp);
  return norm([m.n, m.f, m.fit, m.cat.join(" "), USE[m.cat[0]], COLOR[m.n], m.comp.map(x=>x[0]).join(" "), c.Elastan ? "stretch elastisch" : "", m.rise >= 31 ? "hohe leibhohe high waist" : "", m.fit.includes("Bundfalte") ? "bundfalten" : "", m.fit.includes("Bügelfalte") ? "bugelfalte" : "", m.fit.includes("tasche") || m.t === "cargo" ? "taschen" : "",
    EN() ? [m.f, ...m.fit.split(", "), ...m.cat, USE[m.cat[0]], ...(COLOR[m.n] || "").split(" "), ...m.comp.map(x => x[0])].map(tr).join(" ") + (c.Elastan ? " elastic" : "") + (m.fit.includes("Bundfalte") ? " pleats" : "") + (m.fit.includes("Bügelfalte") ? " crease" : "") + (m.fit.includes("tasche") || m.t === "cargo" ? " pockets" : "") : ""].join(" ")); }
/* Labels auf den Produktbildern. PLATZHALTER: nach echten Verkaufszahlen bzw. Neuheiten anpassen. */
const BADGES = {"Denim Straight": "Beliebt", "Wide Leg": "Neu", "Linen Breeze": "Sommer"};
function badge(m){ return BADGES[m.n] ? `<span class="pbadge">${BADGES[m.n]}</span>` : ""; }
/* Kundenstimmen auf der Startseite. PLATZHALTER: durch echte Zitate aus Interviews oder Bestellungen ersetzen (mit Einverständnis). */
const VOICES = [
  {q: "Mit 1,84 m endlich keine Hochwasserhosen mehr. Die Länge stimmt sogar mit Sneakern.", who: "Anna, 1,84 m", model: "Denim Straight"},
  {q: "Sonst lasse ich jede Hose kürzen. Diesmal kam sie direkt richtig an.", who: "Lea, 1,56 m", model: "Linen Breeze"}
];
function voices(){
  return `<section class="voices" aria-label="Kundenstimmen"><h2 class="sech">Das sagen Kundinnen</h2>
    ${VOICES.map(v=>`<figure class="voice"><blockquote>«${v.q}»</blockquote><figcaption><b>${v.who}</b> · trägt ${v.model}</figcaption></figure>`).join("")}
    <p class="vnote">Beispieltexte für den Prototyp</p></section>`;
}
/* Startseite: Collage aus drei Model-Bildern (Vorderansicht) */
const HERO = ["Linen Breeze", "Denim Straight", "Wide Leg"];
function frontView(n){ const v = VIEWS[n]; if (!v) return CARD[n]; if (Array.isArray(v)) return v[0]; return (v.seq||v.f||[])[0] || CARD[n]; }
/* Hintergrund der Kachel an den Bildrand anpassen, damit schmale Bilder nahtlos wirken */
function heroBg(img){
  if (!img.classList.contains("nar")) return;
  try { const c = document.createElement("canvas"), w = img.naturalWidth, h = img.naturalHeight; c.width = w; c.height = h;
    const x = c.getContext("2d"); x.drawImage(img,0,0); let r=0,g=0,b=0,k=0;
    for (let y=0; y<h; y+=4) for (const xx of [1, w-2]) { const d = x.getImageData(xx,y,1,1).data; r+=d[0]; g+=d[1]; b+=d[2]; k++; }
    img.parentNode.style.background = `rgb(${r/k|0},${g/k|0},${b/k|0})`; } catch(e){}
}
function heroCollage(){
  return `<div class="hero3">${HERO.map(n=>{ const i = M.findIndex(m=>m.n===n); return i<0 ? "" :
    `<button onclick="go('detail',${i})" aria-label="${n} ansehen" style="background:${(VIEWS[n]&&VIEWS[n].bg)||"#D9D3CC"}"><img class="${VIEWS[n]&&(VIEWS[n].narrow||Array.isArray(VIEWS[n]))?"nar":""}" onload="heroBg(this)" src="${frontView(n)}" alt="Model in ${n}"><span>${n}</span></button>`; }).join("")}</div>`;
}
function shopList(){
  const words = norm(S.q).split(/\s+/).filter(Boolean);
  const list = M.map((m,i)=>({m,i})).filter(o => (S.cat==="Alle" || o.m.cat.includes(S.cat)) && words.every(w => hay(o.m).split(/[^a-z0-9]+/).some(t => t.startsWith(w))));
  const head = `<div class="listbar"><span>${list.length} Modell${list.length===1?"":"e"}${S.q ? ` für «${S.q.replace(/</g,"&lt;")}»` : ""}</span><div class="vtog" role="group" aria-label="Ansicht">
    <button class="${S.grid!==false?"on":""}" onclick="keep(()=>S.grid=true)" aria-label="Zwei nebeneinander" aria-pressed="${S.grid!==false}"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="7" height="7" rx="1.5"/><rect x="11" y="2" width="7" height="7" rx="1.5"/><rect x="2" y="11" width="7" height="7" rx="1.5"/><rect x="11" y="11" width="7" height="7" rx="1.5"/></svg></button>
    <button class="${S.grid===false?"on":""}" onclick="keep(()=>S.grid=false)" aria-label="Gross, eins pro Zeile" aria-pressed="${S.grid===false}"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="2" width="14" height="16" rx="2"/></svg></button></div></div>`;
  if (!list.length) return head + `<div class="empty"><p>Keine Hose gefunden${S.cat!=="Alle"?` in «${S.cat}»`:""}. Probiere es mit:</p><div class="chips">${["schwarz","blau","Büro","Stretch","Leinen","hohe Leibhöhe"].map(tr).map(t=>`<button class="chip" onclick="S.q='${t}';S.cat='Alle';keep(()=>0)">${t}</button>`).join("")}</div></div>`;
  return head + `  ${S.grid!==false ? `<div class="grid2 shopgrid">${list.map(({m,i})=>`<div class="cw"><button class="mini2" onclick="go('detail',${i})"><div class="art" style="position:relative">${art(m,92)}${badge(m)}</div><b>${m.n}</b><span class="gsub">${m.fit.split(",")[0]} · ${m.f}</span><span class="price">${fmt(PRICE)}</span></button>${favBtn(i)}</div>`).join("")}</div>` : `<div class="car">${list.map(({m,i})=>`<div class="cw"><button class="slide" onclick="go('detail',${i})"><div class="art" style="position:relative">${art(m,92)}${V3&&!PHOTOS[m.n]?'<span class="b3d">3D</span>':''}${badge(m)}</div>
    <div class="row"><h3>${m.n}</h3><span class="price">${fmt(PRICE)}</span></div>
    <p>${compTxt(m)}</p>
    <div class="facts"><span>${m.fit.split(",")[0]}</span><span>Grössen 34–44</span><span>Länge ${LEN_MIN}–${LEN_MAX} cm</span></div></button>${favBtn(i)}</div>`).join("")}</div>
  <p class="hint">Nach unten scrollen für weitere Modelle ↓</p>`}`;
}

/* ---------- Produktseite: Kaufargumente, Stoff-Steckbrief, Detailfotos, Aufklappen ---------- */
const USE = {"Jeans": "Alltag und Freizeit", "Chinos & Cord": "Alltag und Büro", "Stoffhosen": "Büro und Anlässe", "Cargo & Utility": "Freizeit und Reisen", "Leinen": "Sommer und Ferien"};
/* Stoffwerte 1–5, geschätzt aus Material, Gewicht und Farbe. Mit den Lieferanten-Mustern prüfen und hier überschreiben, z.B. FABRIC_OVERRIDE["Wide Leg"] = {stretch:1, weight:2, opaque:5, crease:3} */
const FABRIC_OVERRIDE = {};
function gsmOf(m){ const oz = m.gsm.match(/(\d+)\s*oz/); if (oz) return +oz[1]*33.9; const g = m.gsm.match(/(\d+)\s*g\/m/); return g ? +g[1] : 250; }
function fabric(m){
  if (FABRIC_OVERRIDE[m.n]) return FABRIC_OVERRIDE[m.n];
  const c = Object.fromEntries(m.comp), el = c.Elastan || 0, g = gsmOf(m);
  const stretch = el >= 4 ? 4 : el >= 3 ? 3 : el >= 2 ? 3 : 1;
  const weight = g < 200 ? 2 : g < 250 ? 3 : g < 300 ? 3 : g < 380 ? 4 : 5;
  const hex = m.c.replace("#",""), lum = (parseInt(hex.slice(0,2),16)*.3 + parseInt(hex.slice(2,4),16)*.59 + parseInt(hex.slice(4,6),16)*.11)/255;
  const opaque = Math.max(2, Math.min(5, Math.round(5 - (lum > .75 ? 1.5 : lum > .6 ? .5 : 0) - (g < 200 ? 1.5 : g < 250 ? .5 : 0))));
  const crease = c.Leinen ? 5 : c.Viskose >= 60 ? 3 : (c.Schurwolle || 0) + (c.Polyester || 0) >= 60 ? 2 : m.t === "denim" || m.t === "carpenter" || m.t === "cargo" ? 2 : 3;
  return {stretch, weight, opaque, crease};
}
const SCALES = [["stretch","Elastizität","kein Stretch","viel Stretch"],["weight","Stoffdicke","leicht","fest"],["opaque","Blickdichte","leicht durchscheinend","blickdicht"],["crease","Knittert","kaum","stark"]];
function fabricCard(m){ const f = fabric(m);
  return `<div class="fab">${SCALES.map(([k,t,a,b])=>`<div class="fabr"><span class="fabt">${t}</span><span class="fabs" role="img" aria-label="${t}: ${f[k]} von 5">${[1,2,3,4,5].map(i=>`<i class="${i<=f[k]?"on":""}"></i>`).join("")}</span><span class="fabl"><small>${a}</small><small>${b}</small></span></div>`).join("")}
    ${f.opaque <= 3 ? `<p class="sub" style="margin:6px 0 0;font-size:12.5px">Heller, leichter Stoff: Hautfarbene Unterwäsche ist am unauffälligsten.</p>` : ""}
    <p class="dim" style="margin-top:6px">Geschätzt aus Material, Gewicht und Farbe.</p></div>`;
}
function feel(m){ const f = fabric(m); return `${m.f}, ${f.weight >= 4 ? "fest" : f.weight <= 2 ? "leicht" : "mittelschwer"}${f.stretch >= 3 ? " mit Stretch" : ""}${f.crease >= 5 ? ", knittert natürlich" : ""}`; }
/* Detailfotos: echte Fotos hier eintragen (data-URI oder Dateiname), z.B. DETAIL_PHOTOS["Chino Classic"] = {fabric:"...", waist:"...", pocket:"...", hem:"..."}.
   Bis dahin zeigt die App vergrösserte Ausschnitte aus dem Produktbild. */
const DETAIL_PHOTOS = {
  "Chino Classic": {"fabric": "images/detail-photos/fabric.jpg", "waist": "images/detail-photos/waist.jpg", "pocket": "images/detail-photos/pocket.jpg", "hem": "images/detail-photos/hem.jpg"},
  "Wide Leg": {"fabric": "images/detail-photos/wide-leg-fabric.jpg", "waist": "images/detail-photos/wide-leg-waist.jpg", "pocket": "images/detail-photos/wide-leg-pocket.jpg", "hem": "images/detail-photos/wide-leg-hem.jpg"},
  "Linen Breeze": {"fabric": "images/detail-photos/linen-breeze-fabric.jpg", "waist": "images/detail-photos/linen-breeze-waist.jpg", "pocket": "images/detail-photos/linen-breeze-pocket.jpg", "hem": "images/detail-photos/linen-breeze-hem.jpg"},
  "Denim Straight": {"fabric": "images/detail-photos/denim-straight-fabric.jpg", "waist": "images/detail-photos/denim-straight-waist.jpg", "pocket": "images/detail-photos/denim-straight-pocket.jpg", "hem": "images/detail-photos/denim-straight-hem.jpg"}
};
const DETAILS = [["fabric","Stoff","36% 50%"],["waist","Bund","50% 3%"],["pocket","Tasche","31% 14%"],["hem","Saum","33% 97%"]];
/* Detailbild gross anzeigen, mit Blättern zwischen Stoff, Bund, Tasche und Saum */
function zoomDetail(j){
  const m = M[S.i], own = DETAIL_PHOTOS[m.n] || {}, src = CARD[m.n] || PHOTOS[m.n];
  j = (j + DETAILS.length) % DETAILS.length; const [k,t,pos] = DETAILS[j];
  let lb = document.getElementById("lbox");
  if (!lb){ lb = document.createElement("div"); lb.id = "lbox"; lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true");
    lb.onclick = e => { if (e.target === lb || e.target.closest(".lbx")) lb.remove(); };
    document.addEventListener("keydown", e => { const l = document.getElementById("lbox"); if (!l) return;
      if (e.key === "Escape") l.remove(); if (e.key === "ArrowRight") zoomDetail(+l.dataset.j+1); if (e.key === "ArrowLeft") zoomDetail(+l.dataset.j-1); });
    document.body.appendChild(lb); }
  lb.dataset.j = j;
  lb.innerHTML = `<button class="lbx" aria-label="Schliessen">×</button>
    <figure>${own[k] ? `<img src="${own[k]}" alt="${m.n}: ${t}">` : `<div class="lbimg" role="img" aria-label="${m.n}: ${t}" style="background-image:url('${src}');background-position:${pos}"></div>`}
    <figcaption><button aria-label="Vorheriges Bild" onclick="zoomDetail(${j-1})">‹</button><span>${t} · ${j+1}/${DETAILS.length}</span><button aria-label="Nächstes Bild" onclick="zoomDetail(${j+1})">›</button></figcaption></figure>`;
  let x0 = null; const f = lb.querySelector("figure");
  f.addEventListener("pointerdown", e => x0 = e.clientX);
  f.addEventListener("pointerup", e => { if (x0 != null && Math.abs(e.clientX - x0) > 40) zoomDetail(j + (e.clientX < x0 ? 1 : -1)); x0 = null; });
}
function detailStrip(m){ const own = DETAIL_PHOTOS[m.n] || {}, src = CARD[m.n] || PHOTOS[m.n];
  if (!src && !Object.keys(own).length) return "";
  return `<div class="dstrip">${DETAILS.map(([k,t,pos],j)=>`<figure role="button" tabindex="0" aria-label="${t} gross anzeigen" onclick="zoomDetail(${j})" onkeydown="if(event.key==='Enter')zoomDetail(${j})">${own[k] ? `<img src="${own[k]}" alt="${m.n}: ${t}">` : `<div class="dimg" role="img" aria-label="${m.n}: ${t}, Ausschnitt" style="background-image:url('${src}');background-position:${pos}"></div>`}<figcaption>${t}</figcaption></figure>`).join("")}</div>`;
}
function fold(key, title, inner, open){ const o = S.op?.[key] ?? open;
  return `<details class="box fold" id="f-${key}" ${o?"open":""} ontoggle="(S.op=S.op||{})['${key}']=this.open"><summary><h3>${title}</h3></summary><div>${inner}</div></details>`; }
/* Aufklappbaren Abschnitt öffnen und hinscrollen (z.B. «Wie wird deine Länge berechnet?») */
function openFold(key){ (S.op = S.op || {})[key] = true; keep(() => 0); setTimeout(() => document.getElementById("f-" + key)?.scrollIntoView({behavior: "smooth", block: "start"}), 60); }

/* Neu zeichnen, ohne die Scrollposition zu verlieren */
function keep(fn){ const y=document.querySelector('main')?.scrollTop||0; fn(); render(); const mm=document.querySelector('main'); if(mm) mm.scrollTop=y; }
/* Wunsch geändert (Schuhe, Wunschlänge): mit Messung neu berechnen, ohne Messung die Länge um die Differenz verschieben */
function setOpt(key, val){
  const arr = key === "shoe" ? SHOES : STYLES, d = pick(arr, val)[2] - pick(arr, S[key])[2];
  keep(() => { S[key] = val; if (bodyLen() != null){ S.manual = false; autoLen(); } else S.len = Math.max(LEN_MIN, Math.min(LEN_MAX, Math.round(S.len + d))); });
}
/* Vor dem Warenkorb nachfragen, wenn die Länge weder gemessen noch eingegeben noch am Regler gewählt wurde */
function add(force){
  if (!force && bodyLen() == null && !S.manual){ askLen(); return; }
  closeAsk(); addNow();
}
function closeAsk(){ const a = document.getElementById("asklen"); if (a) a.remove(); }
function askLen(){
  closeAsk(); const d = document.createElement("div"); d.id = "asklen"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Länge prüfen");
  d.onclick = e => { if (e.target === d) closeAsk(); };
  d.innerHTML = `<div class="asksheet"><h3>Stimmt die Länge?</h3>
    <p class="sub" style="margin:0 0 4px">Du hast deine Länge noch nicht gemessen. Eingestellt sind <b>${S.len} cm</b>. Wir kürzen genau auf diesen Wert.</p>
    <button class="cta rose" onclick="closeAsk();go('scan')">Mit der Kamera messen</button>
    <button class="ghost" onclick="closeAsk();S.knownOpen=true;render();setTimeout(()=>{const k=document.querySelector('.known');if(k)k.scrollIntoView({block:'center'})},60)">Ich kenne meine Länge</button>
    <button class="linkbtn" style="align-self:center;padding:8px" onclick="add(true)">Mit ${S.len} cm in den Warenkorb</button></div>`;
  document.body.appendChild(d);
}
function addNow(){ S.cart.push({i:S.i,len:S.len,sz:S.sz,shoe:S.shoe,style:S.style,shrink:shrinkOf(M[S.i]),qty:1,manual:S.manual||bodyLen()==null}); toast("Hinzugefügt: "+M[S.i].n+", "+S.len+" cm"); }
/* ---------- Längen-Scan ----------
   Misst die Körper-Innenbeinlänge (Schritt bis Boden) direkt mit der Kamera.
   MediaPipe Pose liefert Gelenkpunkte und den Umriss der Person (Segmentierung). Im Umriss sucht die App den Scheitel,
   den Schritt (oberes Ende der Lücke zwischen den Beinen) und den Boden (Unterkante der Füsse). Massstab ist die Körpergrösse.
   Die Kamera läuft im Vollbild: Anweisungen stehen gross im Bild und werden angesagt. Steht die Person richtig und still,
   löst der Scan von selbst aus (40 Bilder, Median, Ausreisser verworfen) und zeigt die Hosenlänge an.
   Alles läuft im Browser: Kamerabilder werden nur im Arbeitsspeicher ausgewertet, nichts wird gespeichert oder hochgeladen.
   Das Erkennungsmodell wird erst geladen, wenn der Scan geöffnet wird. Standardquelle ist jsDelivr (braucht Internet);
   mit window.CF_MP_BASE = "mp/" kommen Modell und WASM aus Dateien neben der Seite (so läuft es auch als geteilter Link). */
const SC = {lm: null, loading: null, last: null, running: false, samples: [], res: null, stream: null, yaw: .5, pitch: .15,
  facing: "user", ok: 0, bad: 0, prev: null, msg: "", since: 0, photoCv: null};
const SC_CDN = "https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.5.1675469404/";
const SC_BONES = [[11,12],[11,23],[12,24],[23,24],[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[27,29],[24,26],[26,28],[28,30],[27,31],[28,32],[0,11],[0,12]];
const SC_L = new Set([11,13,15,23,25,27,29,31]), SC_R = new Set([12,14,16,24,26,28,30,32]), SC_LEG = [23,24,25,26,27,28,29,30];
const SC_NEED_OK = 10, SC_NEED = 40;   // ruhige Bilder bis zum Auslösen / Bilder pro Messung
const QL = {hoch: "gut", mittel: "mittel", niedrig: "unsicher"};
const SC_CHK = [["body","Ganzer Körper"],["dist","Abstand und Mitte"],["pose","Frontal, Knie gestreckt"],["feet","Füsse auseinander"],["still","Stillstehen"]];
const scEl = id => document.getElementById(id);
function scStatus(t, warn){ const e = scEl("scStatus"); if (e){ e.textContent = t; e.classList.toggle("warn", !!warn); } }

function scan(){ if (!S.consentNow) return consentCard();   /* Prototyp: Einwilligung vor jedem Scan */
  return `<div class="scan sc2" id="scView"><button class="back" style="position:absolute;left:0;top:6px;color:#F6EDE6" onclick="go(S.from||'shop')">‹ Abbrechen</button>
  <h2>Längen-Scan</h2><p>Die App sagt dir, wo du stehen sollst, und misst von selbst, sobald alles passt.</p>
  <div class="scst">
    <div class="schint guide" id="scHint">
      <svg viewBox="0 0 300 190" role="img" aria-label="Beispiel: Handy steht auf Hüfthöhe, Person steht 2 bis 3 Meter entfernt gerade und barfuss">
        <line x1="10" y1="172" x2="290" y2="172" stroke="#6B5B53" stroke-width="2"/>
        <rect x="34" y="112" width="34" height="60" rx="3" fill="#4A3E39"/><rect x="40" y="84" width="16" height="28" rx="3" fill="#E8CFC8"/><circle cx="48" cy="92" r="2.5" fill="#2E2724"/>
        <path d="M58 92 L214 26 M58 92 L214 172" stroke="#E8CFC8" stroke-width="1.2" stroke-dasharray="4 4" fill="none" opacity=".7"/>
        <g fill="#F6EDE6"><circle cx="232" cy="38" r="10"/><path d="M219 52h26l4 46h-6l-3 72h-9l-2-60-2 60h-9l-3-72h-6z"/></g>
        <path d="M70 182 H222" stroke="#C98A74" stroke-width="1.5"/><path d="M70 178v8M222 178v8" stroke="#C98A74" stroke-width="1.5"/>
        <text x="146" y="186" fill="#E8CFC8" font-size="11" font-weight="700" text-anchor="middle" font-family="Manrope,sans-serif">2–3 m</text>
        <text x="48" y="78" fill="#E8CFC8" font-size="10" text-anchor="middle" font-family="Manrope,sans-serif">Hüfthöhe</text></svg>
      <ul><li>Handy aufrecht auf Hüfthöhe hinstellen, z.B. an Bücher gelehnt</li><li>2–3 m zurücktreten, Kopf bis Füsse im Bild</li><li>Enge Hose, Leggings oder Shorts, barfuss</li><li>Füsse hüftbreit, damit zwischen den Beinen eine Lücke ist</li></ul></div></div>
  ${SC.hist && SC.hist.length ? `<p class="scmsg">Messung ${Math.min(3, SC.hist.length+1)} · wir mitteln mit deinen bisherigen Messungen</p>` : ""}
  <label class="scf">Deine Körpergrösse (Pflicht)<span><input id="scHeight" type="number" inputmode="decimal" min="100" max="230" step="0.5" placeholder="172" value="${SC.h||""}"> cm</span></label>
  <div class="scbtns">
    <button class="cta rose" id="scCam" onclick="scStart()">Scan starten</button>
    <label class="scbtn">Foto aufnehmen<input type="file" id="scSnap" accept="image/*" capture="environment"></label>
    <label class="scbtn">Foto hochladen<input type="file" id="scFile" accept="image/*"></label>
  </div>
  <div class="scstatus" id="scStatus">Erkennungsmodell wird geladen …</div>
  <div class="sclive" id="scLive" hidden>
    <video id="scVideo" playsinline muted></video><canvas id="scOverlay"></canvas>
    <div class="scl-top"><button class="scl-btn" onclick="scBack()">‹ Zurück</button>
      <span><button class="scl-btn" id="scSwap" onclick="SC.facing=SC.facing==='user'?'environment':'user';scStart()">Kamera wechseln</button>
      <button class="scl-btn" id="scSnd" onclick="scVoiceToggle()">Ton an</button></span></div>
    <div class="scl-msg" id="scMsg" aria-live="assertive"></div>
    <div class="scl-ring" id="scRing" hidden><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="arc" id="scArc" cx="60" cy="60" r="52"/></svg></div>
    <div class="scl-chk" id="scChk"></div>
    <div class="scl-res" id="scRes" hidden></div>
  </div></div>`;
}

/* Erkennungsmodell (MediaPipe Pose mit Segmentierung) */
function scScript(src){ return new Promise((ok, no) => { const t = document.createElement("script"); t.src = src; t.crossOrigin = "anonymous"; t.onload = ok; t.onerror = () => no(new Error("Skript konnte nicht geladen werden")); document.head.appendChild(t); }); }
async function scLoad(){
  if (SC.lm) return SC.lm;
  if (!SC.loading) SC.loading = (async () => {
    if (!window.Pose) await scScript(SC_CDN + "pose.js");
    const base = window.CF_MP_BASE || SC_CDN;
    const p = new Pose({locateFile: f => base + (window.CF_MP_BASE ? f.replace(/\.(tflite|data|binarypb)$/, ".$1.wasm") : f)});  /* beim Link: Binärdateien als .wasm abgelegt */
    p.setOptions({modelComplexity: 1, smoothLandmarks: true, enableSegmentation: true, smoothSegmentation: true, minDetectionConfidence: .5, minTrackingConfidence: .5});
    p.onResults(r => SC.last = r);
    await p.initialize(); SC.lm = p; return p;
  })();
  try { return await SC.loading; } catch(e){ SC.loading = null; throw e; }
}
/* Stürzt das Modell ab (kommt auf manchen Handys bei der Grafikkarte vor), wird es neu geladen und das Bild einmal erneut ausgewertet */
async function scDetect(src){
  SC.last = null;
  try { await SC.lm.send({image: src}); }
  catch(e){ console.warn("Erkennung neu gestartet:", e); SC.lm = null; SC.loading = null; await scLoad(); SC.last = null; await SC.lm.send({image: src}); }
  return SC.last || {};
}

/* Personen-Umriss als Zahlenfeld (0 = Hintergrund, 1 = Person), auf max. 720 px verkleinert */
const scMaskCv = document.createElement("canvas"); let scMaskCtx = null;
function scMask(r, w, h){
  const mk = r.segmentationMask; if (!mk) return null;
  const k = Math.min(1, 720/Math.max(w, h)), mw = Math.round(w*k), mh = Math.round(h*k);
  if (scMaskCv.width !== mw || scMaskCv.height !== mh){ scMaskCv.width = mw; scMaskCv.height = mh; scMaskCtx = null; }
  scMaskCtx = scMaskCtx || scMaskCv.getContext("2d", {willReadFrequently: true});
  scMaskCtx.clearRect(0, 0, mw, mh); scMaskCtx.drawImage(mk, 0, 0, mw, mh);
  const d = scMaskCtx.getImageData(0, 0, mw, mh).data;
  const ch = d[3] >= 250 && d[d.length-1] >= 250 ? 0 : 3;   // die Sicherheit steckt je nach Browser im Alpha- oder im Rotkanal
  const m = new Float32Array(mw*mh); for (let i = 0; i < m.length; i++) m[i] = d[i*4 + ch]/255;
  return {m, mw, mh};
}
const scAng = (a, b, c) => { const u = [a.x-b.x, a.y-b.y, a.z-b.z], v = [c.x-b.x, c.y-b.y, c.z-b.z];
  const d = (u[0]*v[0] + u[1]*v[1] + u[2]*v[2]) / (Math.hypot(...u)*Math.hypot(...v)); return Math.acos(Math.max(-1, Math.min(1, d)))*180/Math.PI; };

/* Ein Bild auswerten: Scheitel, Schritt und Boden finden und sagen, was noch nicht passt */
function scAnalyze(r, w, h){
  const chk = {body: false, dist: false, pose: false, feet: false, still: false};
  const lm = r.poseLandmarks, wl = r.poseWorldLandmarks;
  if (!lm || !wl) return {ok: false, chk, msg: "Stell dich vor die Kamera"};
  const mk = scMask(r, w, h); if (!mk) return {ok: false, chk, lm, msg: "Stell dich vor die Kamera"};
  const {m, mw, mh} = mk, vis = i => lm[i].visibility ?? 1;
  const at = (x, y) => { x = Math.round(x); y = Math.round(y); return x < 0 || y < 0 || x >= mw || y >= mh ? 0 : m[y*mw + x]; };
  const P = i => ({x: lm[i].x*mw, y: lm[i].y*mh});
  const base = {ok: false, lm, wl, mw, mh, chk};
  const headIn = vis(0) > .5 && lm[0].y > .03, feetIn = [27,28,29,30,31,32].every(i => vis(i) > .3 && lm[i].y < .985);
  if (!headIn && !feetIn) return {...base, msg: "Geh weiter zurück"};
  if (!headIn) return {...base, msg: "Geh weiter zurück – dein Kopf fehlt"};
  if (!feetIn) return {...base, msg: "Geh weiter zurück – deine Füsse fehlen"};
  const nose = P(0); let top = Math.round(nose.y), miss = 0;
  for (let y = top; y >= 0; y--){ if (at(nose.x, y) > .5 || at(nose.x-3, y) > .5 || at(nose.x+3, y) > .5){ top = y; miss = 0; } else if (++miss > 6) break; }
  if (top <= 1) return {...base, msg: "Geh weiter zurück – dein Kopf fehlt"};
  const foot = (a, he, t) => { const x = (P(he).x + P(t).x)/2; let last = Math.round(P(a).y), miss = 0;
    for (let y = last; y < mh; y++){ if (at(x, y) > .5 || at(x-3, y) > .5 || at(x+3, y) > .5){ last = y; miss = 0; } else if (++miss > 6) break; }
    return Math.max(last, P(he).y, P(t).y); };
  const floor = Math.max(foot(27,29,31), foot(28,30,32));
  if (floor >= mh - 2) return {...base, msg: "Geh weiter zurück – deine Füsse fehlen"};
  chk.body = true;
  const frac = (floor - top)/mh;
  if (frac < .4) return {...base, msg: "Komm etwas näher"};
  if (frac > .94) return {...base, msg: "Geh einen Schritt zurück"};
  const hL = P(23), hR = P(24), aL = P(27), aR = P(28), ky = (P(25).y + P(26).y)/2;
  const hx = (hL.x + hR.x)/2, hy = (hL.y + hR.y)/2, ax = (aL.x + aR.x)/2, ay = (aL.y + aR.y)/2;
  if (hx < mw*.28 || hx > mw*.72) return {...base, msg: "Stell dich in die Bildmitte"};
  chk.dist = true;
  if (Math.abs(wl[23].z - wl[24].z) > .09 || Math.abs(wl[11].z - wl[12].z) > .13) return {...base, msg: "Dreh dich gerade zur Kamera"};
  if (scAng(wl[23], wl[25], wl[27]) < 148 || scAng(wl[24], wl[26], wl[28]) < 148) return {...base, msg: "Knie durchstrecken – gerade stehen"};
  chk.pose = true;
  const cx = y => ax + (hx - ax)*(ay - y)/(ay - hy);
  let gap = 0, crotch = null, run = 0;
  for (let y = Math.round(ay); y >= Math.round(hy - (ay - hy)*.1); y--){
    const x = cx(y);
    if (gap < 3){ gap = at(x, y) < .5 ? gap + 1 : 0; continue; }
    if (at(x, y) > .5 && at(x-2, y) > .5 && at(x+2, y) > .5){ if (++run >= 3){ crotch = y + 2; break; } } else run = 0;
  }
  if (gap < 3 || crotch === null || crotch > ky) return {...base, msg: "Stell die Füsse etwas weiter auseinander"};
  chk.feet = true;
  return {ok: true, lm, wl, mw, mh, chk, top, floor, crotch, cx: cx(crotch), msg: ""};
}

/* Anzeige im Vollbild: Anweisung, Häkchen, Fortschrittsring, Sprachansage */
const SCV = {on: true, last: "", t: 0};
try { SCV.on = localStorage.getItem("cf_voice") !== "off"; } catch(e){}
function scSay(t, force){
  if (!SCV.on || !window.speechSynthesis) return;
  const now = Date.now();
  if (!force && ((t === SCV.last && now - SCV.t < 6000) || now - SCV.t < 2500)) return;
  SCV.last = t; SCV.t = now;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(tr(t).replace(/–/g, ",")); u.lang = EN() ? "en-GB" : "de-DE"; u.rate = 1.05; speechSynthesis.speak(u); } catch(e){}
}
function scVoiceToggle(){ SCV.on = !SCV.on; try { localStorage.setItem("cf_voice", SCV.on ? "on" : "off"); } catch(e){} if (!SCV.on) try { speechSynthesis.cancel(); } catch(e){} scVoiceBtn(); }
function scVoiceBtn(){ const b = scEl("scSnd"); if (b) b.textContent = SCV.on ? "Ton an" : "Ton aus"; }
function scMsg(t, good){
  const e = scEl("scMsg"); if (!e) return;
  if (t !== SC.msg){ SC.msg = t; SC.since = Date.now(); const [a, b] = t.split(" – "); e.innerHTML = a + (b ? `<small>${b[0].toUpperCase() + b.slice(1)}</small>` : ""); }
  e.classList.toggle("good", !!good);
  if (t && Date.now() - SC.since > 700) scSay(t);   // nur ansagen, wenn die Anweisung kurz stehen bleibt
}
function scChecks(c){ const e = scEl("scChk"); if (e) e.innerHTML = c ? SC_CHK.map(([k, l]) => `<span class="${c[k] ? "ok" : ""}">${c[k] ? "✓" : "○"} ${l}</span>`).join("") : ""; }
function scRing(p){ const r = scEl("scRing"); if (!r) return; r.hidden = p == null; if (p != null) scEl("scArc").style.strokeDashoffset = 327*(1 - Math.min(1, p)); }
function scShowLive(on){
  const l = scEl("scLive"), v = scEl("scView"); if (!l) return;
  l.hidden = !on; v.classList.toggle("islive", on); if (on) v.scrollTop = 0;
  scEl("scRes").hidden = true; scRing(null); scChecks(null); scVoiceBtn(); SC.msg = ""; scEl("scMsg").textContent = "";
}
function scBack(){ scStop(); scShowLive(false); scStatus(""); }

function scCamError(e){
  const tip = " Alternativ: «Foto aufnehmen» nutzen.";
  if (!window.isSecureContext && location.protocol !== "file:") return "Kamera nur über https erlaubt." + tip;
  if (e?.name === "NotAllowedError" && window.CF_MP_BASE) return "Im geteilten Link ist die Live-Kamera nicht erlaubt. Tippe auf «Foto aufnehmen», dann öffnet sich die Kamera deines Handys.";
  if (!navigator.mediaDevices?.getUserMedia) return "Dieser Browser bzw. diese Vorschau erlaubt keinen Kamerazugriff. Öffne die Datei direkt in Chrome, Edge oder Safari." + tip;
  switch (e?.name){
    case "NotAllowedError": case "SecurityError": return "Kamerazugriff wurde blockiert. In der Adressleiste die Kamera erlauben und neu laden." + tip;
    case "NotFoundError": case "OverconstrainedError": return "Keine Kamera gefunden." + tip;
    case "AbortError": case "PlayAbort": return "Die Kamera liess sich nicht starten. Andere Programme mit Kamera (Zoom, Teams, FaceTime) schliessen und Kamerazugriff für den Browser erlauben." + tip;
    case "NotReadableError": return "Die Kamera wird gerade von einem anderen Programm benutzt." + tip;
    default: return "Kein Kamerazugriff (" + (e?.name || "") + " " + (e?.message || "") + ")." + tip;
  }
}
async function scPlay(v){
  if (v.readyState < 1) await new Promise(r => { v.onloadedmetadata = r; setTimeout(r, 3000); });
  for (let i = 0; i < 3; i++){ try { await v.play(); return; } catch(e){ if (e.name !== "AbortError") throw e; await new Promise(r => setTimeout(r, 300)); } }
  if (v.paused) throw Object.assign(new Error("Videowiedergabe startet nicht"), {name: "PlayAbort"});
}
function scStop(){
  SC.running = false;
  if (SC.stream){ SC.stream.getTracks().forEach(t => t.stop()); SC.stream = null; }
  const v = scEl("scVideo"); if (v) v.srcObject = null;
  try { speechSynthesis.cancel(); } catch(e){}
}
const scHeightOk = () => { const h = parseFloat(scEl("scHeight")?.value || SC.h); return h >= 120 && h <= 220 ? h : 0; };
function scNeedHeight(){ if (scHeightOk()) return false; scStatus("Bitte zuerst deine Körpergrösse eingeben (120–220 cm). Sie ist der Massstab für die Messung.", true); scEl("scHeight")?.focus(); return true; }
async function scReady(){
  if (SC.lm) return true;
  scStatus("Erkennungsmodell wird geladen …");
  try { await scLoad(); scStatus(""); return true; }
  catch(e){ scStatus("Erkennungsmodell konnte nicht geladen werden. Internetverbindung prüfen und neu versuchen.", true); return false; }
}
function scMount(){
  const hgt = scEl("scHeight"); if (!hgt || hgt.dataset.on) return; hgt.dataset.on = 1;
  hgt.oninput = e => SC.h = e.target.value;
  scLoad().then(() => { if (scEl("scStatus") && !SC.running) scStatus("Bereit. Körpergrösse eingeben, dann «Scan starten»."); })
    .catch(() => scStatus("Erkennungsmodell konnte nicht geladen werden. Internetverbindung prüfen und neu versuchen.", true));
  scEl("scSnap").onchange = scFile; scEl("scFile").onchange = scFile;
}

/* Live-Scan mit der Kamera */
async function scStart(){
  if (scNeedHeight()) return;
  SC.h = String(scHeightOk());
  try { speechSynthesis.speak(new SpeechSynthesisUtterance("")); } catch(e){}   // Sprachausgabe mit dem Tippen freischalten
  if (!(await scReady())) return;
  scStop(); Object.assign(SC, {ok: 0, bad: 0, samples: [], prev: null});
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
    try { SC.stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: SC.facing, width: {ideal: 1280}, height: {ideal: 1280}}, audio: false}); }
    catch(e){ if (e.name !== "OverconstrainedError") throw e; SC.stream = await navigator.mediaDevices.getUserMedia({video: true}); }
    const v = scEl("scVideo"); if (!v){ scStop(); return; }
    scShowLive(true); v.hidden = false; v.srcObject = SC.stream;
    await scPlay(v);
    const ov = scEl("scOverlay"); ov.width = v.videoWidth; ov.height = v.videoHeight;
    const mir = SC.facing === "user"; v.classList.toggle("mirror", mir); ov.classList.toggle("mirror", mir);
    SC.lm.reset(); SC.running = true;
    scMsg("Stell dich vor die Kamera"); scSay("Geh zwei bis drei Meter zurück und stell dich vor die Kamera.", true);
    scLoop();
  } catch(e){ scStop(); scShowLive(false); scStatus(scCamError(e), true); }
}
function scLoop(){
  const v = scEl("scVideo"); let lastT = -1;
  const step = async () => {
    if (!SC.running || !document.body.contains(v)) return;
    if (v.readyState >= 2 && v.currentTime !== lastT){
      lastT = v.currentTime;
      const r = await scDetect(v); if (!SC.running) return;
      const a = scAnalyze(r, v.videoWidth, v.videoHeight);
      scDrawOv(a, v.videoWidth, v.videoHeight, null); scStep(a);
    }
    if (SC.running) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function scStep(a){
  const collecting = SC.samples.length > 0;
  if (a.ok && SC.prev){   // Bewegung: Scheitel, Schritt oder Boden springen um mehr als 1,5 % der Bildhöhe
    const d = Math.max(Math.abs(a.top - SC.prev.top), Math.abs(a.crotch - SC.prev.crotch), Math.abs(a.floor - SC.prev.floor));
    if (d > a.mh*.015){ a.ok = false; a.msg = "Steh still"; }
  }
  SC.prev = a.top != null ? a : null;
  a.chk.still = a.ok; scChecks(a.chk);
  if (!a.ok){
    SC.bad++;
    if (!collecting || SC.bad > 8){ SC.ok = 0; SC.samples = []; scRing(null); scMsg(a.msg); }
    return;
  }
  SC.bad = 0;
  if (++SC.ok < SC_NEED_OK){ scMsg("Gut so – nicht bewegen", true); return; }
  SC.samples.push(a); scRing(SC.samples.length/SC_NEED);
  scMsg("Perfekt – nicht bewegen", true);
  if (SC.samples.length >= SC_NEED){ scStop(); scFinish(false); }
}

/* Scan mit einem Foto */
async function scFile(e){
  const f = e.target.files[0]; e.target.value = "";
  if (!f || scNeedHeight()) return;
  SC.h = String(scHeightOk());
  if (!(await scReady())) return;
  scStop(); scStatus("Bild wird ausgewertet …");
  const img = new Image(), url = URL.createObjectURL(f); img.src = url;
  try { await img.decode(); } catch(err){ URL.revokeObjectURL(url); scStatus("Dieses Bild lässt sich nicht öffnen. Bitte ein JPG oder PNG wählen.", true); return; }
  const k = Math.min(1, 1600/Math.max(img.naturalWidth, img.naturalHeight)), w = Math.round(img.naturalWidth*k), h = Math.round(img.naturalHeight*k);
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; cv.getContext("2d").drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
  let a;
  try { SC.lm.reset(); a = scAnalyze(await scDetect(cv), w, h); }
  catch(err){ scStatus("Das Foto konnte nicht ausgewertet werden. Bitte nochmals versuchen.", true); return; }
  if (!a.ok){ scStatus(a.msg.replace(" – ", ": ") + ". Bitte ein neues Foto machen.", true); return; }
  scStatus(""); scShowLive(true); scEl("scVideo").hidden = true;
  const ov = scEl("scOverlay"); ov.classList.remove("mirror"); scDrawOv(a, w, h, cv);
  SC.samples = [a]; scFinish(true);
}

function scDrawOv(a, w, h, frame){
  const cv = scEl("scOverlay"); if (!cv) return;
  if (cv.width !== w) cv.width = w; if (cv.height !== h) cv.height = h;
  const c = cv.getContext("2d"); c.clearRect(0, 0, w, h);
  if (frame) c.drawImage(frame, 0, 0, w, h);
  if (!a.lm) return;
  const lw = Math.max(2, w/200); c.lineWidth = lw; c.lineCap = "round";
  c.strokeStyle = a.ok ? "rgba(201,138,116,.95)" : "rgba(232,207,200,.8)";
  for (const [p, q] of [[23,25],[25,27],[27,29],[29,31],[24,26],[26,28],[28,30],[30,32],[23,24],[11,23],[12,24],[11,12]]){
    c.beginPath(); c.moveTo(a.lm[p].x*w, a.lm[p].y*h); c.lineTo(a.lm[q].x*w, a.lm[q].y*h); c.stroke(); }
  if (!a.ok) return;
  const sx = w/a.mw, sy = h/a.mh;
  c.setLineDash([lw*3, lw*2]); c.strokeStyle = "rgba(246,237,230,.7)";
  for (const y of [a.top, a.crotch, a.floor]){ c.beginPath(); c.moveTo(w*.1, y*sy); c.lineTo(w*.9, y*sy); c.stroke(); }
  c.setLineDash([]); c.strokeStyle = "#E8CFC8"; c.lineWidth = lw*2;
  c.beginPath(); c.moveTo(a.cx*sx, a.crotch*sy); c.lineTo(a.cx*sx, a.floor*sy); c.stroke();
  for (const y of [a.crotch, a.floor]){ c.beginPath(); c.moveTo(a.cx*sx - lw*6, y*sy); c.lineTo(a.cx*sx + lw*6, y*sy); c.stroke(); }
}

const scD = (a, b) => Math.hypot(a.x-b.x, a.y-b.y, a.z-b.z);
const scMed = arr => { const s = [...arr].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m-1] + s[m])/2; };
/* Auswertung: Innenbeinlänge pro Bild = (Boden − Schritt) / (Boden − Scheitel) × Körpergrösse.
   Ausreisser verwerfen, Median bilden, Plausibilität prüfen, mit früheren Messungen derselben Person mitteln (bis zu 3).
   Ober-/Unterschenkel und Beine links/rechts kommen zusätzlich aus den 3D-Gelenkpunkten (nur zur Info und als Prüfung). */
function scFinish(photo){
  const hIn = scHeightOk(), all = SC.samples;
  const per = all.map(s => (s.floor - s.crotch)/(s.floor - s.top)*hIn), med0 = scMed(per);
  const good = all.filter((s, k) => Math.abs(per[k] - med0) <= med0*.025), ins = good.map(s => (s.floor - s.crotch)/(s.floor - s.top)*hIn);
  const inseam = scMed(ins);
  const sd = ins.length > 1 ? Math.sqrt(ins.reduce((a, x) => a + (x - inseam)**2, 0)/(ins.length - 1)) : 0;
  const k = ["tL","tR","sL","sR","hl","hr","est"], v = Object.fromEntries(k.map(x => [x, []]));
  for (const {wl: w} of good){
    v.tL.push(scD(w[23],w[25])); v.tR.push(scD(w[24],w[26])); v.sL.push(scD(w[25],w[27])); v.sR.push(scD(w[26],w[28]));
    v.hl.push(scD(w[27],w[29])); v.hr.push(scD(w[28],w[30])); v.est.push((w[29].y + w[30].y)/2 - w[0].y + .115);
  }
  const m = Object.fromEntries(k.map(x => [x, scMed(v[x])])), sc = (hIn/100)/m.est, cm = x => x*sc*100;
  const legL = cm(m.tL + m.sL + m.hl), legR = cm(m.tR + m.sR + m.hr);
  const ratio = inseam/hIn;
  if (SC.histH !== hIn){ SC.hist = []; SC.histH = hIn; }
  SC.hist = [...(SC.hist || []), inseam].slice(-3);
  const spread = Math.max(...SC.hist) - Math.min(...SC.hist);
  const checks = {pose: true, plaus: ratio >= .40 && ratio <= .52, lr: Math.abs(legL - legR) <= 3, stable: sd <= 1.5 && (SC.hist.length < 2 || spread <= 2)};
  const allOk = Object.values(checks).every(Boolean);
  const conf = allOk && SC.hist.length >= 2 ? "hoch" : allOk ? "mittel" : "niedrig";
  SC.res = {seg: true, cal: true, height: hIn, inseam, leg: inseam, thighL: cm(m.tL), thighR: cm(m.tR), shinL: cm(m.sL), shinR: cm(m.sR), legL, legR, ratio, sd, spread,
    n: good.length, dropped: all.length - good.length, scans: SC.hist.length, hist: [...SC.hist], checks, conf, photo: !!photo, world: good[good.length - 1].wl};
  SC.log = [{seg: true, date: new Date().toLocaleDateString("de-CH"), leg: Math.round(inseam*10)/10, height: hIn, conf}, ...(SC.log || [])].slice(0, 10);
  SC.samples = []; SC.prev = null;
  S.bodyManual = 0; S.knownFrom = 0; S.scanned = true; S.manual = false; autoLen(); persist();
  scShowResult();
}
function scShowResult(){
  const r = SC.res, m = M[S.i], box = scEl("scRes"); if (!box) return;
  SC.msg = ""; scEl("scMsg").textContent = ""; scRing(null); scChecks(null);
  box.hidden = false;
  box.innerHTML = `<span class="k">Deine Hosenlänge · ${m.n}</span><b>${S.len}<small> cm</small></b>
    <span class="s">Körper-Innenbeinlänge ${cmTxt(bodyLen())}${r.scans > 1 ? `, Mittel aus ${r.scans} Messungen` : ""} · Messqualität ${QL[r.conf]}</span>
    ${r.conf === "niedrig" ? `<span class="w">Das Ergebnis ist unsicher. Bitte nochmals messen. Unter «Details» steht, was nicht gepasst hat.</span>` : ""}
    <button class="cta rose" onclick="go('detail')">Länge übernehmen</button>
    <div class="row"><button class="scl-btn" onclick="scStart()">${r.scans < 3 ? "Nochmals messen (genauer)" : "Nochmals messen"}</button><button class="scl-btn" onclick="go('result')">Details</button></div>`;
  scSay(`Fertig. Deine Hosenlänge ist ${S.len} Zentimeter.`, true);
}

function nudge(d){ const b = bodyLen(); if (b == null) return; S.bodyManual = Math.round((b + d)*10)/10; S.knownFrom = 0; S.manual = false; autoLen(); keep(()=>0); }
/* 3D-Skelett auf der Ergebnisseite, zum Drehen ziehen */
function scDraw3d(){
  const c = scEl("scView3d"), w = SC.res?.world; if (!c || !w) return; const g = c.getContext("2d"), W = c.width, H = c.height;
  g.clearRect(0, 0, W, H);
  const proj = p => { const cy = Math.cos(SC.yaw), sy = Math.sin(SC.yaw), cp = Math.cos(SC.pitch), sp = Math.sin(SC.pitch);
    const x = p.x*cy - p.z*sy, z = p.x*sy + p.z*cy; return [W/2 + x*W*.42, H*.45 + (p.y*cp - z*sp)*W*.42]; };
  g.strokeStyle = "#E7DCD3"; g.lineWidth = 1;
  for (let i = -4; i <= 4; i++){ const a = proj({x:i*.1,y:.95,z:-.4}), b = proj({x:i*.1,y:.95,z:.4}), cc = proj({x:-.4,y:.95,z:i*.1}), d = proj({x:.4,y:.95,z:i*.1});
    g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.moveTo(...cc); g.lineTo(...d); g.stroke(); }
  g.lineWidth = 5; g.lineCap = "round";
  for (const [a, b] of SC_BONES){ g.strokeStyle = SC_L.has(a) && SC_L.has(b) ? "#C98A74" : SC_R.has(a) && SC_R.has(b) ? "#7A5446" : "#B9ADA5";
    g.beginPath(); g.moveTo(...proj(w[a])); g.lineTo(...proj(w[b])); g.stroke(); }
  g.fillStyle = "#2B2320"; for (const i of SC_LEG){ const [x, y] = proj(w[i]); g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
}
function scMount3d(){
  const c = scEl("scView3d"); if (!c || c.dataset.on) return; c.dataset.on = 1; let drag = null;
  c.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY, SC.yaw, SC.pitch]; c.setPointerCapture(e.pointerId); });
  c.addEventListener("pointermove", e => { if (!drag) return; SC.yaw = drag[2] + (e.clientX - drag[0])*.01; SC.pitch = Math.max(-1.2, Math.min(1.2, drag[3] + (e.clientY - drag[1])*.01)); scDraw3d(); });
  c.addEventListener("pointerup", () => drag = null); scDraw3d();
}

function result(){ const m=M[S.i], r=SC.res;
  if (!r) return `<button class="back" onclick="go('shop')">‹ Zurück</button><main><h1>Noch kein Scan</h1><button class="cta rose" onclick="go('scan')">Längen-Scan starten</button></main>`;
  const f = x => x.toFixed(1).replace(".", ",") + " cm", c = r.checks;
  const chk = (ok, t, d) => `<div class="qrow ${ok?"ok":"warn"}"><i>${ok?"✓":"!"}</i><span>${t}<small>${d}</small></span></div>`;
  return `<button class="back" onclick="go('detail')">‹ Zurück</button><main><h1>Scan abgeschlossen</h1>
  <p class="sub">Kalibriert auf ${r.height} cm Körpergrösse · ${r.n} ${r.n>1?"gute Bilder":"gutes Bild"}${r.dropped?`, ${r.dropped} unscharfe verworfen`:""}</p>
  <div class="res"><div class="row"><span>Körper-Innenbeinlänge (Schritt bis Boden)${S.bodyManual>0?`<small class="dim">von dir korrigiert, Scan: ${cmTxt(SC.hist.reduce((a,x)=>a+x,0)/SC.hist.length-offsetBody())}</small>`:""}</span>
    <span class="nudge"><button onclick="nudge(-.5)" aria-label="0,5 cm kürzer">−</button><b>${cmTxt(bodyLen())}</b><button onclick="nudge(.5)" aria-label="0,5 cm länger">+</button></span></div>
  <div class="row"><span>Fertige Länge für ${m.n}</span><b>${S.len} cm</b></div>
  <div class="row"><span>Messqualität</span><b class="conf ${r.conf}">${QL[r.conf]}</b></div>
  ${r.scans>1?`<div class="row"><span>Mittel aus ${r.scans} Messungen</span><b>${r.hist.map(x=>Math.round(x-offsetBody())).join(" · ")} cm</b></div>`:""}
  <div class="row"><span>Bein links / rechts (Hüfte bis Ferse)</span><b>${f(r.legL)} / ${f(r.legR)}</b></div>
  <div class="row"><span>Oberschenkel L / R</span><b>${f(r.thighL)} / ${f(r.thighR)}</b></div><div class="row"><span>Unterschenkel L / R</span><b>${f(r.shinL)} / ${f(r.shinR)}</b></div></div>
  <div class="box"><h3>So entsteht deine Länge</h3><ol class="next">
    <li><b>Körper erkennen</b> In ${r.n} ${r.n>1?"Bildern":"Bild"} hat die App deinen Umriss und deine Gelenkpunkte erkannt.</li>
    <li><b>Massstab setzen</b> Vom Scheitel bis zum Boden sind es ${r.height} cm, deine Körpergrösse. Damit werden die Abstände im Bild in Zentimeter umgerechnet.</li>
    <li><b>Schritt bis Boden messen</b> Der Schritt ist das obere Ende der Lücke zwischen deinen Beinen, der Boden die Unterkante deiner Füsse. Im Mittel ${cmTxt(SC.hist.reduce((a,x)=>a+x,0)/SC.hist.length)}${offsetBody() ? `, nach Team-Kalibrierung ${sign(-offsetBody())}` : ""}: ${cmTxt(SC.hist.reduce((a,x)=>a+x,0)/SC.hist.length-offsetBody())} Körper-Innenbeinlänge${S.bodyManual>0?`, von dir auf ${cmTxt(bodyLen())} korrigiert`:""}.</li>
    <li><b>Hose berechnen</b> Für ${m.n} kommen Schuhe, Wunschlänge, Einlaufzugabe und Schritt des Modells dazu: ${S.len} cm.</li></ol>
    <p class="sub" style="margin:8px 0 0;font-size:13px">Kennst du deine Länge vom Messband? Dann korrigiere sie oben mit − und +.</p></div>
  ${commInvite(m)}
  <div class="box"><h3>Messqualität</h3>
    ${chk(c.pose, "Haltung", "Nur Bilder mit frontaler Haltung, gestreckten Knien und Lücke zwischen den Beinen gezählt")}
    ${chk(c.plaus, "Beinlänge passt zur Körpergrösse", `${Math.round(r.ratio*100)} % der Körpergrösse, üblich sind 40–52 %`)}
    ${chk(c.lr, "Linkes und rechtes Bein ähnlich", `Unterschied ${f(Math.abs(r.legL-r.legR))}, erlaubt bis 3 cm`)}
    ${chk(c.stable, "Messung stabil", `Schwankung zwischen den Bildern ±${f(r.sd)}${r.scans>1?`, zwischen den Messungen ${f(r.spread)}`:""}`)}
    <p class="sub" style="margin:10px 0 0;font-size:13px">${r.conf==="niedrig" ? "Bitte nochmals messen, am besten mit der Kamera statt einem Foto." : r.conf==="mittel" ? "Für ein genaueres Ergebnis ein zweites Mal messen. Wir mitteln die Messungen." : ""} Die Messqualität sagt, wie sauber die Bilder waren. Sie ist keine Garantie: Die Länge kann trotzdem um etwa 2 cm abweichen. Passt sie nicht, greift die Passform-Garantie.</p>
  </div>
  <div class="hero">${art(m,S.len,true)}</div>
  <p class="sub">${m.n} wird auf <b>${S.len} cm</b> gekürzt (mit ${pick(SHOES,S.shoe)[1]}, ${lc(pick(STYLES,S.style)[1])}). Für jedes andere Modell rechnen wir die Länge automatisch neu. Schuhe und Wunschlänge kannst du auf der Produktseite ändern.</p>
  <button class="cta rose" onclick="go('detail')" style="margin-bottom:12px">Länge übernehmen</button>
  <button class="ghost" onclick="go('scan')" style="margin-bottom:16px">${r.scans<3 ? (r.scans===1 ? "Zweite Messung (genauer)" : "Dritte Messung (genauer)") : "Nochmals scannen"}</button>
  <div class="res" style="padding:12px"><span class="lbl">Erkannte Gelenkpunkte · ziehen zum Drehen</span><canvas id="scView3d" width="500" height="500" style="width:100%;aspect-ratio:1;display:block;touch-action:none"></canvas></div></main>`;
}
/* ---------- Warenkorb ----------
   Jede Hose lässt sich hier bearbeiten (Länge, Grösse, Schuhe, Wunschlänge, Menge) oder entfernen (mit Rückgängig).
   Preise inkl. 8,1 % MWST. Versand CHF 7.90, ab CHF 100 gratis. Rabattcodes siehe CODES. */
const SHIP = 7.9, FREE_FROM = 100, VAT = .081;
const CODES = {WARTELISTE10: {pct: 10, label: "10 % für die Warteliste"}};
const qtyAll = () => S.cart.reduce((a, c) => a + (c.qty || 1), 0);
function totals(){
  const sub = S.cart.reduce((a, c) => a + PRICE*(c.qty || 1), 0), code = CODES[S.code];
  const disc = code ? Math.round(sub*code.pct)/100 : 0, after = sub - disc;
  const dl = pick(DELIVERY, S.dlv || "eco"), base = !S.cart.length || after >= FREE_FROM ? 0 : SHIP;
  const ship = !S.cart.length || dl[0] === "pick" ? 0 : base + dl[3], total = after + ship;
  return {sub, disc, ship, total, vat: total*VAT/(1 + VAT), code};
}
function editItem(k, f, v){
  keep(() => { const c = S.cart[k], m = M[c.i];
    if (f === "qty") c.qty = Math.max(1, Math.min(5, (c.qty || 1) + v));
    if (f === "sz") c.sz = v;
    if (f === "len"){ c.len = v; c.manual = true; }
    if (f === "shoe" || f === "style"){ c[f] = v; const p = lenParts(m, c.shoe, c.style); if (p){ c.len = p.total; c.manual = false; } }
  });
}
function removeItem(k){ S.undo = {item: S.cart[k], k}; keep(() => { S.cart.splice(k, 1); S.cEdit = -1; }); clearTimeout(S.undoT); S.undoT = setTimeout(() => { S.undo = null; if (S.v === "cart") keep(()=>0); }, 6000); }
function undoRemove(){ const u = S.undo; if (!u) return; keep(() => { S.cart.splice(u.k, 0, u.item); S.undo = null; }); }
function applyCode(){ const v = (document.getElementById("code").value || "").trim().toUpperCase();
  if (!v){ S.code = ""; S.codeMsg = ""; } else if (CODES[v]){ S.code = v; S.codeMsg = ""; } else { S.code = ""; S.codeMsg = "Dieser Code ist ungültig oder abgelaufen."; }
  keep(()=>0); }
function itemEditor(c, k){
  const m = M[c.i], chips = (arr, f) => arr.map(x => `<button class="chip ${c[f]===x[0]?"on":""}" onclick="editItem(${k},'${f}','${x[0]}')">${x[1]}</button>`).join("");
  return `<div class="ied">
    <div class="lbl">Schuhe</div><div class="chips">${chips(SHOES,"shoe")}</div>
    <div class="lbl">Wunschlänge</div><div class="chips">${chips(STYLES,"style")}</div>
    <div class="row"><span class="lbl">Fertige Innenbeinlänge</span><b>${c.len} cm${bodyLen()!=null ? ` <span class="badge">${c.manual?"angepasst":"berechnet"}</span>` : ""}</b></div>
    <input class="sl" type="range" min="${LEN_MIN}" max="${LEN_MAX}" value="${c.len}" aria-label="Länge ${m.n} in cm" onchange="editItem(${k},'len',+this.value)" oninput="this.previousElementSibling.querySelector('b').firstChild.textContent=this.value+' cm '">
    <div class="lbl">Grösse</div>
    <div class="opts">${SIZES.map(z=>`<button class="${c.sz===z[0]?"on":""}" onclick="editItem(${k},'sz','${z[0]}')">${z[0]}</button>`).join("")}</div>
    <button class="ghost" onclick="S.cEdit=-1;keep(()=>0)">Fertig</button></div>`;
}
function cart(){
  const t = totals(), rest = FREE_FROM - (t.sub - t.disc);
  return `<button class="back" onclick="go('shop')">‹ Weiter stöbern</button><main><h1>Warenkorb</h1>
  ${S.undo ? `<div class="undo"><span>${M[S.undo.item.i].n} entfernt</span><button onclick="undoRemove()">Rückgängig</button></div>` : ""}
  ${S.cart.length ? `<div class="cartw"><div class="cartl">` + S.cart.map((c, k) => `<div class="item ci">
      <div class="itop"><div class="art">${art(M[c.i],c.len,false,c.sz)}</div>
        <div class="grow"><div class="row"><b>${M[c.i].n}</b><span class="price">${fmt(PRICE*(c.qty||1))}</span></div>
          <p class="sub" style="margin:0;font-size:13px">Grösse ${c.sz} · gekürzt auf ${c.len} cm<br>${pick(SHOES,c.shoe||"sneaker")[1]}, ${lc(pick(STYLES,c.style||"above")[1])} · inkl. ${cmTxt(c.shrink??1.5)} Einlaufzugabe</p>
          <div class="iact"><div class="qty" aria-label="Menge"><button onclick="editItem(${k},'qty',-1)" aria-label="Weniger" ${(c.qty||1)<=1?"disabled":""}>−</button><span>${c.qty||1}</span><button onclick="editItem(${k},'qty',1)" aria-label="Mehr" ${(c.qty||1)>=5?"disabled":""}>+</button></div>
            <button class="linkbtn" onclick="S.cEdit=${S.cEdit===k?-1:k};keep(()=>0)">${S.cEdit===k?"Schliessen":"Bearbeiten"}</button>
            <button class="linkbtn mute" onclick="removeItem(${k})">Entfernen</button></div></div></div>
      ${S.cEdit===k ? itemEditor(c, k) : ""}</div>`).join("")
    + `</div><div class="cartr"><div class="box codebox"><label class="fld">Rabattcode<div class="row" style="gap:8px"><input id="code" value="${S.code||""}" placeholder="z.B. WARTELISTE10" autocapitalize="characters" autocomplete="off"><button class="ghost" style="width:auto;padding:10px 16px" onclick="applyCode()">Einlösen</button></div></label>
        ${t.code ? `<p class="okmsg">✓ ${S.code}: ${t.code.label}</p>` : S.codeMsg ? `<p class="errmsg">${S.codeMsg}</p>` : ""}</div>
      <div class="box sum">
        <div class="kv"><span>Zwischensumme (${qtyAll()} ${qtyAll()>1?"Hosen":"Hose"})</span><b>${fmt(t.sub)}</b></div>
        ${t.disc ? `<div class="kv"><span>Rabatt ${S.code}</span><b>− ${fmt(t.disc)}</b></div>` : ""}
        <div class="kv"><span>Versand mit der Post (Economy)</span><b>${t.ship ? fmt(t.ship) : "Gratis"}</b></div>
        ${t.ship ? `<p class="sub" style="margin:2px 0 6px;font-size:12.5px">Noch ${fmt(rest)} bis zum Gratisversand.</p>` : ""}
        <button class="linkbtn" style="font-size:12.5px;padding:2px 0 6px" onclick="S.shipFrom='cart';go('ship')">Lieferzeiten, Versand und Rückgabe ›</button>
        <div class="kv tot"><span>Gesamt</span><b>${fmt(t.total)}</b></div>
        <p class="sub" style="margin:4px 0 0;font-size:13px">inkl. ${fmt(t.vat)} MWST (8,1 %)</p></div>
      <div class="note">Die Einlaufzugabe ist schon eingerechnet: Baumwolle und Leinen werden nach den ersten Wäschen 1–2 cm kürzer. </div>
      ${guarBox(false)}
      <button class="cta" onclick="S.co=1;S.dlv=S.dlv||'eco';go('checkout')" style="margin-bottom:12px">Zur Kasse</button></div></div>`
    : `<p class="sub">Dein Warenkorb ist leer. Wähle ein Modell und lege deine Länge fest.</p><button class="cta" onclick="go('shop')">Alle Modelle ansehen</button>${popular()}`}</main>`;
}

/* ---------- Navigationsleiste unten ----------
   Aufbau wie bei Zalando, ASOS und H&M: Shop, Favoriten, Warenkorb und Profil. Der Längen-Scan sitzt als Cutforia-Besonderheit in der Mitte. */
const ICON = {
  shop: '<path d="M12 6.5a2 2 0 1 1 2 2c-1 .4-2 1-2 2v.8"/><path d="M12 11.3 3.6 17.6c-.7.5-.4 1.4.5 1.4h15.8c.9 0 1.2-.9.5-1.4z"/>',
  fav: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><circle cx="12" cy="7.6" r="1.7"/><path d="M12 10.2v3.6M9.6 18l2.4-4.2 2.4 4.2M9 11.6h6"/>',
  cart: '<path d="M5.5 8.5h13l-1.1 11.5H6.6z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
  user: '<circle cx="12" cy="8.2" r="3.6"/><path d="M5 20c.9-3.6 3.8-5.4 7-5.4s6.1 1.8 7 5.4"/>',
  comm: ICO_COMM
};
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
function tabbar(){
  const cur = {detail:"shop", result:"scan", done:"profile", track:"profile", mail:"profile", ship:"profile", legal:"profile", addr:"profile", help:"profile", review:"profile", groups:"profile", group:"profile", comm:(S.lookFrom === "profile" ? "profile" : "shop")}[S.v] || S.v;
  const t = (v, k, label) => `<button class="tab ${cur===v?"on":""} ${v==="scan"?"tscan":""}" onclick="${v==="favs"?"S.favFrom=null;":""}go('${v}')" aria-label="${label}" ${cur===v?'aria-current="page"':""}>${v==="scan"?`<span class="disc">${ico(k)}</span>`:ico(k)}<span>${label}</span>${v==="cart"&&S.cart.length?`<b class="cnt">${qtyAll()}</b>`:""}${v==="favs"&&S.fav.length?`<b class="cnt">${S.fav.length}</b>`:""}</button>`;
  return `<nav class="tabbar" aria-label="Hauptnavigation">${t("shop","shop","Shop")}${t("favs","fav","Favoriten")}${t("scan","scan","Messen")}${t("cart","cart","Warenkorb")}${t("profile","user","Profil")}</nav>`;
}

/* ---------- Favoriten ---------- */
const isFav = i => S.fav.includes(i);
function favBtn(i){ return `<button class="fav ${isFav(i)?"on":""}" onclick="event.stopPropagation();toggleFav(${i})" aria-pressed="${isFav(i)}" aria-label="${M[i].n} merken">${ico("fav")}</button>`; }
function toggleFav(i){ const on = isFav(i); keep(() => { S.fav = on ? S.fav.filter(x => x !== i) : [...S.fav, i]; }); toast(on ? "Aus Favoriten entfernt" : "In Favoriten gemerkt"); }
/* Vorschläge für leere Seiten (Warenkorb, Favoriten) */
const POPULAR = ["Denim Straight", "Wide Leg", "Linen Breeze"];
function popular(){
  return `<h2 class="sech" style="margin-top:26px">Beliebt bei Kundinnen</h2><div class="grid2">${POPULAR.map(n => { const i = M.findIndex(m => m.n === n); return i < 0 ? "" :
    `<div class="cw"><button class="mini2" onclick="go('detail',${i})"><div class="art">${art(M[i],92)}</div><b>${n}</b><span class="price">${fmt(PRICE)}</span></button>${favBtn(i)}</div>`; }).join("")}</div>`;
}
function favs(){
  /* Eigene Lasche unten; nur wer aus dem Profil kommt, bekommt einen Zurück-Knopf */
  const top = S.favFrom === "profile" ? `<button class="back" onclick="S.favFrom=null;go('profile')">‹ Profil</button>` : hd();
  return `${top}<main><h1>Favoriten</h1>${S.fav.length
    ? `<p class="sub">${S.fav.length} gemerkte${S.fav.length>1?"":"s"} Modell${S.fav.length>1?"e":""}. Tippe auf ein Modell, um deine Länge einzustellen.</p>
      <div class="grid2">${S.fav.map(i=>`<div class="cw"><button class="mini2" onclick="go('detail',${i})"><div class="art">${art(M[i],92)}</div><b>${M[i].n}</b><span class="price">${fmt(PRICE)}</span></button>${favBtn(i)}</div>`).join("")}</div>`
    : `<p class="sub">Noch nichts gemerkt. Tippe bei einem Modell auf das Herz, dann findest du es hier wieder.</p><button class="cta" onclick="go('shop')">Alle Modelle ansehen</button>${popular()}`}</main>`;
}


/* Team-Kalibrierung: Scan mit Messband vergleichen. Ab 2 Personen zieht der Scan euren mittleren Unterschied zum Messband ab (im Browser gespeichert). */
function calibBox(){
  const c = calib(), r = SC.res;
  return `<div class="box"><h3>Scan kalibrieren (Team)</h3>
    <p class="sub" style="font-size:13px">Nach einem Scan die Innenbeinlänge mit dem Messband messen: barfuss, vom Schritt bis zum Boden. Ab 2 Personen rechnet der Scan mit eurem Mittelwert.</p>
    ${r ? `<div class="kv"><span>Letzter Scan, Schritt bis Boden</span><b>${cmTxt(r.leg)}</b></div>
      <div class="szin" style="margin-top:8px"><label>Messband<span><input id="calTape" type="number" inputmode="decimal" min="55" max="105" step=".5" placeholder="79"> cm</span></label><button class="ghost" style="width:auto;padding:10px 16px" onclick="addCalib()">Speichern</button></div>`
      : `<p class="sub" style="margin:0;font-size:13px">Zuerst einen Scan machen.</p>`}
    ${c.length ? `<div style="margin-top:10px">${c.map((x,k)=>`<div class="kv"><span>Person ${k+1}: Scan ${cmTxt(x.scan)} · Messband ${cmTxt(x.tape)}</span><b>Korrektur ${sign(x.tape-x.scan)}</b></div>`).join("")}</div>` : ""}
    <div class="kv"><span>Korrektur, mit der der Scan rechnet</span><b>${offsetBody() ? sign(-offsetBody()) : "keine"}${c.length>=2?` · aus ${c.length} Messungen`:" · Standard"}</b></div>
    ${c.length ? `<div class="row" style="gap:8px;margin-top:8px"><button class="ghost" onclick="copyCalib()">Werte kopieren</button><button class="ghost" onclick="saveCalib([]);keep(()=>0)">Zurücksetzen</button></div>` : ""}
  </div>`;
}
function addCalib(){ const v = parseFloat(document.getElementById("calTape").value); if (!(v >= 55 && v <= 105)){ toast("Bitte einen Wert zwischen 55 und 105 cm eingeben"); return; }
  saveCalib([...calib(), {scan: Math.round(SC.res.leg*10)/10, tape: v, height: SC.res.height}]); autoLen(); keep(()=>0); toast("Messung gespeichert"); }
function copyCalib(){ const t = calib().map((x,k)=>`Person ${k+1}: Körpergrösse ${x.height} cm, Scan ${x.scan} cm, Messband ${x.tape} cm`).join("\n") + `\nKorrektur: ${(-offsetBody()).toFixed(1)} cm`;
  try { navigator.clipboard.writeText(t).then(()=>toast("Kopiert"), ()=>toast("Kopieren nicht möglich, bitte Werte abschreiben")); } catch(e){ toast("Kopieren nicht möglich, bitte Werte abschreiben"); } }


/* ---------- Checkout (Demo) ----------
   4 Schritte: Adresse, Lieferung, Zahlung, Übersicht. Die Zahlung wird nur simuliert, es werden keine Kartendaten erfasst.
   Für echte Zahlungen später einen Anbieter anbinden (z.B. Payrexx, Stripe oder Shopify Payments mit TWINT). */
const DELIVERY = [
  ["eco","PostPac Economy","Kürzen und Lieferung in 3–4 Arbeitstagen",0],
  ["prio","PostPac Priority","Kürzen und Lieferung in 2–3 Arbeitstagen",5],
  ["pick","Abholen in Winterthur","Beim Schneider, ab 2 Arbeitstagen, gratis",0]];
const PAY = [["twint","TWINT","Bezahlen in der TWINT-App"],["card","Kredit- oder Debitkarte","Visa, Mastercard, American Express"],["pf","PostFinance","PostFinance Card oder E-Finance"],["inv","Rechnung","Zahlbar innert 30 Tagen"]];
const CO_STEPS = ["Adresse","Lieferung","Zahlung","Übersicht"];
const A = () => S.addr || (S.addr = {first: S.user?.name || "", last: "", street: "", zip: "", city: "", mail: S.user?.email || "", phone: ""});
function coNext(){
  if (S.co === 1){
    const a = A(), g = id => document.getElementById(id).value.trim();
    Object.assign(a, {first: g("aFirst"), last: g("aLast"), street: g("aStreet"), zip: g("aZip"), city: g("aCity"), mail: g("aMail"), phone: g("aPhone")});
    const err = addrErr(a);
    if (err){ S.coErr = err; keep(()=>0); return; }
  }
  if (S.co === 3 && !S.pay){ S.coErr = "Bitte eine Zahlungsart wählen."; keep(()=>0); return; }
  S.coErr = ""; S.co++; render(); document.querySelector("main").scrollTop = 0;
}
function coBack(){ S.coErr = ""; if (S.co > 1){ S.co--; render(); } else go("cart"); }
function radio(list, key){ return list.map(x => `<button type="button" class="rad ${S[key]===x[0]?"on":""}" onclick="S.${key}='${x[0]}';S.coErr='';keep(()=>0)" role="radio" aria-checked="${S[key]===x[0]}"><i></i><span><b>${x[1]}</b><small>${x[2]}</small></span>${key==="dlv" ? `<em>${x[0]==="pick" ? "Gratis" : (()=>{ const t0 = totals(); const base = t0.sub - t0.disc >= FREE_FROM ? 0 : SHIP; return base + x[3] ? fmt(base + x[3]) : "Gratis"; })()}</em>` : ""}</button>`).join(""); }
function checkout(){
  if (!S.cart.length && S.co !== 5) return `<button class="back" onclick="go('shop')">‹ Shop</button><main><h1>Kasse</h1><p class="sub">Dein Warenkorb ist leer.</p><button class="cta" onclick="go('shop')">Modelle ansehen</button></main>`;
  if (S.co === 5) return payScreen();
  const a = A(), t = totals(), dl = pick(DELIVERY, S.dlv || "eco"), pay = PAY.find(x => x[0] === S.pay);
  const f = (id, label, val, attrs) => `<label class="fld">${label}<input id="${id}" value="${(val||"").replace(/"/g,"&quot;")}" ${attrs||""}></label>`;
  let body = "";
  if (S.co === 1) body = `<div class="box"><h3>Lieferadresse</h3><div class="edgrid co">
      ${f("aFirst","Vorname",a.first,'autocomplete="given-name"')}${f("aLast","Nachname",a.last,'autocomplete="family-name"')}
      <div class="span2">${f("aStreet","Strasse und Nr.",a.street,'autocomplete="address-line1"')}</div>
      ${f("aZip","PLZ",a.zip,'inputmode="numeric" maxlength="4" autocomplete="postal-code"')}${f("aCity","Ort",a.city,'autocomplete="address-level2"')}
      <div class="span2">${f("aMail","E-Mail für die Bestätigung",a.mail,'type="email" autocomplete="email"')}</div>
      <div class="span2">${f("aPhone","Telefon (optional, für die Post)",a.phone,'type="tel" autocomplete="tel"')}</div></div>
      <p class="sub" style="margin:0;font-size:12.5px">Wir liefern im Moment nur in die Schweiz.</p></div>`;
  if (S.co === 2) body = `<div class="box"><h3>Lieferung</h3><div class="rads">${radio(DELIVERY,"dlv")}</div>
      <p class="sub" style="margin:10px 0 0;font-size:12.5px">Jede Hose wird nach deiner Bestellung in Winterthur auf deine Länge gekürzt. Das braucht etwa einen Arbeitstag.</p></div>`;
  if (S.co === 3) body = `<div class="box"><h3>Zahlungsart</h3><div class="rads">${radio(PAY,"pay")}</div>
      <p class="demo">Demo: Es wird nichts belastet und keine Kartendaten werden erfasst.</p></div>`;
  if (S.co === 4) body = `<div class="box"><div class="row"><h3>Deine Hosen</h3><button class="linkbtn" onclick="go('cart')">Ändern</button></div>
      ${S.cart.map(c=>`<div class="kv"><span>${(c.qty||1)>1?c.qty+" × ":""}${M[c.i].n} · Gr. ${c.sz} · ${c.len} cm</span><b>${fmt(PRICE*(c.qty||1))}</b></div>`).join("")}</div>
    <div class="box"><div class="row"><h3>Lieferung</h3><button class="linkbtn" onclick="S.co=1;render()">Ändern</button></div>
      <p class="sub" style="margin:0;font-size:13.5px;color:var(--ink)">${a.first} ${a.last}<br>${a.street}<br>${a.zip} ${a.city}<br>${a.mail}</p>
      <div class="kv" style="margin-top:6px"><span>${dl[1]}</span><b>${dl[2].split(",")[0].replace("Kürzen und Lieferung in ","")}</b></div></div>
    <div class="box"><div class="row"><h3>Zahlung</h3><button class="linkbtn" onclick="S.co=3;render()">Ändern</button></div><p class="sub" style="margin:0;color:var(--ink)">${pay ? pay[1] : "–"}</p></div>
    <div class="box sum">
      <div class="kv"><span>Zwischensumme</span><b>${fmt(t.sub)}</b></div>
      ${t.disc ? `<div class="kv"><span>Rabatt ${S.code}</span><b>− ${fmt(t.disc)}</b></div>` : ""}
      <div class="kv"><span>Versand (${dl[1]})</span><b>${t.ship ? fmt(t.ship) : "Gratis"}</b></div>
      <div class="kv tot"><span>Gesamt</span><b>${fmt(t.total)}</b></div>
      <p class="sub" style="margin:4px 0 0;font-size:13px">inkl. ${fmt(t.vat)} MWST (8,1 %)</p></div>
    <label class="agb"><input type="checkbox" id="agb" ${S.agb?"checked":""} onchange="S.agb=this.checked;if(S.coErr){S.coErr='';keep(()=>0)}"> <span>Ich habe die <button type="button" class="linkbtn inl" onclick="openDoc('agb')">AGB</button> und die <button type="button" class="linkbtn inl" onclick="openDoc('dse')">Datenschutzerklärung</button> gelesen. Gekürzte Hosen sind auf meine Länge angefertigt, es gilt die Passform-Garantie.</span></label>`;
  return `<button class="back" onclick="coBack()">‹ ${S.co===1?"Warenkorb":"Zurück"}</button><main><h1>Kasse</h1>
    <ol class="costeps">${CO_STEPS.map((x,k)=>`<li class="${k+1<S.co?"done":""} ${k+1===S.co?"now":""}"><span>${k+1<S.co?"✓":k+1}</span>${x}</li>`).join("")}</ol>
    ${body}
    ${S.coErr ? `<p class="errmsg" role="alert" style="margin:0 0 10px">${S.coErr}</p>` : ""}
    ${S.co < 4 ? `<button class="cta" onclick="coNext()">Weiter zu ${CO_STEPS[S.co]}</button>`
      : `<button class="cta" onclick="if(!S.agb){S.coErr='Bitte AGB und Datenschutzerklärung bestätigen.';keep(()=>0)}else{S.co=5;render();setTimeout(payDone,1800)}">Zahlungspflichtig bestellen · ${fmt(t.total)}</button>
         <p class="demo" style="text-align:center">Demo: Es wird nichts belastet.</p>`}
  </main>`;
}
function payScreen(){ const pay = PAY.find(x => x[0] === S.pay) || PAY[0];
  return `<main class="paying"><div class="spin" aria-hidden="true"></div><h1 style="text-align:center">${pay[0]==="twint" ? "TWINT wird geöffnet …" : pay[0]==="inv" ? "Bestellung wird erfasst …" : "Zahlung wird bestätigt …"}</h1>
    <p class="sub" style="text-align:center">Demo, es wird nichts belastet.</p></main>`;
}
function payDone(){ if (S.v !== "checkout" || S.co !== 5) return; const nr = order(); S.co = 1; S.agb = false; S.lastOrder = nr; go("done"); }
/* ---------- Bestätigung, E-Mail, Sendungsverfolgung, Versandinfos ----------
   Liefertermin: Arbeitstage ab Bestelltag (Mo–Fr, ohne Feiertage). Der Versandstatus wird in der Demo per Knopf weitergeschaltet. */
const DLV_DAYS = {eco: [3, 4], prio: [2, 3], pick: [2, 2]};
function addWorkdays(t, n){ const d = new Date(t); while (n > 0){ d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; }
const dShort = d => d.toLocaleDateString(LOC(), {weekday: "short", day: "2-digit", month: "2-digit"});
function eta(o){ const [a, b] = DLV_DAYS[o.dlv || "eco"], t = o.ts || Date.now(), d1 = addWorkdays(t, a), d2 = addWorkdays(t, b);
  return a === b ? `ab ${dShort(d1)}` : `${dShort(d1)} bis ${dShort(d2)}`; }
const stepsOf = o => (o.dlv === "pick") ? ["Bestellt", "Wird in Winterthur gekürzt", "Bereit zur Abholung", "Abgeholt"] : ["Bestellt", "Wird in Winterthur gekürzt", "Unterwegs mit der Post", "Zugestellt"];
const tFmt = t => new Date(t).toLocaleString(LOC(), {weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"});
const orderOf = nr => S.orders.find(x => x.nr === nr) || S.orders[0];
function itemsList(o){ return o.items.map(c => `<div class="kv"><span>${(c.qty||1)>1?c.qty+" × ":""}${M[c.i].n}<small class="dim">Grösse ${c.sz} · gekürzt auf ${c.len} cm · ${pick(SHOES,c.shoe||"sneaker")[1]}, ${lc(pick(STYLES,c.style||"above")[1])}</small></span><b>${fmt(PRICE*(c.qty||1))}</b></div>`).join(""); }
function sumList(o){ const t = o.totals || {}; return `<div class="kv"><span>Zwischensumme</span><b>${fmt(t.sub||0)}</b></div>${t.disc?`<div class="kv"><span>Rabatt ${o.code}</span><b>− ${fmt(t.disc)}</b></div>`:""}<div class="kv"><span>Versand</span><b>${t.ship?fmt(t.ship):"Gratis"}</b></div><div class="kv tot"><span>Gesamt</span><b>${fmt(t.total||0)}</b></div><p class="sub" style="margin:4px 0 0;font-size:13px">inkl. ${fmt(t.vat||0)} MWST (8,1 %)</p>`; }
function done(){ const o = orderOf(S.lastOrder);
  if (!o) return `<main><h1>Danke</h1><button class="cta" onclick="go('shop')">Zum Shop</button></main>`;
  const a = o.addr || {}, dl = pick(DELIVERY, o.dlv || "eco"), pay = PAY.find(x => x[0] === o.pay);
  return hd()+`<main><div class="okbig" aria-hidden="true">✓</div><h1 style="text-align:center">Danke, ${a.first || ""}!</h1>
    <p class="sub" style="text-align:center">Bestellung CF-${o.nr} ist eingegangen. Die Bestätigung ist an ${a.mail || "deine E-Mail"} unterwegs.</p>
    <div class="box etabox"><span class="lbl">${o.dlv === "pick" ? "Abholbereit" : "Voraussichtliche Lieferung"}</span><b>${eta(o)}</b><small>${dl[1]} · ${o.dlv === "pick" ? "beim Schneider in Winterthur" : `an ${a.street}, ${a.zip} ${a.city}`}</small></div>
    <div class="box"><h3>So geht es weiter</h3><ol class="next"><li><b>Heute</b> Wir prüfen deine Masse und geben die Hose zum Kürzen frei.</li><li><b>Nächster Arbeitstag</b> Unser Schneider in Winterthur kürzt und säumt deine Hose.</li><li><b>${o.dlv === "pick" ? "Danach" : "Danach"}</b> ${o.dlv === "pick" ? "Du bekommst eine E-Mail, sobald du sie abholen kannst." : "Die Post bringt sie dir. Die Sendungsnummer bekommst du per E-Mail."}</li></ol></div>
    <div class="box"><h3>Deine Hosen</h3>${itemsList(o)}</div>
    <div class="box"><h3>Lieferung und Zahlung</h3><p class="sub" style="margin:0 0 6px;color:var(--ink);font-size:13.5px">${a.first} ${a.last}<br>${a.street}<br>${a.zip} ${a.city}</p>
      <div class="kv"><span>Lieferart</span><b>${dl[1]}</b></div><div class="kv"><span>Zahlung</span><b>${pay ? pay[1] : "–"}</b></div>${sumList(o)}</div>
    <button class="cta" onclick="S.trkNr=${o.nr};go('track')" style="margin-bottom:10px">Bestellung verfolgen</button>
    <div class="row" style="gap:8px;margin-bottom:10px"><button class="ghost" onclick="S.mailNr=${o.nr};go('mail')">E-Mail ansehen</button><button class="ghost" onclick="go('ship')">Versand und Rückgabe</button></div>
    <button class="linkbtn" style="width:100%;margin-bottom:12px" onclick="go('shop')">Weiter einkaufen</button></main>`;
}
function mail(){ const o = orderOf(S.mailNr); if (!o) return `<main><h1>Keine Bestellung</h1></main>`;
  const a = o.addr || {}, dl = pick(DELIVERY, o.dlv || "eco");
  return `<button class="back" onclick="go(S.lastOrder===o.nr?'done':'track')">‹ Zurück</button><main><h1>E-Mail-Vorschau</h1>
    <p class="sub">So sieht die Bestätigung aus, die ${a.mail || "die Kundin"} bekommt. Echter Versand braucht später einen Mail-Dienst.</p>
    <article class="mailbox">
      <div class="mhead"><div><span>Von</span> Cutforia</div><div><span>An</span> ${a.mail || ""}</div><div><span>Betreff</span> <b>Deine Bestellung CF-${o.nr} ist eingegangen</b></div></div>
      <div class="mbody">
        <div class="logo" style="font-size:20px;letter-spacing:2px;gap:5px"><img src="${LOGO}" alt=""><span style="color:var(--ink);font-weight:700">CUT</span><span>FORIA</span></div>
        <p>Hallo ${a.first || ""}</p>
        <p>Danke für deine Bestellung. Wir kürzen deine Hose jetzt genau auf deine Länge.</p>
        <div class="mcard">${itemsList(o)}${sumList(o)}</div>
        <p><b>${o.dlv === "pick" ? "Abholbereit" : "Voraussichtliche Lieferung"}:</b> ${eta(o)}<br>${dl[1]}${o.dlv === "pick" ? ", beim Schneider in Winterthur" : `, an ${a.first} ${a.last}, ${a.street}, ${a.zip} ${a.city}`}</p>
        <p>${o.dlv === "pick" ? "Sobald die Hose bereit ist, schicken wir dir eine E-Mail mit der Abholadresse." : "Sobald die Hose bei der Post ist, schicken wir dir die Sendungsnummer."}</p>
        <p class="mnote">Tipp: Baumwolle und Leinen werden nach den ersten Wäschen 1–2 cm kürzer. Diese Zugabe haben wir schon eingerechnet. Bitte nicht in den Trockner.</p>
        <p class="mnote">Passform-Garantie: ${GUAR.short} Du hast dafür ${GUAR.days} Tage Zeit, die Rücksendung ist gratis.</p>
        <p>Herzliche Grüsse<br>Dein Cutforia-Team</p>
      </div></article></main>`;
}
function advance(nr){ keep(() => { const o = orderOf(nr); if (o.st < 3){ o.st++; o.ev = [...(o.ev || [o.ts || Date.now()]), Date.now()]; } }); }
function track(){ const o = orderOf(S.trkNr); if (!o) return hd()+`<main><h1>Keine Bestellung</h1></main>`;
  const st = stepsOf(o), cur = o.st || 0, ev = o.ev || [o.ts || Date.now()];
  return `<button class="back" onclick="go('profile')">‹ Profil</button><main><h1>Bestellung CF-${o.nr}</h1><p class="sub">${o.date} · ${fmt(o.totals?.total || 0)}</p>
    <div class="box etabox"><span class="lbl">${cur >= 3 ? (o.dlv==="pick"?"Abgeholt":"Zugestellt") : o.dlv === "pick" ? "Abholbereit" : "Voraussichtliche Lieferung"}</span><b>${cur >= 3 ? tFmt(ev[3]) : eta(o)}</b>
      ${o.trk ? `<small>Sendungsnummer Post: <span class="mono">${o.trk}</span></small>` : `<small>Abholung beim Schneider in Winterthur</small>`}</div>
    <div class="box"><h3>Status</h3><ol class="tl">${st.map((t,k)=>`<li class="${k<=cur?"done":""} ${k===cur?"now":""}"><b>${t}</b>${ev[k]?`<small>${tFmt(ev[k])}</small>`:k===cur+1?`<small>als Nächstes</small>`:""}</li>`).join("")}</ol>
      ${cur < 3 ? `<button class="ghost" onclick="advance(${o.nr})">Demo: Status weiterschalten</button>` : ""}
      ${o.trk ? `<p class="sub" style="margin:10px 0 0;font-size:12.5px">Mit einer echten Sendungsnummer führt dieser Bereich später direkt zur Sendungsverfolgung der Post.</p>` : ""}</div>
    ${cur >= 3 ? reviewInvite(o) : ""}
    <div class="box"><h3>Deine Hosen</h3>${itemsList(o)}</div>
    <div class="row" style="gap:8px;margin-bottom:12px"><button class="ghost" onclick="S.mailNr=${o.nr};go('mail')">Bestätigung ansehen</button><button class="ghost" onclick="go('ship')">Versand und Rückgabe</button></div></main>`;
}
function ship(){
  return `<button class="back" onclick="go(S.shipFrom||'profile')">‹ Zurück</button><main><h1>Versand und Rückgabe</h1>
    <p class="sub">Jede Hose wird nach deiner Bestellung in Winterthur auf deine Länge gekürzt und dann verschickt. Wir liefern im Moment nur in die Schweiz.</p>
    <div class="box"><h3>Lieferzeiten und Kosten</h3>
      <table class="sz"><thead><tr><th>Lieferart</th><th>Dauer</th><th>Kosten</th></tr></thead><tbody>
        <tr><td>PostPac Economy</td><td>3–4 Arbeitstage</td><td>${fmt(SHIP)}</td></tr>
        <tr><td>PostPac Priority</td><td>2–3 Arbeitstage</td><td>${fmt(SHIP+5)}</td></tr>
        <tr><td>Abholen in Winterthur</td><td>ab 2 Arbeitstagen</td><td>Gratis</td></tr></tbody></table>
      <p class="sub" style="margin:8px 0 0;font-size:12.5px">Ab ${fmt(FREE_FROM)} ist der Economy-Versand gratis, Priority kostet dann CHF 5.00. Die Dauer zählt ab Bestellung und enthält das Kürzen (etwa ein Arbeitstag).</p></div>
    <div class="box"><h3>So läuft es ab</h3><ol class="next"><li><b>Bestellung</b> Du wählst Modell, Grösse und Länge.</li><li><b>Kürzen</b> Unser Schneider in Winterthur kürzt und säumt die Hose.</li><li><b>Versand</b> Die Post bringt sie dir, die Sendungsnummer kommt per E-Mail.</li></ol></div>
    <div class="box"><h3>Passform-Garantie und Rückgabe</h3>${guarBox(true)}<p class="sub" style="margin:8px 0 0;font-size:13px">So gehts: Melde dich unter <button class="linkbtn inl" onclick="openHelp()">Hilfe und Kontakt</button>, wir schicken dir ein Rücksende-Etikett per E-Mail. Hose einpacken und zur Post bringen.</p></div>
    <p class="demo" style="margin-bottom:14px">Entwurf für den Prototyp. Fristen und Bedingungen bitte vor dem Start mit euren AGB abgleichen.</p></main>`;
}


/* ---------- Passform-Garantie (eine Quelle für alle Texte) ----------
   Gilt für Länge und Grösse, 30 Tage, auch bei eigenen Messfehlern. Bitte mit den AGB abstimmen, die AGB lesen diese Werte. */
const GUAR = {days: 30, short: "Passt Länge oder Grösse nicht, bekommst du eine neue Hose oder dein Geld zurück. Auch wenn du dich beim Messen vertan hast.",
  points: [["Gilt für", "Länge und Grösse"], ["Frist", "30 Tage ab Lieferung"], ["Du wählst", "Neue Hose oder Geld zurück"], ["Auch bei", "eigenen Messfehlern"], ["Zustand", "Ungewaschen, nur anprobiert, mit Etikett"], ["Rücksendung", "Gratis mit Rücksende-Etikett"]]};
function guarBox(full){
  return `<div class="guar"><b>Passform-Garantie · ${GUAR.days} Tage</b>${GUAR.short}${full ? `<div class="gpts">${GUAR.points.map(([k,v])=>`<div class="kv"><span>${k}</span><b>${v}</b></div>`).join("")}</div>
    <p class="sub" style="margin:8px 0 0;font-size:13px">Zurückgeschickte Hosen werfen wir nicht weg. Eine zu lange Hose kürzen wir für eine kleinere Kundin und verkaufen sie weiter.</p>` : ` <button class="linkbtn inl" onclick="S.shipFrom=S.v;go('ship')">Bedingungen</button>`}</div>`;
}

/* ---------- Rechtliches (Entwürfe) ----------
   Datenschutzerklärung nach revDSG, AGB und Impressum nach UWG Art. 3 Abs. 1 lit. s. Alles ENTWÜRFE: vor dem Start juristisch prüfen lassen.
   Platzhalter in [eckigen Klammern] mit euren Angaben ersetzen (Firma, Adresse, E-Mail, Telefon, UID). */
const CO = {firm: "[Firmenname, z.B. Cutforia GmbH]", street: "[Strasse Nr.]", city: "[PLZ] Winterthur", mail: "[E-Mail]", phone: "[Schweizer Telefonnummer]", uid: "[UID CHE-xxx.xxx.xxx]", people: "[Namen der Gründerinnen]"};
const DOCS = {
  dse: ["Datenschutzerklärung", () => `
    <p>Uns ist wichtig, dass du weisst, was mit deinen Daten passiert. Diese Erklärung gilt für die Cutforia-App und den Online-Shop.</p>
    <h4>1. Verantwortlich</h4><p>${CO.firm}, ${CO.street}, ${CO.city}, Schweiz. E-Mail: ${CO.mail}. Bei Fragen zum Datenschutz kannst du uns jederzeit schreiben.</p>
    <h4>2. Welche Daten wir bearbeiten</h4><ul>
      <li><b>Körpermasse:</b> Körpergrösse, Innenbeinlänge, Ober- und Unterschenkel, Taille, Hüfte, Grösse sowie Schuhe und Wunschlänge.</li>
      <li><b>Kamerabild beim Längen-Scan:</b> Das Bild wird nur auf deinem Gerät ausgewertet. Es wird weder hochgeladen noch gespeichert. Gespeichert werden nur die berechneten Masse.</li>
      <li><b>Bestelldaten:</b> Name, Lieferadresse, E-Mail, optional Telefon, bestellte Hosen, Zahlungsart und Zahlungsstatus. Kartendaten erhalten wir nicht, sie gehen direkt an den Zahlungsanbieter.</li>
      <li><b>Konto und Favoriten:</b> Vorname, E-Mail, gemerkte Modelle, Warenkorb.</li></ul>
    <h4>3. Wofür</h4><p>Um deine Hose auf die richtige Länge zu kürzen, deine Bestellung abzuwickeln und zu liefern, dich über den Status zu informieren und die Passform-Garantie zu erfüllen. Wir verkaufen deine Daten nicht und nutzen deine Masse nicht für Werbung.</p>
    <h4>4. Wer die Daten erhält</h4><ul>
      <li>Unser Schneider in Winterthur: Modell, Grösse und Länge, damit er die Hose kürzen kann.</li>
      <li>Die Schweizerische Post: Name, Adresse und Telefon für den Versand.</li>
      <li>Unser Zahlungsanbieter [Name]: Angaben zur Zahlung.</li>
      <li>Unser E-Mail-Dienst [Name]: für Bestellbestätigung und Versandinfos.</li></ul>
    <h4>5. Daten im Ausland</h4><p>Die App lädt Schriften von Google Fonts und für den Längen-Scan ein Erkennungsprogramm von jsDelivr. Dabei wird technisch deine IP-Adresse an diese Anbieter übermittelt, auch in die USA. [Bei Bedarf: Schriften und Programm selbst hosten, dann entfällt das.] Werden weitere Daten ins Ausland übermittelt, geben wir das Land und die Garantien hier an.</p>
    <h4>6. Wo und wie lange</h4><p>In der App bleiben deine Angaben auf deinem Gerät, bis du sie im Profil unter «Alle meine Daten löschen» entfernst. Bestell- und Buchungsdaten bewahren wir 10 Jahre auf, weil das Gesetz es verlangt. Deine Masse löschen wir spätestens [24 Monate] nach deiner letzten Bestellung.</p>
    <h4>7. Deine Rechte</h4><p>Du kannst jederzeit Auskunft über deine Daten verlangen, sie berichtigen, löschen oder herausgeben lassen und der Bearbeitung widersprechen. Schreib dafür an ${CO.mail}. Du kannst dich auch an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden.</p>
    <h4>8. Sicherheit</h4><p>Wir schützen deine Daten mit angemessenen technischen und organisatorischen Massnahmen. Die Verbindung zum Shop ist verschlüsselt (https).</p>
    <p class="dim">Stand: [Datum]</p>`],
  agb: ["Allgemeine Geschäftsbedingungen", () => `
    <h4>1. Geltung</h4><p>Diese AGB gelten für alle Bestellungen über die Cutforia-App und den Online-Shop von ${CO.firm} («Cutforia»). Wir liefern nur in die Schweiz.</p>
    <h4>2. Vertrag</h4><p>Mit «Zahlungspflichtig bestellen» gibst du ein verbindliches Angebot ab. Der Vertrag kommt mit unserer Bestellbestätigung per E-Mail zustande.</p>
    <h4>3. Anfertigung auf deine Länge</h4><p>Jede Hose wird nach deinen Angaben gekürzt. Du bist für korrekte Angaben verantwortlich (Körpergrösse, Messung, Schuhe und Wunschlänge). Der Längen-Scan schätzt die Beinlänge aus erkannten Gelenkpunkten und kann um etwa 2 cm abweichen. Baumwolle und Leinen können nach dem Waschen 1–2 cm einlaufen, dafür geben wir eine Zugabe dazu.</p>
    <h4>4. Preise</h4><p>Alle Preise in Schweizer Franken inkl. 8,1 % MWST. Versandkosten werden vor der Bestellung angezeigt (Economy CHF 7.90, ab CHF 100 gratis).</p>
    <h4>5. Zahlung</h4><p>TWINT, Kredit- oder Debitkarte, PostFinance oder Rechnung (zahlbar innert 30 Tagen). Bei Zahlungsverzug können wir eine Mahngebühr von [CHF xx] verlangen.</p>
    <h4>6. Lieferung</h4><p>Die angegebenen Lieferzeiten sind Richtwerte. Verzögert sich eine Lieferung deutlich, informieren wir dich per E-Mail.</p>
    <h4>7. Passform-Garantie und Rückgabe</h4><p>Weil jede Hose auf deine Länge angefertigt wird, gibt es kein allgemeines Rückgaberecht für Hosen, die passen. Passt die Länge oder die Grösse nicht, bekommst du innert ${GUAR.days} Tagen ab Lieferung nach deiner Wahl eine neue Hose in passender Länge und Grösse oder den vollen Kaufpreis zurück. Das gilt auch, wenn du dich beim Messen oder bei der Eingabe vertan hast. Die Hose muss ungewaschen, nur anprobiert und mit Etikett zurückkommen. Die Rücksendung ist für dich gratis.</p>
    <h4>8. Mängel</h4><p>Hat die Hose einen Mangel (z.B. Naht offen, Stofffehler), melde ihn bitte sofort nach Entdeckung. Wir reparieren, ersetzen oder erstatten den Preis. Es gilt die gesetzliche Gewährleistung von 2 Jahren.</p>
    <h4>9. Haftung</h4><p>Wir haften für Schäden, die wir absichtlich oder grobfahrlässig verursachen. Die Haftung für leichte Fahrlässigkeit ist ausgeschlossen, soweit gesetzlich erlaubt.</p>
    <h4>10. Datenschutz</h4><p>Wie wir deine Daten bearbeiten, steht in der Datenschutzerklärung.</p>
    <h4>11. Recht und Gerichtsstand</h4><p>Es gilt Schweizer Recht. Gerichtsstand ist Winterthur. Als Konsumentin kannst du auch an deinem Wohnsitz klagen.</p>
    <p class="dim">Stand: [Datum]</p>`],
  imp: ["Impressum", () => `
    <div class="kv"><span>Firma</span><b>${CO.firm}</b></div><div class="kv"><span>Adresse</span><b>${CO.street}, ${CO.city}</b></div>
    <div class="kv"><span>E-Mail</span><b>${CO.mail}</b></div><div class="kv"><span>Telefon</span><b>${CO.phone}</b></div>
    <div class="kv"><span>Vertreten durch</span><b>${CO.people}</b></div><div class="kv"><span>UID</span><b>${CO.uid}</b></div>
    <p>Die Angaben müssen gemäss UWG klar und vollständig sein: Name wie im Handelsregister, Postadresse mit Strasse (kein Postfach) und E-Mail. Eine Schweizer Telefonnummer empfiehlt der Handelsverband.</p>
    <p class="dim">Diese App ist ein Prototyp aus dem MBA Entrepreneurship &amp; Innovation an der ZHAW. Bilder der Hosen sind Visualisierungen.</p>`]
};
function legal(){ const d = DOCS[S.doc] || DOCS.dse;
  return `<button class="back" onclick="go(S.legalFrom||'profile')">‹ Zurück</button><main><h1>${d[0]}</h1>
    <p class="draft">Entwurf für den Prototyp, vor dem Start juristisch prüfen lassen. Angaben in [Klammern] ergänzen.</p>${EN() ? `<p class="draft">Die englische Fassung dient der Information. Massgebend ist die deutsche Fassung.</p>` : ""}
    <div class="box legaltxt">${d[1]()}</div>
    <div class="legalnav">${Object.entries(DOCS).filter(([k])=>k!==S.doc).map(([k,v])=>`<button class="linkbtn" onclick="openDoc('${k}')">${v[0]}</button>`).join("")}</div></main>`;
}
function openDoc(k){ if (S.v !== "legal"){ S.legalFrom = S.v; if (S.v === "scan") scStop(); } S.doc = k; S.v = "legal"; render(); const m = document.querySelector("main"); if (m) m.scrollTop = 0; }
const legalLinks = () => `<p class="legalfoot"><button class="linkbtn" onclick="openDoc('agb')">AGB</button> · <button class="linkbtn" onclick="openDoc('dse')">Datenschutz</button> · <button class="linkbtn" onclick="openDoc('imp')">Impressum</button></p>`;

/* Einwilligung vor dem ersten Scan */
function consentCard(){
  return `<div class="scan sc2"><button class="back" style="position:absolute;left:0;top:6px;color:#F6EDE6" onclick="go(S.from||'shop')">‹ Abbrechen</button>
    <h2>Bevor du scannst</h2><p>Kurz, was mit deinem Bild und deinen Massen passiert.</p>
    <ul class="consent">
      <li><b>Dein Bild bleibt auf deinem Gerät.</b> Die Erkennung läuft direkt im Browser. Das Kamerabild wird weder hochgeladen noch gespeichert.</li>
      <li><b>Wir speichern nur die Masse.</b> Beinlänge, Körpergrösse und die daraus berechnete Länge, und zwar auf diesem Gerät.</li>
      <li><b>Nur fürs Kürzen.</b> Bei einer Bestellung erhält unser Schneider Modell, Grösse und Länge. Keine Werbung, kein Verkauf deiner Daten.</li>
      <li><b>Jederzeit löschbar.</b> Im Profil unter «Alle meine Daten löschen».</li></ul>
    <label class="cchk"><input type="checkbox" id="cOk" onchange="document.getElementById('cGo').disabled=!this.checked"> <span>Ich akzeptiere die <button type="button" class="linkbtn inl light" onclick="openDoc('agb')">AGB</button> und bin einverstanden, dass meine Körpermasse wie in der <button type="button" class="linkbtn inl light" onclick="openDoc('dse')">Datenschutzerklärung</button> beschrieben bearbeitet werden.</span></label>
    <button class="cta rose" id="cGo" disabled onclick="S.consent=new Date().toLocaleDateString('de-CH');S.consentNow=true;render()">Weiter zum Scan</button>
    <div class="row" style="gap:8px;margin-top:8px;width:100%"><button class="scbtn" style="flex:1" onclick="openDoc('agb')">AGB lesen</button><button class="scbtn" style="flex:1" onclick="openDoc('dse')">Datenschutz lesen</button></div></div>`;
}


function addrErr(a){ return !a.first || !a.last ? "Bitte Vor- und Nachnamen angeben." : !/\d/.test(a.street) ? "Bitte Strasse mit Hausnummer angeben." : !/^[1-9]\d{3}$/.test(a.zip) ? "Bitte eine Schweizer PLZ mit 4 Ziffern angeben." : !a.city ? "Bitte den Ort angeben." : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a.mail) ? "Bitte eine gültige E-Mail angeben, dorthin schicken wir die Bestätigung." : ""; }
const addrFields = a => { const f = (id, label, val, attrs) => `<label class="fld">${label}<input id="${id}" value="${(val||"").replace(/"/g,"&quot;")}" ${attrs||""}></label>`;
  return `<div class="edgrid co">${f("aFirst","Vorname",a.first,'autocomplete="given-name"')}${f("aLast","Nachname",a.last,'autocomplete="family-name"')}
    <div class="span2">${f("aStreet","Strasse und Nr.",a.street,'autocomplete="address-line1"')}</div>
    ${f("aZip","PLZ",a.zip,'inputmode="numeric" maxlength="4" autocomplete="postal-code"')}${f("aCity","Ort",a.city,'autocomplete="address-level2"')}
    <div class="span2">${f("aMail","E-Mail",a.mail,'type="email" autocomplete="email"')}</div>
    <div class="span2">${f("aPhone","Telefon (optional, für die Post)",a.phone,'type="tel" autocomplete="tel"')}</div></div>`; };

/* ---------- Adressen ---------- */
function addr(){ const a = A(), has = a.street && a.zip;
  if (S.addrEdit || !has) return `<button class="back" onclick="S.addrEdit=false;S.addrErr='';go('profile')">‹ Profil</button><main><h1>Lieferadresse</h1>
    <form class="box" onsubmit="event.preventDefault();saveAddr()">${addrFields(a)}
      ${S.addrErr ? `<p class="errmsg" role="alert" style="margin:0 0 10px">${S.addrErr}</p>` : ""}
      <p class="sub" style="font-size:12.5px">Wir liefern im Moment nur in die Schweiz. Die Adresse wird im Checkout automatisch eingesetzt.</p>
      <div class="row" style="gap:8px">${has ? `<button type="button" class="ghost" onclick="S.addrEdit=false;S.addrErr='';keep(()=>0)">Abbrechen</button>` : ""}<button class="cta" type="submit">Speichern</button></div></form></main>`;
  return `<button class="back" onclick="go('profile')">‹ Profil</button><main><h1>Lieferadresse</h1>
    <div class="box"><div class="row"><h3>Standardadresse</h3><button class="linkbtn" onclick="S.addrEdit=true;keep(()=>0)">Bearbeiten</button></div>
      <p class="sub" style="margin:0;color:var(--ink);font-size:14px">${a.first} ${a.last}<br>${a.street}<br>${a.zip} ${a.city}<br>${a.mail}${a.phone?`<br>${a.phone}`:""}</p></div>
    <p class="sub" style="font-size:12.5px">Diese Adresse wird im Checkout automatisch eingesetzt. Sie ist nur auf diesem Gerät gespeichert.</p></main>`;
}
function saveAddr(){ const a = A(), g = id => document.getElementById(id).value.trim();
  const n = {first: g("aFirst"), last: g("aLast"), street: g("aStreet"), zip: g("aZip"), city: g("aCity"), mail: g("aMail"), phone: g("aPhone")};
  const e = addrErr(n); if (e){ Object.assign(a, n); S.addrErr = e; keep(()=>0); return; }
  Object.assign(a, n); S.addrErr = ""; S.addrEdit = false; keep(()=>0); toast("Adresse gespeichert"); }

/* ---------- Hilfe und Kontakt ---------- */
function openHelp(){ if (S.v !== "help") S.helpFrom = S.v; go("help"); }
function helpFaq(){ return [
  ["Wie finde ich meine Länge?", `Am einfachsten mit dem Längen-Scan: Handy auf Hüfthöhe hinstellen, 2–3 m zurücktreten, 3 Sekunden stillstehen. Oder du gibst die Innenbeinlänge einer Hose ein, die dir gut passt, in cm oder als L-Grösse.`],
  ["Wie genau ist der Längen-Scan?", `Der Scan erkennt deinen Umriss, misst vom Schritt bis zum Boden und rechnet mit deiner Körpergrösse als Massstab. Rechne mit einer Abweichung von etwa 2 cm. Mit einer zweiten Messung wird das Ergebnis stabiler, und du kannst es auf der Ergebnisseite in 0,5-cm-Schritten korrigieren.`],
  ["Was, wenn Länge oder Grösse nicht passen?", `${GUAR.short} Du hast ${GUAR.days} Tage Zeit, die Rücksendung ist gratis. Die Hose sollte ungewaschen und mit Etikett sein.`],
  ["Welche Längen sind möglich?", `Von ${LEN_MIN} bis ${LEN_MAX} cm Innenbeinlänge, auf den Zentimeter genau. Brauchst du mehr oder weniger, schreib uns. Wir suchen eine Lösung.`],
  ["Läuft die Hose beim Waschen ein?", `Baumwolle und Leinen werden nach den ersten Wäschen 1–2 cm kürzer. Diese Zugabe rechnen wir beim Kürzen automatisch ein. Bitte nicht in den Trockner.`],
  ["Wie lange dauert die Lieferung?", `Mit PostPac Economy 3–4 Arbeitstage, mit Priority 2–3 Arbeitstage. Darin ist das Kürzen schon enthalten. Ab ${fmt(FREE_FROM)} ist der Versand gratis.`],
  ["Kann ich die Hose abholen?", `Ja, gratis beim Schneider in Winterthur, ab 2 Arbeitstagen. Wir schicken dir eine E-Mail, sobald sie bereit ist.`],
  ["Kann ich meine Bestellung noch ändern?", `Schreib uns so schnell wie möglich. Ist die Hose noch nicht gekürzt, ändern wir Länge oder Grösse gerne.`],
  ["Was passiert mit meinen Daten?", `Das Kamerabild beim Scan bleibt auf deinem Gerät. Deine Masse nutzen wir nur zum Kürzen. Mehr in der <button class="linkbtn inl" onclick="openDoc('dse')">Datenschutzerklärung</button>.`]]; }
function copyText(t){ try { navigator.clipboard.writeText(t).then(()=>toast("Kopiert"), ()=>toast("Kopieren nicht möglich, bitte von Hand abschreiben")); } catch(e){ toast("Kopieren nicht möglich, bitte von Hand abschreiben"); } }
function help(){
  return `<button class="back" onclick="go(S.helpFrom||'profile')">‹ Zurück</button><main><h1>Hilfe und Kontakt</h1>
    <p class="sub">Die häufigsten Fragen. Findest du keine Antwort, schreib uns.</p>
    <div class="faq">${helpFaq().map(([q,a],k)=>`<details class="box fold"${S.faq===k?" open":""} ontoggle="if(this.open)S.faq=${k}"><summary><h3>${q}</h3></summary><div><p class="sub" style="margin:0;color:var(--ink);font-size:14px">${a}</p></div></details>`).join("")}</div>
    <div class="box"><h3>Kontakt</h3>
      <div class="kv"><span>E-Mail</span><b class="sel">${CO.mail}</b></div>
      <div class="kv"><span>Telefon</span><b class="sel">${CO.phone}</b></div>
      <div class="kv"><span>Antwort</span><b>[innert 1 Arbeitstag]</b></div>
      <div class="row" style="gap:8px;margin-top:10px"><a class="ghost" href="mailto:${CO.mail}?subject=Frage%20zu%20Cutforia">E-Mail schreiben</a><button class="ghost" onclick="copyText('${CO.mail}')">Adresse kopieren</button></div>
      <p class="sub" style="margin:8px 0 0;font-size:12.5px">Hast du schon bestellt? Nenne uns deine Bestellnummer (CF-…), dann geht es schneller.</p></div>
    <div class="box"><h3>Passt etwas nicht?</h3><p class="sub" style="margin:0 0 8px;font-size:13.5px;color:var(--ink)">Schreib uns mit Bestellnummer, was nicht passt: Länge (zu lang oder zu kurz, um wie viel?) oder Grösse (Bund zu eng oder zu weit?). Wir schicken dir ein Rücksende-Etikett und machen dir eine neue Hose oder erstatten den Preis.</p>
      <button class="linkbtn" onclick="S.shipFrom='help';go('ship')">Alle Bedingungen der Passform-Garantie ›</button></div></main>`;
}

/* ---------- Bestellung und Profil ---------- */
function order(){
  const today = new Date().toLocaleDateString("de-CH");
  const nr = 1041 + S.orders.length;
  const rnd = n => Array.from({length: n}, () => Math.floor(Math.random()*10)).join("");
  S.orders.unshift({nr, date: today, ts: Date.now(), items: S.cart.map(c => ({...c})), totals: totals(), code: S.code || "", addr: {...A()}, dlv: S.dlv || "eco", pay: S.pay,
    st: 0, ev: [Date.now()], trk: (S.dlv || "eco") === "pick" ? "" : `99.60.${rnd(6)}.${rnd(8)}`});
  S.cart = []; S.code = ""; S.cEdit = -1; S.undo = null; return nr;
}
const STEPS = ["Bestellt", "Wird in Winterthur gekürzt", "Unterwegs", "Geliefert"];
function soon(){ toast("Im Prototyp noch nicht verfügbar"); }
/* ---------- Speichern auf dem Gerät ----------
   Masse, Grösse, Favoriten, Warenkorb, Bestellungen und das Demo-Konto bleiben im Browser dieses Geräts (localStorage).
   Ein Konto über mehrere Geräte braucht später einen Shop-Server. */
const STORE_KEY = "cf_state_v1";
function persist(){
  try { localStorage.setItem(STORE_KEY, JSON.stringify({
    S: {grid: S.grid !== false, knownFrom: S.knownFrom || 0, seenSplash: !!S.seenSplash, seenSplashWeb: !!S.seenSplashWeb, sz: S.sz, shoe: S.shoe, style: S.style, code: S.code || "", consent: S.consent || "", privacyOk: !!S.privacyOk, privacyOkWeb: !!S.privacyOkWeb, addr: S.addr || null, dlv: S.dlv || "eco", pay: S.pay || "", waist: S.waist, hip: S.hip, fav: S.fav, cart: S.cart, orders: S.orders, user: S.user || null, bodyManual: S.bodyManual || 0, mv: 2,
      comm: S.comm || null, myRev: S.myRev || [], myPosts: S.myPosts || {}, myGroups: S.myGroups || [], votes: S.votes || {}, likes: S.likes || [], myQ: S.myQ || [], myAns: S.myAns || {}, helpful: S.helpful || []},
    SC: {res: SC.res, hist: SC.hist || [], histH: SC.histH, h: SC.h, log: SC.log || []}})); } catch(e){}
}
function restore(){
  try { const d = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); if (!d) return;
    Object.assign(S, d.S || {}); Object.assign(SC, d.SC || {});
    /* Gespeicherte Daten von früher (10 Modelle, Index in ALL_M) auf die sichtbaren Modelle umrechnen; nicht mehr gezeigte fallen weg */
    if (d.S && d.S.mv !== 2){ const nw = k => M.findIndex(m => m.n === ALL_M[k]?.n), mapIt = x => ({...x, i: nw(x.i)});
      S.fav = (S.fav || []).map(nw).filter(k => k >= 0);
      S.cart = (S.cart || []).map(mapIt).filter(x => x.i >= 0);
      S.orders = (S.orders || []).map(o => ({...o, items: (o.items || []).map(mapIt).filter(x => x.i >= 0)})).filter(o => o.items.length); }
    if (SC.res && !SC.res.seg){ SC.res = null; SC.hist = []; SC.log = (SC.log || []).filter(x => x.seg); }   /* Messungen der alten Methode verwerfen */
    if (bodyLen() != null) S.scanned = true; } catch(e){}
}
function wipe(){
  try { localStorage.removeItem(STORE_KEY); localStorage.removeItem("cf_calib2"); localStorage.removeItem("cf_calib"); } catch(e){}
  Object.assign(S, {consent:"", privacyOk:false, privacyOkWeb:false, sz:"38", shoe:"sneaker", style:"above", waist:"", hip:"", fav:[], cart:[], orders:[], user:null, bodyManual:0, scanned:false, manual:false, len:84, wipeAsk:false, editM:false,
    comm:null, myRev:[], myPosts:{}, myGroups:[], votes:{}, likes:[], myQ:[], myAns:{}, helpful:[]});
  Object.assign(SC, {res:null, hist:[], histH:null, h:"", log:[], calib:[]}); toast("Alle Daten auf diesem Gerät gelöscht");
}

/* ---------- Konto (Demo) ---------- */
function authBox(){
  if (S.user) return `<div class="box acct"><div class="avatar" aria-hidden="true">${(S.user.name||S.user.email)[0].toUpperCase()}</div><div class="grow"><b>Hallo ${S.user.name || ""}</b><p class="sub" style="margin:0;font-size:13px">${S.user.email}</p></div><button class="ghost" style="width:auto;padding:8px 14px;min-height:40px" onclick="S.user=null;keep(()=>0)">Abmelden</button></div>`;
  const reg = S.authMode !== "login";
  return `<form class="box auth" onsubmit="event.preventDefault();doAuth()">
    <div class="seg"><button type="button" class="${reg?"on":""}" onclick="S.authMode='reg';keep(()=>0)">Konto erstellen</button><button type="button" class="${reg?"":"on"}" onclick="S.authMode='login';keep(()=>0)">Anmelden</button></div>
    ${reg ? `<label class="fld">Vorname<input id="auName" autocomplete="given-name" required></label>` : ""}
    <label class="fld">E-Mail<input id="auMail" type="email" autocomplete="email" required></label>
    <label class="fld">Passwort<input id="auPw" type="password" autocomplete="${reg?"new-password":"current-password"}" minlength="6" required></label>
    <button class="cta" type="submit">${reg ? "Konto erstellen" : "Anmelden"}</button>
    <p class="sub" style="margin:0;font-size:13px">Demo: Es wird kein echtes Konto angelegt und kein Passwort gespeichert. Deine Angaben bleiben auf diesem Gerät.</p></form>`;
}
function doAuth(){ const mail = document.getElementById("auMail").value.trim(), nm = document.getElementById("auName")?.value.trim();
  S.user = {email: mail, name: nm || mail.split("@")[0]}; keep(()=>0); toast(S.authMode === "login" ? "Angemeldet" : "Konto erstellt"); }

/* ---------- Masse bearbeiten ---------- */
function saveMeasures(){
  const g = id => parseFloat(document.getElementById(id).value);
  const b = g("edBody"), h = g("edHeight"), w = g("edWaist"), hp = g("edHip");
  if (b && (b < 55 || b > 105)){ toast("Innenbeinlänge zwischen 55 und 105 cm eingeben"); return; }
  if (b > 0 && (bodyLen() == null || Math.abs(b - bodyLen()) >= .05)){ S.bodyManual = b; S.knownFrom = 0; }
  if (h >= 120 && h <= 220){ SC.h = String(h); if (SC.res) SC.res.height = h; }
  S.waist = w > 0 ? String(w) : ""; S.hip = hp > 0 ? String(hp) : "";
  S.sz = document.getElementById("edSize").value; S.editM = false; S.manual = false; autoLen(); keep(()=>0); toast("Masse gespeichert");
}
function measuresBox(){
  const r = SC.res, b = bodyLen(), src = S.bodyManual > 0 ? (S.knownFrom ? `aus Hosenlänge ${S.knownFrom} cm` : "von Hand") : r ? "aus Scan" : "";
  if (S.editM) return `<form class="box" onsubmit="event.preventDefault();saveMeasures()"><h3>Masse bearbeiten</h3>
    <div class="edgrid">
      <label class="fld">Körper-Innenbeinlänge (cm)<input id="edBody" type="number" inputmode="decimal" step=".5" min="55" max="105" value="${b!=null?Math.round(b*10)/10:""}" placeholder="z.B. 79"></label>
      <label class="fld">Körpergrösse (cm)<input id="edHeight" type="number" inputmode="decimal" step=".5" min="120" max="220" value="${SC.h || r?.height || ""}"></label>
      <label class="fld">Taille (cm)<input id="edWaist" type="number" inputmode="decimal" min="50" max="130" value="${S.waist}"></label>
      <label class="fld">Hüfte (cm)<input id="edHip" type="number" inputmode="decimal" min="70" max="150" value="${S.hip}"></label>
      <label class="fld">Grösse<select id="edSize">${SIZES.map(z=>`<option ${z[0]===S.sz?"selected":""}>${z[0]}</option>`).join("")}</select></label>
    </div>
    <p class="sub" style="font-size:12.5px">Innenbeinlänge barfuss vom Schritt bis zum Boden. Ein von Hand eingetragener Wert ersetzt den Scan, bis du neu scannst.</p>
    <div class="row" style="gap:8px"><button type="button" class="ghost" onclick="S.editM=false;keep(()=>0)">Abbrechen</button><button class="cta" type="submit">Speichern</button></div></form>`;
  const rs = recSize();
  return `<div class="box"><div class="row"><h3>Meine Masse</h3><button class="linkbtn" onclick="S.editM=true;keep(()=>0)">Bearbeiten</button></div>
    <div class="kv"><span>Körper-Innenbeinlänge</span><b>${b!=null ? cmTxt(b)+" · "+src : "noch nicht gemessen"}</b></div>
    <div class="kv"><span>Körpergrösse</span><b>${SC.h || r?.height ? (SC.h || r.height)+" cm" : "–"}</b></div>
    <div class="kv"><span>Taille / Hüfte</span><b>${S.waist||"–"} / ${S.hip||"–"} cm</b></div>
    <div class="kv"><span>Grösse</span><b>${S.sz}${rs && rs.size!==S.sz ? ` · empfohlen ${rs.size}` : ""}</b></div>
    <div class="kv"><span>Schuhe und Länge</span><b>${pick(SHOES,S.shoe)[1]} · ${pick(STYLES,S.style)[1]}</b></div>
    <button class="cta rose" onclick="go('scan')" style="margin-top:10px">${r ? "Neu scannen" : "Längen-Scan starten"}</button>
    ${SC.log?.length ? `<div class="lbl" style="margin-top:12px">Scan-Verlauf</div>${SC.log.map(x=>`<div class="kv"><span>${x.date} · ${x.height} cm Körpergrösse</span><b>${cmTxt(x.leg-offsetBody())} · ${QL[x.conf]||x.conf}</b></div>`).join("")}` : ""}
    <p class="sub" style="margin:10px 0 0;font-size:12.5px">Deine Masse nutzen wir nur, um deine Hosen zu kürzen. Sie sind nur auf diesem Gerät gespeichert.${S.consent?` Einwilligung zum Scan am ${S.consent}.`:""} <button class="linkbtn inl" onclick="openDoc('dse')">Mehr dazu</button></p></div>`;
}
function wipeBox(){
  return `<div class="box"><h3>Meine Daten</h3>${S.wipeAsk
    ? `<p class="sub" style="font-size:13px">Wirklich alles löschen? Masse, Scan-Verlauf, Favoriten, Warenkorb, Bestellungen und Konto werden von diesem Gerät entfernt.</p><div class="row" style="gap:8px"><button class="ghost" onclick="S.wipeAsk=false;keep(()=>0)">Abbrechen</button><button class="cta danger" onclick="wipe()">Ja, alles löschen</button></div>`
    : `<p class="sub" style="font-size:13px">Alles, was du hier eingibst, ist nur auf diesem Gerät gespeichert.</p><button class="ghost" onclick="S.wipeAsk=true;keep(()=>0)">Alle meine Daten löschen</button>`}</div>`;
}

function profile(){
  return hd()+`<main><h1>Profil</h1><p class="sub">${S.user ? "Angemeldet · Demo" : "Gastkonto · Prototyp"}</p>
  ${measuresBox()}
  <div class="box menu"><button class="mrow" onclick="S.favFrom='profile';go('favs')"><span>Favoriten</span><span class="mval">${S.fav.length} ›</span></button><button class="mrow" onclick="openLooks()"><span>Looks von Kundinnen</span><span class="mval">${LOOKS.length} ›</span></button><button class="mrow" onclick="go('groups')"><span>Gruppen</span><span class="mval">${(S.myGroups||[]).length ? `${(S.myGroups||[]).length} beigetreten ›` : "›"}</span></button></div>
  ${commProfileBox()}
  ${S.editM ? "" : `<div class="box"><h3>Grösse finden</h3>${sizeFinder()}</div>`}
  <div class="box"><h3>Bestellungen</h3>${S.orders.length ? S.orders.map(o => `<div class="ord" role="button" tabindex="0" onclick="S.trkNr=${o.nr};go('track')">
      <div class="row"><b>Bestellung CF-${o.nr}</b><span class="sub" style="margin:0;font-size:12.5px">${o.date}</span></div>
      ${o.items.map(c => `<p class="sub" style="margin:2px 0;font-size:13px">${(c.qty||1)>1?(c.qty+" × "):""}${M[c.i].n} · Grösse ${c.sz} · gekürzt auf ${c.len} cm</p>`).join("")}${o.totals?`<p class="sub" style="margin:2px 0;font-size:13px"><b>${fmt(o.totals.total)}</b>${o.code?` · mit ${o.code}`:""}</p>`:""}
      <ol class="steps">${stepsOf(o).map((t,k)=>`<li class="${k<=(o.st||0)?"done":""} ${k===(o.st||0)?"now":""}">${t}</li>`).join("")}</ol><span class="linkbtn" style="font-size:12.5px">Details und Sendung ›</span></div>`).join("")
    : `<p class="sub" style="margin:0">Noch keine Bestellungen.</p>`}</div>
  ${authBox()}
  ${guarBox(true)}
  ${wipeBox()}
  <div class="box menu"><button class="mrow" onclick="S.shipFrom='profile';go('ship')"><span>Versand und Rückgabe</span><span aria-hidden="true">›</span></button><button class="mrow" onclick="go('addr')"><span>Adressen</span><span aria-hidden="true">›</span></button><button class="mrow" onclick="openHelp()"><span>Hilfe und Kontakt</span><span aria-hidden="true">›</span></button><button class="mrow" onclick="langSheet()"><span>Sprache</span><span class="mval" data-noi18n>${LANGS.find(x=>x[0]===LANG)[1]} ›</span></button>${["Zahlungsarten","Benachrichtigungen"].map(t=>`<button class="mrow" onclick="soon()"><span>${t}</span><span aria-hidden="true">›</span></button>`).join("")}${[["dse","Datenschutzerklärung"],["agb","AGB"],["imp","Impressum"]].map(([k,t])=>`<button class="mrow" onclick="openDoc('${k}')"><span>${t}</span><span aria-hidden="true">›</span></button>`).join("")}</div>
  </main>`;
}

/* ---------- PC-Website ----------
   Menü oben für den Computer-Prototyp (computer.html). Wird immer mitgezeichnet; sichtbar ist es nur mit css/desktop.css,
   im Handy-Prototyp (handy.html) bleibt es ausgeblendet. Gleicher Code und gleiche Daten für beide. */
function deskBar(){
  const cur = {detail:"shop", result:"scan", done:"profile", track:"profile", mail:"profile", ship:"profile", legal:"profile", addr:"profile", help:"profile", review:"profile", groups:"profile", group:"profile", comm:(S.lookFrom === "profile" ? "profile" : "shop"), checkout:"cart"}[S.v] || S.v;
  const l = (v, label, cnt) => `<button class="dlink ${cur===v?"on":""} ${v==="scan"?"dscan":""}" onclick="${v==="favs"?"S.favFrom=null;":""}go('${v}')" ${cur===v?'aria-current="page"':""}>${label}${cnt?`<b class="dcnt">${cnt}</b>`:""}</button>`;
  return `<div class="dbar"><div class="dbar-in">
    <button class="logo" onclick="go('shop')" aria-label="Startseite"><img src="${LOGO}" alt=""><span style="color:var(--ink);font-weight:700">CUT</span><span>FORIA</span></button>
    <nav class="dnav" aria-label="Hauptnavigation">${l("shop","Shop")}${l("favs","Favoriten",S.fav.length)}${l("cart","Warenkorb",S.cart.length?qtyAll():0)}${l("profile","Profil")}</nav>
    <div class="dright">${l("scan","Längen-Scan")}${langBtn()}</div></div></div>`;
}
/* ---------- Datenschutz zuerst ----------
   Solange der Datenschutz nicht akzeptiert ist, liegt ein Fenster über allem und der Rest ist gesperrt (inert: weder Klick noch Tastatur).
   Die Datenschutzerklärung lässt sich im Fenster aufklappen, die Sprache lässt sich wechseln. Website und App merken sich das getrennt (NOTICE_KEY). */
function privacyGate(){
  let g = document.getElementById("pgate");
  if (S[NOTICE_KEY]){ if (g) g.remove(); $("#view").inert = false; return; }
  const fresh = !g;
  if (fresh){ g = document.createElement("div"); g.id = "pgate"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-labelledby", "pgH"); $("#app").appendChild(g); }
  $("#view").inert = true;
  const ok = !!S.gateChk;
  g.innerHTML = `<div class="asksheet pgsheet">
    <div class="row"><h3 id="pgH">Deine Daten bei Cutforia</h3>${langBtn()}</div>
    <p class="sub" style="margin:0">${WEB ? "Diese Website" : "Diese App"} speichert deine Angaben nur auf diesem Gerät. Es gibt kein Tracking.</p>
    <ul class="pglist"><li>Masse, Favoriten und Warenkorb bleiben auf diesem Gerät.</li><li>Das Kamerabild beim Längen-Scan wird nur auf deinem Gerät ausgewertet und nicht gespeichert.</li><li>Wir verkaufen deine Daten nicht und nutzen deine Masse nicht für Werbung.</li></ul>
    <button class="linkbtn pgtog" aria-expanded="${!!S.gateDoc}" onclick="S.gateDoc=!S.gateDoc;privacyGate()">${S.gateDoc ? "Datenschutzerklärung schliessen" : "Datenschutzerklärung lesen ›"}</button>
    ${S.gateDoc ? `<div class="box legaltxt pgdoc">${DOCS.dse[1]()}</div>` : ""}
    <label class="cchk pgchk"><input type="checkbox" id="pgOk" ${ok ? "checked" : ""} onchange="S.gateChk=this.checked;document.getElementById('pgGo').disabled=!this.checked"> <span>Ich akzeptiere die Datenschutzerklärung.</span></label>
    <button class="cta rose" id="pgGo" ${ok ? "" : "disabled"} onclick="acceptPrivacy()">Akzeptieren und weiter</button></div>`;
  if (fresh) setTimeout(() => { const c = document.getElementById("pgOk"); if (c) c.focus({preventScroll: true}); }, 50);
}
function acceptPrivacy(){ if (!S.gateChk) return; S[NOTICE_KEY] = true; S.gateChk = false; S.gateDoc = false; privacyGate(); persist(); }
function render(){ uid=0; const v=(S.v==="scan" ? "" : deskBar()) + {shop,detail,scan,result,cart,favs,profile,checkout,done,mail,track,ship,legal,addr,help,comm,groups,group,review}[S.v]() + (["scan","checkout"].includes(S.v) ? "" : tabbar()); $("#view").dataset.v = S.v; $("#view").innerHTML = v + (S.toast?`<div class="toast">${S.toast}</div>`:""); if (V3) V3.mount(); TT.mount(); if (S.v==="scan") scMount(); if (S.v==="result") scMount3d(); topBtn(); privacyGate(); persist(); }
/* Nach-oben-Knopf: erscheint, sobald man eine Bildschirmhöhe nach unten gescrollt hat */
function topBtn(){
  const m = document.querySelector("#view main"); if (!m || ["scan","checkout"].includes(S.v)) return;
  const b = document.createElement("button"); b.className = "totop"; b.setAttribute("aria-label", "Nach oben"); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  b.onclick = () => m.scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  document.getElementById("view").appendChild(b);
  const bar = document.querySelector(".buybar"); if (bar) b.style.bottom = (bar.offsetHeight + 84) + "px";
  const upd = () => b.classList.toggle("show", m.scrollTop > m.clientHeight*.8); m.addEventListener("scroll", upd, {passive: true}); upd();
}

/* Startseite: Logo, Schere schneidet durchs Bild, dann öffnet sich die App */
let st1, st2;
function openSplash(){ const sp=$("#splash"); clearTimeout(st1); clearTimeout(st2); sp.classList.add("open"); st2=setTimeout(()=>sp.classList.add("gone"),900); }
function replaySplash(){ const sp=$("#splash"); S.v="shop"; render(); sp.className=""; sp.innerHTML=sp.innerHTML; st1=setTimeout(openSplash,3600); }
/* Kategorien-Zeile ziehbar (Maus, Trackpad und als Rückfall auch per Finger) */
document.addEventListener("pointerdown", e => {
  const row = e.target.closest && e.target.closest(".chips.crow"); if (!row) return;
  const x0 = e.clientX, s0 = row.scrollLeft; let moved = false;
  const mv = ev => { const dx = ev.clientX - x0; if (Math.abs(dx) > 4) moved = true; row.scrollLeft = s0 - dx; };
  const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
    if (moved) row.addEventListener("click", ev => { ev.stopPropagation(); ev.preventDefault(); }, {capture:true, once:true}); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
});
document.addEventListener("wheel", e => { const row = e.target.closest && e.target.closest(".chips.crow");
  if (row && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { row.scrollLeft += e.deltaY; e.preventDefault(); } }, {passive:false});
restore();
I18N.start();
render();
/* Startanimation nur beim ersten Öffnen; danach direkt in die App (über das Logo kann man sie nochmals abspielen) */
if (S[SPLASH_KEY]){ $("#splash").classList.add("gone"); } else { S[SPLASH_KEY] = true; persist(); st1=setTimeout(openSplash,3600); }
