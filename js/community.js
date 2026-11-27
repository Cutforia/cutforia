/* ---------- Community (klickbarer Prototyp) ----------
   Looks, Passform-Bewertungen "Frauen in deiner Grösse", Gruppen und Abstimmungen.
   Alle Inhalte unten sind BEISPIELE. Was eine Kundin selbst schreibt, bleibt im Prototyp auf diesem Gerät (localStorage).
   Für die echte App braucht es: Server mit Konten, Einwilligung pro Beitrag, Melden und Moderation, Löschen jederzeit.
   Diese Datei wird VOR app.js geladen; sie nutzt S, SC, M, go, keep, toast usw. erst beim Aufruf. */

/* Prototyp: nur diese drei Modelle sind im Shop sichtbar (die übrigen Daten bleiben in app.js, ALL_M). Wird auch von app.js genutzt. */
const SHOWN_MODELS = ["Denim Straight", "Wide Leg", "Linen Breeze"];
const shownModel = n => SHOWN_MODELS.includes(n);

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mFmt = h => (h/100).toFixed(2).replace(".", ",") + " m";
const mIdx = n => M.findIndex(m => m.n === n);
const myH = () => { const h = +(SC.h || SC.res?.height || 0); return h >= 120 && h <= 220 ? h : null; };
const C = () => S.comm || (S.comm = {joined:false, anon:false, showH:true, name:""});
const myName = () => C().anon ? "Anonym" : (C().name || S.user?.name || "Du");
const ICO_COMM = '<path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16h-6l-4.5 3.5V16H7a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M9 9.2h6M9 12h4"/>';
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>';

/* Beispiel-Looks. pos: welcher Teil des Model-Fotos (0 = vorne, 50 = Seite) */
const LOOKS = [
  {id:1, who:"Anna",   h:184, model:"Denim Straight",    len:88, shoe:"Sneaker", occ:"Freizeit", likes:42, pos:0,  q:"Endlich bedeckt die Jeans meine Knöchel, auch mit Sneakern."},
  {id:3, who:"Mira",   h:178, model:"Wide Leg",          len:85, shoe:"Absatz",  occ:"Büro",     likes:27, pos:0,  f:6, q:"Mit 5 cm Absatz genau richtig, sie schleift nicht am Boden."},
  {id:4, who:"Sara",   h:162, model:"Linen Breeze",      len:74, shoe:"Flach",   occ:"Freizeit", likes:19, pos:50, q:"Nach dem ersten Waschen 1 cm kürzer, genau wie angekündigt."},
  {id:6, who:"Elif",   h:158, model:"Denim Straight",    len:72, shoe:"Sneaker", occ:"Freizeit", likes:15, pos:50, f:6, q:"Petite und trotzdem kein Hochwasser-Look. Endlich eine Jeans, die nicht gekürzt werden muss."},
  {id:5, who:"Nora",   h:181, model:"Wide Leg",          len:87, shoe:"Sneaker", occ:"Freizeit", likes:36, pos:0,  q:"Die Wide Leg sieht bei meiner Grösse endlich so aus wie auf den Fotos."},
  {id:2, who:"Lea",    h:156, model:"Linen Breeze",      len:71, shoe:"Flach",   occ:"Büro",     likes:31, pos:0,  f:6, q:"Zum ersten Mal eine Leinenhose ohne Umschlag. Sitzt wie für mich gemacht."}
];

/* Zusätze je Bewertung (Index in REVIEWS): p = Foto (Bild der Drehansicht, 0 = vorne), hb = "Hilfreich"-Stimmen, tr = Antwort des Teams */
const REV_EXTRA = {
  0: {p:0, hb:14}, 1: {hb:6, tr:"Danke, Laura! Die Denim Straight fällt am Bund eher schmal aus. Für einen Umtausch in Grösse 40 genügt eine Nachricht, die Länge übernehmen wir."},
  2: {p:6, hb:9}, 3: {hb:11, tr:"Guter Hinweis! Die Schuhe ändern die Länge um bis zu 2,5 cm. Stell sie unter dem Bild ein, dann rechnen wir neu."},
  4: {p:6, hb:12}, 5: {hb:4, tr:"Danke! Wer bei der Chino zwischen zwei Grössen liegt, nimmt besser die kleinere. Das steht jetzt auch in der Grössentabelle."},
  6: {p:36, hb:7}, 7: {p:0, hb:8}, 8: {hb:5, tr:"Danke, Claudia! Passt die Länge nicht, gilt die Passform-Garantie: Wir schicken dir eine neue Hose in der richtigen Länge."},
  9: {p:0, hb:15}, 10: {p:6, hb:10}, 11: {hb:3}, 12: {p:6, hb:9}, 13: {hb:4}, 14: {p:36, hb:6}, 15: {hb:2}, 16: {p:0, hb:5}, 17: {p:36, hb:7},
  18: {hb:6, tr:"Danke, Leonie, schön, dass der Umtausch geklappt hat. Tipp: Bei Canvas lieber 1 cm länger wählen, der Stoff fällt etwas steifer."},
  19: {p:6, hb:3}, 20: {p:0, hb:4}
};
/* Beispiel-Bewertungen: [Modell, Name, Körpergrösse, Innenbein Körper, bestellte Länge, Schuhe, Länge (genau|lang|kurz), Bund (passt|eng|weit), Text, Datum] */
const REVIEWS = [
  ["Denim Straight","Anna",184,85,88,"Sneaker","genau","passt","Endlich bedeckt die Jeans meine Knöchel. Der Scan lag 1 cm daneben, ich habe es angepasst.","12.11.2026"],
  ["Denim Straight","Laura",176,80,84,"Sneaker","genau","eng","Länge perfekt. Am Bund etwas knapp, nächstes Mal eine Grösse grösser.","08.11.2026"],
  ["Denim Straight","Selin",161,72,75,"Flach","genau","passt","Kein Umnähen mehr. Das spart mir jedes Mal 25 Franken.","30.10.2026"],
  ["Denim Straight","Mia",179,82,86,"Absatz","lang","passt","Mit Sneakern etwas zu lang, mit Absatz perfekt. Hätte Absatz wählen sollen.","21.10.2026"],
  ["Chino Classic","Lea",156,69,71,"Flach","genau","passt","Zum ersten Mal eine Chino ohne Umschlag.","10.11.2026"],
  ["Chino Classic","Rahel",172,78,82,"Sneaker","genau","weit","Länge stimmt. Fällt am Bund eher weit aus.","02.11.2026"],
  ["Chino Classic","Ivana",183,85,87,"Flach","genau","passt","Bei 1,83 m endlich eine Chino, die nicht am Knöchel endet.","25.10.2026"],
  ["Wool Office","Mira",178,81,85,"Absatz","genau","passt","Mit 5 cm Absatz genau richtig.","09.11.2026"],
  ["Wool Office","Claudia",165,74,78,"Absatz","kurz","passt","Einen Hauch zu kurz mit flachen Schuhen, mit Absatz gut.","15.10.2026"],
  ["Wide Leg","Nora",181,83,87,"Sneaker","genau","passt","Sieht bei meiner Grösse endlich so aus wie auf den Fotos.","11.11.2026"],
  ["Wide Leg","Jana",159,70,74,"Sneaker","genau","passt","Als Petite war Wide Leg für mich immer ein Albtraum. Jetzt nicht mehr.","04.11.2026"],
  ["Wide Leg","Fabienne",174,79,83,"Flach","lang","eng","Etwas lang, aber bodenlang war meine Wahl. Bund knapp.","19.10.2026"],
  ["Linen Breeze","Sara",162,72,74,"Flach","genau","passt","Nach dem ersten Waschen 1 cm kürzer, wie angekündigt.","07.11.2026"],
  ["Linen Breeze","Alessia",180,83,86,"Sneaker","genau","passt","Luftig und lang genug, perfekt für den Sommer.","28.09.2026"],
  ["Cord Retro","Elif",158,70,72,"Sneaker","genau","passt","Petite und trotzdem kein Hochwasser-Look.","06.11.2026"],
  ["Cord Retro","Kim",177,81,84,"Sneaker","genau","weit","Länge top, Bund etwas weit.","22.10.2026"],
  ["Tailored Straight","Julia",175,80,82,"Absatz","genau","passt","Meine neue Lieblingshose für Kundentermine.","05.11.2026"],
  ["Cargo Field","Tamara",186,88,90,"Sneaker","genau","passt","90 cm Innenbein und trotzdem lang genug.","03.11.2026"],
  ["Cargo Field","Leonie",163,73,77,"Sneaker","kurz","passt","Einen Zentimeter länger wäre schöner gewesen. Garantie hat sofort geklappt.","18.10.2026"],
  ["Utility Workwear","Sophie",170,77,80,"Sneaker","genau","passt","Robust und genau die Länge, die ich wollte.","01.11.2026"],
  ["Relaxed Denim","Aline",182,84,87,"Sneaker","genau","passt","Locker, bequem und lang genug.","27.10.2026"]
].map(([model,who,h,ins,len,shoe,fl,fw,t,d], k) => ({id: 1000 + k, model,who,h,ins,len,shoe,fl,fw,t,d, ...(REV_EXTRA[k] || {})})).filter(r => shownModel(r.model));

const GROUPS = [
  {id:"tall", name:"Gross (ab 1,78 m)", members:214, d:"Tipps für lange Beine: Längen, Schuhe und Schnitte, die wirklich passen.", posts:[
    {who:"Tamara", h:186, ago:"vor 2 Std.", t:"Welche Länge nehmt ihr bei der Wide Leg mit flachen Schuhen? Ich schwanke zwischen 89 und 91 cm.", rep:6},
    {who:"Cutforia-Team", team:true, ago:"gestern", t:"Tipp: Bei weiten Schnitten «Bodenlang» wählen. Die Hose fällt vorne etwas auf den Schuh, das streckt.", rep:3},
    {who:"Ivana", h:183, ago:"vor 3 Tagen", t:"Endlich eine Gruppe, in der niemand «Du bist aber gross!» schreibt.", rep:12}]},
  {id:"petite", name:"Petite (bis 1,60 m)", members:167, d:"Kein Umnähen mehr: was bei kleinen Grössen gut aussieht.", posts:[
    {who:"Lea", h:156, ago:"vor 5 Std.", t:"Knöchellang oder knapp über dem Boden? Bei 1,56 m wirkt knöchellang bei mir oft wie zu kurz gekauft.", rep:8},
    {who:"Jana", h:159, ago:"vor 2 Tagen", t:"Wide Leg mit Plateau-Sneakern: absolute Empfehlung!", rep:4}]},
  {id:"office", name:"Büro-Looks", members:98, d:"Stoffhosen kombinieren, für Arbeit und Termine.", posts:[
    {who:"Julia", h:175, ago:"vor 1 Tag", t:"Wide Leg in Schwarz mit weissem Hemd und Loafern. Mein Montags-Look.", rep:2}]},
  {id:"care", name:"Pflege & Stoffe", members:54, d:"Waschen, Bügeln, Einlaufen: Erfahrungen mit Leinen, Wolle und Denim.", posts:[
    {who:"Sara", h:162, ago:"vor 4 Tagen", t:"Leinen ist bei mir genau 1 cm eingelaufen. Die Zugabe hat also gepasst.", rep:5}]}
];

const POLLS = [
  {id:"next", q:"Welches Modell sollen wir als Nächstes machen?", o:[["Culotte aus Leinen",38],["Schwarze Bootcut-Jeans",51],["Weite Wollhose in Grau",27],["Jumpsuit aus Denim",12]]},
  {id:"shoe", q:"Welche Schuhhöhe sollen wir beim Berechnen zusätzlich anbieten?", o:[["Plateau-Sneaker, 4 cm",61],["Absatz 8 cm",44],["Ballerinas, 0,5 cm",22]]}
];

/* ---------- Hilfen ---------- */
const av = (n, team) => `<span class="cav ${team?"team":""}" aria-hidden="true">${team ? "C" : esc((n||"?")[0].toUpperCase())}</span>`;
/* Bild: erstes Bild der Drehansicht (Model von vorne). Schmale Bilder ganz zeigen statt beschneiden. */
const NARROW = ["Relaxed Denim", "Tailored Straight"];
/* Bild Nummer p (1 = von vorne) aus der Drehansicht des Modells, aus VIEWS in app.js. So stehen alle Bildpfade an einer Stelle (wichtig für tools/build-single.ps1). */
const viewSrc = (model, p) => { const v = VIEWS[model], a = Array.isArray(v) ? v : (v && (v.seq || v.f)) || []; return a[Math.min(Math.max(p || 1, 1), a.length) - 1] || frontView(model); };
const lookImg = l => `<div class="lookimg ${NARROW.includes(l.model)?"nar":""}"><img src="${viewSrc(l.model, l.f)}" alt="${esc(l.who)} in ${l.model}" loading="lazy" decoding="async"></div>`;
const liked = id => (S.likes||[]).includes(id);
function likeLook(id){ keep(() => { S.likes = liked(id) ? S.likes.filter(x => x !== id) : [...(S.likes||[]), id]; }); }
function report(){ toast("Danke. Das Team prüft den Beitrag innerhalb von 24 Stunden."); }
function needJoin(){ if (C().joined) return true; joinSheet(); return false; }

function lookCard(l){
  const i = mIdx(l.model);
  return `<article class="look">${lookImg(l)}
    <button class="fav ${liked(l.id)?"on":""}" onclick="likeLook(${l.id})" aria-pressed="${liked(l.id)}" aria-label="Look gefällt mir">${HEART}</button>
    <div class="lookbody"><b>${esc(l.who)} · ${mFmt(l.h)}</b><span class="gsub">${l.model} · ${l.len} cm · ${l.shoe}</span>
      <p class="lookq">«${esc(l.q)}»</p>
      <div class="row"><span class="likes">${l.likes + (liked(l.id)?1:0)} gefällt das</span>${i>=0?`<button class="linkbtn" onclick="go('detail',${i})">Zur Hose ›</button>`:""}</div></div></article>`;
}

/* ---------- Startseite: Teaser statt Beispiel-Kundenstimmen ---------- */
/* Keine eigene Lasche: die Community erscheint dort, wo die Kundin entscheidet (Shop, Produkt, nach dem Scan, Profil). */
function openLooks(me){ S.lookFrom = S.v; S.lookF = me ? "me" : (S.lookF || "all"); go("comm"); }
function commTeaser(){
  return `<section class="voices" aria-label="Looks von Kundinnen"><h2 class="sech">Looks von Kundinnen</h2>
    <p class="catinfo">Frauen in deiner Grösse zeigen, wie ihre Hosen sitzen.</p>
    <div class="chips crow lookrow">${LOOKS.slice(0,4).map(l => `<button class="lookmini" onclick="openLooks()">${lookImg(l)}<b>${esc(l.who)} · ${mFmt(l.h)}</b><span class="gsub">${l.model} · ${l.len} cm</span></button>`).join("")}</div>
    <button class="ghost" onclick="openLooks()">Alle Looks ansehen</button>
    <p class="vnote">Beispielinhalte für den Prototyp</p></section>`;
}

/* ---------- Looks (Unterseite, erreichbar aus Shop, Produkt, Scan-Ergebnis, Profil) ---------- */
function comm(){
  const from = S.lookFrom && S.lookFrom !== "comm" ? S.lookFrom : "shop";
  const back = {shop:"Shop", profile:"Profil"}[from] || "Zurück";
  return `<button class="back" onclick="go('${from}')">‹ ${back}</button><main><h1>Looks von Kundinnen</h1><p class="sub">Frauen zwischen 1,50 und 1,90 m zeigen, wie ihre Hosen sitzen.</p>
    ${C().joined ? "" : joinCard()}
    ${looksTab()}
    <p class="vnote" style="margin:14px 0 4px">Beispielinhalte für den Prototyp</p></main>`;
}
/* ---------- Gruppen (nur über das Profil, für Interessierte) ---------- */
function groups(){
  return `<button class="back" onclick="go('profile')">‹ Profil</button><main><h1>Gruppen</h1><p class="sub">Tausch dich mit Frauen aus, die ähnliche Fragen haben.</p>
    ${groupsTab()}
    <p class="vnote" style="margin:14px 0 4px">Beispielinhalte für den Prototyp</p></main>`;
}
function joinCard(){
  return `<div class="vp joincard"><span class="eyebrow">Mach mit</span><h2 class="vph" style="font-size:28px">Teile, wie deine Hose sitzt</h2>
    <ul class="usp" style="margin:0"><li>Looks und Bewertungen von Frauen in deiner Grösse</li><li>Fragen zur Passform stellen und beantworten</li><li>Gruppen für grosse und kleine Frauen</li></ul>
    <button class="cta rose" onclick="joinSheet()">Community beitreten</button>
    <p class="vps" style="font-size:12.5px">Freiwillig. Du entscheidest, was andere von dir sehen.</p></div>`;
}
function looksTab(){
  const f = S.lookF || "all", h = myH();
  let list = LOOKS;
  if (f === "me" && h) list = LOOKS.filter(l => Math.abs(l.h - h) <= 4);
  if (f === "Büro" || f === "Freizeit") list = LOOKS.filter(l => l.occ === f);
  const chip = (k, t) => `<button class="chip ${f===k?"on":""}" onclick="S.lookF='${k}';keep(()=>0)">${t}</button>`;
  return `<button class="ghost" style="margin-bottom:12px" onclick="if(needJoin())soon()">+ Meinen Look teilen</button>
    <div class="chips crow">${chip("all","Alle")}${chip("me","In meiner Grösse")}${chip("Büro","Büro")}${chip("Freizeit","Freizeit")}</div>
    ${f === "me" && !h ? `<div class="note">Mach zuerst den Längen-Scan oder trag deine Körpergrösse im Profil ein, dann zeigen wir dir Frauen in deiner Grösse. <button class="linkbtn inl" onclick="go('scan')">Zum Scan</button></div>` : ""}
    ${f === "me" && h ? `<p class="catinfo">Frauen zwischen ${mFmt(h-4)} und ${mFmt(h+4)}</p>` : ""}
    ${list.length ? `<div class="grid2">${list.map(lookCard).join("")}</div>` : (f === "me" && h ? `<div class="empty">Noch keine Looks in deiner Grösse. Sei die Erste!</div>` : "")}`;
}
function groupsTab(){
  const mine = S.myGroups || [];
  return GROUPS.map(g => `<button class="box grp" onclick="S.grp='${g.id}';go('group')">
    <span class="row"><h3 style="margin:0">${g.name}</h3>${mine.includes(g.id) ? `<span class="badge">Beigetreten</span>` : ""}</span>
    <span class="sub" style="display:block;margin:4px 0 6px;font-size:13.5px">${g.d}</span>
    <span class="row"><span class="lbl">${g.members + (mine.includes(g.id)?1:0)} Mitglieder · ${g.posts.length + ((S.myPosts||{})[g.id]||[]).length} Beiträge</span><span class="linkbtn">Ansehen ›</span></span></button>`).join("");
}
function voteTab(){
  return POLLS.map(p => {
    const mine = (S.votes||{})[p.id], tot = p.o.reduce((a,[,n]) => a+n, 0) + (mine!=null?1:0);
    return `<div class="box poll"><h3>${p.q}</h3>${mine == null
      ? `<div class="rads">${p.o.map(([t],k) => `<button class="rad" onclick="votePoll('${p.id}',${k})"><i></i><span><b>${t}</b></span></button>`).join("")}</div>`
      : p.o.map(([t,n],k) => { const v = n + (mine===k?1:0), pc = Math.round(v/tot*100);
          return `<div class="pbar ${mine===k?"me":""}"><div class="row"><span>${t}${mine===k?` <span class="badge">Deine Stimme</span>`:""}</span><b>${pc} %</b></div><i style="width:${pc}%"></i></div>`; }).join("")}
      <p class="sub" style="margin:8px 0 0;font-size:12.5px">${tot} Stimmen · Das Team zählt jeden Monat aus und schreibt hier, was daraus wird.</p></div>`;
  }).join("");
}
function votePoll(id, k){ if (!needJoin()) return; keep(() => { S.votes = {...(S.votes||{}), [id]: k}; }); toast("Danke für deine Stimme"); }

/* ---------- Gruppe ---------- */
function group(){
  const g = GROUPS.find(x => x.id === S.grp) || GROUPS[0], mine = S.myGroups || [], inG = mine.includes(g.id), own = (S.myPosts||{})[g.id] || [];
  return `<button class="back" onclick="go('groups')">‹ Gruppen</button><main><h1>${g.name}</h1>
    <p class="sub">${g.d}<br>${g.members + (inG?1:0)} Mitglieder</p>
    ${inG ? `<button class="ghost" style="margin-bottom:12px" onclick="leaveGroup('${g.id}')">✓ Beigetreten · Austreten</button>` : `<button class="cta rose" style="margin-bottom:12px" onclick="joinGroup('${g.id}')">Gruppe beitreten</button>`}
    <div class="note">Regeln: respektvoll bleiben, keine Kommentare über Körper anderer. Unpassendes kannst du melden, das Team prüft es.</div>
    ${inG ? `<form class="box compose" onsubmit="event.preventDefault();addPost('${g.id}')"><label class="fld">Neuer Beitrag<textarea id="gpText" rows="3" maxlength="500" placeholder="Frag die Gruppe oder teile einen Tipp" required></textarea></label>
      <div class="row"><span class="lbl">Erscheint als ${esc(myName())}${C().showH && myH() ? " · " + mFmt(myH()) : ""}</span><button class="cta" style="width:auto;min-height:44px;padding:10px 18px" type="submit">Posten</button></div></form>` : ""}
    <div class="posts">${own.map((p,k) => post({who:myName(), h:C().showH?myH():null, ago:"gerade eben", t:p.t, rep:0, me:true}, g.id, k)).join("")}${g.posts.map(p => post(p)).join("")}</div></main>`;
}
function post(p, gid, k){
  return `<article class="post">${av(p.who, p.team)}<div class="grow"><div class="row"><b>${esc(p.who)}${p.h?` · ${mFmt(p.h)}`:""}${p.team?` <span class="badge">Team</span>`:""}</b><span class="dim">${p.ago}</span></div>
    <p>${esc(p.t)}</p><div class="pact">${p.me ? `<button class="linkbtn mute" onclick="delPost('${gid}',${k})">Löschen</button>` : `<button class="linkbtn" onclick="soon()">${p.rep} Antworten</button><button class="linkbtn mute" onclick="report()">Melden</button>`}</div></div></article>`;
}
function joinGroup(id){ if (!needJoin()) return; keep(() => { S.myGroups = [...(S.myGroups||[]), id]; }); toast("Gruppe beigetreten"); }
function leaveGroup(id){ keep(() => { S.myGroups = (S.myGroups||[]).filter(x => x !== id); }); }
function addPost(gid){ const el = document.getElementById("gpText"), t = el.value.trim(); if (!t) return;
  keep(() => { S.myPosts = {...(S.myPosts||{})}; S.myPosts[gid] = [{t, ts: Date.now()}, ...(S.myPosts[gid]||[])]; }); toast("Beitrag veröffentlicht"); }
function delPost(gid, k){ keep(() => { S.myPosts[gid].splice(k, 1); }); toast("Beitrag gelöscht"); }

/* ---------- Produktseite: Frauen in deiner Grösse ---------- */
function fitReviews(m){
  const h = myH(), mine = (S.myRev||[]).filter(r => r.model === m.n).map(r => ({...r, who: r.anon ? "Anonym" : r.who, h: r.showH ? r.h : null, me: true}));
  const all = [...mine, ...REVIEWS.filter(r => r.model === m.n)];
  const near = h ? all.filter(r => r.me || (r.h && Math.abs(r.h - h) <= 3)) : all;
  const f = h ? (S.rvAll ? "all" : "near") : "all", list = f === "near" ? near : all;
  const ok = all.filter(r => r.fl === "genau").length;
  const FL = {genau:"Länge passt genau", lang:"Etwas lang", kurz:"Etwas kurz"}, FW = {passt:"Bund passt", eng:"Bund eng", weit:"Bund weit"};
  /* Sortierung: eigene zuerst, dann die hilfreichsten */
  const sorted = [...list].sort((a, b) => (b.me ? 1e6 : helpN(b)) - (a.me ? 1e6 : helpN(a)));
  const photos = [...list, ...all].filter((r, k, arr) => r.p != null && arr.indexOf(r) === k);
  return `<details class="box fold fitrv" id="fitrv" ${S.op?.rv ? "open" : ""} ontoggle="(S.op=S.op||{}).rv=this.open"><summary><h3>Frauen in deiner Grösse</h3></summary><div>
    ${all.length ? `<p class="fitsum"><b>${ok} von ${all.length}</b> sagen: Länge passt genau</p><div class="fabs" aria-hidden="true">${all.map(r => `<i class="${r.fl==="genau"?"on":""}"></i>`).join("")}</div>` : `<p class="sub">Noch keine Bewertungen für dieses Modell.</p>`}
    ${photos.length ? `<div class="lbl" style="margin-top:12px">So sitzt sie bei anderen</div>
      <div class="chips crow rvphotos">${photos.map(r => `<button class="lookmini" onclick="showRv(${r.id})" aria-label="Bewertung von ${esc(r.who)} ansehen">${revImg(r)}<b>${esc(r.who)}${r.h?` · ${mFmt(r.h)}`:""}</b><span class="gsub">${r.len} cm · ${r.shoe}</span></button>`).join("")}</div>` : ""}
    ${h ? `<div class="chips" style="padding:10px 0 4px"><button class="chip ${f==="near"?"on":""}" onclick="S.rvAll=false;keep(()=>0)">${mFmt(h-3)} bis ${mFmt(h+3)} (${near.length})</button><button class="chip ${f==="all"?"on":""}" onclick="S.rvAll=true;keep(()=>0)">Alle (${all.length})</button></div>`
      : `<div class="note" style="margin-top:10px">Mach den Längen-Scan oder trag deine Körpergrösse im Profil ein, dann zeigen wir dir zuerst Frauen in deiner Grösse.</div>`}
    ${sorted.length ? sorted.map(r => `<article class="rv" id="rv-${r.id}">${av(r.who)}<div class="grow">
        <div class="row"><b>${esc(r.who)}${r.h?` · ${mFmt(r.h)}`:""}${r.me?` <span class="badge">Du</span>`:""}</b><span class="dim">${r.d}</span></div>
        <span class="dim">Bestellt: ${r.len} cm · ${r.shoe}${r.ins?` · Innenbein ${r.ins} cm`:""}</span>
        <div class="rvtags"><span class="rvt ${r.fl==="genau"?"ok":"warn"}">${FL[r.fl]}</span><span class="rvt ${r.fw==="passt"?"ok":"warn"}">${FW[r.fw]}</span></div>
        ${r.t ? `<p>${esc(r.t)}</p>` : ""}
        ${r.p != null ? `<div class="rvimg">${revImg(r)}</div>` : ""}
        ${r.tr ? `<div class="treply">${av("C", true)}<div class="grow"><b>Cutforia-Team <span class="badge">Team</span></b><p>${esc(r.tr)}</p></div></div>` : ""}
        <div class="pact">${r.me ? `<button class="linkbtn mute" onclick="delReview(${r.id})">Löschen</button>`
          : `<button class="helpbtn ${helped(r.id)?"on":""}" onclick="toggleHelp(${r.id})" aria-pressed="${helped(r.id)}">${helped(r.id) ? "✓ " : ""}Hilfreich (${helpN(r)})</button><button class="linkbtn mute" onclick="report()">Melden</button>`}</div></div></article>`).join("")
      : `<div class="empty">Noch keine Bewertung von Frauen zwischen ${mFmt(h-3)} und ${mFmt(h+3)} für dieses Modell. <button class="linkbtn inl" onclick="S.rvAll=true;keep(()=>0)">Alle zeigen</button></div>`}
    <button class="linkbtn" style="margin-top:6px" onclick="openLooks(true)">Looks in deiner Grösse ansehen ›</button></div></details>`;
}
function delReview(id){ keep(() => { S.myRev = (S.myRev||[]).filter(r => r.id !== id); }); toast("Bewertung gelöscht"); }
/* Foto zur Bewertung: ein Bild aus der Drehansicht des Modells (Beispiel) */
const revImg = r => { const m = M[mIdx(r.model)], slug = r.model.toLowerCase().replace(/ /g, "-"), few = NARROW.includes(r.model) && r.model !== "Wide Leg";
  const p = few ? Math.min(r.p, 3) : r.p; return `<div class="lookimg ${NARROW.includes(r.model)?"nar":""}"><img src="${viewSrc(r.model, p)}" alt="Foto von ${esc(r.who)} in ${m ? m.n : r.model}" loading="lazy" decoding="async"></div>`; };
const helped = id => (S.helpful||[]).includes(id);
const helpN = r => (r.hb || 0) + (helped(r.id) ? 1 : 0);
function toggleHelp(id){ keep(() => { S.helpful = helped(id) ? S.helpful.filter(x => x !== id) : [...(S.helpful||[]), id]; }); }
function showRv(id){ if (!document.getElementById("rv-" + id)){ S.rvAll = true; keep(()=>0); }
  const el = document.getElementById("rv-" + id); if (!el) return; el.scrollIntoView({behavior: "smooth", block: "center"}); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1600); }

/* ---------- Produktseite: «Passt das zu mir?» Fragen vor dem Kauf ----------
   Die eigenen Masse werden an die Frage angehängt. Antworten kommen von Kundinnen, die die Hose haben, oder vom Team. */
const QUESTIONS = [
  {id:1, model:"Wide Leg", who:"Lea", h:156, ins:69, shoe:"Sneaker", d:"10.11.2026", t:"Wird die Wide Leg bei 72 cm mit Sneakern zu lang wirken?", a:[
    {who:"Jana", h:159, owns:true, t:"Ich trage sie mit 74 cm und Sneakern, sie streift vorne leicht den Schuh. Mit 72 cm bist du gut dabei."},
    {team:true, t:"Bei Wide Leg empfehlen wir «Knapp über dem Boden». Die App rechnet deine Schuhe schon mit, du kannst der berechneten Länge vertrauen."}]},
  {id:2, model:"Wide Leg", who:"Tamara", h:186, ins:88, shoe:"Flach", d:"02.11.2026", t:"Reichen 90 cm bei flachen Schuhen, oder brauche ich mehr?", a:[
    {who:"Nora", h:181, owns:true, t:"Bei mir sind es 87 cm mit Sneakern, knapp über dem Boden. Mit 88 cm Innenbein und flachen Schuhen würde ich 90 nehmen."}]},
  {id:3, model:"Denim Straight", who:"Selin", h:161, ins:72, shoe:"Flach", d:"28.10.2026", t:"Läuft die Jeans beim Waschen ein?", a:[
    {team:true, t:"Ein wenig. Für Baumwoll-Denim rechnen wir 1,5 cm Zugabe ein, die ist in der berechneten Länge schon drin."}]},
  {id:4, model:"Denim Straight", who:"Laura", h:176, ins:80, shoe:"Sneaker", d:"20.10.2026", t:"Ist der Bund eher weit oder eng?", a:[
    {who:"Anna", h:184, owns:true, t:"Eher eng. Ich habe eine Grösse grösser genommen."}]},
  {id:5, model:"Chino Classic", who:"Ivana", h:183, ins:85, shoe:"Flach", d:"05.11.2026", t:"Wie viel Stretch hat die Chino?", a:[
    {team:true, t:"3 % Elastan, also leichter Stretch. Am Bund gibt sie nach dem ersten Tragen etwas nach."},
    {who:"Rahel", h:172, owns:true, t:"Nach einem Tag tragen sitzt sie bei mir lockerer."}]},
  {id:6, model:"Wool Office", who:"Claudia", h:165, ins:74, shoe:"Absatz", d:"14.10.2026", t:"Kann ich sie auch mit Sneakern tragen, wenn ich für Absatz bestelle?", a:[
    {who:"Mira", h:178, owns:true, t:"Dann schleift sie hinten. Ich trage sie nur mit Absatz."},
    {team:true, t:"Bestell für die Schuhe, die du am häufigsten trägst. Mit Sneakern ist sie sonst etwa 2,5 cm zu lang."}]},
  {id:7, model:"Linen Breeze", who:"Alessia", h:180, ins:83, shoe:"Sneaker", d:"26.09.2026", t:"Knittert das Leinen stark?", a:[
    {who:"Sara", h:162, owns:true, t:"Ja, wie Leinen eben. Mich stört es nicht, es sieht lässig aus."}]},
  {id:8, model:"Cargo Field", who:"Leonie", h:163, ins:73, shoe:"Sneaker", d:"16.10.2026", t:"Wie steif ist der Canvas am Anfang?", a:[
    {who:"Tamara", h:186, owns:true, t:"Am Anfang recht fest, nach zwei Wäschen weicher."}]}
].filter(q => shownModel(q.model));
function myStats(){ const b = bodyLen(), h = myH(); return {h: C().showH !== false ? h : null, ins: b != null ? Math.round(b) : null, shoe: pick(SHOES, S.shoe)[1], len: S.len}; }
function statsTxt(x){ return [x.h ? mFmt(x.h) : "", x.ins ? `Innenbein ${x.ins} cm` : "", x.shoe, x.len ? `möchte ${x.len} cm` : ""].filter(Boolean).join(" · "); }
function questionsBox(m){
  const h = myH(), mine = (S.myQ||[]).filter(q => q.model === m.n).map(q => ({...q, me:true, who: C().anon ? "Anonym" : (C().name || "Du")}));
  const near = q => h && q.h && Math.abs(q.h - h) <= 4;
  const qs = [...mine, ...QUESTIONS.filter(q => q.model === m.n).sort((a, b) => near(b) - near(a))];
  const shown = S.qaAll ? qs : qs.slice(0, 3), st = myStats();
  const ans = a => `<div class="qans">${av(a.team ? "C" : a.who, a.team)}<div class="grow"><b>${a.team ? "Cutforia-Team" : esc(a.who)}${a.h ? ` · ${mFmt(a.h)}` : ""} ${a.team ? `<span class="badge">Team</span>` : a.owns ? `<span class="badge">Hat die Hose</span>` : a.me ? `<span class="badge">Du</span>` : ""}</b><p>${esc(a.t)}</p></div></div>`;
  return `<details class="box fold qa" id="qa" ${S.op?.qa ? "open" : ""} ontoggle="(S.op=S.op||{}).qa=this.open"><summary><h3>Passt das zu mir?</h3></summary><div>
    <p class="sub" style="font-size:13.5px">Frag Frauen in deiner Grösse, die die Hose schon haben, oder unser Team.</p>
    ${S.qaOpen ? `<form class="compose" onsubmit="event.preventDefault();askQ(${S.i})">
        <label class="fld">Deine Frage<textarea id="qaText" rows="3" maxlength="400" placeholder="z.B. Wird sie mit Sneakern zu lang?" required></textarea></label>
        <p class="dim" style="margin:6px 0 0">Wird angehängt: ${statsTxt(st) || "noch keine Masse"}${h ? "" : ` · <button type="button" class="linkbtn inl" onclick="go('scan')">Länge messen</button>`}</p>
        <div class="row" style="gap:8px;margin-top:10px"><button type="button" class="ghost" onclick="S.qaOpen=false;keep(()=>0)">Abbrechen</button><button class="cta" type="submit">Frage stellen</button></div></form>`
      : `<button class="ghost" onclick="if(needJoin()){S.qaOpen=true;keep(()=>0);setTimeout(()=>document.getElementById('qaText')?.focus(),50)}">Frage stellen</button>`}
    ${qs.length ? shown.map(q => `<article class="qitem">
        <div class="row"><b>${esc(q.who)}${q.h ? ` · ${mFmt(q.h)}` : ""}${q.me ? ` <span class="badge">Du</span>` : near(q) ? ` <span class="badge">In deiner Grösse</span>` : ""}</b><span class="dim">${q.d}</span></div>
        <span class="dim">${statsTxt({...q, h: null})}</span>
        <p class="qtext">${esc(q.t)}</p>
        ${(q.a||[]).map(ans).join("")}${((S.myAns||{})[q.id]||[]).map(t => ans({who: C().anon ? "Anonym" : (C().name || "Du"), h: C().showH !== false ? h : null, me:true, t})).join("")}
        ${q.me && !(q.a||[]).length ? `<p class="dim" style="margin:6px 0 0">Wartet auf Antworten. Wir zeigen sie Frauen in deiner Grösse, die das Modell haben.</p>` : ""}
        ${S.ansOpen === q.id ? `<form class="compose" onsubmit="event.preventDefault();answerQ(${q.id})"><label class="fld">Deine Antwort<textarea id="ansText" rows="2" maxlength="400" required></textarea></label>
            <div class="row" style="gap:8px;margin-top:8px"><button type="button" class="ghost" onclick="S.ansOpen=null;keep(()=>0)">Abbrechen</button><button class="cta" type="submit">Antworten</button></div></form>`
          : `<div class="pact">${q.me ? `<button class="linkbtn mute" onclick="delQ(${q.id})">Löschen</button>` : `<button class="linkbtn" onclick="if(needJoin()){S.ansOpen=${q.id};keep(()=>0)}">Antworten</button><button class="linkbtn mute" onclick="report()">Melden</button>`}</div>`}
      </article>`).join("") : `<div class="empty" style="margin-top:10px">Noch keine Fragen zu diesem Modell. Stell die erste!</div>`}
    ${qs.length > 3 ? `<button class="linkbtn" onclick="S.qaAll=!S.qaAll;keep(()=>0)">${S.qaAll ? "Weniger zeigen" : `Alle ${qs.length} Fragen zeigen`}</button>` : ""}</div></details>`;
}
function askQ(i){ const t = document.getElementById("qaText").value.trim(); if (!t) return; const st = myStats();
  S.myQ = [{id: Date.now(), model: M[i].n, t, h: st.h, ins: st.ins, shoe: st.shoe, len: st.len, d: new Date().toLocaleDateString("de-CH", {day:"2-digit", month:"2-digit", year:"numeric"}), a: []}, ...(S.myQ||[])];
  S.qaOpen = false; keep(()=>0); toast("Frage gestellt. Wir sagen dir Bescheid, wenn jemand antwortet."); }
function answerQ(id){ const t = document.getElementById("ansText").value.trim(); if (!t) return;
  keep(() => { S.myAns = {...(S.myAns||{})}; S.myAns[id] = [...(S.myAns[id]||[]), t]; S.ansOpen = null; }); toast("Antwort veröffentlicht"); }
function delQ(id){ keep(() => { S.myQ = (S.myQ||[]).filter(q => q.id !== id); }); toast("Frage gelöscht"); }

/* ---------- Nach der Lieferung bewerten ---------- */
function reviewInvite(o){
  const done = k => (S.myRev||[]).some(r => r.nr === o.nr && r.k === k);
  return `<div class="box rvinv"><h3>Wie passt sie?</h3><p class="sub" style="font-size:13.5px">Deine Bewertung hilft Frauen in deiner Grösse beim Bestellen.</p>
    ${o.items.map((c,k) => `<div class="kv"><span>${M[c.i].n}<small class="dim">gekürzt auf ${c.len} cm</small></span>${done(k) ? `<b class="okmsg" style="margin:0">✓ Bewertet</b>` : `<button class="cta rose" style="width:auto;min-height:40px;padding:8px 16px;font-size:14px" onclick="S.rv={nr:${o.nr},k:${k},fl:'',fw:'',showH:${C().showH!==false},anon:${!!C().anon}};go('review')">Bewerten</button>`}</div>`).join("")}</div>`;
}
function review(){
  const o = orderOf(S.rv?.nr), c = o?.items[S.rv.k]; if (!c) return hd()+`<main><h1>Nichts zu bewerten</h1></main>`;
  const rv = S.rv, m = M[c.i], h = myH();
  const ch = (key, arr) => `<div class="opts" style="margin:6px 0 14px">${arr.map(([k,t]) => `<button type="button" class="${rv[key]===k?"on":""}" onclick="S.rv.${key}='${k}';keep(()=>0)" aria-pressed="${rv[key]===k}">${t}</button>`).join("")}</div>`;
  const shown = (rv.anon ? "Anonym" : esc(C().name || S.user?.name || "Dein Vorname")) + (rv.showH && h ? " · " + mFmt(h) : "");
  return `<button class="back" onclick="go('track')">‹ Bestellung</button><main><h1>Wie passt sie?</h1><p class="sub">${m.n} · Grösse ${c.sz} · gekürzt auf ${c.len} cm</p>
    <form onsubmit="event.preventDefault();sendReview()">
    <div class="box"><span class="lbl">Länge</span>${ch("fl", [["kurz","Zu kurz"],["genau","Passt genau"],["lang","Zu lang"]])}
      <span class="lbl">Bund</span>${ch("fw", [["eng","Zu eng"],["passt","Passt"],["weit","Zu weit"]])}
      <label class="fld">Was sollen andere wissen? (freiwillig)<textarea id="rvText" rows="3" maxlength="500" placeholder="z.B. mit welchen Schuhen du sie trägst">${esc(rv.t||"")}</textarea></label>
      <button type="button" class="ghost" style="margin-top:10px" onclick="soon()">Foto hinzufügen</button></div>
    <div class="box"><h3>Was andere sehen</h3>
      <div class="post" style="border:0;padding:4px 0 10px">${av(rv.anon ? "A" : (C().name || S.user?.name || "D"))}<div class="grow"><b>${shown}</b><span class="dim" style="display:block">Bestellt: ${c.len} cm</span></div></div>
      <label class="agb"><input type="checkbox" ${rv.showH?"checked":""} onchange="S.rv.showH=this.checked;keep(()=>0)" ${h?"":"disabled"}><span>Meine Körpergrösse zeigen${h?"":" (noch nicht gemessen)"}</span></label>
      <label class="agb"><input type="checkbox" ${rv.anon?"checked":""} onchange="S.rv.anon=this.checked;keep(()=>0)"><span>Anonym bewerten</span></label>
      <label class="agb"><input type="checkbox" id="rvOk" required><span>Ich bin einverstanden, dass meine Bewertung für andere Kundinnen sichtbar ist. Ich kann sie jederzeit löschen.</span></label></div>
    <button class="cta" type="submit" style="margin-bottom:16px">Bewertung veröffentlichen</button></form></main>`;
}
function sendReview(){
  const rv = S.rv, o = orderOf(rv.nr), c = o.items[rv.k], t = document.getElementById("rvText").value.trim();
  if (!rv.fl || !rv.fw){ toast("Bitte Länge und Bund wählen"); return; }
  const b = bodyLen();
  S.myRev = [...(S.myRev||[]), {id: Date.now(), nr: rv.nr, k: rv.k, model: M[c.i].n, who: C().name || S.user?.name || "Du", anon: rv.anon, showH: rv.showH, h: myH(),
    ins: rv.showH && b != null ? Math.round(b) : null, len: c.len, shoe: pick(SHOES, c.shoe || "sneaker")[1], fl: rv.fl, fw: rv.fw, t, d: new Date().toLocaleDateString("de-CH", {day:"2-digit", month:"2-digit", year:"numeric"})}];
  S.rv = null; go("track"); toast("Danke! Deine Bewertung ist online.");
}

/* ---------- Einladung nach dem Scan ---------- */
/* Nach dem Scan: So sitzt das gewählte Modell bei Frauen mit ähnlicher Grösse */
function commInvite(m){
  const h = myH(), i = m ? mIdx(m.n) : -1;
  const all = m ? REVIEWS.filter(r => r.model === m.n) : [];
  const near = h ? all.filter(r => r.h && Math.abs(r.h - h) <= 3) : [];
  const list = (near.length ? near : all).slice().sort((a, b) => (b.hb || 0) - (a.hb || 0)).slice(0, 2);
  const ok = (near.length ? near : all).filter(r => r.fl === "genau").length;
  return `<div class="box"><h3>So sitzt sie bei Frauen wie dir</h3>
    ${!m || !all.length ? `<p class="sub" style="font-size:13.5px">Noch keine Bewertungen für dieses Modell.</p>`
      : `<p class="sub" style="font-size:13.5px">${near.length ? `${near.length} Frauen zwischen ${mFmt(h-3)} und ${mFmt(h+3)} haben die ${m.n} bewertet. ${ok} von ${near.length} sagen: Länge passt genau.` : `${all.length} Frauen haben die ${m.n} bewertet. ${ok} von ${all.length} sagen: Länge passt genau.`}</p>
      ${list.map(r => `<div class="rv">${av(r.who)}<div class="grow"><b>${esc(r.who)}${r.h ? ` · ${mFmt(r.h)}` : ""}</b><span class="dim" style="display:block">Bestellt: ${r.len} cm · ${r.shoe}</span>${r.t ? `<p>${esc(r.t)}</p>` : ""}</div></div>`).join("")}
      ${i >= 0 ? `<button class="linkbtn" onclick="(S.op=S.op||{}).rv=true;go('detail',${i});setTimeout(()=>document.getElementById('fitrv')?.scrollIntoView({behavior:'smooth'}),60)">Alle Bewertungen ›</button>` : ""}`}
    <button class="ghost" style="margin-top:10px" onclick="openLooks(true)">Looks in meiner Grösse ansehen</button></div>`;
}

/* ---------- Profil ---------- */
function commProfileBox(){
  const c = C(), n = (S.myRev||[]).length + (S.myQ||[]).length + Object.values(S.myPosts||{}).reduce((a,x) => a + x.length, 0) + Object.values(S.myAns||{}).reduce((a,x) => a + x.length, 0);
  if (!c.joined) return `<div class="box"><h3>Community</h3><p class="sub" style="font-size:13.5px">Teile, wie deine Hosen sitzen, und tausch dich mit Frauen in deiner Grösse aus.</p><button class="ghost" onclick="joinSheet()">Community beitreten</button></div>`;
  return `<div class="box"><div class="row"><h3>Community</h3><button class="linkbtn" onclick="joinSheet()">Bearbeiten</button></div>
    <div class="kv"><span>Ich erscheine als</span><b>${esc(myName())}</b></div>
    <div class="kv"><span>Körpergrösse sichtbar</span><b>${c.showH ? "Ja" : "Nein"}</b></div>
    <div class="kv"><span>Meine Beiträge und Bewertungen</span><b>${n}</b></div>
    ${S.leaveAsk ? `<p class="sub" style="font-size:13px;margin-top:8px">Austreten und alle deine Beiträge, Bewertungen und Stimmen löschen?</p><div class="row" style="gap:8px"><button class="ghost" onclick="S.leaveAsk=false;keep(()=>0)">Abbrechen</button><button class="cta danger" onclick="leaveComm()">Ja, löschen</button></div>`
      : `<button class="ghost" style="margin-top:10px" onclick="S.leaveAsk=true;keep(()=>0)">Austreten und Beiträge löschen</button>`}</div>`;
}
function leaveComm(){ Object.assign(S, {comm:{joined:false, anon:false, showH:true, name:""}, myRev:[], myPosts:{}, myGroups:[], votes:{}, likes:[], myQ:[], myAns:{}, helpful:[], leaveAsk:false}); keep(()=>0); toast("Du bist ausgetreten. Deine Beiträge sind gelöscht."); }

/* ---------- Beitreten (Bottom Sheet) ---------- */
function closeJoin(){ const a = document.getElementById("commsheet"); if (a) a.remove(); }
function joinSheet(){
  closeJoin(); const c = C(), d = document.createElement("div"); d.id = "commsheet"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Der Community beitreten");
  d.onclick = e => { if (e.target === d) closeJoin(); };
  d.innerHTML = `<form class="asksheet" onsubmit="event.preventDefault();doJoin()"><h3>${c.joined ? "Community-Einstellungen" : "Der Community beitreten"}</h3>
    <p class="sub" style="margin:0;font-size:13.5px">Du entscheidest, was andere Kundinnen von dir sehen. Alles lässt sich später ändern oder löschen.</p>
    <label class="fld">Vorname<input id="cjName" autocomplete="given-name" maxlength="30" value="${esc(c.name || S.user?.name || "")}" placeholder="z.B. Anna"></label>
    <label class="agb" style="margin:0"><input type="checkbox" id="cjAnon" ${c.anon?"checked":""}><span>Anonym auftreten statt mit Vorname</span></label>
    <label class="agb" style="margin:0"><input type="checkbox" id="cjH" ${c.showH!==false?"checked":""}><span>Meine Körpergrösse bei Beiträgen zeigen. Sie hilft anderen am meisten.</span></label>
    <div class="note" style="margin:0"><b>Community-Regeln</b><ul class="crules"><li>Respektvoll bleiben</li><li>Keine Kommentare über Körper anderer</li><li>Unpassendes melden, das Team prüft es</li><li>Deine Beiträge kannst du jederzeit löschen</li></ul></div>
    ${c.joined ? "" : `<label class="agb" style="margin:0"><input type="checkbox" required><span>Ich halte mich an die Regeln.</span></label>`}
    <p class="demo" style="margin:0">Prototyp: Alles bleibt auf diesem Gerät. In der echten App sehen andere Kundinnen deine Beiträge.</p>
    <div class="row" style="gap:8px"><button type="button" class="ghost" onclick="closeJoin()">${c.joined ? "Abbrechen" : "Später"}</button><button class="cta" type="submit">${c.joined ? "Speichern" : "Beitreten"}</button></div></form>`;
  document.body.appendChild(d);
  d.querySelector("input")?.focus();
}
function doJoin(){
  const was = C().joined, name = document.getElementById("cjName").value.trim(), anon = document.getElementById("cjAnon").checked;
  if (!name && !anon){ toast("Bitte Vorname eingeben oder anonym wählen"); return; }
  S.comm = {joined: true, name, anon, showH: document.getElementById("cjH").checked};
  closeJoin(); keep(()=>0); toast(was ? "Gespeichert" : "Willkommen in der Community!");
}

/* ---------- Englisch (wird in I18N_EN eingefügt) ---------- */
const COMMUNITY_EN = {
"Looks von Kundinnen": "Customer looks", "Alle Looks ansehen": "See all looks", "‹ Shop": "‹ Shop", "‹ Gruppen": "‹ Groups",
"Frauen zwischen # und # m zeigen, wie ihre Hosen sitzen.": "Women between # and # m show how their trousers fit.",
"Tausch dich mit Frauen aus, die ähnliche Fragen haben.": "Swap tips with women who have similar questions.",
"Fragen zur Passform stellen und beantworten": "Ask and answer questions about fit",
"So sitzt sie bei Frauen wie dir": "How it fits women like you", "Alle Bewertungen ›": "All reviews ›", "# beigetreten ›": "# joined ›",
"# Frauen zwischen # m und # m haben die @ bewertet. # von # sagen: Länge passt genau.": "# women between # m and # m have reviewed the @. # of # say: length fits exactly.",
"# Frauen haben die @ bewertet. # von # sagen: Länge passt genau.": "# women have reviewed the @. # of # say: length fits exactly.",
"Community": "Community", "Looks": "Looks", "Gruppen": "Groups", "Mitbestimmen": "Have your say",
"Frauen zwischen # und # m zeigen, wie ihre Hosen sitzen, und tauschen Tipps aus.": "Women between # and # m show how their trousers fit and swap tips.",
"Mach mit": "Join in", "Teile, wie deine Hose sitzt": "Share how your trousers fit",
"Looks und Bewertungen von Frauen in deiner Grösse": "Looks and reviews from women your height",
"Gruppen für grosse und kleine Frauen": "Groups for tall and petite women",
"Bestimme mit, welches Modell als Nächstes kommt": "Help decide which style comes next",
"Community beitreten": "Join the community", "Freiwillig. Du entscheidest, was andere von dir sehen.": "Optional. You decide what others see about you.",
"Beispielinhalte für den Prototyp": "Sample content for the prototype",
"+ Meinen Look teilen": "+ Share my look", "Alle": "All", "In meiner Grösse": "My height", "Büro": "Office", "Freizeit": "Casual",
"Mach zuerst den Längen-Scan oder trag deine Körpergrösse im Profil ein, dann zeigen wir dir Frauen in deiner Grösse.": "Do the length scan first or add your height in your profile, and we'll show you women your height.",
"Zum Scan": "To the scan", "Frauen zwischen # und #": "Women between # and #", "Noch keine Looks in deiner Grösse. Sei die Erste!": "No looks at your height yet. Be the first!",
"Look gefällt mir": "Like this look", "# gefällt das": "# likes", "Zur Hose ›": "See the trousers ›", "Sneaker": "Sneakers", "Flach": "Flat", "Absatz": "Heel",
"Aus der Community": "From the community", "Frauen in deiner Grösse zeigen, wie ihre Hosen sitzen.": "Women your height show how their trousers fit.", "Zur Community": "Go to the community",
"Beigetreten": "Joined", "# Mitglieder": "# members", "# Mitglieder · # Beiträge": "# members · # posts", "Ansehen ›": "View ›",
"Gross (ab # m)": "Tall (from # m)", "Petite (bis # m)": "Petite (up to # m)", "Büro-Looks": "Office looks", "Pflege & Stoffe": "Care & fabrics",
"Tipps für lange Beine: Längen, Schuhe und Schnitte, die wirklich passen.": "Tips for long legs: lengths, shoes and cuts that really fit.",
"Kein Umnähen mehr: was bei kleinen Grössen gut aussieht.": "No more alterations: what looks good on petite women.",
"Stoffhosen kombinieren, für Arbeit und Termine.": "Styling tailored trousers for work and meetings.",
"Waschen, Bügeln, Einlaufen: Erfahrungen mit Leinen, Wolle und Denim.": "Washing, ironing, shrinking: experiences with linen, wool and denim.",
"‹ Community": "‹ Community", "✓ Beigetreten · Austreten": "✓ Joined · Leave", "Gruppe beitreten": "Join group", "Gruppe beigetreten": "Joined the group",
"Regeln: respektvoll bleiben, keine Kommentare über Körper anderer. Unpassendes kannst du melden, das Team prüft es.": "Rules: be respectful, no comments on other people's bodies. You can report anything inappropriate and the team will review it.",
"Neuer Beitrag": "New post", "Frag die Gruppe oder teile einen Tipp": "Ask the group or share a tip", "Posten": "Post", "Erscheint als *": "Appears as *",
"gerade eben": "just now", "vor # Std.": "# hrs ago", "gestern": "yesterday", "vor # Tagen": "# days ago", "vor # Tag": "# day ago",
"# Antworten": "# replies", "Melden": "Report", "Löschen": "Delete", "Team": "Team", "Cutforia-Team": "Cutforia team",
"Beitrag veröffentlicht": "Post published", "Beitrag gelöscht": "Post deleted",
"Danke. Das Team prüft den Beitrag innerhalb von # Stunden.": "Thank you. The team will review the post within # hours.",
"Welches Modell sollen wir als Nächstes machen?": "Which style should we make next?", "Culotte aus Leinen": "Linen culottes", "Schwarze Bootcut-Jeans": "Black bootcut jeans",
"Weite Wollhose in Grau": "Wide grey wool trousers", "Jumpsuit aus Denim": "Denim jumpsuit",
"Welche Schuhhöhe sollen wir beim Berechnen zusätzlich anbieten?": "Which shoe height should we add to the length calculation?",
"Plateau-Sneaker, # cm": "Platform sneakers, # cm", "Absatz # cm": "Heel # cm", "Ballerinas, # cm": "Ballet flats, # cm",
"Deine Stimme": "Your vote", "# Stimmen · Das Team zählt jeden Monat aus und schreibt hier, was daraus wird.": "# votes · The team counts every month and posts here what happens next.",
"Danke für deine Stimme": "Thanks for voting",
"Frauen in deiner Grösse": "Women your height", "# von # sagen: Länge passt genau": "# of # say: length fits exactly", "# von #": "# of #", "sagen: Länge passt genau": "say: length fits exactly",
"Noch keine Bewertungen für dieses Modell.": "No reviews for this style yet.", "# bis # (#)": "# to # (#)", "Alle (#)": "All (#)",
"Mach den Längen-Scan oder trag deine Körpergrösse im Profil ein, dann zeigen wir dir zuerst Frauen in deiner Grösse.": "Do the length scan or add your height in your profile, and we'll show you women your height first.",
"Du": "You", "Bestellt: # cm": "Ordered: # cm", "Innenbein # cm": "Inside leg # cm",
"Länge passt genau": "Length fits exactly", "Etwas lang": "A little long", "Etwas kurz": "A little short", "Bund passt": "Waist fits", "Bund eng": "Waist tight", "Bund weit": "Waist loose",
"Noch keine Bewertung von Frauen zwischen # und # für dieses Modell.": "No reviews from women between # and # for this style yet.", "Alle zeigen": "Show all",
"Looks in deiner Grösse ansehen ›": "See looks at your height ›", "Bewertung gelöscht": "Review deleted",
"Wie passt sie?": "How does it fit?", "Deine Bewertung hilft Frauen in deiner Grösse beim Bestellen.": "Your review helps women your height order.",
"gekürzt auf # cm": "shortened to # cm", "✓ Bewertet": "✓ Reviewed", "Bewerten": "Review", "Nichts zu bewerten": "Nothing to review", "‹ Bestellung": "‹ Order",
"Grösse #": "Size #", "Länge": "Length", "Bund": "Waist", "Zu kurz": "Too short", "Passt genau": "Fits exactly", "Zu lang": "Too long", "Zu eng": "Too tight", "Passt": "Fits", "Zu weit": "Too loose",
"Was sollen andere wissen? (freiwillig)": "What should others know? (optional)", "z.B. mit welchen Schuhen du sie trägst": "e.g. which shoes you wear them with",
"Foto hinzufügen": "Add photo", "Was andere sehen": "What others see", "Dein Vorname": "Your first name", "Anonym": "Anonymous",
"Meine Körpergrösse zeigen": "Show my height", "Meine Körpergrösse zeigen (noch nicht gemessen)": "Show my height (not measured yet)", "Anonym bewerten": "Review anonymously",
"Ich bin einverstanden, dass meine Bewertung für andere Kundinnen sichtbar ist. Ich kann sie jederzeit löschen.": "I agree that my review is visible to other customers. I can delete it at any time.",
"Bewertung veröffentlichen": "Publish review", "Bitte Länge und Bund wählen": "Please choose length and waist", "Danke! Deine Bewertung ist online.": "Thank you! Your review is live.",
"Frauen um # m zeigen in der Community, wie ihre Hosen sitzen. Möchtest du deine Erfahrung später auch teilen?": "Women around # m show in the community how their trousers fit. Would you like to share your experience later too?",
"Frauen in deiner Grösse zeigen in der Community, wie ihre Hosen sitzen. Möchtest du deine Erfahrung später auch teilen?": "Women your height show in the community how their trousers fit. Would you like to share your experience later too?",
"Looks in meiner Grösse ansehen": "See looks at my height",
"Teile, wie deine Hosen sitzen, und tausch dich mit Frauen in deiner Grösse aus.": "Share how your trousers fit and swap tips with women your height.",
"Bearbeiten": "Edit", "Ich erscheine als": "I appear as", "Körpergrösse sichtbar": "Height visible", "Ja": "Yes", "Nein": "No", "Meine Beiträge und Bewertungen": "My posts and reviews",
"Austreten und alle deine Beiträge, Bewertungen und Stimmen löschen?": "Leave and delete all your posts, reviews and votes?",
"So sitzt sie bei anderen": "How it fits on others", "Bewertung von * ansehen": "See review by *", "Foto von * in @": "Photo of * in @",
"Hilfreich (#)": "Helpful (#)", "# m": "# m", "✓ Hilfreich (#)": "✓ Helpful (#)",
"Danke, Laura! Die @ fällt am Bund eher schmal aus. Für einen Umtausch in Grösse # genügt eine Nachricht, die Länge übernehmen wir.": "Thanks, Laura! The @ is a little narrow at the waist. To exchange it for a size #, just send us a message and we'll keep the length.",
"Guter Hinweis! Die Schuhe ändern die Länge um bis zu # cm. Stell sie unter dem Bild ein, dann rechnen wir neu.": "Good point! Your shoes change the length by up to # cm. Set them under the picture and we'll recalculate.",
"Danke! Wer bei der Chino zwischen zwei Grössen liegt, nimmt besser die kleinere. Das steht jetzt auch in der Grössentabelle.": "Thanks! If you're between two sizes in the chino, choose the smaller one. It's now in the size chart too.",
"Danke, Claudia! Passt die Länge nicht, gilt die Passform-Garantie: Wir schicken dir eine neue Hose in der richtigen Länge.": "Thanks, Claudia! If the length doesn't fit, the fit guarantee applies: we'll send you a new pair in the right length.",
"Danke, Leonie, schön, dass der Umtausch geklappt hat. Tipp: Bei Canvas lieber # cm länger wählen, der Stoff fällt etwas steifer.": "Thanks, Leonie, glad the exchange worked. Tip: with canvas choose # cm longer, the fabric falls a little stiffer.",
"Passt das zu mir?": "Will it fit me?", "Frag Frauen in deiner Grösse, die die Hose schon haben, oder unser Team.": "Ask women your height who already own them, or our team.",
"Deine Frage": "Your question", "z.B. Wird sie mit Sneakern zu lang?": "e.g. Will they be too long with sneakers?", "Wird angehängt: *": "Attached: *", "noch keine Masse": "no measurements yet",
"Länge messen": "Measure length", "Frage stellen": "Ask a question", "Hat die Hose": "Owns them", "In deiner Grösse": "Your height",
"Innenbein # cm": "Inside leg # cm", "möchte # cm": "wants # cm",
"Wartet auf Antworten. Wir zeigen sie Frauen in deiner Grösse, die das Modell haben.": "Waiting for answers. We'll show it to women your height who own this style.",
"Deine Antwort": "Your answer", "Antworten": "Reply", "Noch keine Fragen zu diesem Modell. Stell die erste!": "No questions about this style yet. Ask the first one!",
"Weniger zeigen": "Show less", "Alle # Fragen zeigen": "Show all # questions",
"Frage gestellt. Wir sagen dir Bescheid, wenn jemand antwortet.": "Question posted. We'll let you know when someone answers.", "Antwort veröffentlicht": "Answer published", "Frage gelöscht": "Question deleted",
"Wird die @ bei # cm mit Sneakern zu lang wirken?": "Will the @ look too long at # cm with sneakers?",
"Reichen # cm bei flachen Schuhen, oder brauche ich mehr?": "Is # cm enough with flat shoes, or do I need more?",
"Läuft die Jeans beim Waschen ein?": "Do the jeans shrink in the wash?", "Ist der Bund eher weit oder eng?": "Is the waist more loose or tight?",
"Wie viel Stretch hat die Chino?": "How much stretch does the chino have?", "Kann ich sie auch mit Sneakern tragen, wenn ich für Absatz bestelle?": "Can I wear them with sneakers if I order for heels?",
"Knittert das Leinen stark?": "Does the linen crease a lot?", "Wie steif ist der Canvas am Anfang?": "How stiff is the canvas at first?",
"Bei @ empfehlen wir «Knapp über dem Boden». Die App rechnet deine Schuhe schon mit, du kannst der berechneten Länge vertrauen.": "For the @ we recommend «Just above the floor». The app already includes your shoes, so you can trust the calculated length.",
"Ein wenig. Für Baumwoll-Denim rechnen wir # cm Zugabe ein, die ist in der berechneten Länge schon drin.": "A little. For cotton denim we add # cm, which is already included in the calculated length.",
"# % Elastan, also leichter Stretch. Am Bund gibt sie nach dem ersten Tragen etwas nach.": "# % elastane, so light stretch. The waist gives a little after the first wear.",
"Bestell für die Schuhe, die du am häufigsten trägst. Mit Sneakern ist sie sonst etwa # cm zu lang.": "Order for the shoes you wear most. With sneakers they'd otherwise be about # cm too long.", "Abbrechen": "Cancel", "Ja, löschen": "Yes, delete",
"Austreten und Beiträge löschen": "Leave and delete my posts", "Du bist ausgetreten. Deine Beiträge sind gelöscht.": "You have left. Your posts have been deleted.",
"Der Community beitreten": "Join the community", "Community-Einstellungen": "Community settings",
"Du entscheidest, was andere Kundinnen von dir sehen. Alles lässt sich später ändern oder löschen.": "You decide what other customers see about you. You can change or delete everything later.",
"Vorname": "First name", "z.B. Anna": "e.g. Anna", "Anonym auftreten statt mit Vorname": "Appear anonymously instead of with my first name",
"Meine Körpergrösse bei Beiträgen zeigen. Sie hilft anderen am meisten.": "Show my height on my posts. It helps others the most.",
"Community-Regeln": "Community rules", "Respektvoll bleiben": "Be respectful", "Keine Kommentare über Körper anderer": "No comments on other people's bodies",
"Unpassendes melden, das Team prüft es": "Report anything inappropriate and the team will review it", "Deine Beiträge kannst du jederzeit löschen": "You can delete your posts at any time",
"Ich halte mich an die Regeln.": "I'll follow the rules.",
"Prototyp: Alles bleibt auf diesem Gerät. In der echten App sehen andere Kundinnen deine Beiträge.": "Prototype: everything stays on this device. In the real app, other customers will see your posts.",
"Später": "Later", "Speichern": "Save", "Beitreten": "Join", "Gespeichert": "Saved", "Willkommen in der Community!": "Welcome to the community!",
"Bitte Vorname eingeben oder anonym wählen": "Please enter a first name or choose anonymous", "noch nicht gemessen": "not measured yet", "Favoriten": "Favourites", "‹ Profil": "‹ Profile"
};
