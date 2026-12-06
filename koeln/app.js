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
 es:{h1:'¿Qué hacemos?',place:'Colonia y Bonn',title:'Eventos en Colonia y Bonn',all:'Todo',days10:'10 días',today:'Hoy',allc:'Todos',and:'y',tbc:'hora por confirmar',until:'hasta el',book:'Reservar',info:'Ver información',map:'Mapa',empty:'Nada de esta categoría este día.',from:'Del',to:'al',pick:'Elegir día',filter:'Filtrar por tipo',city:'Elegir ciudad',both:'Ambas',loc:'es-ES',hl:'es',loading:'Cargando eventos…',fail:'No se pudieron cargar los eventos. Probá de nuevo en un rato.',out:'Al aire libre',logo:'Logo de Colonia',near:'Cerca mío',nearT:'A menos de 15 minutos a pie',nearNone:'No hay nada de la agenda ni lugares emblemáticos a menos de 15 minutos a pie.',nearClosest:'Lo más cercano',nearWait:'Buscando tu ubicación…',nearDeny:'No se pudo obtener tu ubicación. Revisá que el navegador tenga permiso.',nearDemo:'Ver ejemplo desde la Catedral',walk:'min a pie',go:'Cómo llegar',wiki:'Wikipedia',landmark:'Lugar emblemático',close:'Cerrar',approx:'Distancias en línea recta; tiempos aproximados.',tr:'Traducir',trT:'Traducir una palabra o frase',trPh:'Escribí lo que quieras traducir…',trFrom:'Idioma de origen',trTo:'Idioma de destino',trSwap:'Invertir idiomas',trGo:'Traducir',trNote:'Se abre Google Traductor con la traducción; ahí también podés escucharla.',trEmpty:'Escribí algo primero.',trSign:'📷 Traducir un cartel',trSignNote:'Abre la cámara: sacá la foto y la app pone el texto en alemán en el cuadro de arriba.',ocrLoad:'Preparando el lector (la primera vez tarda un poco)…',ocrRead:'Leyendo el cartel…',ocrDone:'Listo: revisá el texto y tocá «Traducir».',ocrNone:'No se encontró texto. Probá con una foto más cerca y derecha, con buena luz.',ocrFail:'No se pudo leer la foto. Revisá la conexión y probá de nuevo.'},
 en:{h1:'What shall we do?',place:'Cologne and Bonn',title:'Events in Cologne and Bonn',all:'All',days10:'10 days',today:'Today',allc:'All',and:'and',tbc:'time TBC',until:'until',book:'Book',info:'More info',map:'Map',empty:'Nothing in this category on this day.',from:'From',to:'to',pick:'Choose a day',filter:'Filter by type',city:'Choose a city',both:'Both',loc:'en-GB',hl:'en',loading:'Loading events…',fail:'Events could not be loaded. Please try again later.',out:'Outdoors',logo:'Cologne logo',near:'Near me',nearT:'Within a 15-minute walk',nearNone:'Nothing from the agenda or landmarks within a 15-minute walk.',nearClosest:'Closest',nearWait:'Finding your location…',nearDeny:'Your location could not be found. Check that the browser has permission.',nearDemo:'See an example from the Cathedral',walk:'min walk',go:'Directions',wiki:'Wikipedia',landmark:'Landmark',close:'Close',approx:'Straight-line distances; times are approximate.',tr:'Translate',trT:'Translate a word or phrase',trPh:'Type what you want to translate…',trFrom:'From',trTo:'Into',trSwap:'Swap languages',trGo:'Translate',trNote:'Opens Google Translate with the result; you can listen to it there too.',trEmpty:'Type something first.',trSign:'📷 Translate a sign',trSignNote:'Opens the camera: take the photo and the app puts the German text in the box above.',ocrLoad:'Getting the reader ready (slower the first time)…',ocrRead:'Reading the sign…',ocrDone:'Done: check the text and tap “Translate”.',ocrNone:'No text found. Try a closer, straighter photo in good light.',ocrFail:'The photo could not be read. Check your connection and try again.'},
 de:{h1:'Was machen wir?',place:'Köln und Bonn',title:'Veranstaltungen in Köln und Bonn',all:'Alle',days10:'10 Tage',today:'Heute',allc:'Alle',and:'und',tbc:'Uhrzeit folgt',until:'bis',book:'Tickets',info:'Mehr Infos',map:'Karte',empty:'Nichts in dieser Kategorie an diesem Tag.',from:'Vom',to:'bis',pick:'Tag wählen',filter:'Nach Art filtern',city:'Stadt wählen',both:'Beide',loc:'de-DE',hl:'de',loading:'Veranstaltungen werden geladen…',fail:'Die Veranstaltungen konnten nicht geladen werden. Bitte später erneut versuchen.',out:'Draußen',logo:'Köln-Logo',near:'In meiner Nähe',nearT:'Weniger als 15 Minuten zu Fuß',nearNone:'Nichts aus dem Programm und keine Sehenswürdigkeit in weniger als 15 Minuten zu Fuß.',nearClosest:'Am nächsten',nearWait:'Standort wird ermittelt…',nearDeny:'Standort nicht verfügbar. Bitte die Berechtigung im Browser prüfen.',nearDemo:'Beispiel ab dem Dom ansehen',walk:'Min. zu Fuß',go:'Route',wiki:'Wikipedia',landmark:'Sehenswürdigkeit',close:'Schließen',approx:'Luftlinie; Gehzeiten ungefähr.',tr:'Übersetzen',trT:'Wort oder Satz übersetzen',trPh:'Text zum Übersetzen eingeben…',trFrom:'Ausgangssprache',trTo:'Zielsprache',trSwap:'Sprachen tauschen',trGo:'Übersetzen',trNote:'Öffnet Google Übersetzer mit dem Ergebnis; dort kannst du es auch anhören.',trEmpty:'Bitte zuerst etwas eingeben.',trSign:'📷 Schild übersetzen',trSignNote:'Öffnet die Kamera: Foto machen, die App setzt den Text oben ins Feld.',ocrLoad:'Texterkennung wird vorbereitet (beim ersten Mal etwas länger)…',ocrRead:'Schild wird gelesen…',ocrDone:'Fertig: Text prüfen und auf „Übersetzen“ tippen.',ocrNone:'Kein Text gefunden. Bitte näher, gerade und bei gutem Licht fotografieren.',ocrFail:'Foto konnte nicht gelesen werden. Bitte Verbindung prüfen und erneut versuchen.'}};
const PLACES=[{"k":"K","ll":[50.94139,6.95833],"n":{"es":"Catedral de Colonia","en":"Cologne Cathedral","de":"Kölner Dom"},"d":{"es":"Obra maestra gótica empezada en 1248 y terminada en 1880; Patrimonio de la Humanidad, guarda el relicario de los Reyes Magos.","en":"Gothic masterpiece begun in 1248 and finished in 1880; a UNESCO site housing the Shrine of the Three Kings.","de":"Gotisches Meisterwerk, 1248 begonnen und 1880 vollendet; UNESCO-Welterbe mit dem Dreikönigenschrein."},"w":{"de":"https://de.wikipedia.org/wiki/Kölner_Dom","en":"https://en.wikipedia.org/wiki/Cologne_Cathedral","es":"https://es.wikipedia.org/w/index.php?search=Catedral+de+Colonia"}},{"k":"K","ll":[50.94139,6.96556],"n":{"es":"Puente Hohenzollern","en":"Hohenzollern Bridge","de":"Hohenzollernbrücke"},"d":{"es":"Puente ferroviario y peatonal sobre el Rin, el de más tráfico de trenes de Alemania; famoso por sus candados del amor.","en":"Rail and pedestrian bridge over the Rhine, Germany’s busiest railway bridge, famous for its love locks.","de":"Eisenbahn- und Fußgängerbrücke über den Rhein, die meistbefahrene Bahnbrücke Deutschlands, bekannt für ihre Liebesschlösser."},"w":{"de":"https://de.wikipedia.org/wiki/Hohenzollernbrücke","en":"https://en.wikipedia.org/wiki/Hohenzollern_Bridge","es":"https://es.wikipedia.org/w/index.php?search=Puente+Hohenzollern"}},{"k":"K","ll":[50.9386,6.9618],"n":{"es":"Iglesia de Groß St. Martin","en":"Great St. Martin Church","de":"Groß St. Martin"},"d":{"es":"Iglesia románica fundada hacia el año 960 sobre restos romanos; su torre domina el casco antiguo junto al Rin.","en":"Romanesque church founded around 960 on Roman remains; its tower dominates the riverside Old Town.","de":"Romanische Kirche, um 960 auf römischen Resten gegründet; ihr Turm prägt die Altstadt am Rhein."},"w":{"de":"https://de.wikipedia.org/wiki/Groß_St._Martin","en":"https://en.wikipedia.org/wiki/Great_St._Martin_Church,_Cologne","es":"https://es.wikipedia.org/w/index.php?search=Iglesia+de+Groß+St.+Martin"}},{"k":"K","ll":[50.938,6.9593],"n":{"es":"Ayuntamiento histórico","en":"Cologne City Hall","de":"Historisches Rathaus"},"d":{"es":"Uno de los ayuntamientos más antiguos de Alemania: sala de 1330 y torre gótica de 61 metros.","en":"One of Germany’s oldest town halls: a hall from 1330 and a 61-metre Gothic tower.","de":"Eines der ältesten Rathäuser Deutschlands: Saalbau von 1330 und 61 m hoher gotischer Ratsturm."},"w":{"de":"https://de.wikipedia.org/wiki/Historisches_Rathaus_(Köln)","en":"https://en.wikipedia.org/wiki/Cologne_City_Hall","es":"https://es.wikipedia.org/w/index.php?search=Ayuntamiento+histórico"}},{"k":"K","ll":[50.94083,6.96028],"n":{"es":"Museum Ludwig","en":"Museum Ludwig","de":"Museum Ludwig"},"d":{"es":"Arte de los siglos XX y XXI, con una de las mayores colecciones de Picasso del mundo; bajo él está la Philharmonie.","en":"20th- and 21st-century art, with one of the world’s largest Picasso collections; the Philharmonie lies beneath it.","de":"Kunst des 20. und 21. Jahrhunderts mit einer der größten Picasso-Sammlungen; darunter liegt die Philharmonie."},"w":{"de":"https://de.wikipedia.org/wiki/Museum_Ludwig","en":"https://en.wikipedia.org/wiki/Museum_Ludwig","es":"https://es.wikipedia.org/w/index.php?search=Museum+Ludwig"}},{"k":"K","ll":[50.94055,6.95894],"n":{"es":"Museo Romano-Germánico","en":"Romano-Germanic Museum","de":"Römisch-Germanisches Museum"},"d":{"es":"Museo de la Colonia romana junto a la Catedral, con la mayor colección de vidrio romano del mundo (edificio en renovación).","en":"Museum of Roman Cologne beside the cathedral, with the world’s largest Roman glass collection (building under renovation).","de":"Museum zum römischen Köln neben dem Dom, mit der weltgrößten Sammlung römischer Gläser (Gebäude in Sanierung)."},"w":{"de":"https://de.wikipedia.org/wiki/Römisch-Germanisches_Museum","en":"https://en.wikipedia.org/wiki/Romano-Germanic_Museum","es":"https://es.wikipedia.org/w/index.php?search=Museo+Romano-Germánico"}},{"k":"K","ll":[50.93842,6.95428],"n":{"es":"Kolumba","en":"Kolumba","de":"Kolumba"},"d":{"es":"Museo de arte del Arzobispado en un edificio de Peter Zumthor levantado sobre las ruinas de la iglesia de St. Kolumba.","en":"The archdiocese’s art museum in a Peter Zumthor building raised over the ruins of St. Kolumba church.","de":"Kunstmuseum des Erzbistums im Bau von Peter Zumthor über den Ruinen von St. Kolumba."},"w":{"de":"https://de.wikipedia.org/wiki/Kolumba_(Museum)","en":"https://en.wikipedia.org/wiki/Kolumba","es":"https://es.wikipedia.org/w/index.php?search=Kolumba"}},{"k":"K","ll":[50.9322,6.96427],"n":{"es":"Museo del Chocolate","en":"Chocolate Museum","de":"Schokoladenmuseum"},"d":{"es":"Museo del chocolate en la península del Rheinauhafen, abierto en 1993 por Hans Imhoff; uno de los más visitados de la ciudad.","en":"Chocolate museum on the Rheinauhafen peninsula, opened in 1993 by Hans Imhoff; one of the city’s most visited.","de":"Schokoladenmuseum auf der Halbinsel im Rheinauhafen, 1993 von Hans Imhoff eröffnet; eines der meistbesuchten der Stadt."},"w":{"de":"https://de.wikipedia.org/wiki/Schokoladenmuseum_Köln","en":"https://en.wikipedia.org/wiki/Imhoff-Schokoladenmuseum","es":"https://es.wikipedia.org/w/index.php?search=Museo+del+Chocolate"}},{"k":"K","ll":[50.92642,6.96625],"n":{"es":"Kranhäuser (Casas Grúa)","en":"Kranhäuser (Crane Houses)","de":"Kranhäuser"},"d":{"es":"Tres edificios con forma de grúa portuaria invertida, símbolo del nuevo Rheinauhafen.","en":"Three buildings shaped like upturned harbour cranes, symbol of the new Rheinauhafen.","de":"Drei Gebäude in Form umgedrehter Hafenkräne, Wahrzeichen des neuen Rheinauhafens."},"w":{"de":"https://de.wikipedia.org/wiki/Kranhäuser","en":"https://en.wikipedia.org/wiki/Rheinauhafen","es":"https://es.wikipedia.org/w/index.php?search=Kranhäuser+(Casas+Grúa)"}},{"k":"K","ll":[50.94328,6.94583],"n":{"es":"Basílica de St. Gereon","en":"St. Gereon’s Basilica","de":"St. Gereon"},"d":{"es":"Iglesia románica con una cúpula decagonal de 1227, la mayor de Occidente entre Santa Sofía y la de Florencia.","en":"Romanesque church with a ten-sided dome from 1227, the largest in the West between Hagia Sophia and Florence.","de":"Romanische Kirche mit Dekagon-Kuppel von 1227, der größten im Abendland zwischen Hagia Sophia und Florenz."},"w":{"de":"https://de.wikipedia.org/wiki/St._Gereon_(Köln)","en":"https://en.wikipedia.org/wiki/St._Gereon%27s_Basilica","es":"https://es.wikipedia.org/w/index.php?search=Basílica+de+St.+Gereon"}},{"k":"K","ll":[50.94042,6.97167],"n":{"es":"KölnTriangle","en":"KölnTriangle","de":"KölnTriangle"},"d":{"es":"Torre de 103 metros en Deutz con mirador público y la mejor vista de la Catedral al otro lado del Rin.","en":"103-metre tower in Deutz with a public viewing deck and the best view of the cathedral across the Rhine.","de":"103 m hoher Turm in Deutz mit öffentlicher Aussichtsplattform und Blick auf den Dom."},"w":{"de":"https://de.wikipedia.org/wiki/KölnTriangle","en":"https://en.wikipedia.org/wiki/KölnTriangle","es":"https://es.wikipedia.org/w/index.php?search=KölnTriangle"}},{"k":"K","ll":[50.93644,6.94016],"n":{"es":"Hahnentorburg","en":"Hahnentor","de":"Hahnentorburg"},"d":{"es":"Puerta medieval del siglo XIII de la muralla de Colonia, en el Rudolfplatz; hoy sede de una sociedad de Carnaval.","en":"13th-century gate of the medieval city wall on Rudolfplatz, now home to a Carnival society.","de":"Stadttor aus dem 13. Jahrhundert am Rudolfplatz, heute Sitz einer Karnevalsgesellschaft."},"w":{"de":"https://de.wikipedia.org/wiki/Hahnentorburg","en":"https://en.wikipedia.org/wiki/Hahnentor","es":"https://es.wikipedia.org/w/index.php?search=Hahnentorburg"}},{"k":"K","ll":[50.92194,6.95926],"n":{"es":"Severinstorburg","en":"Severin Gate","de":"Severinstorburg"},"d":{"es":"Una de las cuatro puertas que quedan de la muralla medieval, al final de la Severinstraße.","en":"One of four surviving gates of the medieval wall, at the end of Severinstraße.","de":"Eines von vier erhaltenen Stadttoren der mittelalterlichen Mauer, am Ende der Severinstraße."},"w":{"de":"https://de.wikipedia.org/wiki/Severinstorburg","en":"https://en.wikipedia.org/wiki/Severinstorburg","es":"https://es.wikipedia.org/w/index.php?search=Severinstorburg"}},{"k":"B","ll":[50.73339,7.09961],"n":{"es":"Catedral (Münster) de Bonn","en":"Bonn Minster","de":"Bonner Münster"},"d":{"es":"Gran iglesia románica del siglo XI dedicada a los santos Casio y Florencio, en el corazón de la ciudad.","en":"Great 11th-century Romanesque church of Saints Cassius and Florentius in the heart of the city.","de":"Romanische Stiftskirche des 11. Jahrhunderts im Herzen der Stadt."},"w":{"de":"https://de.wikipedia.org/wiki/Bonner_Münster","en":"https://en.wikipedia.org/wiki/Bonn_Minster","es":"https://es.wikipedia.org/w/index.php?search=Catedral+(Münster)+de+Bonn"}},{"k":"B","ll":[50.73694,7.10139],"n":{"es":"Casa natal de Beethoven","en":"Beethoven House","de":"Beethoven-Haus"},"d":{"es":"La casa de la Bonngasse donde nació Beethoven, museo desde 1893 con sala de conciertos de cámara.","en":"The Bonngasse house where Beethoven was born, a museum since 1893 with a chamber-music hall.","de":"Geburtshaus Beethovens in der Bonngasse, seit 1893 Museum mit Kammermusiksaal."},"w":{"de":"https://de.wikipedia.org/wiki/Beethoven-Haus","en":"https://en.wikipedia.org/wiki/Beethoven_House","es":"https://es.wikipedia.org/w/index.php?search=Casa+natal+de+Beethoven"}},{"k":"B","ll":[50.73503,7.10294],"n":{"es":"Antiguo Ayuntamiento","en":"Old Town Hall","de":"Altes Rathaus"},"d":{"es":"Edificio rococó de 1737–38 en la plaza del mercado, reconstruido tras la guerra.","en":"Rococo building of 1737–38 on the market square, rebuilt after the war.","de":"Rokokobau von 1737/38 am Markt, nach dem Krieg wiederaufgebaut."},"w":{"de":"https://de.wikipedia.org/wiki/Altes_Rathaus_(Bonn)","en":"https://en.wikipedia.org/wiki/Old_City_Hall_(Bonn)","es":"https://es.wikipedia.org/w/index.php?search=Antiguo+Ayuntamiento"}},{"k":"B","ll":[50.73369,7.10269],"n":{"es":"Palacio Electoral (Universidad)","en":"Electoral Palace (University)","de":"Kurfürstliches Schloss"},"d":{"es":"Palacio barroco de los príncipes electores, sede principal de la Universidad de Bonn desde 1818, frente al Hofgarten.","en":"Baroque palace of the prince-electors, main seat of the University of Bonn since 1818, facing the Hofgarten.","de":"Barockes Schloss der Kurfürsten, seit 1818 Hauptgebäude der Universität, am Hofgarten."},"w":{"de":"https://de.wikipedia.org/wiki/Kurfürstliches_Schloss_(Bonn)","en":"https://en.wikipedia.org/wiki/Electoral_Palace,_Bonn","es":"https://es.wikipedia.org/w/index.php?search=Palacio+Electoral+(Universidad)"}},{"k":"B","ll":[50.72506,7.09208],"n":{"es":"Palacio de Poppelsdorf","en":"Poppelsdorf Palace","de":"Poppelsdorfer Schloss"},"d":{"es":"Palacio barroco de 1715–1740 con el jardín botánico de la universidad.","en":"Baroque palace of 1715–1740 with the university’s botanical garden.","de":"Barockschloss von 1715–1740 mit dem Botanischen Garten der Universität."},"w":{"de":"https://de.wikipedia.org/wiki/Poppelsdorfer_Schloss","en":"https://en.wikipedia.org/wiki/Poppelsdorf_Palace","es":"https://es.wikipedia.org/w/index.php?search=Palacio+de+Poppelsdorf"}},{"k":"B","ll":[50.73475,7.10806],"n":{"es":"Alter Zoll","en":"Alter Zoll","de":"Alter Zoll"},"d":{"es":"Antiguo bastión de la muralla junto al Rin, con dos cañones franceses y vista al Siebengebirge.","en":"Former bastion of the city wall on the Rhine, with two French cannons and views of the Siebengebirge.","de":"Ehemalige Bastion am Rhein mit zwei französischen Kanonen und Blick aufs Siebengebirge."},"w":{"de":"https://de.wikipedia.org/wiki/Alter_Zoll_(Bonn)","en":"https://en.wikipedia.org/wiki/Alter_Zoll","es":"https://es.wikipedia.org/w/index.php?search=Alter+Zoll"}},{"k":"B","ll":[50.7163,7.1218],"n":{"es":"Casa de la Historia","en":"House of History","de":"Haus der Geschichte"},"d":{"es":"Museo gratuito de la historia de Alemania desde 1945, en la Museumsmeile; abrió en 1994.","en":"Free museum of German history since 1945 on the Museumsmeile; opened in 1994.","de":"Museum zur deutschen Geschichte seit 1945 an der Museumsmeile, Eintritt frei; eröffnet 1994."},"w":{"de":"https://de.wikipedia.org/wiki/Haus_der_Geschichte_der_Bundesrepublik_Deutschland","en":"https://en.wikipedia.org/wiki/Haus_der_Geschichte","es":"https://es.wikipedia.org/w/index.php?search=Casa+de+la+Historia"}},{"k":"B","ll":[50.7146,7.1219],"n":{"es":"Bundeskunsthalle","en":"Bundeskunsthalle","de":"Bundeskunsthalle"},"d":{"es":"Gran sala federal de exposiciones de arte y cultura en la Museumsmeile.","en":"The federal art and exhibition hall on the Museumsmeile.","de":"Kunst- und Ausstellungshalle des Bundes an der Museumsmeile."},"w":{"de":"https://de.wikipedia.org/wiki/Bundeskunsthalle","en":"https://en.wikipedia.org/wiki/Bundeskunsthalle","es":"https://es.wikipedia.org/w/index.php?search=Bundeskunsthalle"}},{"k":"B","ll":[50.7142,7.1203],"n":{"es":"Kunstmuseum Bonn","en":"Kunstmuseum Bonn","de":"Kunstmuseum Bonn"},"d":{"es":"Museo de arte moderno de 1992, obra de Axel Schultes, conocido por su colección de August Macke.","en":"Modern art museum of 1992 designed by Axel Schultes, known for its August Macke collection.","de":"Museum moderner Kunst von 1992 (Architekt Axel Schultes), bekannt für die Macke-Sammlung."},"w":{"de":"https://de.wikipedia.org/wiki/Kunstmuseum_Bonn","en":"https://en.wikipedia.org/wiki/Kunstmuseum_Bonn","es":"https://es.wikipedia.org/w/index.php?search=Kunstmuseum+Bonn"}},{"k":"B","ll":[50.7154,7.1296],"n":{"es":"Post Tower","en":"Post Tower","de":"Post Tower"},"d":{"es":"Rascacielos de 162,5 metros, el más alto de Alemania fuera de Fráncfort, junto a la Rheinaue.","en":"162.5-metre skyscraper, Germany’s tallest outside Frankfurt, by the Rheinaue park.","de":"162,5 m hoch, das höchste Hochhaus Deutschlands außerhalb Frankfurts, an der Rheinaue."},"w":{"de":"https://de.wikipedia.org/wiki/Post_Tower","en":"https://en.wikipedia.org/wiki/Post_Tower","es":"https://es.wikipedia.org/w/index.php?search=Post+Tower"}},{"k":"B","ll":[50.718,7.1287],"n":{"es":"Langer Eugen (Campus ONU)","en":"Langer Eugen (UN Campus)","de":"Langer Eugen (UN-Campus)"},"d":{"es":"Torre de 115 metros de Egon Eiermann (1969), antigua sede de diputados y hoy parte del campus de la ONU.","en":"115-metre tower by Egon Eiermann (1969), once for MPs and now part of the UN Campus.","de":"115 m hohes Hochhaus von Egon Eiermann (1969), heute Teil des UN-Campus."},"w":{"de":"https://de.wikipedia.org/wiki/Langer_Eugen","en":"https://en.wikipedia.org/wiki/Langer_Eugen","es":"https://es.wikipedia.org/w/index.php?search=Langer+Eugen+(Campus+ONU)"}}];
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
<header><img class="logo" id="logo" src="${SRC}logo.png" width="112" height="112" alt=""><div><h1 id="h1"></h1><p id="sub"></p><p id="next"></p><div class="tools"><button type="button" class="nearbtn" id="near"></button><button type="button" class="nearbtn" id="trb" aria-expanded="false"></button></div></div></header>
<div id="trmenu" hidden></div>
<div id="nearp" hidden></div>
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
function render(){renderHead();renderDays();renderChips();renderList();renderNear();renderTr()}
/* ---- Traducir: el usuario escribe palabras o frases ---- */
const TRL=[['es','Español'],['en','English'],['de','Deutsch']];
let trOpen=false, trText='', trFrom=get('agendaTrFromKB',''), trTo=get('agendaTrToKB','');
const okL=v=>TRL.some(x=>x[0]===v);
function trPair(){let f=okL(trFrom)?trFrom:lang, t=okL(trTo)?trTo:(f==='de'?(lang==='de'?'es':lang):'de');if(t===f)t=f==='de'?'es':'de';return [f,t]}
function renderTr(){
 $('trb').textContent='🌐 '+tx('tr');$('trb').setAttribute('aria-expanded',String(trOpen));$('trb').setAttribute('aria-pressed',String(trOpen));
 const m=$('trmenu');m.hidden=!trOpen;if(!trOpen){m.innerHTML='';return}
 const [fr,to]=trPair(), opts=v=>TRL.map(([k,n])=>`<option value="${k}"${k===v?' selected':''}>${esc(n)}</option>`).join('');
 m.innerHTML=`<div class="nearhead"><h2>🌐 ${esc(tx('trT'))}</h2><button type="button" class="nearx" data-tr="x">${esc(tx('close'))}</button></div>
 <form id="trf"><textarea id="trtx" rows="${Math.min(8,Math.max(3,trText.split('\n').length+1))}" maxlength="2000" placeholder="${esc(tx('trPh'))}">${esc(trText)}</textarea>
 <div class="trrow"><select id="trfrom" aria-label="${esc(tx('trFrom'))}">${opts(fr)}</select><button type="button" class="nearx" id="trswap" aria-label="${esc(tx('trSwap'))}" title="${esc(tx('trSwap'))}">⇄</button><select id="trto" aria-label="${esc(tx('trTo'))}">${opts(to)}</select><button type="submit" class="btn">${esc(tx('trGo'))}</button></div>
 <p class="nearnote" id="trmsg">${esc(tx('trNote'))}</p></form>
 <div class="trsign"><button type="button" class="btn map wk" id="trsign">${esc(tx('trSign'))}</button><input type="file" id="trcam" accept="image/*" capture="environment" hidden><p class="nearnote">${esc(tx('trSignNote'))}</p></div>`;
}
$('trb').addEventListener('click',()=>{trOpen=!trOpen;renderTr();if(trOpen)setTimeout(()=>{const t=$('trtx');if(t)t.focus()},50)});
$('trmenu').addEventListener('click',ev=>{if(ev.target.closest('#trsign')){if(!ocrBusy)$('trcam').click();return}if(ev.target.closest('[data-tr="x"]')){trOpen=false;renderTr()}else if(ev.target.closest('#trswap')){const [f,t]=trPair();trFrom=t;trTo=f;put('agendaTrFromKB',trFrom);put('agendaTrToKB',trTo);renderTr()}});
$('trmenu').addEventListener('input',ev=>{if(ev.target.id==='trtx')trText=ev.target.value});
$('trmenu').addEventListener('change',ev=>{const id=ev.target.id;if(id!=='trto'&&id!=='trfrom')return;const [f0,t0]=trPair();let f=$('trfrom').value,t=$('trto').value;if(f===t){if(id==='trto')f=t0===t?f0:t0;else t=f0===f?t0:f0;}trFrom=f;trTo=t;put('agendaTrFromKB',f);put('agendaTrToKB',t);renderTr()});
/* ---- Cartel: cámara + lectura de texto (Tesseract.js, en el navegador) ---- */
const OCR_JS='https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js';
let ocrBusy=false, ocrWorker=null;
const ocrMsg=k=>{const m=$('trmsg');if(m)m.textContent=tx(k)};
function loadScript(src){return new Promise((ok,no)=>{if(window.Tesseract)return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function shrink(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const M=1800,k=Math.min(1,M/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c)};im.onerror=()=>{URL.revokeObjectURL(u);no()};im.src=u})}
$('trmenu').addEventListener('change',async ev=>{
 if(ev.target.id!=='trcam')return;
 const f=ev.target.files&&ev.target.files[0];ev.target.value='';if(!f||ocrBusy)return;
 ocrBusy=true;$('trsign').disabled=true;
 try{
  ocrMsg('ocrLoad');
  const img=await shrink(f);
  await loadScript(OCR_JS);
  if(!ocrWorker)ocrWorker=await Tesseract.createWorker('deu');
  ocrMsg('ocrRead');
  const r=await ocrWorker.recognize(img);
  const text=((r&&r.data&&r.data.text)||'').split('\n').map(s=>s.replace(/\s+/g,' ').trim()).filter(s=>s.length>1).join('\n');
  const [,t]=trPair();trFrom='de';trTo=(t&&t!=='de')?t:(lang==='de'?'es':lang);put('agendaTrFromKB',trFrom);put('agendaTrToKB',trTo);
  if(text){trText=text;renderTr();ocrMsg('ocrDone');const x=$('trtx');if(x){x.focus();x.scrollIntoView({block:'center'})}}
  else{renderTr();ocrMsg('ocrNone')}
 }catch(e){ocrMsg('ocrFail')}
 finally{ocrBusy=false;const b=$('trsign');if(b)b.disabled=false}
});
$('trmenu').addEventListener('submit',ev=>{
 ev.preventDefault();const t=($('trtx').value||'').trim();
 if(!t){$('trmsg').textContent=tx('trEmpty');$('trtx').focus();return}
 window.open('https://translate.google.com/?sl='+encodeURIComponent($('trfrom').value)+'&tl='+encodeURIComponent($('trto').value)+'&text='+encodeURIComponent(t)+'&op=translate','_blank','noopener');
});

/* ---- Cerca mío ---- */
const WALK=80, DETOUR=1.3, MAXMIN=15;
function dist(a,b){const R=6371000,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r;const h=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
const mins=d=>Math.max(1,Math.ceil(d*DETOUR/WALK));
const fmtD=d=>d<1000?Math.round(d/10)*10+' m':(d/1000).toLocaleString(tx('loc'),{maximumFractionDigits:1})+' km';
const DIR=ll=>'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+ll[0]+','+ll[1];
let nearState=null; // null | 'wait' | 'deny' | {pos}
function nearItems(pos){
 const it=[];
 const d0=todayISO;for(const x of EV)if(Array.isArray(x.ll)&&((x.s&&x.s.some(s=>s[0]===d0))||(x.r&&d0>=x.r.a&&d0<=x.r.z&&(!x.r.dias||x.r.dias.includes(wd(d0))))))it.push({type:'ev',e:x,d:dist(pos,x.ll)});
 for(const p of PLACES)it.push({type:'pl',p,d:dist(pos,p.ll)});
 const seen=new Set();
 return it.sort((a,b)=>a.d-b.d).filter(o=>{const key=o.type==='ev'?o.e.t:o.p.n.de;if(seen.has(key))return false;seen.add(key);return true});
}
function nearCard(o){
 const m=mins(o.d), meta=`${fmtD(o.d)} · ${m} ${tx('walk')}`;
 if(o.type==='pl'){const p=o.p;return `<article class="ev near"><div class="time">${m}′<small>${esc(fmtD(o.d))}</small></div><div><h3>${esc(p.n[lang])}</h3><div class="meta">${esc(tx('landmark'))} · ${esc(CITIES[p.k].name)} · ${esc(meta)}</div><p>${esc(p.d[lang])}</p><div class="row"><a class="btn free" href="${esc(DIR(p.ll))}" target="_blank" rel="noopener">${esc(tx('go'))}</a><a class="btn map wk" href="${esc(p.w[lang])}" target="_blank" rel="noopener">${esc(tx('wiki'))}</a></div></div></article>`}
 const e=o.e;return `<article class="ev near"><div class="time">${m}′<small>${esc(fmtD(o.d))}</small></div><div><h3>${esc(L(e,'t'))}</h3><div class="meta">${esc(e.v)} · ${esc(meta)}</div><p>${esc(L(e,'d'))}</p><div class="row"><a class="btn${e.free?' free':''}" href="${esc(e.u)}" target="_blank" rel="noopener">${esc(e.free?tx('info'):tx('book'))}</a><a class="btn map" href="${esc(DIR(e.ll))}" target="_blank" rel="noopener">${esc(tx('go'))}</a><span class="cat">${esc(CATS[lang][e.c]||e.c)}</span></div></div></article>`;
}
function renderNear(){
 const box=$('nearp');$('near').textContent='📍 '+tx('near');$('near').setAttribute('aria-pressed',String(!!nearState));
 if(!nearState){box.hidden=true;box.innerHTML='';return}
 box.hidden=false;
 const head=`<div class="nearhead"><h2>📍 ${esc(tx('nearT'))}</h2><button type="button" class="nearx" id="nearx">${esc(tx('close'))}</button></div>`;
 if(nearState==='wait'){box.innerHTML=head+`<p class="empty">${esc(tx('nearWait'))}</p>`;return}
 if(nearState==='deny'){box.innerHTML=head+`<p class="empty">${esc(tx('nearDeny'))}</p><button type="button" class="chip" id="neardemo">${esc(tx('nearDemo'))}</button>`;return}
 const all=nearItems(nearState.pos), ok=all.filter(o=>mins(o.d)<=MAXMIN).slice(0,8);
 box.innerHTML=head+(ok.length?ok.map(nearCard).join(''):`<p class="empty">${esc(tx('nearNone'))}${all[0]?` ${esc(tx('nearClosest'))}: <b>${esc(all[0].type==='pl'?all[0].p.n[lang]:L(all[0].e,'t'))}</b>, ${esc(fmtD(all[0].d))}.`:''}</p>`)+`<p class="nearnote">${esc(tx('approx'))}</p>`;
}
function askNear(){
 if(nearState){nearState=null;renderNear();return}
 if(!navigator.geolocation){nearState='deny';renderNear();return}
 nearState='wait';renderNear();
 navigator.geolocation.getCurrentPosition(p=>{nearState={pos:[p.coords.latitude,p.coords.longitude]};renderNear()},()=>{nearState='deny';renderNear()},{enableHighAccuracy:true,timeout:15000,maximumAge:60000});
}
$('near').addEventListener('click',askNear);
$('nearp').addEventListener('click',ev=>{if(ev.target.id==='nearx'){nearState=null;renderNear()}else if(ev.target.id==='neardemo'){nearState={pos:[50.9413,6.9583]};renderNear()}});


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
