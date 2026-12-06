/* Eventos en Colonia y Bonn — se carga desde GitHub (jsDelivr) por el cascarón de Netlify.
   Eventos: data/koeln.json (lo actualiza la tarea de los jueves). Clima: Open-Meteo. */
(function(){
const DATA=window.AGENDA_DATA||'https://raw.githubusercontent.com/erniebaca/agendas-culturales/main/data/koeln.json';
const SRC=window.AGENDA_SRC||'https://cdn.jsdelivr.net/gh/erniebaca/agendas-culturales@main/koeln/';
const WINDOW=10, TZ='Europe/Berlin';
const CITIES={K:{name:'Köln',lat:50.9375,lon:6.9603},B:{name:'Bonn',lat:50.7374,lon:7.0982}};

const CATS={
 es:{pop:'Pop y rock',jazz:'Jazz',clas:'Clásica y ópera',cine:'Cine',museo:'Museos',esc:'Teatro y familia',expo:'Ferias y mercados',aire:'Aire libre',fiesta:'Fiestas y tradiciones'},
 en:{pop:'Pop & rock',jazz:'Jazz',clas:'Classical & opera',cine:'Film',museo:'Museums',esc:'Theatre & family',expo:'Fairs & markets',aire:'Outdoors',fiesta:'Festivals & traditions'},
 de:{pop:'Pop & Rock',jazz:'Jazz',clas:'Klassik & Oper',cine:'Kino',museo:'Museen',esc:'Theater & Familie',expo:'Märkte & Messen',aire:'Draußen',fiesta:'Feste & Brauchtum'}};
const TX={
 es:{h1:'¿Qué hacemos?',place:'Colonia y Bonn',title:'Eventos en Colonia y Bonn',all:'Todo',days10:'10 días',today:'Hoy',allc:'Todos',and:'y',tbc:'hora por confirmar',until:'hasta el',book:'Reservar',info:'Ver información',map:'Mapa',empty:'Nada de esta categoría este día.',from:'Del',to:'al',pick:'Elegir día',filter:'Filtrar por tipo',city:'Elegir ciudad',both:'Ambas',loc:'es-ES',hl:'es',loading:'Cargando eventos…',fail:'No se pudieron cargar los eventos. Probá de nuevo en un rato.',out:'Al aire libre',logo:'Logo de Colonia'},
 en:{h1:'What shall we do?',place:'Cologne and Bonn',title:'Events in Cologne and Bonn',all:'All',days10:'10 days',today:'Today',allc:'All',and:'and',tbc:'time TBC',until:'until',book:'Book',info:'More info',map:'Map',empty:'Nothing in this category on this day.',from:'From',to:'to',pick:'Choose a day',filter:'Filter by type',city:'Choose a city',both:'Both',loc:'en-GB',hl:'en',loading:'Loading events…',fail:'Events could not be loaded. Please try again later.',out:'Outdoors',logo:'Cologne logo'},
 de:{h1:'Was machen wir?',place:'Köln und Bonn',title:'Veranstaltungen in Köln und Bonn',all:'Alle',days10:'10 Tage',today:'Heute',allc:'Alle',and:'und',tbc:'Uhrzeit folgt',until:'bis',book:'Tickets',info:'Mehr Infos',map:'Karte',empty:'Nichts in dieser Kategorie an diesem Tag.',from:'Vom',to:'bis',pick:'Tag wählen',filter:'Nach Art filtern',city:'Stadt wählen',both:'Beide',loc:'de-DE',hl:'de',loading:'Veranstaltungen werden geladen…',fail:'Die Veranstaltungen konnten nicht geladen werden. Bitte später erneut versuchen.',out:'Draußen',logo:'Köln-Logo'}};
const WXT={es:['despejado','nubes y claros','nublado','niebla','lluvia','nieve','tormenta'],en:['clear','partly cloudy','cloudy','fog','rain','snow','storm'],de:['klar','heiter bis wolkig','bedeckt','Nebel','Regen','Schnee','Gewitter']};
function wxk(c){return c<=1?0:c===2?1:c===3?2:c<=48?3:(c>=71&&c<=77)||c===85||c===86?5:c>=95?6:4}
const WXS=['☀︎','⛅︎','☁︎','≋','☂︎','❄︎','⚡︎'];

const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch(_){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
let lang=get('agendaLangKB','');
if(!TX[lang]){const n=(navigator.language||'').toLowerCase();lang=n.startsWith('de')?'de':n.startsWith('en')?'en':'es'}
let city=get('agendaCityKB','all'); if(city!=='K'&&city!=='B')city='all';
let cat=get('agendaCatKB','all');
const tx=k=>TX[lang][k];
const L=(e,k)=>(e[lang]&&e[lang][k])||e[k];
const LR=(e,k)=>(e[lang]&&e[lang][k])||(e.r&&e.r[k]);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAP=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);

const iso=d=>d.toISOString().slice(0,10);
const todayISO=new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(new Date());
const base=new Date(todayISO+'T12:00:00Z');
const days=[...Array(WINDOW+1)].map((_,i)=>{const d=new Date(base);d.setUTCDate(d.getUTCDate()+i);return iso(d)});
const wd=s=>new Date(s+'T12:00:00Z').getUTCDay();
const fmt=(s,o)=>new Date(s+'T12:00:00Z').toLocaleDateString(tx('loc'),{timeZone:'UTC',...o});

let EV=[], J=null, WX={K:{},B:{}}, pick='all', state='loading';

document.getElementById('app').innerHTML=`<div class="wrap">
<div class="top"><div class="seg" id="city" role="group"></div><div class="seg" id="lang" role="group" aria-label="Idioma / Language / Sprache"><button type="button" data-l="es">ESP</button><button type="button" data-l="en">ENG</button><button type="button" data-l="de">DEU</button></div></div>
<header><img class="logo" id="logo" src="${SRC}logo.png" width="112" height="112" alt=""><div><h1 id="h1"></h1><p id="sub"></p><p id="next"></p></div></header>
<nav class="days" id="days"></nav>
<div class="chips" id="chips" role="group"></div>
<main id="list"></main>
<footer id="foot"></footer></div>`;
const $=id=>document.getElementById(id);

const inCity=e=>city==='all'||e.k===city;
function on(day){
 const out=[];
 for(const e of EV){
  if(!inCity(e))continue;
  if(e.s){const hs=e.s.filter(x=>x[0]===day).map(x=>x[1]);if(hs.length)out.push({e,h:hs.filter(Boolean),ongoing:0});}
  else if(e.r&&day>=e.r.a&&day<=e.r.z&&(!e.r.dias||e.r.dias.includes(wd(day))))out.push({e,h:[],ongoing:1});
 }
 return out.sort((a,b)=>a.ongoing-b.ongoing||(a.h[0]||'99').localeCompare(b.h[0]||'99'));
}
const count=d=>on(d).filter(x=>cat==='all'||x.e.c===cat).length;
function wxLine(k,d){const w=WX[k][d];if(!w)return '';return `${WXS[wxk(w.c)]} ${Math.round(w.max)}°/${Math.round(w.min)}°`}
function wxTitle(k,d){const w=WX[k][d];return w?WXT[lang][wxk(w.c)]:''}
const wxCity=()=>city==='B'?'B':'K';

function renderHead(){
 document.documentElement.lang=tx('hl');document.title=tx('title');$('h1').textContent=tx('h1');
 $('logo').alt=tx('logo');
 $('sub').textContent=tx('place')+' · '+tx('from')+' '+fmt(days[0],{day:'numeric',month:'long'})+' '+tx('to')+' '+fmt(days[WINDOW],{day:'numeric',month:'long'});
 $('next').textContent=J?(J['proxima_'+lang]||J.proxima||''):'';
 $('foot').textContent=J?(J['fuentes_'+lang]||J.fuentes||''):'';
 $('days').setAttribute('aria-label',tx('pick'));$('chips').setAttribute('aria-label',tx('filter'));
 $('city').setAttribute('aria-label',tx('city'));
 $('city').innerHTML=[['K','Köln'],['B','Bonn'],['all',tx('both')]].map(([k,l])=>`<button type="button" data-c="${k}" aria-pressed="${city===k}">${esc(l)}</button>`).join('');
 for(const b of $('lang').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.l===lang));
}
function renderDays(){
 const k=wxCity();
 $('days').innerHTML=[['all',tx('all'),'★','','']].concat(days.map((d,i)=>[d,i===0?tx('today'):fmt(d,{weekday:'short'}),fmt(d,{day:'numeric'}),String(count(d)),wxLine(k,d)])).map(([d,a,b,n,w])=>
  `<button class="day" data-k="${d}" aria-pressed="${pick===d}"><small>${esc(a)}</small><b>${esc(b)}</b>${d==='all'?`<i>${esc(tx('days10'))}</i>`:`<i>${esc(n)}</i>`}${w?`<em title="${esc(CITIES[k].name+': '+wxTitle(k,d))}">${esc(w)}</em>`:''}</button>`).join('');
}
function renderChips(){
 $('chips').innerHTML=[['all',tx('allc')]].concat(Object.entries(CATS[lang])).map(([k,l])=>`<button class="chip" data-c="${k}" aria-pressed="${cat===k}">${esc(l)}</button>`).join('');
}
function card({e,h,ongoing},day){
 const time=ongoing?`<div class="time">◷<small>${esc(LR(e,'h')||'')}</small></div>`:`<div class="time">${h.length?esc(h[0]):'—'}${h.length>1?`<small>${esc(tx('and'))} ${esc(h.slice(1).join(', '))}</small>`:''}${!h.length?`<small>${esc(tx('tbc'))}</small>`:''}</div>`;
 const free=!!e.free;
 const until=ongoing?(e.r.fin?' · '+esc(LR(e,'fin')):' · '+esc(tx('until'))+' '+esc(fmt(e.r.z,{day:'numeric',month:'short'}))):'';
 const k=CITIES[e.k]?e.k:'';
 const out=(e.c==='aire'||e.out)&&k&&WX[k][day]?`<span class="out" title="${esc(tx('out')+' · '+CITIES[k].name+': '+wxTitle(k,day))}">${esc(wxLine(k,day))}</span>`:'';
 const mq=(e.m||e.v)+(k?', '+CITIES[k].name:'');
 return `<article class="ev">${time}<div><h3>${esc(L(e,'t'))}</h3><div class="meta">${esc(e.v)}${until}</div><p>${esc(L(e,'d'))}</p>
 <div class="row"><a class="btn${free?' free':''}" href="${esc(e.u)}" target="_blank" rel="noopener">${esc(free?tx('info'):tx('book'))}</a>${e.m===false?'':`<a class="btn map" href="${esc(MAP(mq))}" target="_blank" rel="noopener">${esc(tx('map'))}</a>`}${k&&city==='all'?`<span class="ct ${k}">${esc(CITIES[k].name)}</span>`:''}<span class="cat">${esc(CATS[lang][e.c]||e.c)}</span>${out}${e.p?`<span class="price">${esc(L(e,'p'))}</span>`:''}</div></div></article>`;
}
function renderList(){
 if(state!=='ok'){$('list').innerHTML=`<div class="empty">${esc(tx(state==='loading'?'loading':'fail'))}</div>`;return}
 const ks=city==='all'?['K','B']:[city];
 $('list').innerHTML=(pick==='all'?days:[pick]).map(d=>{
  const items=on(d).filter(x=>cat==='all'||x.e.c===cat);
  const w=ks.map(k=>wxLine(k,d)?`${CITIES[k].name} ${wxLine(k,d)}`:'').filter(Boolean).join(' · ');
  return `<section><h2>${esc(fmt(d,{weekday:'long',day:'numeric',month:'long'}))}${d===todayISO?`<span class="tag">${esc(tx('today'))}</span>`:''}<span class="n">${items.length}</span>${w?`<span class="wx">${esc(w)}</span>`:''}</h2>${items.length?items.map(x=>card(x,d)).join(''):`<div class="empty">${esc(tx('empty'))}</div>`}</section>`;
 }).join('');
}
function render(){renderHead();renderDays();renderChips();renderList()}

$('days').addEventListener('click',ev=>{const b=ev.target.closest('.day');if(!b)return;pick=b.dataset.k;render();window.scrollTo({top:0})});
$('chips').addEventListener('click',ev=>{const b=ev.target.closest('.chip');if(!b)return;cat=b.dataset.c;put('agendaCatKB',cat);render()});
$('lang').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.dataset.l===lang)return;lang=b.dataset.l;put('agendaLangKB',lang);render()});
$('city').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.dataset.c===city)return;city=b.dataset.c;put('agendaCityKB',city);render()});
render();

fetch(DATA+'?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{
 if(!j||!Array.isArray(j.events))throw 0;
 if(j.cats)for(const l of ['es','en','de'])if(j.cats[l])Object.assign(CATS[l],j.cats[l]);
 J=j;EV=j.events.filter(e=>e&&e.t&&(e.s||e.r));state='ok';render();
}).catch(()=>{state='fail';render()});

const q=Object.values(CITIES);
fetch('https://api.open-meteo.com/v1/forecast?latitude='+q.map(c=>c.lat).join(',')+'&longitude='+q.map(c=>c.lon).join(',')+'&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FBerlin&forecast_days=16')
 .then(r=>r.ok?r.json():Promise.reject()).then(a=>{
  const arr=Array.isArray(a)?a:[a];
  Object.keys(CITIES).forEach((k,i)=>{const d=arr[i]&&arr[i].daily;if(!d)return;d.time.forEach((t,n)=>{WX[k][t]={c:d.weather_code[n],max:d.temperature_2m_max[n],min:d.temperature_2m_min[n]}})});
  render();
 }).catch(()=>{});
})();
