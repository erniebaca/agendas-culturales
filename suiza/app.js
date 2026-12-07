/* Eventos en Vaud y Ginebra — se carga desde GitHub (jsDelivr) por el cascarón de Netlify.
   Eventos: data/suiza.json (lo actualiza la tarea de los jueves). Clima: Open-Meteo. */
(function(){
const DATA=window.AGENDA_DATA||'https://raw.githubusercontent.com/erniebaca/agendas-culturales/main/data/suiza.json';
const WINDOW=10, TZ='Europe/Zurich';
const CITIES={GE:{name:'Genève',lat:46.2044,lon:6.1432},VD:{name:'Lausanne',lat:46.5197,lon:6.6323},NY:{name:'Nyon',lat:46.3833,lon:6.2396}};
/* Zonas: GE = cantón de Ginebra; LC = La Côte (distritos de Nyon y Morges); LR = Lausana, Riviera y resto de Vaud */
/* Distancia en auto desde Nyon: cada evento usa su campo min (minutos) o, si no lo tiene, el de su pueblo */
const BANDS={'20':{es:'Hasta 20 min',en:'Up to 20 min',fr:'Jusqu’à 20 min',max:20},'60':{es:'Hasta 1 h',en:'Up to 1 h',fr:'Jusqu’à 1 h',max:60},all:{es:'Todo',en:'All',fr:'Tout',max:1e9}};
const TOWNS=[[/Céligny/i,12],[/Versoix/i,20],[/Pléiades|Blonay|Vevey|Tour-de-Peilz|Corseaux/i,50],[/Rochers-de-Naye|Montreux|Clarens|Veytaux|Chillon/i,55],
 [/Glacier 3000|Diablerets|Villars|Gryon|Leysin|Mosses|Lécherette/i,90],[/Évian|Evian/i,70],[/Thonon/i,60],[/Annecy/i,60],[/Yvoire/i,50],
 [/\bNyon|Prangins|Eysins|Duillier/i,5],[/\bCrans\b/i,8],[/Gland|Vich|Coinsins|Signy|Grens|Trélex|Genolier|Givrins|Begnins|Arzier|Le Muids|Gingins|Chéserex|Borex/i,12],
 [/Founex|Bogis|Commugny|Coppet|Tannay|\bMies\b/i,12],[/Rolle|Perroy|Mont-sur-Rolle|Bursins/i,15],[/Divonne/i,15],[/Saint-Cergue|St-Cergue/i,20],[/Allaman/i,20],
 [/La Dôle|\bDôle/i,25],[/Aubonne|Saint-Prex|St-Prex|Morges/i,25],[/Ferney|\bGex\b|Saint-Genis|Meyrin|CERN|Grand-Saconnex|Arena de Genève/i,25],
 [/Saint-Julien/i,35],[/Lélex|Crozet|Monts Jura|Mijoux|Faucille/i,40],[/Annemasse|Ville-la-Grand/i,40],
 [/Lausanne|Ouchy|Plateforme 10|Pully|Prilly|Renens|Crissier|Ecublens|Beaulieu|Vidy|Montbenon|Flon|Montchoisi|Riponne/i,40]];
const minOf=e=>{if(typeof e.min==='number')return e.min;const s=(e.v||'')+' '+(e.m||'');for(const[re,m]of TOWNS)if(re.test(s))return m;return e.k==='GE'?30:45};
const BADGE={GE:1,VD:1,FR:1};

const CATS={
 es:{pop:'Pop y rock',clas:'Clásica y ópera',cine:'Cine',museo:'Museos',esc:'Teatro y familia',expo:'Ferias y mercados',aire:'Aire libre y nieve',escuela:'Escuela internacional',fiesta:'Fiestas y tradiciones'},
 en:{pop:'Pop & rock',clas:'Classical & opera',cine:'Film',museo:'Museums',esc:'Theatre & family',expo:'Fairs & markets',aire:'Outdoors & snow',escuela:'International School',fiesta:'Festivals & traditions'},
 fr:{pop:'Pop & rock',clas:'Classique & opéra',cine:'Cinéma',museo:'Musées',esc:'Théâtre & famille',expo:'Foires & marchés',aire:'Plein air & neige',escuela:'École internationale',fiesta:'Fêtes & traditions'}};
const TX={
 es:{h1:'¿Qué hacemos?',place:'Nyon, Vaud, Ginebra y alrededores',title:'Eventos en Vaud y Ginebra',all:'Todo',days10:'10 días',today:'Hoy',allc:'Todos',and:'y',tbc:'hora por confirmar',until:'hasta el',book:'Reservar',info:'Ver información',map:'Mapa',empty:'Nada de esta categoría este día.',from:'Del',to:'al',pick:'Elegir día',filter:'Filtrar por tipo',loc:'es-ES',hl:'es',loading:'Cargando eventos…',fail:'No se pudieron cargar los eventos. Probá de nuevo en un rato.',out:'Al aire libre',shields:'Escudos de Ginebra, Vaud y Francia',zone:'Distancia en auto desde Nyon',fromNyon:'Desde Nyon',snow:'Nieve',snowNew:'nevaron {n} cm',slopes:'Estado de pistas',snowTip:'Nieve medida ahora por Open-Meteo a {a} m',kids:'Con chicos',kidsOn:'Solo planes con chicos',kidsAge:'desde {n} años',kidsEmpty:'Nada con chicos de este tipo este día.'},
 en:{h1:'What shall we do?',place:'Nyon, Vaud, Geneva and around',title:'Events in Vaud and Geneva',all:'All',days10:'10 days',today:'Today',allc:'All',and:'and',tbc:'time TBC',until:'until',book:'Book',info:'More info',map:'Map',empty:'Nothing in this category on this day.',from:'From',to:'to',pick:'Choose a day',filter:'Filter by type',loc:'en-GB',hl:'en',loading:'Loading events…',fail:'Events could not be loaded. Please try again later.',out:'Outdoors',shields:'Coats of arms of Geneva, Vaud and France',zone:'Driving time from Nyon',fromNyon:'From Nyon',snow:'Snow',snowNew:'{n} cm fresh',slopes:'Slope status',snowTip:'Current snow depth from Open-Meteo at {a} m',kids:'With kids',kidsOn:'Only plans with kids',kidsAge:'ages {n}+',kidsEmpty:'Nothing for kids of this type on this day.'},
 fr:{h1:'On fait quoi ?',place:'Nyon, Vaud, Genève et environs',title:'Événements Vaud et Genève',all:'Tout',days10:'10 jours',today:'Auj.',allc:'Tous',and:'et',tbc:'heure à confirmer',until:'jusqu’au',book:'Réserver',info:'Plus d’infos',map:'Carte',empty:'Rien dans cette catégorie ce jour-là.',from:'Du',to:'au',pick:'Choisir un jour',filter:'Filtrer par type',loc:'fr-CH',hl:'fr',loading:'Chargement des événements…',fail:'Impossible de charger les événements. Réessayez plus tard.',out:'En plein air',shields:'Armoiries de Genève, de Vaud et de France',zone:'Temps en voiture depuis Nyon',fromNyon:'Depuis Nyon',snow:'Neige',snowNew:'{n} cm de fraîche',slopes:'État des pistes',snowTip:'Neige mesurée maintenant par Open-Meteo à {a} m',kids:'En famille',kidsOn:'Seulement les sorties en famille',kidsAge:'dès {n} ans',kidsEmpty:'Rien en famille de ce type ce jour-là.'}};
const WXT={es:['despejado','nubes y claros','nublado','niebla','lluvia','nieve','tormenta'],en:['clear','partly cloudy','cloudy','fog','rain','snow','storm'],fr:['dégagé','éclaircies','couvert','brouillard','pluie','neige','orage']};
function wxk(c){return c<=1?0:c===2?1:c===3?2:c<=48?3:(c>=71&&c<=77)||c===85||c===86?5:c>=95?6:4}
const WXS=['☀︎','⛅︎','☁︎','≋','☂︎','❄︎','⚡︎'];

let lang='es';
try{const s=localStorage.getItem('agendaLangCH');const n=(navigator.language||'').toLowerCase();lang=s||(n.startsWith('fr')?'fr':n.startsWith('en')?'en':'es')}catch(_){}
const tx=k=>TX[lang][k];
const L=(e,k)=>(e[lang]&&e[lang][k])||e[k];
const LR=(e,k)=>(e[lang]&&e[lang][k])||(e.r&&e.r[k]);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAP=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', Suisse');

const iso=d=>d.toISOString().slice(0,10);
const todayISO=new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(new Date());
const base=new Date(todayISO+'T12:00:00Z');
const days=[...Array(WINDOW+1)].map((_,i)=>{const d=new Date(base);d.setUTCDate(d.getUTCDate()+i);return iso(d)});
const wd=s=>new Date(s+'T12:00:00Z').getUTCDay();
const fmt=(s,o)=>new Date(s+'T12:00:00Z').toLocaleDateString(tx('loc'),{timeZone:'UTC',...o});

let SNOW={}, EV=[], J=null, WX={GE:{},VD:{},NY:{}}, cat='all', pick='all', state='loading', band='all', kids=false;
try{cat=localStorage.getItem('agendaCatCH')||'all';band=localStorage.getItem('agendaDistCH')||'all';kids=localStorage.getItem('agendaKidsCH')==='1'}catch(_){}
if(band==='45')band='60';if(!BANDS[band])band='all';

const SHIELDS=`<svg class="logo" viewBox="0 0 280 124" role="img" aria-label="">
<defs><path id="sh" d="M4 4H96V58C96 88 72 108 50 120C28 108 4 88 4 58Z"/>
<clipPath id="cg"><use href="#sh"/></clipPath><clipPath id="cv"><use href="#sh"/></clipPath><clipPath id="cf"><use href="#sh"/></clipPath></defs>
<g clip-path="url(#cg)">
<rect x="0" y="0" width="50" height="124" fill="#f2b705"/><rect x="50" y="0" width="50" height="124" fill="#d52b1e"/>
<g fill="#151515">
<circle cx="43" cy="27" r="6.5"/><path d="M37 25l-7 2.5 7 2z" fill="#d52b1e"/>
<path d="M39 20l2-6 2.5 4 2.5-4 2.5 4 1.5-4V20z"/>
<path d="M50 33C41 33 37 39 36 46L50 52Z"/>
<path d="M48 38L12 30L15 36L9 38L15 42L8 46L16 49L11 54L20 55L17 61L50 56Z"/>
<path d="M50 50C42 52 38 62 41 76L50 84Z"/>
<path d="M44 74L36 88L42 86L40 94L46 86L50 92V80Z"/>
</g>
<path d="M38 84l-6 4 5 1-3 5 6-3" fill="none" stroke="#d52b1e" stroke-width="2.4" stroke-linejoin="round"/>
<g fill="#f2b705"><rect x="68.5" y="26" width="5" height="58" rx="1.5"/>
<path d="M73.5 26h12v5h-4v4h4v6h-12z"/>
<circle cx="71" cy="92" r="9.5" fill="none" stroke="#f2b705" stroke-width="5"/></g>
</g>
<use href="#sh" fill="none" stroke="#151515" stroke-width="2.5"/>
<g transform="translate(90 0)">
<g clip-path="url(#cv)"><rect x="0" y="0" width="100" height="58" fill="#fff"/><rect x="0" y="58" width="100" height="70" fill="#007a3d"/></g>
<text x="50" y="27" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="800" font-size="12.5" fill="#d9a400">LIBERTÉ</text>
<text x="50" y="44" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="800" font-size="12.5" fill="#d9a400">ET PATRIE</text>
<use href="#sh" fill="none" stroke="#151515" stroke-width="2.5"/>
</g>
<g transform="translate(180 0)">
<g clip-path="url(#cf)"><rect x="0" y="0" width="34" height="124" fill="#0055a4"/><rect x="34" y="0" width="33" height="124" fill="#fff"/><rect x="67" y="0" width="33" height="124" fill="#ef4135"/></g>
<use href="#sh" fill="none" stroke="#151515" stroke-width="2.5"/>
</g></svg>`;

document.getElementById('app').innerHTML=`<div class="wrap">
<div class="top"><div class="distwrap"><span class="distlbl" id="distlbl"></span><div class="lang zone" id="zone" role="group"></div></div><div class="lang" id="lang" role="group" aria-label="Idioma / Language / Langue"><button type="button" data-l="es">ESP</button><button type="button" data-l="en">ENG</button><button type="button" data-l="fr">FRA</button></div></div>
<header>${SHIELDS}<div><h1 id="h1"></h1><p id="sub"></p><p id="next"></p></div></header>
<nav class="days" id="days"></nav>
<div class="kidsrow"><button type="button" class="kidsbtn" id="kids"></button></div>
<div class="chips" id="chips" role="group"></div>
<main id="list"></main>
<footer id="foot"></footer></div>`;
const $=id=>document.getElementById(id);

function on(day){
 const out=[];
 for(const e of EV){
  if(minOf(e)>BANDS[band].max)continue;
  if(kids&&!e.kids)continue;
  if(e.s){const hs=e.s.filter(x=>x[0]===day).map(x=>x[1]);if(hs.length)out.push({e,h:hs.filter(Boolean),ongoing:0});}
  else if(e.r&&day>=e.r.a&&day<=e.r.z&&(!e.r.dias||e.r.dias.includes(wd(day))))out.push({e,h:[],ongoing:1});
 }
 return out.sort((a,b)=>a.ongoing-b.ongoing||(a.h[0]||'99').localeCompare(b.h[0]||'99'));
}
const count=d=>on(d).filter(x=>cat==='all'||x.e.c===cat).length;
function wxLine(k,d){const w=WX[k][d];if(!w)return '';return `${WXS[wxk(w.c)]} ${Math.round(w.max)}°/${Math.round(w.min)}°`}
function wxTitle(k,d){const w=WX[k][d];return w?WXT[lang][wxk(w.c)]:''}

function renderHead(){
 document.documentElement.lang=tx('hl');document.title=tx('title');$('h1').textContent=tx('h1');
 document.querySelector('svg.logo').setAttribute('aria-label',tx('shields'));
 $('sub').textContent=tx('place')+' · '+tx('from')+' '+fmt(days[0],{day:'numeric',month:'long'})+' '+tx('to')+' '+fmt(days[WINDOW],{day:'numeric',month:'long'});
 $('next').textContent=J?(J['proxima_'+lang]||J.proxima||''):'';
 $('foot').textContent=J?(J['fuentes_'+lang]||J.fuentes||''):'';
 $('days').setAttribute('aria-label',tx('pick'));$('chips').setAttribute('aria-label',tx('filter'));
 for(const b of $('lang').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.l===lang));
 $('distlbl').textContent='🚗 '+tx('fromNyon');$('zone').setAttribute('aria-label',tx('zone'));
 $('zone').innerHTML=['20','60','all'].map(z=>`<button type="button" data-z="${z}" aria-pressed="${band===z}">${esc(BANDS[z][lang])}</button>`).join('');
 $('kids').textContent='👧 '+tx('kids');$('kids').setAttribute('aria-pressed',String(kids));$('kids').title=tx('kidsOn');
}
const dayWx=()=>'NY';
function renderDays(){
 $('days').innerHTML=[['all',tx('all'),'★','','']].concat(days.map((d,i)=>[d,i===0?tx('today'):fmt(d,{weekday:'short'}),fmt(d,{day:'numeric'}),String(count(d)),wxLine(dayWx(),d)])).map(([k,a,b,n,w])=>
  `<button class="day" data-k="${k}" aria-pressed="${pick===k}"><small>${esc(a)}</small><b>${esc(b)}</b>${k==='all'?`<i>${esc(tx('days10'))}</i>`:`<i>${esc(n)}</i>`}${w?`<em title="${esc(CITIES[dayWx()].name+': '+wxTitle(dayWx(),k))}">${esc(w)}</em>`:''}</button>`).join('');
}
function renderChips(){
 $('chips').innerHTML=[['all',tx('allc')]].concat(Object.entries(CATS[lang])).map(([k,l])=>`<button class="chip" data-c="${k}" aria-pressed="${cat===k}">${esc(l)}</button>`).join('');
}
function card({e,h,ongoing},day){
 const time=ongoing?`<div class="time">◷<small>${esc(LR(e,'h')||'')}</small></div>`:`<div class="time">${h.length?esc(h[0]):'—'}${h.length>1?`<small>${esc(tx('and'))} ${esc(h.slice(1).join(', '))}</small>`:''}${!h.length?`<small>${esc(tx('tbc'))}</small>`:''}</div>`;
 const free=!!e.free;
 const until=ongoing?(e.r.fin?' · '+esc(LR(e,'fin')):' · '+esc(tx('until'))+' '+esc(fmt(e.r.z,{day:'numeric',month:'short'}))):'';
 const k=BADGE[e.k]?e.k:'', mn=minOf(e), wk=e.k==='GE'?'GE':(mn<=25?'NY':(e.k==='FR'?'GE':'VD'));
 const dist=`<span class="dist">🚗 ${mn<=6?'Nyon':'~'+mn+' min'}</span>`;
 const sn=e.ski&&SNOW[e.t];
 const snow=sn?`<span class="snow" title="${esc(tx('snowTip').replace('{a}',e.ski.alt||''))}">❄ ${esc(tx('snow'))}: ${Math.round(sn.d)} cm${sn.f>=1?' · '+esc(tx('snowNew').replace('{n}',Math.round(sn.f))):''}</span>`:'';
 const slopes=e.ski&&e.ski.live?`<a class="btn map wk" href="${esc(e.ski.live)}" target="_blank" rel="noopener">⛷ ${esc(tx('slopes'))}</a>`:'';
 const out=(e.c==='aire'||e.out)&&WX[wk][day]?`<span class="out" title="${esc(tx('out')+' · '+CITIES[wk].name+': '+wxTitle(wk,day))}">${esc(wxLine(wk,day))}</span>`:'';
 const kid=e.kids?`<span class="kid">👧 ${esc(tx('kids'))}${e.kids>1?' · '+esc(tx('kidsAge').replace('{n}',e.kids)):''}</span>`:'';
 return `<article class="ev">${time}<div><h3>${esc(L(e,'t'))}</h3><div class="meta">${esc(e.v)}${until}</div><p>${esc(L(e,'d'))}</p>
 <div class="row"><a class="btn${free?' free':''}" href="${esc(e.u)}" target="_blank" rel="noopener">${esc(free||e.info?tx('info'):tx('book'))}</a>${slopes}${e.m===false?'':`<a class="btn map" href="${esc(MAP(e.m||e.v))}" target="_blank" rel="noopener">${esc(tx('map'))}</a>`}${k?`<span class="ct ${k}">${k}</span>`:''}${dist}<span class="cat">${esc(CATS[lang][e.c]||e.c)}</span>${kid}${snow}${out}${e.p?`<span class="price">${esc(L(e,'p'))}</span>`:''}</div></div></article>`;
}
function renderList(){
 if(state!=='ok'){$('list').innerHTML=`<div class="empty">${esc(tx(state==='loading'?'loading':'fail'))}</div>`;return}
 $('list').innerHTML=(pick==='all'?days:[pick]).map(d=>{
  const items=on(d).filter(x=>cat==='all'||x.e.c===cat);
  const w=(band==='20'?['NY']:['NY','GE','VD']).map(k=>wxLine(k,d)?`${CITIES[k].name} ${wxLine(k,d)}`:'').filter(Boolean).join(' · ');
  return `<section><h2>${esc(fmt(d,{weekday:'long',day:'numeric',month:'long'}))}${d===todayISO?`<span class="tag">${esc(tx('today'))}</span>`:''}<span class="n">${items.length}</span>${w?`<span class="wx">${esc(w)}</span>`:''}</h2>${items.length?items.map(x=>card(x,d)).join(''):`<div class="empty">${esc(tx(kids?'kidsEmpty':'empty'))}</div>`}</section>`;
 }).join('');
}
function render(){renderHead();renderDays();renderChips();renderList()}

$('days').addEventListener('click',ev=>{const b=ev.target.closest('.day');if(!b)return;pick=b.dataset.k;render();window.scrollTo({top:0})});
$('chips').addEventListener('click',ev=>{const b=ev.target.closest('.chip');if(!b)return;cat=b.dataset.c;try{localStorage.setItem('agendaCatCH',cat)}catch(_){}render()});
$('zone').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.dataset.z===band)return;band=b.dataset.z;try{localStorage.setItem('agendaDistCH',band)}catch(_){}render()});
$('kids').addEventListener('click',()=>{kids=!kids;try{localStorage.setItem('agendaKidsCH',kids?'1':'0')}catch(_){}render()});
$('lang').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.dataset.l===lang)return;lang=b.dataset.l;try{localStorage.setItem('agendaLangCH',lang)}catch(_){}render()});
render();

fetch(DATA+'?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{
 if(!j||!Array.isArray(j.events))throw 0;
 if(j.cats)for(const l of ['es','en','fr'])if(j.cats[l])Object.assign(CATS[l],j.cats[l]);
 J=j;EV=j.events.filter(e=>e&&e.t&&(e.s||e.r));state='ok';render();
 const sk=EV.filter(e=>e.ski&&Array.isArray(e.ski.ll));
 if(sk.length)fetch('https://api.open-meteo.com/v1/forecast?latitude='+sk.map(e=>e.ski.ll[0]).join(',')+'&longitude='+sk.map(e=>e.ski.ll[1]).join(',')+'&elevation='+sk.map(e=>e.ski.alt||'nan').join(',')+'&hourly=snow_depth&daily=snowfall_sum&past_days=1&forecast_days=1&timezone=Europe%2FZurich')
  .then(r=>r.ok?r.json():Promise.reject()).then(a=>{
   const arr=Array.isArray(a)?a:[a],now=new Date().toLocaleString('sv-SE',{timeZone:TZ}).slice(0,13).replace(' ','T');
   sk.forEach((e,i)=>{const o=arr[i];if(!o||!o.hourly)return;const t=o.hourly.time,dpt=o.hourly.snow_depth;let ix=t.findIndex(x=>x.slice(0,13)===now);if(ix<0)ix=t.length-1;
    const d=dpt[ix],f=(o.daily&&o.daily.snowfall_sum)?o.daily.snowfall_sum.reduce((s,x)=>s+(x||0),0):0;if(d!=null)SNOW[e.t]={d:d*100,f}});
   renderList();
  }).catch(()=>{});
}).catch(()=>{state='fail';render()});

const q=Object.values(CITIES);
fetch('https://api.open-meteo.com/v1/forecast?latitude='+q.map(c=>c.lat).join(',')+'&longitude='+q.map(c=>c.lon).join(',')+'&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FZurich&forecast_days=16')
 .then(r=>r.ok?r.json():Promise.reject()).then(a=>{
  const arr=Array.isArray(a)?a:[a];
  Object.keys(CITIES).forEach((k,i)=>{const d=arr[i]&&arr[i].daily;if(!d)return;d.time.forEach((t,n)=>{WX[k][t]={c:d.weather_code[n],max:d.temperature_2m_max[n],min:d.temperature_2m_min[n]}})});
  render();
 }).catch(()=>{});
})();
