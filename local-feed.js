/* AutoMaster V4.9 — location-first demo. Real users, orders and geocoding require a backend.
   Set a domain-restricted Yandex JavaScript API 2.1 browser key below to enable Yandex.
   Until then, the preview uses small, on-demand OpenStreetMap raster maps. */
(() => {
'use strict';
const YANDEX_MAP_KEY = '';
const cities = {
 'Москва': {center:[55.7558,37.6176], districts:{'Тушино':[55.849,37.439],'Митино':[55.846,37.366],'Строгино':[55.805,37.401],'Щукино':[55.809,37.466],'Хорошёво-Мнёвники':[55.778,37.474],'Ховрино':[55.867,37.489],'Сокол':[55.805,37.514],'Крылатское':[55.756,37.408],'Сокольники':[55.794,37.674],'Люблино':[55.674,37.763],'Ясенево':[55.606,37.537],'Центр':[55.752,37.618]}},
 'Санкт-Петербург': {center:[59.9343,30.3351],districts:{'Приморский':[59.998,30.224],'Выборгский':[60.044,30.346],'Калининский':[60.014,30.391],'Невский':[59.873,30.463],'Красносельский':[59.844,30.158],'Московский':[59.861,30.321],'Фрунзенский':[59.863,30.410],'Центральный':[59.932,30.353]}},
 'Казань': {center:[55.796,49.106],districts:{'Авиастроительный':[55.862,49.09],'Кировский':[55.811,49.033],'Московский':[55.832,49.067],'Ново-Савиновский':[55.824,49.139],'Вахитовский':[55.784,49.127],'Советский':[55.789,49.203],'Приволжский':[55.735,49.159]}},
 'Екатеринбург': {center:[56.838,60.605],districts:{'Верх-Исетский':[56.840,60.531],'Железнодорожный':[56.875,60.567],'Кировский':[56.851,60.665],'Ленинский':[56.817,60.576],'Октябрьский':[56.808,60.666],'Орджоникидзевский':[56.909,60.615],'Чкаловский':[56.780,60.611]}},
 'Тула': {center:[54.193,37.617],districts:{'Центральный':[54.182,37.62],'Зареченский':[54.218,37.59],'Привокзальный':[54.175,37.55],'Пролетарский':[54.211,37.685],'Советский':[54.193,37.583]}}
};
const topics=['Подвеска','Двигатель','Электрика','ТО','Трансмиссия','Тормоза','Кузов','Диагностика'];
const tasks=[
 ['Подвеска','Стук спереди на неровностях','На мелких ямах слышен глухой стук. Хочу проверить подвеску и понять, что нужно менять.'],
 ['ТО','Замена масла и фильтров','Масло и фильтры уже куплены. Нужна аккуратная замена, желательно в ближайшие дни.'],
 ['Двигатель','Плавают обороты на прогретом моторе','На холодную всё нормально, после прогрева обороты скачут. Нужна диагностика причины.'],
 ['Тормоза','Замена передних колодок','Колодки есть. Хотелось бы уточнить стоимость работы и состояние дисков.'],
 ['Трансмиссия','Замена сцепления','Нужно заменить комплект сцепления. Интересуют сроки и предварительная стоимость работ.'],
 ['Электрика','Не работает стеклоподъёмник','Кнопка реагирует не всегда, стекло перестало подниматься. Нужен автоэлектрик.'],
 ['Диагностика','Горит Check Engine','Лампа появилась недавно, машину не трясёт. Нужны чтение ошибок и проверка причины.'],
 ['Кузов','Убрать небольшую вмятину','Небольшая вмятина на двери без повреждения краски. Ищу мастера по беспокрасочному ремонту.'],
 ['Подвеска','Гул в районе переднего колеса','На скорости появляется гул, при поворотах меняется. Нужен осмотр ходовой.'],
 ['ТО','Плановое обслуживание перед поездкой','Хочу проверить жидкости, ремни и фильтры, чтобы спокойно уехать в дальнюю поездку.'],
 ['Электрика','Аккумулятор разряжается за ночь','После стоянки стартер плохо крутит. Требуется поиск утечки тока.'],
 ['Двигатель','Подтекает масло','Обнаружил следы масла после стоянки. Нужно найти место течи и оценить ремонт.'],
 ['Тормоза','Вибрация при торможении','На высокой скорости при торможении чувствуется биение. Нужна проверка тормозной системы.'],
 ['Трансмиссия','Рывки при переключении передач','При переключении замечаю толчки. Ищу специалиста для диагностики коробки.'],
 ['Диагностика','Проверка автомобиля перед покупкой','Нужен осмотр машины с проверкой основных узлов и состояния кузова.'],
 ['Кузов','Восстановить крепление бампера','Отошёл угол бампера, целый ли крепёж — не знаю. Хочу аккуратно восстановить.'],
 ['Подвеска','Замена стоек стабилизатора','Запчасти подобраны, нужна работа и проверка остальных элементов подвески.'],
 ['Электрика','Не работает один из дворников','Дворники иногда останавливаются. Нужен поиск неисправности переключателя или привода.'],
 ['ТО','Замена охлаждающей жидкости','Нужно слить старую жидкость, промыть систему при необходимости и залить новую.'],
 ['Двигатель','Неустойчивый запуск утром','На холодную иногда заводится со второй попытки. Хочу разобраться в причине.'],
 ['Трансмиссия','Щелчки при повороте руля на ходу','Подозреваю наружный ШРУС, нужна диагностика и предварительный расчёт.'],
 ['Тормоза','Проверка ручника','Стояночный тормоз стал слабо держать. Нужна проверка и регулировка.'],
 ['Диагностика','Запах в салоне после прогрева','Появился необычный запах. Хотелось бы проверить, нет ли течи или неисправности.'],
 ['Электрика','Не включается обогрев заднего стекла','Кнопка горит, но стекло не оттаивает. Нужна проверка цепи.']
];
const cars=['LADA Largus · 2019','Ford Focus III · 2013','LADA Vesta · 2019','Kia Rio · 2020','Hyundai Solaris · 2018','Renault Logan · 2016','Volkswagen Polo · 2019','BMW 3 · 2015','Toyota Corolla · 2017','Haval Jolion · 2022','Geely Coolray · 2023','LADA Granta · 2021','Skoda Rapid · 2018','Nissan Qashqai · 2016','LADA Priora · 2012'];
// A few explicitly fictional attachments illustrate the optional upload UI.
const taskPhotos={'Подвеска':'suspension.webp','ТО':'oil.webp','Трансмиссия':'clutch.webp','Двигатель':'feed-engine.webp','Диагностика':'feed-workshop.webp'};
function demoAttachments(task,i){
 if(![1,6,16,21].includes(i%24)||!taskPhotos[task[0]])return [];
 const files=[taskPhotos[task[0]]];
 if(task[0]==='Диагностика')files.push('feed-engine.webp');
 return files.map(file=>({file,caption:'Демо-вложение',source:'demo'}));
}
const names=['Алексей П.','Дмитрий К.','Илья М.','Марина С.','Андрей В.','Олег Н.','Анна Р.','Сергей Т.','Павел Д.','Виктор А.','Елена М.','Роман Л.','Максим В.','Ирина К.'];
const rows=Object.entries(cities).flatMap(([city,{districts}],ci)=>{
 const ds=Object.entries(districts);
 return Array.from({length:48},(_,i)=>{
 const t=tasks[(i+ci*5)%tasks.length],d=ds[(i*5+Math.floor(i/ds.length))%ds.length],car=cars[(i*7+ci)%cars.length];
 return {id:'r'+ci+'-'+i,city,district:d[0],lat:d[1][0]+((i%5)-2)*.0015,lon:d[1][1]+((i%7)-3)*.0014,category:t[0],title:t[1],description:t[2],car,photos:demoAttachments(t,i),author:names[(i+ci*3)%names.length],minutes:12+i*29+(ci*3),comments:(i*7+3)%19,offers:(i*3)%7};
 });
});
const standaloneQuestion={id:'standalone-largus',title:'Стук на мелких неровностях',description:'Появился стук спереди на мелких неровностях. На ямах сильнее не становится. Кто сталкивался, куда смотреть в первую очередь?',category:'Подвеска',car:'LADA Largus · 2019 · 1.6 (8V)',author:'Алексей П.',minutes:15,comments:12,views:248,city:'Москва',district:'',lat:55.7558,lon:37.6176,photos:[{file:'largus.webp',caption:'Демо-вложение',source:'demo'}],standalone:true};
const defaultLocation={city:'Москва',district:'',street:'',lat:null,lon:null,radius:0,precision:'city'};
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}};
const normalize=v=>{
 const city=String(v?.city||'').trim()||'Москва',district=String(v?.district||'').trim(),street=String(v?.street||'').trim(),lat=v?.lat,lon=v?.lon;
 const p=Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
 const radius=[0,5,10,30,50].includes(Number(v?.radius))?Number(v.radius):0;
 return {city,district,street,lat:p?lat:null,lon:p?lon:null,radius,precision:p?(v.precision==='district'?'district':'point'):'city'};
};
const loc=()=>normalize(read('am-location-v44',defaultLocation));
const role=()=>{try{return sessionStorage.getItem('am-demo-role')||'client'}catch{return 'client'}};
const home=location.pathname.endsWith('/preview-v3/')||location.pathname.endsWith('/preview-v3/index.html')||location.pathname.endsWith('/preview-v3');
const page=home?'home':location.pathname.split('/').pop().replace(/\.html$/,'');
const base=home?'../':'';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,cls,content)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(content!==undefined)a.textContent=content;return a};
const a=(href,cls,content)=>{const x=el('a',cls,content);x.href=href;return x};
const labelOf=l=>l.city+(l.district?' · '+l.district:'')+(l.precision==='point'&&!l.district?' · точка на карте':'');
const distance=(p,q)=>{const rad=n=>n*Math.PI/180;const dlat=rad(q.lat-p.lat),dlon=rad(q.lon-p.lon);const x=Math.sin(dlat/2)**2+Math.cos(rad(p.lat))*Math.cos(rad(q.lat))*Math.sin(dlon/2)**2;return 6371*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x))};
const getOrigin=l=>l.lat!==null?l:null;
const sameCity=(x,y)=>x.trim().toLocaleLowerCase('ru')===y.trim().toLocaleLowerCase('ru');
function localRows(list,l){const p=getOrigin(l);return list.filter(r=>sameCity(r.city,l.city)).map(r=>({...r,km:p?distance(p,r):null,nearDistrict:!!l.district&&sameCity(r.district,l.district)})).filter(r=>!p||!l.radius||r.km<=l.radius)}
function formatTime(n){return n<60?n+' мин назад':Math.floor(n/60)+' ч назад'}
function distText(k){return k===null?'':k<1?'менее 1 км':Math.round(k)+' км'}
function regionURL(){return base+'region.html'+(home||page==='region'?'':'?return='+encodeURIComponent(page+'.html'))}
function syncHeader(){
 const l=loc(),old=$('.head-actions .region');
 if(old){const link=a(regionURL(),'am-header-region',labelOf(l));link.setAttribute('aria-label','Выбрать местоположение: '+labelOf(l));old.replaceWith(link)}
 const ml=$('.am-mobile-head a[aria-label="Выбрать регион"]');if(ml){ml.href=regionURL();ml.setAttribute('aria-label','Выбрать местоположение: '+labelOf(l))}
 $$('[data-am-location]').forEach(x=>x.textContent=labelOf(l));
 $$('[data-am-radius]').forEach(x=>x.textContent=l.radius&&l.lat!==null?'До '+l.radius+' км':'Весь город');
 $$('.am-location-link').forEach(x=>x.href=regionURL());
}
syncHeader();
function mediaPhoto(photo,{detail=false,href=null}={}){
 if(!photo)return null;const figure=href?a(href,'am-request-photo'):el('figure','am-request-photo');if(detail)figure.classList.add('am-photo-detail');
 const img=el('img');img.src=photo.url||base+'assets/'+photo.file;img.alt=photo.caption||'Фото пользователя';img.loading='lazy';img.decoding='async';
 const caption=el('span','am-photo-caption',photo.caption||'Фото пользователя');figure.append(img,caption);
 img.addEventListener('error',()=>figure.remove());return figure;
}
// A consistent line-icon family — category and body type, not stock pictures.
const workIcons={'Подвеска':'suspension','Двигатель':'engine','Электрика':'electric','ТО':'oil','Трансмиссия':'gear','Тормоза':'brake','Кузов':'body','Диагностика':'diagnostic'};
function vehicleIcon(car){
 if(/Largus/i.test(car))return 'wagon';
 if(/Focus|Priora/i.test(car))return 'hatch';
 if(/Qashqai|Coolray|Jolion/i.test(car))return 'suv';
 return 'car';
}
function iconGraphic(name){
 const paths={
 chat:'M4 5h16v12H9l-5 4z',offer:'M5 4h14v16H5z M8 8h8 M8 12h8',
 suspension:'M9 2h6 M12 2v3 M7 5h10 M8 5v13h8V5 M8 7l8 3-8 3 8 3-8 2 M12 18v4 M9 22h6',
 engine:'M2 9v8 M2 13h3 M5 10h3l3-4h6v3h3v3h3v6h-3v2H10l-5-5z M10 3h7 M13.5 3v3',
 electric:'M3 7h18v13H3z M6 7V4h3v3 M15 7V4h3v3 M6 13h4 M14 13h4 M16 11v4',
 oil:'M3 10h4l3-3h5l2 4 6-3-4 7-4 4H5l-2-3z M9 4h6 M12 4v3 M3 11H1v5h2 M21 17l-2 3a1.5 1.5 0 0 0 3 0z',
 gear:'M10 2h4l.6 2.5 2 .8 2.2-1.3 2.2 2.2-1.3 2.2.8 2L23 11v3l-2.5.6-.8 2 1.3 2.2-2.2 2.2-2.2-1.3-2 .8L14 23h-4l-.6-2.5-2-.8-2.2 1.3L3 18.8l1.3-2.2-.8-2L1 14v-3l2.5-.6.8-2L3 6.2 5.2 4l2.2 1.3 2-.8z M12 8v5 M12 16v.1',
 brake:'M12 5a7 7 0 1 1 0 14 7 7 0 0 1 0-14z M4.5 5a10 10 0 0 0 0 14 M19.5 5a10 10 0 0 1 0 14 M12 8.5v4.5 M12 15.5v.1',
 body:'M8 3h8l2 5v13H6V8z M6 8h12 M6 16h12 M8 3l2 5 M16 3l-2 5 M6 9 2 12v5l4-2 M18 9l4 3v5l-4-2',
 diagnostic:'M14 3a5 5 0 0 0-6 6L3 15a3 3 0 0 0 4 4l6-6a5 5 0 0 0 6-6l-3 3-4-4z M17 17h5 M19.5 14.5v5',
 service:'M14 4a5 5 0 0 0-6 6L3 15a3 3 0 0 0 4 4l5-5a5 5 0 0 0 6-6l-3 3-4-4z',
 photo:'M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6 M16 8h.1'
 };
 const x=el('span','am-inline-icon');x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.service)+'"/></svg>';return x;
}
function categoryBadge(category){const name=workIcons[category]||'service',tag=el('span','am-category am-category-icon');tag.dataset.workIcon=name;tag.append(iconGraphic(name),el('span','',category));return tag}
// Filled side profiles with negative-space glazing and separate wheels.
const vehicleProfiles={
 car:{
  roof:'M2 14 Q2 11 5 10 L10 10 16 5 Q17 4 20 4 H29 Q32 4 34 7 L38 10 43 11 Q46 11.6 46 15 V16.8 Q46 18 44 18',
  windows:'M13.5 10 17.5 6.5 23 6.5 23 10Z M25 6.5H29 Q30.5 6.5 32 8L34 10H25Z'
 },
 wagon:{
  roof:'M2 14 3.5 7 Q4 4 7 4 H29 Q32 4 34 7 L38 10 43 11 Q46 11.6 46 15 V16.8 Q46 18 44 18',
  windows:'M6 6.5H13V10H5.4Z M15 6.5H23V10H15Z M25 6.5H29 Q30.5 6.5 32 8L34 10H25Z'
 },
 hatch:{
  roof:'M2 14 4 9 10 5 Q12 4 15 4 H29 Q32 4 34 7 L38 10 43 11 Q46 11.6 46 15 V16.8 Q46 18 44 18',
  windows:'M7.5 10 12 6.5H23V10Z M25 6.5H29 Q30.5 6.5 32 8L34 10H25Z'
 },
 suv:{
  roof:'M2 14 3 6 Q4 3 7 3 H29 Q32 3 34 6 L38 9 43 10 Q46 10.6 46 14 V16.8 Q46 18 44 18',
  windows:'M6 5.5H13V9.5H5.3Z M15 5.5H23V9.5H15Z M25 5.5H29 Q30.5 5.5 32 7L34.5 9.5H25Z'
 }
};
function vehicleGraphic(car){
 const profile=vehicleProfiles[vehicleIcon(car)]||vehicleProfiles.car;
 const lower=' H41 A5 5 0 0 0 31 18 H17 A5 5 0 0 0 7 18 H4 Q2 18 2 16Z';
 const x=el('span','am-vehicle-icon');x.innerHTML='<svg viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="'+profile.roof+lower+' '+profile.windows+'"/><circle cx="12" cy="18" r="3.6" stroke="currentColor" stroke-width="1.8"/><circle cx="36" cy="18" r="3.6" stroke="currentColor" stroke-width="1.8"/></svg>';return x;
}
function vehicleBadge(car){const tag=el('span','am-car');tag.append(vehicleGraphic(car||''),el('span','',car||'Автомобиль не указан'));return tag}
function requestMetadata(r){const meta=el('div','am-request-metadata');meta.append(categoryBadge(r.category||'Работы'),vehicleBadge(r.car));return meta}
function attachments(r){return Array.isArray(r.photos)?r.photos.filter(p=>p&&(p.source==='demo'&&p.file||typeof p.url==='string'&&p.url.startsWith('data:image/jpeg;base64,'))):[]}
function feedAttachment(r,href){
 const photos=attachments(r);if(!photos.length)return null;
 const figure=mediaPhoto(photos[0],{href});if(!figure)return null;
 figure.classList.add('am-feed-attachment');const label=figure.querySelector('.am-photo-caption');
 label.replaceChildren(iconGraphic('photo'),el('span','',photos.length>1?'+'+(photos.length-1):'1 фото'));
 figure.setAttribute('aria-label','Открыть заявку: '+photos.length+' фото'+(photos[0].source==='demo'?' (демо)':''));
 figure.title=photos[0].source==='demo'?'Демонстрационное вложение':'Фото пользователя';
 if(photos[0].source==='demo')figure.append(el('span','am-demo-attachment','Демо'));
 return figure;
}
function fullGallery(r){const photos=attachments(r);if(!photos.length)return null;const gallery=el('div','am-draft-gallery');photos.forEach(p=>{const f=mediaPhoto(p,{detail:true});if(f)gallery.append(f)});return gallery}
function starRating(p){const rating=el('span','am-star-rating');rating.append(el('span','am-star','★'),el('b','',p.rating.replace('.',',')),el('small','','· '+p.count+' '+ruWord(p.count,'отзыв','отзыва','отзывов')));return rating}
function mountEngine(){
 const video=$('video[data-am-engine]');if(!video)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');let visible=false,failed=false,pending=false;
 video.muted=true;video.loop=true;video.playsInline=true;
 function update(){
  if(motion.matches){video.pause();if(video.hasAttribute('src')){video.removeAttribute('src');video.load()}return}
  if(!visible||document.hidden||failed){video.pause();return}
  if(!video.hasAttribute('src'))video.src=video.dataset.src;
  if(video.paused&&!pending){pending=true;video.play().catch(()=>{}).finally(()=>{pending=false})}
 }
 video.addEventListener('error',()=>{failed=true;video.pause();video.removeAttribute('src');video.load()});
 if('IntersectionObserver'in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting;update()},{threshold:.1}).observe(video)}
 else{visible=true;update()}
 document.addEventListener('visibilitychange',update);motion.addEventListener('change',update);
}
function nearbyMasters(l){
 const ps=localRows(providers,l).sort((a,b)=>(a.km??0)-(b.km??0)||Number(b.rating)-Number(a.rating)).slice(0,5);
 const rail=el('aside','am-nearby-masters'),section=el('section','am-masters-card'),title=el('h2','','Мастера рядом');
 section.append(title,el('p','am-masters-sub','Исполнители в выбранном районе'));
 if(!ps.length)section.append(el('p','am-masters-sub','Пока нет исполнителей в этой области.'));
 for(const [i,p] of ps.entries()){const row=a(base+(p.type==='СТО'?'sto':'mechanic')+'.html?pid='+p.id,'am-master-row');const avatar=el('span','am-master-avatar',p.type==='СТО'?'СТО':'');if(p.type!=='СТО'){avatar.classList.add('am-workshop-portrait');avatar.style.setProperty('--am-portrait-index',String(i%5))}avatar.setAttribute('aria-hidden','true');const info=el('div','am-master-short');info.append(el('b','',p.name),el('small','am-master-specialty',p.category),starRating(p),el('small','',p.district+(p.km===null?'':' · ≈ '+distText(p.km))));row.append(avatar,info);section.append(row)}
 section.append(a(base+'mechanics.html','am-masters-all','Все мастера и СТО ›'),el('p','am-masters-demo','Демонстрационные рейтинги'));rail.append(section);return rail;
}
function topicButtons(target,callback){
 topics.forEach(t=>{const b=el('button','am-topic', '# '+t);b.type='button';b.dataset.topic=t;b.addEventListener('click',()=>callback(t));target.append(b)});
}
// V4.18 — shared, non-blocking confirmation for bookmark actions.
let favoriteToast=null,favoriteToastTimer=0;
function favoriteNotice(message,kind='success'){
 if(!favoriteToast){
  favoriteToast=el('div','am-favorite-toast');favoriteToast.setAttribute('role','status');favoriteToast.setAttribute('aria-live','polite');favoriteToast.setAttribute('aria-atomic','true');
  const mark=el('span','am-favorite-toast-icon');mark.setAttribute('aria-hidden','true');
  favoriteToast.append(mark,el('span','am-favorite-toast-text'));document.body.append(favoriteToast);
 }
 favoriteToast.dataset.kind=kind;favoriteToast.firstElementChild.textContent=kind==='error'?'!':'✓';
 favoriteToast.lastElementChild.textContent=message;favoriteToast.classList.add('is-visible');
 clearTimeout(favoriteToastTimer);
 favoriteToastTimer=setTimeout(()=>{favoriteToast.classList.remove('is-visible');favoriteToast.lastElementChild.textContent=''},2800);
}
// V4.19 — feedback stays attached to the exact bookmark that was tapped.
let activeSaveHint=null,saveHintTimer=0,saveHintAnimation=null;
function saveHint(hint,message,kind='success'){
 clearTimeout(saveHintTimer);
 saveHintAnimation?.cancel();saveHintAnimation=null;
 if(activeSaveHint&&activeSaveHint!==hint){activeSaveHint.classList.remove('is-visible');activeSaveHint.textContent=''}
 activeSaveHint=hint;
 hint.dataset.kind=kind;hint.textContent=message;
 hint.classList.add('is-visible');
 if(typeof hint.animate==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  saveHintAnimation=hint.animate([{opacity:.55},{opacity:1}],{duration:140,easing:'ease-out'});
 }
 saveHintTimer=setTimeout(()=>{if(activeSaveHint!==hint)return;hint.classList.remove('is-visible');hint.textContent='';activeSaveHint=null;saveHintAnimation=null},2400);
}
function publicationCard(r,{mode='all',saved=new Set(read('am-saved-requests-v44',[])),onSaveChange,detail=false,readOnly=false,preview=false}={}){
   const card=el('article','am-request-card am-publication-card');card.dataset.id=r.id;card.dataset.kind=r.service?'service':r.standalone?'question':'request';
   const top=el('div','am-request-top'),av=el('span','am-initials',initials(r.author));av.setAttribute('aria-hidden','true');
   const author=el('div','am-author'),nm=r.authorHref?a(r.authorHref,'am-person-link',r.author):el('b','',r.author);author.append(nm,el('small','',formatTime(r.minutes)+' · '+(mode!=='all'&&mode!=='requests'||!r.district?r.city+(r.district?' · '+r.district:''):r.district)+(r.km==null?'':' · ≈ '+distText(r.km))));
   const status=el('span','am-request-state');const lamp=el('span','am-status-lamp');lamp.append(iconGraphic(r.standalone?'chat':'service'),el('span','',r.service?'Услуга':r.standalone?'Вопрос':'Ищет мастера'));status.append(lamp);top.append(av,author,status);
   const main=el('div','am-request-content'),title=el('h2',''),href=r.service?(r.href||base+'service.html'):r.standalone?base+'post.html'+(mode==='discussions'?'?from=discussions':''):base+'request.html?id='+encodeURIComponent(r.id)+(mode==='discussions'?'&from=discussions':mode==='requests'?'&from=requests':'');
   title.append(preview?el('span','',r.title):a(href,'',r.title));const body=el('div','am-request-body'),copy=el('div','am-request-copy');
   if(!detail)copy.append(title);copy.append(requestMetadata(r),el('p','',r.description));body.append(copy);
   const picture=detail&&!r.service?null:feedAttachment(r,preview?'#draft-gallery':href);if(picture)body.append(picture);main.append(body);
   const footer=el('div','am-request-footer'),comments=r.service?el('span','am-count',r.comments+' '+ruWord(r.comments,'комментарий','комментария','комментариев')):a(href+'#comments','am-count',r.comments+' '+ruWord(r.comments,'комментарий','комментария','комментариев')),offers=r.service||r.standalone?null:a(href+'#offers','am-count',totalOfferCount(r)+' '+ruWord(totalOfferCount(r),'предложение','предложения','предложений'));
   const saveWrap=el('span','am-save-wrap'),save=el('button','am-save'),hint=el('span','am-save-hint');hint.setAttribute('role','status');hint.setAttribute('aria-live','polite');hint.setAttribute('aria-atomic','true');saveWrap.append(save,hint);save.type='button';function syncSave(){const active=saved.has(r.id),label=active?'Удалить из избранного':'Добавить в избранное';save.setAttribute('aria-pressed',String(active));save.setAttribute('aria-label',label);save.title=label}syncSave();save.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';save.addEventListener('click',()=>{const wasSaved=saved.has(r.id);wasSaved?saved.delete(r.id):saved.add(r.id);if(!write('am-saved-requests-v44',[...saved])){wasSaved?saved.add(r.id):saved.delete(r.id);saveHint(hint,'Не удалось изменить избранное','error');return}syncSave();saveHint(hint,wasSaved?'Удалено из избранного':'Добавлено в избранное');onSaveChange?.(r,wasSaved)});
   if(!preview&&r.comments!=null){comments.prepend(iconGraphic('chat'));if(!r.service){const countText=el('span','',r.comments+' '+ruWord(r.comments,'комментарий','комментария','комментариев'));countText.dataset.commentCount='true';comments.replaceChildren(iconGraphic('chat'),countText)}footer.append(comments)}if(offers&&!preview){offers.prepend(iconGraphic('offer'));footer.append(offers)}if(r.service)footer.append(el('span','am-count',r.price));if(!readOnly&&!r.service)footer.append(saveWrap);if(!detail&&!preview)footer.append(a(href,'am-open-request',r.service?'Подробнее ›':'Открыть ›'));if(r.views){const views=el('span','am-count',r.views+' просмотров');footer.insertBefore(views,footer.querySelector('.am-save-wrap')||footer.querySelector('.am-open-request'))}card.append(top,main);if(footer.childElementCount)card.append(footer);return card;
 }
function mountFeedMotion(feed){
 const motionButton=$('#am-feed-motion');
 if(motionButton){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let enabled=read('am-feed-motion-v412','on')!=='off';
  function updateMotion(){const active=enabled&&!reduced.matches;feed.classList.toggle('am-feed-no-motion',!active);motionButton.setAttribute('aria-pressed',String(active));motionButton.textContent=active?'Индикация: вкл.':'Индикация: выкл.';motionButton.disabled=reduced.matches}
  motionButton.addEventListener('click',()=>{enabled=!enabled;write('am-feed-motion-v412',enabled?'on':'off');updateMotion()});
  reduced.addEventListener?.('change',updateMotion);updateMotion();
 }
}
function mountFeed(container,{heading=false}={}){
 const feed=container,search=$('#am-feed-search'),category=$('#am-feed-category'),carFilter=$('#am-feed-car'),sort=$('#am-feed-sort'),count=$('#am-feed-count'),more=$('#am-load-more'),end=$('#am-feed-end'),reset=$('#am-reset-filter'),sentinel=$('#am-feed-sentinel');
 if(!feed||!search||!category||!sort||!count||!more||!end)return;
 const l=loc();let limit=20,result=[],observer=null;
 const modes=['all','requests','discussions'],readMode=()=>{const v=new URLSearchParams(location.search).get('feed');return modes.includes(v)?v:'all'};let mode=readMode();
 const tabs=$$('.am-feed-tabs [data-feed-mode]'),currentURL=()=>mode==='all'?'index.html':'index.html?feed='+mode;
 function syncMode(){tabs.forEach(x=>{if(x.dataset.feedMode===mode)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});feed.setAttribute('aria-label',mode==='discussions'?'Лента обсуждений':mode==='requests'?'Лента заявок':'Лента публикаций');const heading=$('.am-feed-heading h1');if(heading)heading.textContent=mode==='discussions'?'Обсуждения':mode==='requests'?'Заявки рядом':'Лента';const desc=$('.am-feed-title p');if(desc)desc.textContent=mode==='discussions'?'Вопросы и активные беседы автовладельцев и мастеров со всей России.':'Помогите советом, найдите заказ или исполнителя в своём районе.';const scope=$('.am-location-link');if(scope){scope.hidden=mode==='discussions';scope.style.display=mode==='discussions'?'none':''}const badge=$('.am-discussion-scope');if(badge)badge.hidden=mode!=='discussions';document.title=(mode==='discussions'?'Обсуждения':mode==='requests'?'Заявки рядом':'Лента')+' — АвтоМастер';const near=sort.querySelector('option[value=near]');if(near)near.disabled=mode==='discussions';if(mode==='discussions'&&sort.value==='near')sort.value='new';}
 function switchMode(next,push=true){if(!modes.includes(next))return;mode=next;if(push&&home)history.pushState(null,'',currentURL());syncMode();render();}
 tabs.forEach(tab=>tab.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();switchMode(tab.dataset.feedMode)}));if(home)window.addEventListener('popstate',()=>switchMode(readMode(),false));
 mountFeedMotion(feed);

 const saved=new Set(read('am-saved-requests-v44',[]));
 for(const t of topics)category.add(new Option(t,t));if(carFilter)[...new Set(cars.map(c=>c.split(' · ')[0]))].sort((a,b)=>a.localeCompare(b,'ru')).forEach(c=>carFilter.add(new Option(c,c)));
 const card=r=>publicationCard(r,{mode,saved});
 function plural(n,one,few,many){return n%100>=11&&n%100<=14?many:n%10===1?one:n%10>=2&&n%10<=4?few:many}
 function render(append=false){
  if(!append){feed.replaceChildren();limit=20;
   const q=search.value.trim().toLocaleLowerCase('ru');
   const source=mode==='discussions'?[standaloneQuestion,...rows.filter(r=>r.comments>0)].map(r=>({...r,km:null,nearDistrict:false})):localRows(mode==='requests'?rows:[standaloneQuestion,...rows],l);
   result=source.filter(r=>(!category.value||r.category===category.value)&&(!carFilter?.value||r.car.split(' · ')[0]===carFilter.value)&&(!q||[r.title,r.description,r.car,r.city,r.district,r.category,r.author].join(' ').toLocaleLowerCase('ru').includes(q)));
   result.sort((x,y)=>sort.value==='active'?y.comments-x.comments||x.minutes-y.minutes:sort.value==='near'?(x.km!==null?x.km-y.km||x.minutes-y.minutes:Number(y.nearDistrict)-Number(x.nearDistrict)||x.minutes-y.minutes):x.minutes-y.minutes);
  }
  const start=feed.children.length;for(const r of result.slice(start,limit))feed.append(card(r));
  count.textContent='Показано '+Math.min(limit,result.length)+' из '+result.length+' · '+(mode==='discussions'?'Вся Россия':l.city);
  if(reset)reset.hidden=!search.value&&!category.value&&!carFilter?.value&&sort.value===(mode==='discussions'?'new':'near');
  $$('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===category.value)));
  more.hidden=limit>=result.length;
  end.textContent=result.length?(limit>=result.length?'Все публикации показаны.':''):'Нет публикаций по этим условиям. Измените фильтры.';
 }
 function load(){if(limit>=result.length)return;limit+=20;render(true)}
 [search,category,carFilter,sort].filter(Boolean).forEach(x=>x.addEventListener(x===search?'input':'change',()=>render()));
 more.addEventListener('click',load);
 reset?.addEventListener('click',()=>{search.value='';category.value='';if(carFilter)carFilter.value='';sort.value=mode==='discussions'?'new':'near';render()});
 const pick=t=>{category.value=t;render();$('#am-feed-count')?.scrollIntoView({block:'nearest',behavior:'smooth'})};
 if(home){
  const layout=$('.am-desktop-home .layout')||$('.layout');if(layout){const heading=$('.am-feed-heading',layout),main=$('.am-local-main',layout);if(heading&&main)layout.insertBefore(heading,main);layout.append(nearbyMasters(l))}
  const rail=$('.am-desktop-rail');if(rail){const section=el('section','am-rail-topics'),h=el('h2','','Популярные темы'),items=el('div','am-topic-list');section.append(h,items);topicButtons(items,pick);const moreRail=$('.am-rail-more',rail);rail.insertBefore(section,$('.am-desktop-role',rail)||moreRail||null)}
  $$('[data-am-topics]').forEach(x=>topicButtons(x,pick));
  const sf=$('#search-form'),sd=$('#search-dialog'),sq=$('#search');
  if(sf&&sq){sf.addEventListener('submit',e=>{e.preventDefault();search.value=sq.value;render();sd.close();search.focus()});$('.close',sd)?.addEventListener('click',()=>sd.close())}
  const menu=$('#menu-dialog');$('.close',menu||document)?.addEventListener('click',()=>menu?.close());$$('[data-dialog]').forEach(b=>{b.addEventListener('click',()=>document.getElementById(b.dataset.dialog)?.showModal())});
 }
 syncMode();render();
 // Load another 20 only when the user reaches the end, not on initial render.
 if(sentinel&&'IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&window.scrollY>100&&!more.hidden)load()},{rootMargin:'0px 0px 180px 0px'});observer.observe(sentinel)}
}
/* Explicit, local-only location selection. City/district are public scope; exact
   coordinates and street are not rendered on private-client request cards. */
function makePicker(initial,onSave,{compact=false,title='Местоположение',button='Сохранить местоположение'}={}){
 const box=el('section','am-location-picker'),heading=el('h2','',title);
 const intro=el('p','am-picker-note','Укажите точку на карте или город и район вручную. Улица необязательна.');
 box.append(heading,intro);
 const grid=el('div','am-picker-grid');
 function field(caption,node){const l=el('label');l.append(el('span','',caption),node);grid.append(l);return node}
 const city=field('Город',el('input')),district=field('Район',el('input')),street=field('Улица (необязательно)',el('input')),radius=field('Радиус поиска',el('select'));
 const num=Math.random().toString(36).slice(2,8),cityList=el('datalist'),districtList=el('datalist');cityList.id='am-city-'+num;districtList.id='am-district-'+num;city.setAttribute('list',cityList.id);district.setAttribute('list',districtList.id);city.placeholder='Например, Москва';district.placeholder='Выберите или введите район';street.placeholder='Название улицы';
 Object.keys(cities).forEach(n=>cityList.append(new Option(n,n)));
 [[0,'Весь город'],[5,'До 5 км'],[10,'До 10 км'],[30,'До 30 км'],[50,'До 50 км']].forEach(([v,t])=>radius.add(new Option(t,v)));
 box.append(grid,cityList,districtList);
 const mapTools=el('div','am-map-tools'),open=el('button','am-outline','Выбрать точку на карте'),clear=el('button','am-text-button','Сбросить точку'),yandex=a('https://yandex.ru/maps/','am-external','Открыть Яндекс Карты ↗');
 open.type=clear.type='button';yandex.target='_blank';yandex.rel='noopener noreferrer';mapTools.append(open,clear,yandex);box.append(mapTools);
 const mapPanel=el('div','am-map-panel');mapPanel.hidden=true;box.append(mapPanel);
 const point=el('p','am-picker-note'),status=el('p','am-picker-status');status.setAttribute('role','status');
 const submit=el('button','am-picker-save',button);submit.type='button';box.append(point,el('p','am-picker-note','Для автовладельцев в публичных заявках отображаются только город и район, без точного адреса.'),submit,status);
 let selected=normalize(initial),pointManually=selected.precision==='point',map=null;
 city.value=selected.city;district.value=selected.district;street.value=selected.street;radius.value=String(selected.radius);
 function updateDistricts(){districtList.replaceChildren();Object.keys(cities[city.value.trim()]?.districts||{}).forEach(n=>districtList.append(new Option(n,n)))}
 function refresh(){
  const c=city.value.trim(),d=district.value.trim(),key=Object.keys(cities).find(k=>sameCity(k,c)),ds=cities[key]?.districts||{},dk=Object.keys(ds).find(k=>sameCity(k,d)),p=ds[dk];
  if(!pointManually){selected.lat=p?p[0]:null;selected.lon=p?p[1]:null;selected.precision=p?'district':'city'}
  selected.city=c;selected.district=d;selected.street=street.value.trim();selected.radius=Number(radius.value);
  const known=selected.lat!==null;
  point.textContent=pointManually?'Выбрана точка: '+selected.lat.toFixed(5)+', '+selected.lon.toFixed(5):known?'Расстояния считаются примерно от центра района.':'Точка не выбрана. Покажем заявки только выбранного города.';
  clear.hidden=!pointManually;radius.disabled=!known;if(!known){radius.value='0';selected.radius=0}
  const query=known?selected.lat.toFixed(5)+','+selected.lon.toFixed(5):[c,d,street.value.trim()].filter(Boolean).join(', ');
  yandex.href='https://yandex.ru/maps/?text='+encodeURIComponent(query);
  if(map&&map.setPoint)map.setPoint(pointManually?[selected.lat,selected.lon]:null);
 }
 function choose(p){const ds=cities[city.value.trim()]?.districts||{},d=ds[district.value.trim()];if(d&&distance({lat:p[0],lon:p[1]},{lat:d[0],lon:d[1]})>3)district.value='';pointManually=true;selected.lat=p[0];selected.lon=p[1];selected.precision='point';refresh();status.textContent='Точка выбрана. Нажмите «'+button+'».'}
 function center(){return selected.lat!==null?[selected.lat,selected.lon]:cities[city.value.trim()]?.center||null}
 city.addEventListener('input',()=>{pointManually=false;district.value='';street.value='';updateDistricts();refresh();if(map&&center())map.setCenter(center())});
 district.addEventListener('input',()=>{pointManually=false;refresh();if(map&&center())map.setCenter(center())});
 street.addEventListener('input',refresh);radius.addEventListener('change',refresh);
 clear.addEventListener('click',()=>{pointManually=false;refresh();status.textContent='Точная точка сброшена.'});
 open.addEventListener('click',async()=>{
   if(!mapPanel.hidden){mapPanel.hidden=true;open.textContent='Выбрать точку на карте';return}
   const c=center();if(!c){status.textContent='Введите известный город или укажите район вручную. Для других городов можно открыть Яндекс Карты.';return}
   mapPanel.hidden=false;open.textContent='Скрыть карту';
   if(!map){
     mapPanel.replaceChildren(el('p','am-picker-note','Загрузка карты…'));
     try {map=YANDEX_MAP_KEY?await makeYandexMap(mapPanel,c,choose):makeOSMMap(mapPanel,c,choose)}
     catch {mapPanel.replaceChildren();map=makeOSMMap(mapPanel,c,choose)}
   }
   map.setCenter(c);map.setPoint(pointManually?[selected.lat,selected.lon]:null);
 });
 submit.addEventListener('click',()=>{
   refresh();if(!selected.city){status.textContent='Укажите город.';city.focus();return}
   const v=normalize(selected);onSave(v,status);
 });
 updateDistricts();refresh();if(compact)box.classList.add('am-picker-compact');
 return {box,value:()=>{refresh();return normalize(selected)}};
}
let yandexPromise;
async function makeYandexMap(host,center,choose){
 if(!yandexPromise)yandexPromise=new Promise((resolve,reject)=>{
  const t=document.createElement('script');t.src='https://api-maps.yandex.ru/2.1/?apikey='+encodeURIComponent(YANDEX_MAP_KEY)+'&lang=ru_RU';t.onload=()=>window.ymaps?window.ymaps.ready(resolve):reject();t.onerror=reject;document.head.append(t);setTimeout(reject,12000);
 });
 await yandexPromise;
 host.replaceChildren();const container=el('div','am-real-map');host.append(container);
 const map=new ymaps.Map(container,{center,zoom:12,controls:['zoomControl','searchControl']});let pin=null;
 map.events.add('click',e=>choose(e.get('coords')));
 return {setCenter:p=>{map.setCenter(p);map.container.fitToViewport()},setPoint:p=>{if(pin)map.geoObjects.remove(pin);pin=p?new ymaps.Placemark(p):null;if(pin)map.geoObjects.add(pin)}};
}
function makeOSMMap(host,initial,choose){
 host.replaceChildren();const hint=el('p','am-picker-note','Нажмите на нужное место. Для перемещения используйте стрелки и масштаб. Карта OpenStreetMap — временная демо-карта.');
 const map=el('div','am-real-map am-osm-map'),layer=el('div','am-tile-layer'),marker=el('div','am-map-marker','●'),attribution=a('https://www.openstreetmap.org/copyright','am-map-credit','© OpenStreetMap contributors');attribution.target='_blank';attribution.rel='noopener noreferrer';
 map.setAttribute('role','img');map.setAttribute('aria-label','Интерактивная карта, выбор точки также доступен через город и район');marker.hidden=true;map.append(layer,marker,attribution);
 const tools=el('div','am-map-controls');host.append(hint,map,tools);
 let center=initial.slice(),z=12,selected=null,frame={x:0,y:0,w:0,h:0},failed=0,loaded=0;
 const project=([lat,lon])=>{const scale=256*2**z,phi=Math.max(-85,Math.min(85,lat))*Math.PI/180;return [(lon+180)/360*scale,(1-Math.log(Math.tan(phi)+1/Math.cos(phi))/Math.PI)/2*scale]};
 const unproject=([x,y])=>{const s=256*2**z;return [Math.atan(Math.sinh(Math.PI*(1-2*y/s)))*180/Math.PI,x/s*360-180]};
 function mark(){if(!selected){marker.hidden=true;return}const [x,y]=project(selected);const xx=x-frame.x,yy=y-frame.y;marker.hidden=xx<0||yy<0||xx>frame.w||yy>frame.h;marker.style.left=xx+'px';marker.style.top=yy+'px'}
 function draw(){
  if(host.hidden||!map.clientWidth)return;const w=map.clientWidth,h=map.clientHeight,[cx,cy]=project(center),x=cx-w/2,y=cy-h/2;frame={x,y,w,h};layer.replaceChildren();failed=0;loaded=0;
  const max=2**z;for(let tx=Math.floor(x/256);tx<=Math.floor((x+w)/256);tx++)for(let ty=Math.floor(y/256);ty<=Math.floor((y+h)/256);ty++){if(ty<0||ty>=max)continue;const img=el('img','am-map-tile');img.alt='';img.draggable=false;img.width=img.height=256;img.style.left=(tx*256-x)+'px';img.style.top=(ty*256-y)+'px';img.src='https://tile.openstreetmap.org/'+z+'/'+((tx%max+max)%max)+'/'+ty+'.png';img.addEventListener('load',()=>{loaded++});img.addEventListener('error',()=>{if(++failed>=2)hint.textContent='Карта недоступна. Укажите город и район вручную либо откройте Яндекс Карты.'});layer.append(img)}
  mark();
 }
 const move=(dx,dy)=>{const [x,y]=project(center);center=unproject([x+dx,y+dy]);draw()};
 [['←','Влево',()=>move(-160,0)],['↑','Вверх',()=>move(0,-160)],['↓','Вниз',()=>move(0,160)],['→','Вправо',()=>move(160,0)],['−','Уменьшить',()=>{if(z>9){z--;draw()}}],['+','Увеличить',()=>{if(z<16){z++;draw()}}]].forEach(([s,title,fn])=>{const b=el('button','am-map-button',s);b.type='button';b.setAttribute('aria-label',title);b.addEventListener('click',fn);tools.append(b)});
 map.addEventListener('click',e=>{if(e.target.closest('a')||!loaded)return;const r=map.getBoundingClientRect();choose(unproject([frame.x+e.clientX-r.left,frame.y+e.clientY-r.top]))});
 if('ResizeObserver'in window){new ResizeObserver(()=>draw()).observe(map)}else window.addEventListener('resize',draw);
 draw();return {setCenter:p=>{center=p.slice();draw()},setPoint:p=>{selected=p;mark()}};
}
function mountLocationPage(){
 const main=$('main');if(!main)return;
 const first=$('.page-title',main);if(first){$('h1',first).textContent='Ваше местоположение';$('p',first).textContent='Заявки и исполнители подбираются по городу, району и расстоянию.'}
 const panel=$('.panel',main),initial=loc();
 const picker=makePicker(initial,(v,status)=>{
  const ok=write('am-location-v44',v);
  if(!ok){status.textContent='Браузер не разрешил сохранить настройки. Попробуйте снова.';return}
  const ret=new URLSearchParams(location.search).get('return');
  location.href=ret&&/^[a-z][a-z-]*\.html$/.test(ret)&&ret!=='region.html'?ret:'preview-v3/?v=45';
 },{button:'Применить к ленте'});
 panel?.replaceWith(picker.box);
}
function attachLocationToForm(){
 const main=$('main'),panel=main&&$('.panel',main);if(!panel)return;
 const isJoin=page==='mechanic-join',isSettings=page==='settings',isRequest=['create-known','create-question'].includes(page);
 const kind=isJoin?'executor':isSettings?role():isRequest?'draft-request':'draft-service';
 const key='am-location-form-v44-'+kind,initial=normalize(read(key,loc()));
 for(const l of $$('label',panel)){const t=l.firstChild?.textContent?.trim();if(['Регион','Радиус поиска','Город','Район работы'].includes(t))l.remove()}
 const details=el('details','am-form-location');details.open=true;details.append(el('summary','','Местоположение '+(isJoin?'мастера или СТО':isRequest?'заявки':isSettings?'профиля':'услуги')));
 const picker=makePicker(initial,(v,status)=>{const ok=write(key,v);if(isSettings&&ok)write('am-location-v44',v);status.textContent=ok?'Местоположение сохранено в демо.':'Не удалось сохранить.'},{compact:true,title:'Город, район или точка',button:'Сохранить местоположение'});
 details.append(picker.box);const action=$('a.btn:last-child',panel);if(action){action.before(details);action.addEventListener('click',()=>{const v=picker.value();write(key,v);if(isSettings)write('am-location-v44',v)})}else panel.append(details);
}
const providers=Object.entries(cities).flatMap(([city,{districts}],ci)=>Object.entries(districts).map(([district,p],i)=>({id:'s'+ci+'-'+i,city,district,lat:p[0]+.003,lon:p[1]-.002,name:i%3===0?'Автосервис «Мотор '+(i+1)+'»':i%3===1?'Мастер '+['Александр','Илья','Сергей','Роман','Андрей'][i%5]:'Гараж '+['Алексея','Игоря','Дмитрия','Павла'][i%4],type:i%3===0?'СТО':'Частный мастер',category:topics[i%topics.length],rating:(4.6+(i%4)*.1).toFixed(1),count:12+i*7})));

/* V4.25 — the same community shell for discussions and the service catalogue. */
const workshopServiceSpecs={
 'Подвеска':['Диагностика и ремонт подвески','Проверка ходовой части, поиск стуков и люфтов, согласование необходимых работ.'],
 'Двигатель':['Диагностика и ремонт двигателя','Поиск причин нестабильной работы, посторонних шумов и утечек.'],
 'Электрика':['Диагностика и ремонт автоэлектрики','Проверка электрических цепей, датчиков, проводки и оборудования.'],
 'ТО':['Замена масла и фильтров','Плановое обслуживание, замена масла и согласованных расходников.'],
 'Трансмиссия':['Диагностика и ремонт трансмиссии','Проверка сцепления, приводов и коробки передач.'],
 'Тормоза':['Обслуживание тормозной системы','Проверка тормозов, замена колодок и других деталей по согласованию.'],
 'Кузов':['Кузовной ремонт','Осмотр повреждений, оценка и согласование способа восстановления.'],
 'Диагностика':['Компьютерная диагностика автомобиля','Чтение ошибок, проверка параметров и поиск причины неисправности.']
};
function mountWorkshopSection(){
 const main=$('main'),layout=$('.layout'),list=$('#am-section-list'),cat=$('#am-section-category'),sort=$('#am-section-sort'),search=$('#am-section-search'),count=$('#am-section-count'),reset=$('#am-section-reset'),more=$('#am-section-more'),end=$('#am-section-end');
 if(!main||!layout||!list||!cat||!sort||!search||!count||!more||!end)return;
 const services=page==='services',l=loc();let limit=12;
 if(!services)mountFeedMotion(list);
 $('.am-desktop-shell')?.classList.add('am-desktop-home');
 const title=$('.am-feed-heading',main);if(title)layout.insertBefore(title,main);
 $('.am-catalog-tabs',main)?.remove();
 const rail=$('.am-desktop-rail');if(rail){
  const block=el('section','am-rail-topics'),heading=el('h2','',services?'Категории услуг':'Популярные темы'),items=el('div','am-topic-list');
  block.append(heading,items);topicButtons(items,t=>{cat.value=cat.value===t?'':t;render();count.scrollIntoView({block:'nearest',behavior:'smooth'})});rail.insertBefore(block,$('.am-desktop-role',rail)||null);
  const extra=$('.am-rail-more',rail);if(extra)extra.open=false;
 }
 if(services)layout.append(nearbyMasters(l));
 else{
  const side=el('aside','am-nearby-masters am-discussion-aside'),box=el('section','am-masters-card');
  box.append(el('h2','','Обсуждаем вместе'),el('p','am-masters-sub','Открытое общение автовладельцев и мастеров.'),el('p','am-section-aside-copy','Задавайте вопросы, делитесь опытом и уточняйте симптомы. Ответы видят все участники сообщества.'),a('create-question.html','am-masters-all','Задать вопрос ›'),a('index.html','am-section-aside-link','Перейти к заявкам на ремонт ›'),el('p','am-masters-demo','Демонстрационные публикации'));
  side.append(box);layout.append(side);
 }
 topics.forEach(t=>cat.add(new Option(t,t)));
 const standalone={id:'standalone-largus',title:'Стук на мелких неровностях',description:'Появился стук спереди на мелких неровностях. На ямах сильнее не становится. Кто сталкивался, куда смотреть в первую очередь?',category:'Подвеска',car:'LADA Largus · 2019 · 1.6 (8V)',author:'Алексей П.',minutes:15,comments:12,views:248,city:'Москва',district:'',photos:[{file:'largus.webp',caption:'Демо-вложение',source:'demo'}],standalone:true};
 const saved=new Set(read('am-saved-requests-v44',[]));
 function discussionCard(r){
  const card=el('article','am-request-card am-discussion-card'),href=r.standalone?'post.html':'request.html?id='+encodeURIComponent(r.id)+'#comments';
  const top=el('div','am-request-top'),av=el('span','am-initials',initials(r.author)),person=el('div','am-author'),tag=el('span','am-request-state'),lamp=el('span','am-status-lamp');
  lamp.append(iconGraphic('chat'),el('span','',r.standalone?'Вопрос':'Обсуждение заявки'));tag.append(lamp);
  av.setAttribute('aria-hidden','true');person.append(el('b','',r.author),el('small','',formatTime(r.minutes)+' · '+r.city+(r.district?' · '+r.district:'')));top.append(av,person,tag);
  const content=el('div','am-request-content'),body=el('div','am-request-body'),copy=el('div','am-request-copy'),h=el('h2');h.append(a(href,'',r.title));copy.append(h,requestMetadata(r),el('p','',r.description));body.append(copy);const photo=feedAttachment(r,href);if(photo){photo.setAttribute('aria-label','Открыть обсуждение с фотографиями');body.append(photo)}content.append(body);
  const footer=el('div','am-request-footer'),comments=a(href,'am-count',r.comments+' '+ruWord(r.comments,'комментарий','комментария','комментариев'));comments.prepend(iconGraphic('chat'));footer.append(comments);
  if(r.standalone)footer.append(el('span','am-count',r.views+' просмотров'));
  else{
   const wrap=el('span','am-save-wrap'),b=el('button','am-save'),hint=el('span','am-save-hint');b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';hint.setAttribute('role','status');
   function sync(){const x=saved.has(r.id);b.setAttribute('aria-pressed',String(x));b.setAttribute('aria-label',x?'Удалить из избранного':'Добавить в избранное');b.title=b.getAttribute('aria-label')}
   sync();b.addEventListener('click',()=>{const was=saved.has(r.id);was?saved.delete(r.id):saved.add(r.id);if(!write('am-saved-requests-v44',[...saved])){was?saved.add(r.id):saved.delete(r.id);saveHint(hint,'Не удалось изменить избранное','error');return}sync();saveHint(hint,was?'Удалено из избранного':'Добавлено в избранное')});wrap.append(b,hint);footer.append(wrap)
  }
  footer.append(a(href,'am-open-request','Обсудить ›'));card.append(top,content,footer);return card;
 }
 function serviceCard(p){
  const spec=workshopServiceSpecs[p.category],href='service.html?pid='+encodeURIComponent(p.id),card=el('article','am-request-card am-service-card'),top=el('div','am-request-top'),av=el('span','am-initials am-service-avatar',p.type==='СТО'?'СТО':initials(p.name)),person=el('div','am-author');
  person.append(a(providerURL(p),'am-provider-name',p.name),el('small','',p.type+' · '+p.district+(p.km===null?'':' · ≈ '+distText(p.km))));top.append(av,person,starRating(p));
  const content=el('div','am-request-content'),h=el('h2');h.append(a(href,'',spec[0]));content.append(h,el('div','am-request-metadata'));content.lastElementChild.append(categoryBadge(p.category));content.append(el('p','',spec[1]));
  const footer=el('div','am-request-footer');footer.append(el('span','am-section-price','Цена после уточнения'),a(href,'am-open-request','Подробнее ›'));card.append(top,content,footer);return card;
 }
 function render(keep=false){
  if(!keep)limit=12;
  const q=search.value.trim().toLocaleLowerCase('ru'),match=(...values)=>!q||values.join(' ').toLocaleLowerCase('ru').includes(q);
  const items=services?localRows(providers,l).filter(p=>(!cat.value||p.category===cat.value)&&match(p.name,p.type,p.category,p.district,...workshopServiceSpecs[p.category])).sort((a,b)=>sort.value==='rating'?Number(b.rating)-Number(a.rating)||b.count-a.count:(a.km??0)-(b.km??0)||Number(b.nearDistrict)-Number(a.nearDistrict)):
   [standalone,...rows.filter(r=>r.comments>0)].filter(r=>(!cat.value||r.category===cat.value)&&match(r.title,r.description,r.car,r.city,r.district,r.category,r.author)).sort((a,b)=>sort.value==='active'?b.comments-a.comments||a.minutes-b.minutes:a.minutes-b.minutes);
  list.replaceChildren();items.slice(0,limit).forEach(item=>list.append(services?serviceCard(item):discussionCard(item)));
  count.textContent='Показано '+Math.min(items.length,limit)+' из '+items.length+(services?' · '+l.city:' · Вся Россия');
  more.hidden=limit>=items.length;reset.hidden=!q&&!cat.value&&sort.selectedIndex===0;
  end.textContent=items.length?'':'Ничего не найдено. Попробуйте изменить фильтры.';
  $$('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===cat.value)));
 }
 [cat,sort].forEach(e=>e.addEventListener('change',()=>render()));search.addEventListener('input',()=>render());more.addEventListener('click',()=>{limit+=12;render(true)});reset.addEventListener('click',()=>{cat.value='';sort.selectedIndex=0;search.value='';render()});render();
}

/* V4.29 — separate catalogue workspace with shared navigation & palette. */
function mountWorkshopCatalog(){
 const main=$('main'),l=loc();if(!main)return;
 $('.am-desktop-shell')?.classList.add('am-desktop-home');
 $('.am-catalog-tabs',main)?.remove();
 if(page==='prices'){
  const model=$('#am-price-model'),work=$('#am-price-work'),region=$('#am-price-region'),result=$('#am-price-result');if(!model||!work||!region||!result)return;
  region.textContent=l.city;
  function show(){
   result.replaceChildren();const sample=model.value==='LADA Largus'&&work.value==='oil'&&l.city==='Москва';
   result.append(el('div','am-catalog-demo-pill','Демонстрационная статистика'),el('h2','',sample?'Замена масла':'Нет статистики по выбранным условиям'),el('p','am-price-sub',model.value+' · '+l.city));
   if(sample){
    const value=el('div','am-price-range');value.append(el('strong','','800–1 500 ₽'),el('span','','Ориентир за работу'));result.append(value);
    const scale=el('div','am-price-scale');scale.setAttribute('aria-hidden','true');scale.append(el('span'),el('span'));result.append(scale);
   }
   result.append(el('p','am-price-note',sample?'Это пример диапазона из демо, а не реальные рыночные данные. Окончательная стоимость зависит от объёма работ.':'Для этой комбинации в демо нет данных. В рабочей версии здесь будут учитываться предложения мастеров и фактические цены.'));
   const links=el('div','am-price-links');links.append(a('services.html','am-catalog-action','Посмотреть услуги ›'),a('mechanics.html','am-catalog-action','Найти мастера ›'));result.append(links)
  }
  [model,work].forEach(x=>x.addEventListener('change',show));show();return;
 }
 const list=$('#am-catalog-list'),cat=$('#am-catalog-category'),type=$('#am-catalog-type'),sort=$('#am-catalog-sort'),search=$('#am-catalog-search'),count=$('#am-catalog-count'),reset=$('#am-catalog-reset');if(!list||!cat||!type||!sort||!search||!count||!reset)return;
 const services=page==='services';topics.forEach(t=>cat.add(new Option(t,t)));
 function cardFor(p){
  const href=services?'service.html?pid='+encodeURIComponent(p.id):providerURL(p),spec=workshopServiceSpecs[p.category],card=el('article','am-catalog-card am-catalog-workshop-card'),head=el('div','am-catalog-card-top'),title=el('h2'),description=el('p','am-catalog-card-description'),bottom=el('div','am-catalog-card-bottom');
  const identity=el('div','am-catalog-person'),avatar=el('span','am-catalog-person-avatar',p.type==='СТО'?'СТО':initials(p.name)),person=el('div','am-catalog-person-copy');avatar.setAttribute('aria-hidden','true');
  person.append(services?a(providerURL(p),'am-catalog-person-name',p.name):el('b','am-catalog-person-name',p.type),el('small','',p.district+(p.km===null?'':' · ≈ '+distText(p.km))));identity.append(avatar,person);
  if(services){
   head.append(categoryBadge(p.category),el('span','am-catalog-kind',p.type));title.append(a(href,'',spec[0]));description.textContent=spec[1];card.append(head,title,description,identity,starRating(p));bottom.append(el('span','am-catalog-card-price','Цена после уточнения'),a(href,'am-catalog-action','Подробнее ›'));
  }else{
   head.append(avatar,el('span','am-catalog-kind',p.type));title.append(a(href,'',p.name));description.textContent=p.district+(p.km===null?'':' · ≈ '+distText(p.km));card.append(head,title,description,categoryBadge(p.category),starRating(p));bottom.append(a(href,'am-catalog-action','Профиль ›'))
  }
  card.append(bottom);return card;
 }
 function render(){
  const q=search.value.trim().toLocaleLowerCase('ru'),ps=localRows(providers,l).filter(p=>(!cat.value||p.category===cat.value)&&(!type.value||p.type===type.value)&&(!q||[p.name,p.type,p.category,p.district,...workshopServiceSpecs[p.category]].join(' ').toLocaleLowerCase('ru').includes(q))).sort((a,b)=>sort.value==='rating'?Number(b.rating)-Number(a.rating)||b.count-a.count:(a.km??0)-(b.km??0)||Number(b.nearDistrict)-Number(a.nearDistrict));
  list.replaceChildren();ps.forEach(p=>list.append(cardFor(p)));if(!ps.length)list.append(el('p','am-catalog-empty','Ничего не найдено. Измените фильтры или местоположение.'));
  count.textContent='Найдено: '+ps.length+' · '+labelOf(l);reset.hidden=!q&&!cat.value&&!type.value&&sort.value==='near';
 }
 [cat,type,sort].forEach(x=>x.addEventListener('change',render));search.addEventListener('input',render);reset.addEventListener('click',()=>{search.value='';cat.value='';type.value='';sort.value='near';render()});render();
}

function mountCatalog(){
 const main=$('main');if(!main)return;const l=loc(),isServices=page==='services';
 const title=$('.page-title',main),footer=$('.foot',main);
 if(title)$('p',title).textContent='В выбранном городе и районе · демонстрационные данные';
 for(const child of [...main.children])if(!child.matches('.am-catalog-tabs,.crumb,.page-title,.foot'))child.remove();
 const controls=el('section','am-catalog-controls'),locationLink=a(regionURL(),'am-catalog-location','⌖ '+labelOf(l)+(l.lat!==null&&l.radius?' · до '+l.radius+' км':' · весь город')+' · Изменить ›');
 const sel=el('select');sel.setAttribute('aria-label','Специализация');sel.add(new Option('Все работы',''));topics.forEach(t=>sel.add(new Option(t,t)));controls.append(locationLink,sel);if(isServices)controls.append(a('create-service.html','am-new-request','＋ Разместить услугу'));
 const list=el('div','am-catalog-list');main.insertBefore(controls,footer||null);main.insertBefore(list,footer||null);
 function render(){
  list.replaceChildren();const ps=localRows(providers,l).filter(p=>!sel.value||p.category===sel.value).sort((a,b)=>(a.km??0)-(b.km??0)||Number(b.nearDistrict)-Number(a.nearDistrict));
  if(!ps.length)list.append(el('p','panel','Нет исполнителей по этим условиям. Измените район, радиус или специализацию.'));
  ps.forEach((p,i)=>{
    const card=el('article','am-catalog-card'),badge=categoryBadge(p.category),h=el('h2','',''),link=p.type==='СТО'?'sto.html':'mechanic.html';
    const work=tasks.find(t=>t[0]===p.category);
    h.append(a(isServices?'service.html?pid='+p.id:link+'?pid='+p.id,'',isServices?work[1]:p.name));
    card.append(badge,h,el('p','am-catalog-info',p.name+' · '+p.type+' · '+p.district+(p.km===null?'':' · ≈ '+distText(p.km))),starRating(p));if(isServices)card.append(el('p','am-picker-note','Стоимость после уточнения объёма работ.'));
    card.append(a(isServices?'service.html?pid='+p.id:link+'?pid='+p.id,'am-open-request','Подробнее ›'));list.append(card);
  });
 }
 sel.addEventListener('change',render);render();
}
// V4.11 — public conversation and role-aware offers; every identity and price is fictional.
function ruWord(n,one,few,many){const a=Math.abs(n)%100,b=a%10;return a>=11&&a<=14?many:b===1?one:b>=2&&b<=4?few:many}
const canOffer=()=>['mechanic','sto'].includes(role());
const canRequest=()=>role()==='client';
const legacyRequest={id:'legacy',city:'Москва',district:'Центр',lat:55.752,lon:37.618,category:'Трансмиссия',title:'Замена сцепления',description:'Требуется замена сцепления. Запчасти имеются (комплект). Интересует стоимость работы и ближайшие свободные даты.',car:'Ford Focus III · 2013 · 1.6 МКПП',photos:[{file:'focus.webp',caption:'Демо-вложение',source:'demo'}],author:'Дмитрий К.',minutes:32,comments:4,offers:3};
const findRequest=id=>id==='legacy'||!id?legacyRequest:rows.find(x=>x.id===id);
const demoPerson=()=>role()==='mechanic'?'Гараж Александра':role()==='sto'?'Автосервис Мотор':role()==='admin'?'Администратор':'Алексей П.';
const initials=name=>name.split(/\s+/).slice(0,2).map(x=>x[0]).join('');
const personRating=name=>{const i=Math.max(0,names.indexOf(name));return {rating:(4.8+(i%3)*.1).toFixed(1),count:5+i*3}};
const providerURL=p=>(p.type==='СТО'?'sto':'mechanic')+'.html?pid='+p.id;
function roleTag(label,kind='client'){return el('span','am-person-tag am-person-'+kind,label)}
function reputation(p){const x=starRating(p);x.title='Демонстрационная оценка по отзывам';return x}
function interactionButton(label,cls='am-thread-action'){const b=el('button',cls,label);b.type='button';return b}
function commentSection(r,localProviders){
 const comments=el('section','panel am-detail am-comments-section');comments.id='comments';
 const commentHead=el('div','am-section-heading'),commentTitle=el('div');commentTitle.append(el('div','am-kicker','Открытая беседа'),el('h2','','Публичное обсуждение'),el('p','am-picker-note','Вопросы и ответы видны всем участникам сообщества.'));const count=el('span','am-section-count',String(r.comments));commentHead.append(commentTitle,count);comments.append(commentHead);
 const thread=el('div','am-discussion-thread'),composer=el('form','am-comment-composer');
 const replyNotice=el('div','am-reply-notice');replyNotice.hidden=true;
 const replyLabel=el('span'),cancel=interactionButton('Отмена');replyNotice.append(replyLabel,cancel);
 const field=el('textarea');field.rows=3;field.placeholder='Поделитесь опытом или задайте уточняющий вопрос…';field.setAttribute('aria-label','Публичный комментарий');field.maxLength=1200;field.required=true;
 const submit=el('button','am-new-request','Опубликовать · демо');submit.type='submit';const hint=el('p','am-picker-note','Локальный предпросмотр: комментарий не отправляется на сервер.');const composerBottom=el('div','am-composer-bottom');composerBottom.append(hint,submit);composer.append(replyNotice,field,composerBottom);
 let target=null,added=0;
 function setReply(name,id){target=id;replyLabel.textContent='Ответ для '+name;replyNotice.hidden=false;field.focus();composer.scrollIntoView({block:'nearest',behavior:'smooth'})}
 cancel.addEventListener('click',()=>{target=null;replyNotice.hidden=true});
 const sampleText=r.standalone?['Причин может быть несколько. При торможении стук меняется? Стоит проверить подвеску на месте.','При торможении звук вроде не меняется.','Стоит осмотреть сайлентблоки, стойки стабилизатора и шаровые.','Уточните, слышен ли звук при повороте руля.','Лучше начать с осмотра подвески, а не менять детали наугад.','Спасибо, начну с проверки.']:r.category==='ТО'&&r.title==='Замена масла и фильтров'?[
 'Уточните, пожалуйста, объём двигателя и допуск масла. Прокладку сливной пробки тоже купили?',
 'Да, расходники уже куплены. Хотелось бы приехать в ближайшие дни.',
 'Проверьте, чтобы фильтр подходил именно к вашей модификации двигателя. Прокладку сливной пробки тоже лучше иметь заранее.',
 'Если масло куплено самостоятельно, лучше сверить допуск и объём с документацией по мотору.',
 'Могу посмотреть комплектность расходников перед работой и уточнить условия.',
 'Хорошо, спасибо за уточнение. Время визита обсудим после выбора предложения.',
 'На моей машине при обслуживании также проверяли уровень после запуска двигателя.',
 'Можно совместить с обычным осмотром на наличие подтёков, только по согласованию.',
 'Уточню ещё пробег и дату предыдущего ТО — это поможет понять, нужен ли дополнительный осмотр.',
 'Спасибо всем, пока интересует только указанная работа.'
 ]:[
 'Уточните, пожалуйста, когда впервые появился симптом и в каких условиях он проявляется.',
 'Спасибо. Пока ориентируюсь на описанное в заявке, дополнительные подробности уточню.',
 'По одному описанию точно оценить работу сложно. Сначала лучше проверить причину.',
 'А раньше на этом автомобиле уже выполняли похожие работы?',
 'Я бы уточнил модификацию автомобиля перед расчётом стоимости.',
 'Спасибо за ответы! Дополнительные работы буду согласовывать отдельно.',
 'Лучше не менять детали наугад, если причина ещё не установлена.',
 'Перед визитом уточните, что входит в стоимость первичного осмотра.',
 'Можно начать с проверки и затем согласовать смету.',
 'Когда будет удобно приехать на осмотр?'
 ];
 function appendComment({name,kind,text,minutes,replyTo=null,p=null,id,helpful=0}){
  let node=el('article','am-thread-comment'+(replyTo?' am-thread-reply':'')),av=el('span','am-community-avatar'+(kind==='mechanic'||kind==='sto'?' am-provider-avatar':''),kind==='sto'?'СТО':initials(name)),content=el('div','am-thread-content'),top=el('div','am-person-line');
  top.append(p?a(providerURL(p),'am-person-link',name):el('b','',name),roleTag(kind==='author'?'Автор заявки':kind==='mechanic'?'Мастер':kind==='sto'?'СТО':kind==='admin'?'Администратор':'Автовладелец',kind));
  const meta=el('div','am-thread-meta');meta.append(el('small','',minutes===0?'Только что':formatTime(minutes)));if(p)meta.append(reputation(p));else if(kind==='author')meta.append(reputation(personRating(r.author)));
  content.append(top,meta);if(replyTo)content.append(el('small','am-context-reply','В ответ на '+replyTo));
  content.append(el('p','am-comment-text',text));const actions=el('div','am-thread-actions'),useful=interactionButton('♡ Полезно'+(helpful?' · '+helpful:'')),reply=interactionButton('Ответить');useful.setAttribute('aria-pressed','false');
  useful.addEventListener('click',()=>{const on=useful.getAttribute('aria-pressed')!=='true';useful.setAttribute('aria-pressed',String(on));useful.textContent=(on?'♥':'♡')+' Полезно'+(helpful+Number(on)?' · '+(helpful+Number(on)):'')});
  reply.addEventListener('click',()=>setReply(name,id));actions.append(useful,reply);content.append(actions);node.append(av,content);node.dataset.commentId=id;thread.append(node);return node
 }
 if(!r.comments)thread.append(el('div','am-community-empty','Пока комментариев нет. Начните обсуждение.'));
 let namesById={};
 for(let i=0;i<r.comments;i++){
  const authorReply=[1,5,9,13,17].includes(i),provider=!authorReply&&i%3!==0||i===0,p=provider?localProviders[i%localProviders.length]:null,name=authorReply?r.author:p?p.name:names[(i+5)%names.length],kind=authorReply?'author':p?(p.type==='СТО'?'sto':'mechanic'):'client',id='c'+i;
  appendComment({name,kind,text:sampleText[i%sampleText.length],minutes:Math.max(1,r.minutes-3-i*2),replyTo:authorReply?namesById['c'+(i-1)]:null,p,id,helpful:(i*3+2)%6});namesById[id]=name
 }
 composer.addEventListener('submit',e=>{e.preventDefault();const text=field.value.trim();if(!text)return;
  const rr=role(),kind=rr==='mechanic'?'mechanic':rr==='sto'?'sto':rr==='admin'?'admin':'client',name=rr==='mechanic'?'Гараж Александра':rr==='sto'?'Автосервис Мотор':rr==='admin'?'Администратор':'Алексей П.';
  $('.am-community-empty',thread)?.remove();const id='local'+(++added);appendComment({name,kind,text,minutes:0,replyTo:target?namesById[target]:null,id});namesById[id]=name;count.textContent=String(r.comments+added);document.querySelectorAll('[data-comment-count]').forEach(x=>x.textContent=(r.comments+added)+' '+ruWord(r.comments+added,'комментарий','комментария','комментариев'));field.value='';target=null;replyNotice.hidden=true
 });
 comments.append(thread,composer);return comments;
}
function mountRequestDetail(id){
 const r=findRequest(id);if(!r){showRoleNotice('Заявка не найдена','Такой заявки нет в демонстрационных данных.','index.html','Вернуться к ленте');return}
 const main=$('main'),footer=$('.foot',main);if(!main)return;
 main.classList.add('am-request-page');
 for(const child of [...main.children])if(!child.matches('.am-catalog-tabs,.crumb,.foot'))child.remove();
 const crumb=$('.crumb',main);if(crumb)crumb.lastElementChild.textContent=r.title;
 document.title=r.title+' — АвтоМастер';
 const head=el('div','page-title');head.append(el('h1','',r.title),el('p','',r.car+' · '+r.city+' · '+r.district));
 const details=el('section','panel am-detail am-request-overview'),authorBlock=el('div','am-request-author');
 const avatar=el('span','am-community-avatar',initials(r.author)),person=el('div','am-person-info'),personLine=el('div','am-person-line');
 personLine.append(el('b','',r.author),roleTag('Автовладелец'));person.append(personLine,reputation(personRating(r.author)),el('small','',formatTime(r.minutes)+' · '+r.district+' · демо'));
 const state=el('span','am-request-state'),stateLamp=el('span','am-status-lamp');stateLamp.append(iconGraphic('service'),el('span','','Ищет мастера'));state.append(stateLamp);authorBlock.append(avatar,person,state);
 details.append(authorBlock,requestMetadata(r),el('p','am-request-description',r.description));
 const gallery=fullGallery(r);if(gallery){gallery.classList.add('am-request-gallery');details.append(el('h2','am-detail-subtitle','Фотографии'),gallery)}
 const nav=el('div','am-request-jump');
 for(const [hash,icon,label] of [['offers','offer',totalOfferCount(r)+' '+ruWord(totalOfferCount(r),'предложение','предложения','предложений')],['comments','chat',r.comments+' '+ruWord(r.comments,'комментарий','комментария','комментариев')]]){const link=a('#'+hash,'am-thread-action');const countText=el('span','',label);if(hash==='comments')countText.dataset.commentCount='true';link.append(iconGraphic(icon),countText);nav.append(link)}
 details.append(nav);
 const localProviders=providers.filter(p=>p.city===r.city).sort((a,b)=>Number(b.category===r.category)-Number(a.category===r.category)||distance(r,a)-distance(r,b));
 const offers=el('section','panel am-detail am-offers-section');offers.id='offers';
 const offersHead=el('div','am-section-heading'),offersTitle=el('div');offersTitle.append(el('div','am-kicker','Цены и условия'),el('h2','','Предложения исполнителей'),el('p','am-picker-note','Предварительные предложения · демо'));offersHead.append(offersTitle,el('span','am-section-count',String(totalOfferCount(r))));offers.append(offersHead);
 if(canOffer()){const action=a('offer.html?id='+encodeURIComponent(r.id),'am-new-request','＋ Предложить условия');offers.append(action)}
 else offers.append(el('p','am-offer-policy','Предложения могут размещать зарегистрированные мастера и СТО.'));
 if(!totalOfferCount(r))offers.append(el('div','am-community-empty','Пока нет предложений. Исполнители могут откликнуться после уточнения деталей.'));
 const rates={'ТО':[900,1200,1500],'Тормоза':[1500,1900,2300],'Трансмиссия':[6500,7200,8000],'Подвеска':[800,1200,1600],'Двигатель':[1400,1800,2200],'Электрика':[1000,1500,2000],'Диагностика':[1000,1300,1700],'Кузов':[2500,3500,4500]};
 const known=['ТО','Тормоза','Трансмиссия'].includes(r.category)&&/Замена|Заменить/.test(r.title);
 const offerList=el('div','am-offer-list');
 const fmt=n=>n.toLocaleString('ru-RU')+' ₽';
 for(let i=0;i<(r.id==='legacy'?0:r.offers);i++){
  const p=localProviders[i%localProviders.length],card=el('article','am-offer-card'),top=el('div','am-offer-top'),info=el('div','am-person-info'),line=el('div','am-person-line');
  const badge=p.type==='СТО'?'СТО':'Мастер';
  line.append(a(providerURL(p),'am-person-link',p.name),roleTag(badge,p.type==='СТО'?'sto':'mechanic'));
  info.append(line,reputation(p),el('small','',p.district+' · '+formatTime(Math.max(2,r.minutes-7-i*4))));
  const price=el('div','am-offer-price');price.append(el('small','',known?'Предварительно за работу':'Осмотр / предварительно'),el('strong','',(known?'':'от ')+fmt(rates[r.category][i%3]+Math.floor(i/3)*250)));
  top.append(el('span','am-community-avatar am-provider-avatar',p.type==='СТО'?'СТО':initials(p.name)),info,price);
  const conditions=known?(i%3===0?'Выполню указанную работу. Если расходники уже куплены, привозите свои.':i%3===1?'Стоимость работы без запчастей. Проверим комплектность перед началом.':'Могу принять автомобиль по записи. Объём работ и стоимость согласуем заранее.'):(i%3===0?'Начнём с осмотра и уточнения причины. После диагностики предложу смету.':i%3===1?'Проверю указанный симптом. Итоговая стоимость зависит от результата проверки.':'Приглашаю на первичный осмотр. Дополнительные работы только после согласования.');
  const terms=el('p','am-offer-copy',conditions),meta=el('div','am-offer-meta');meta.append(el('span','','◷ '+['Сегодня / по записи','Завтра / по записи','В ближайшие дни'][i%3]),el('span','',known?'Работа без запчастей':'Итог после осмотра'));
  const detail=el('details','am-offer-expand'),summary=el('summary','','Состав предложения');detail.append(summary,el('p','',known?'Указана только стоимость работы. Запчасти и непредвиденные операции не включены.':'Указана ориентировочная стоимость осмотра или начального этапа. Ремонт рассчитывается отдельно.'),el('p','am-picker-note','Цена и сроки — вымышленные примеры. Дополнительные работы согласуются отдельно.'));
  card.append(top,terms,meta,detail);offerList.append(card)
 }
 for(const o of (r.id==='legacy'?legacyOffers():localOffersFor(r.id))){const card=el('article','am-offer-card'),top=el('div','am-offer-top'),info=el('div','am-person-info'),line=el('div','am-person-line');const providerLink=o.rr==='sto'?'sto.html':o.rr==='mechanic'?'mechanic.html':null;line.append(providerLink?a(providerLink,'am-person-link',o.provider):el('b','',o.provider),roleTag(o.rr==='sto'?'СТО':'Мастер',o.rr==='sto'?'sto':'mechanic'));info.append(line,el('small','',o.id.startsWith('local-')?'Локальное демо-предложение':'Демонстрационное предложение'));const price=el('div','am-offer-price');price.append(el('small','','Предварительная смета'),el('strong','',fmt((o.price||0)+(o.extra||0))));top.append(el('span','am-community-avatar am-provider-avatar',initials(o.provider)),info,price);card.append(top,el('p','am-offer-copy',o.terms));if(canRequest()||role()==='admin'||canOffer()&&o.rr===role())card.append(a('estimate.html?offer='+encodeURIComponent(o.id),'am-open-request','Смета ›'));offerList.append(card)}
 offers.append(offerList);
 const comments=commentSection(r,localProviders);
 for(const block of [head,details,offers,comments])main.insertBefore(block,footer||null);
 if(['#comments','#offers'].includes(location.hash))requestAnimationFrame(()=>$(location.hash)?.scrollIntoView());
}
function guardOfferPage(id){
 const main=$('main'),footer=$('.foot',main);if(!main)return;
 const r=id?findRequest(id):null;
 if(!canOffer()){
  for(const child of [...main.children])if(!child.matches('.am-catalog-tabs,.crumb,.foot'))child.remove();
  const panel=el('section','panel am-detail');panel.append(el('h1','','Предложения исполнителей'),el('p','','Предлагать условия могут только зарегистрированные автомеханики и СТО. В демо выберите соответствующую роль.'),a(r?'request.html?id='+encodeURIComponent(r.id)+'#offers':'preview-v3/?feed=requests','am-new-request','Вернуться к заявкам'));main.insertBefore(panel,footer||null);return
 }
 if(!r){showRoleNotice('Новое предложение','Выберите конкретную открытую заявку, чтобы предложить условия.','orders.html','Выбрать заявку');return}
 const title=$('.page-title p',main);if(title)title.textContent=r.title+' · '+r.car+' · '+r.district;
 const panel=$('section.panel',main);if(!panel)return;
 const inputs=$$('input[type=number]',panel),text=$('textarea',panel),button=$('a.btn',panel);
 inputs.forEach(x=>{x.value='';x.min='0';x.step='1';x.required=true});if(inputs[1]){inputs[1].value='0';inputs[1].required=false}if(text){text.value='';text.placeholder='Условия, срок и что входит в работу';text.required=true}
 if(button){const preview=interactionButton('Предпросмотр предложения · демо','am-new-request');button.replaceWith(preview);const output=el('div','am-offer-preview');output.hidden=true;panel.append(output,a('request.html?id='+encodeURIComponent(r.id)+'#offers','am-open-request','Вернуться к заявке ›'));
 preview.addEventListener('click',()=>{if(!inputs.every(x=>x.reportValidity())||!text.reportValidity())return;output.hidden=false;const price=Number(inputs[0].value)||0,extra=Number(inputs[1]?.value)||0,terms=text.value.trim();if(!terms)return;const submit=interactionButton('Сохранить в мои предложения · демо','am-new-request');output.replaceChildren(el('h2','','Предпросмотр предложения'),el('strong','',(price+extra).toLocaleString('ru-RU')+' ₽'),el('p','',terms),el('p','am-picker-note','Только локальная демонстрация. Реальной отправки нет.'),submit);submit.addEventListener('click',()=>{if(storeDemoOffer({id:'local-'+role()+'-'+r.id,requestId:r.id,price,extra,terms,parts:$('select',panel)?.value||'По согласованию',provider:demoPerson()}))location.href='my-offers.html';else output.append(el('p','am-picker-note','Не удалось сохранить предложение.'))})})}
}
function mountProviderDetail(id){
 const p=providers.find(x=>x.id===id);if(!p){showRoleNotice('Профиль не найден','Такого исполнителя нет в демонстрационных данных.','mechanics.html','К каталогу мастеров');return}
 const main=$('main'),footer=resetMain(main),isService=page==='service',spec=workshopServiceSpecs[p.category],name=isService?spec[0]:p.name;
 document.title=name+' — АвтоМастер';const crumb=$('.crumb',main);if(crumb)crumb.lastElementChild.textContent=name;
 const service={id:'service-'+p.id,href:'service.html?pid='+encodeURIComponent(p.id),authorHref:providerURL(p),title:spec[0],description:spec[1],category:p.category,car:'Модель уточняется',author:p.name,minutes:60,city:p.city,district:p.district,service:true,price:'Цена после уточнения',comments:null};
 const head=el('section',isService?'page-title':'profile-hero');
 if(isService){head.append(el('h1','',name),el('p','',p.city+' · '+p.district+' · '+p.type+' · демо'))}
 else{const ident=el('div','identity'),av=el('span','am-initials',p.type==='СТО'?'СТО':initials(p.name)),copy=el('div');copy.append(el('h1','',p.name),el('p','',p.type+' · '+p.city+' · '+p.district));ident.append(av,copy);head.append(ident)}
 main.insertBefore(head,footer||null);
 const panel=el('section','panel am-detail');panel.append(el('h2','',isService?'Исполнитель':'О профиле'),reputation(p),el('p','',p.category+' · '+p.city+' · '+p.district),a('https://yandex.ru/maps/?text='+encodeURIComponent(p.lat+','+p.lon),'am-open-request','Открыть район на Яндекс Картах ↗'),el('p','am-picker-note','Условный профиль. Точный адрес и контакты не публикуются для демонстрационных данных.'));
 if(isService){main.insertBefore(publicationCard(service,{mode:'profile',detail:true}),footer||null);panel.append(a(providerURL(p),'btn secondary','Профиль исполнителя'))}else{const activity=el('section','panel am-detail');activity.append(el('h2','','Услуги'),publicationCard(service,{mode:'profile'}));main.insertBefore(activity,footer||null)}
 if(canRequest())panel.append(a('create-known.html','btn','Создать заявку'));main.insertBefore(panel,footer||null);
}
/* V4.32 — orders share the workshop shell without altering the public feed. */
/* V4.34 — personal order management and a provider-only job board. */

/* One data model for order lists, sent offers and dashboard counters. Demo only. */
const demoGarage=[{title:'LADA Largus',detail:'2019 · 1.6 (8V)'},{title:'Ford Focus III',detail:'2013 · 1.6 МКПП'}];
const demoOfferSeeds={mechanic:[{id:'1042',requestId:'legacy',price:6500,extra:0,terms:'Замена комплекта, 4–6 часов. Дополнительные работы только по согласованию.',parts:'Запчасти клиента',provider:'Гараж Александра'}],sto:[{id:'1043',requestId:'legacy',price:8000,extra:0,terms:'Работа по записи, до одного дня. Дополнительные работы по согласованию.',parts:'Запчасти клиента',provider:'Автосервис Мотор'}]};
const demoOffersKey='am-demo-sent-offers-v439';
function localOffersFor(requestId){const stored=read(demoOffersKey,{});return ['mechanic','sto'].flatMap(rr=>(Array.isArray(stored[rr])?stored[rr]:[]).filter(o=>o.requestId===requestId).map(o=>({...o,rr})))}
function legacyOffers(){return [...sentOffers('mechanic').filter(o=>o.requestId==='legacy').map(o=>({...o,rr:'mechanic'})),...sentOffers('sto').filter(o=>o.requestId==='legacy').map(o=>({...o,rr:'sto'})),{id:'1044',requestId:'legacy',provider:'Мастер Сергей',price:7200,extra:0,parts:'Запчасти клиента',terms:'Замена комплекта, около 6 часов. Дополнительные работы только по согласованию.',rr:'other'}]}
function totalOfferCount(r){return r.id==='legacy'?legacyOffers().length:(r.offers||0)+localOffersFor(r.id).length}
function sentOffers(rr=role()){const stored=read(demoOffersKey,{});const local=Array.isArray(stored[rr])?stored[rr]:[];return [...(demoOfferSeeds[rr]||[]).filter(x=>!local.some(o=>o.requestId===x.requestId)),...local];}
function storeDemoOffer(offer){const rr=role();if(!canOffer())return false;const stored=read(demoOffersKey,{}),old=Array.isArray(stored[rr])?stored[rr]:[];return write(demoOffersKey,{...stored,[rr]:[...old.filter(x=>x.requestId!==offer.requestId),offer]})}
function removeDemoOffer(id){if(!canOffer()||!id.startsWith('local-'))return false;const rr=role(),stored=read(demoOffersKey,{}),items=Array.isArray(stored[rr])?stored[rr]:[];return write(demoOffersKey,{...stored,[rr]:items.filter(x=>x.id!==id)})}
function availableRequests(){return localRows(rows,loc())}
function ownOrders(rr=role()){
 const own=findRequest('r0-0');
 if(rr==='client')return [{title:own.title,detail:own.car,href:'request.html?id='+own.id+'&from=my-orders',status:'Ищет мастера',state:'waiting',updated:formatTime(own.minutes),action:'Открыть ›',requestId:own.id},{title:'Замена масла',category:'ТО',detail:'LADA Largus',href:'reviews.html',status:'Завершён',state:'done',updated:'—',action:'Оставить отзыв ›'}];
 if(rr==='mechanic')return [{title:'Согласованные работы',detail:'Демонстрационный заказ · контакты после выбора',href:'contacts.html',status:'Согласовано',state:'work',updated:'—',action:'Контакты ›'}];
 return [];
}
function resetMain(main){const footer=$('.foot',main);for(const child of [...main.children])if(!child.matches('.am-catalog-tabs,.crumb,.foot'))child.remove();return footer}
function showRoleNotice(title,message,href,label){const main=$('main');if(!main)return;const foot=resetMain(main),head=el('div','page-title'),panel=el('section','panel am-detail');head.append(el('h1','',title));panel.append(el('p','',message),a(href,'btn',label));main.insertBefore(head,foot||null);main.insertBefore(panel,foot||null);document.title=title+' — АвтоМастер'}
function mountSentOffers(){
 if(!canOffer()){showRoleNotice('Мои предложения','Список отправленных предложений доступен мастерам и СТО.','index.html','Вернуться к ленте');return}
 const main=$('main'),foot=resetMain(main),heading=el('div','page-title');heading.append(el('h1','','Мои предложения'),el('p','','Ваши отправленные предложения и предварительные сметы · демо'));main.insertBefore(heading,foot||null);
 const panel=el('section','panel am-detail'),list=el('div','am-order-board'),header=el('div','am-order-board-header');['Заявка','Стоимость','Статус','Действие'].forEach(x=>header.append(el('span','',x)));list.append(header);
 for(const offer of sentOffers()){const r=findRequest(offer.requestId);if(!r)continue;const row=el('article','am-order-row'),name=el('div','am-order-cell-title');name.append(a('request.html?id='+encodeURIComponent(r.id)+'&from=my-offers','am-order-row-name',r.title),el('small','',r.car));const badge=el('span','am-order-state am-order-state-waiting');badge.append(el('span','am-order-state-dot'),el('span','','Ожидает ответа'));row.append(name,el('b','',((offer.price||0)+(offer.extra||0)).toLocaleString('ru-RU')+' ₽'),badge,a('estimate.html?offer='+encodeURIComponent(offer.id),'am-order-row-action','Смета ›'));list.append(row)}
 if(list.children.length===1)list.append(el('p','am-order-empty','Пока нет отправленных предложений.'));
 panel.append(el('h2','','Отправленные · '+sentOffers().length),list,a('orders.html','btn','Найти заявку'),el('p','am-picker-note','Примеры и предложения, сохранённые в демо на этом устройстве. Реальная отправка не подключена.'));main.insertBefore(panel,foot||null);
}
function mountDashboardData(){
 const main=$('main');if(!main)return;const rr=role(),metrics=$$('.metrics>div b',main),panels=$$('main>.panel'),own=ownOrders(rr);
 const fill=values=>values.forEach((v,i)=>{if(metrics[i])metrics[i].textContent=String(v)});
 const panelFor=label=>panels.find(x=>$('h2',x)?.textContent===label);
 function line(title,detail,href,label){const row=el('div','line'),copy=el('div');copy.append(el('b','',title),el('small','',detail));row.append(copy,a(href,'btn secondary',label));return row}
 function resetPanel(panel,title){if(!panel)return;panel.replaceChildren(el('h2','',title))}
 if(page==='client-dashboard'){
  fill([demoGarage.length,own.filter(x=>x.state==='waiting').length,own.filter(x=>x.requestId).reduce((n,x)=>n+totalOfferCount(findRequest(x.requestId)),0),own.filter(x=>x.state==='done').length]);
  const p=panelFor('Мои заявки');if(p){resetPanel(p,'Мои публикации');own.filter(x=>x.requestId).forEach(x=>p.append(line(x.title,x.detail+' · '+x.status,x.href,'Открыть')));p.append(line(standaloneQuestion.title,standaloneQuestion.car+' · обсуждение','post.html','Подробнее'))}
  return
 }
 if(!['mechanic-dashboard','sto-dashboard'].includes(page))return;
 const leads=availableRequests(),offers=sentOffers(rr);fill([leads.length,offers.length,own.filter(x=>x.state==='work').length]);const labels=$$('.metrics>div small',main);if(labels[0])labels[0].textContent='Доступных заявок';
 const matching=panelFor('Подходящие заявки');if(matching){resetPanel(matching,'Подходящие заявки');leads.slice(0,2).forEach(r=>matching.append(line(r.title,r.car+' · '+r.district,'request.html?id='+encodeURIComponent(r.id)+'&from=orders','Открыть')));if(!leads.length)matching.append(el('p','','По выбранному местоположению нет заявок.'));matching.append(a('orders.html','btn secondary','Все доступные заявки'))}
 const p=panelFor('Мои предложения')||panelFor('Заказы и предложения');if(p){resetPanel(p,'Мои предложения');offers.slice(0,2).forEach(o=>{const r=findRequest(o.requestId);if(r)p.append(line(r.title,((o.price||0)+(o.extra||0)).toLocaleString('ru-RU')+' ₽ · ожидает ответа','estimate.html?offer='+encodeURIComponent(o.id),'Смета'))});p.append(a('my-offers.html','btn secondary','Все мои предложения'));if(own.length){p.append(el('h2','','Согласованные заказы'));own.forEach(o=>p.append(line(o.title,o.detail,o.href,'Открыть')))}}
}

function mountEstimate(){
 const main=$('main'),foot=$('.foot',main),rr=role(),id=params.get('offer'),offers=canOffer()?sentOffers(rr):[...sentOffers('mechanic'),...sentOffers('sto'),legacyOffers().find(x=>x.rr==='other')];
 const o=id?offers.find(x=>x.id===id):canOffer()?offers[0]:demoOfferSeeds.mechanic[0];if(!o){showRoleNotice('Смета недоступна','Смета не найдена в выбранной демо-роли.',canOffer()?'my-offers.html':'index.html','Вернуться');return}
 const r=findRequest(o.requestId),heading=el('div','page-title'),p=el('section','panel am-detail');resetMain(main);const title=o.id.startsWith('local-')?'Предварительная смета':'Смета №'+o.id;
 heading.append(el('h1','',title),el('p','',o.provider+' · '+(r?.title||'Работы')+' · демо'));document.title=title+' — АвтоМастер';const crumb=$('.crumb',main);if(crumb)crumb.lastElementChild.textContent=title;
 p.append(el('h2','','Стоимость работ'));
 const fmt=n=>(Number(n)||0).toLocaleString('ru-RU')+' ₽';
 for(const [label,value] of [[r?.title||'Работы',fmt(o.price)],['Прочие работы',fmt(o.extra)],['Запчасти',o.parts],['Итого за работу',fmt((o.price||0)+(o.extra||0))]]){const row=el('div','line');row.append(el('span','',label),el('b','',value));p.append(row)}
 p.append(el('p','',o.terms));const actions=el('div','buttons');
 if(canRequest()){const own=ownOrders('client').some(x=>x.requestId===o.requestId);if(own){const choice=interactionButton('Согласовать и выбрать мастера · демо','btn');choice.addEventListener('click',()=>{if(!canRequest())return;p.append(el('p','am-picker-note','Это предпросмотр согласования. Реальный заказ и передача контактов требуют серверной части.'))},{once:true});actions.append(choice)}else if(!id)actions.append(a('contacts.html','btn','Посмотреть пример согласования · демо'));actions.append(o.requestId==='legacy'?a('compare.html','btn secondary','Сравнить'):a('request.html?id='+encodeURIComponent(o.requestId)+'#offers','btn secondary','К предложениям заявки'))}
 else if(canOffer()){p.append(el('p','am-picker-note','Ожидает решения автовладельца. Исполнитель не может выбрать себя.'));actions.append(a('my-offers.html','btn secondary','Мои предложения'));if(o.id.startsWith('local-')){const remove=interactionButton('Отозвать локальное предложение','btn secondary');remove.addEventListener('click',()=>{if(removeDemoOffer(o.id))location.href='my-offers.html';else p.append(el('p','am-picker-note','Не удалось отозвать локальное предложение.'))});actions.append(remove)}}
 else actions.append(a('admin.html','btn secondary','К администрированию'));
 p.append(actions);main.insertBefore(heading,foot||null);main.insertBefore(p,foot||null);
}
function enforceDemoRoles(){
 const rr=role(),main=$('main');if(!main)return;
 if(page==='create'){
  if(rr==='admin')showRoleNotice('Создание публикации','Администратор модерирует публикации, а не размещает заявки или услуги.','admin.html','К администрированию');
  else if(canOffer()){const heading=$('.page-title p',main);if(heading)heading.textContent='Разместите услугу и условия работы.';$$('a[href="create-known.html"],a[href="create-question.html"],a[href="add-car.html"]',main).forEach(x=>x.remove());const panels=$$('main>.panel');if(panels[1])panels[1].remove()}
 }
 if(page==='create-service'&&!canOffer())showRoleNotice('Разместить услугу','Услуги могут размещать только автомеханики и СТО. Выберите соответствующую демо-роль.','services.html','К каталогу услуг');
 if(['create-known','create-question'].includes(page)&&!canRequest())showRoleNotice('Создание заявки','Заявки создаются в роли автовладельца.','index.html','К ленте');
 if(page!=='directory'){
  if(!canOffer())$$('main a[href^="create-service.html"],main a[href^="offer.html"]').forEach(x=>x.remove());
  if(!canRequest())$$('main a[href^="create-known.html"],main a[href^="create-question.html"]').forEach(x=>x.remove());
 }
 if(rr==='admin')$$('.am-desktop-nav .am-create,.am-bottom .am-create').forEach(x=>{x.href=base+'admin-publications.html';const txt=$('span',x);if(txt)txt.textContent='Публикации';x.setAttribute('aria-label','Модерация публикаций')});
}
function mountClientOrders(root,main,personal){
 main.classList.add('am-client-orders');
 const filters=el('div','am-order-status-filters am-client-order-filters'),results=el('div','am-client-order-results'),note=el('p','am-order-demo-note','Демонстрационные данные · реальные заказы и история пока не подключены.');
 filters.setAttribute('role','group');filters.setAttribute('aria-label','Статус заказа');
 root.append(filters,results,note);
 const items=[['all','Все заказы','Все'],['waiting','Ожидают мастера','Поиск'],['work','В работе','В работе'],['done','Завершённые','Готово']];
 let selected='all';const controls=[];
 function section(title,count,cls){
  const block=el('section','am-client-order-group '+cls),head=el('div','am-client-order-group-head'),h=el('h2','',title);
  head.append(h,el('span','am-client-order-count',count));block.append(head);return block;
 }
 function status(x){
  const node=el('span','am-client-order-status am-client-order-status-'+x.state);node.append(el('span','am-client-order-dot'),el('span','',x.status));return node;
 }
 function progress(x){
  const current=x.state==='work'?2:x.state==='done'?3:1;
  const track=el('ol','am-client-order-progress');track.dataset.stage=String(current);track.setAttribute('aria-label','Этапы заказа');
  for(const [i,label] of ['Заявка','Поиск','Ремонт','Готово'].entries()){
   const step=el('li','am-client-order-step'+(i<current?' is-past':i===current?' is-current':''));
   if(i===current)step.setAttribute('aria-current','step');
   step.append(el('span','am-client-order-step-dot'),el('span','am-client-order-step-name',label));track.append(step)
  }
  return track;
 }
 function orderSymbol(category){const symbol=el('span','am-client-order-symbol');symbol.setAttribute('aria-hidden','true');symbol.append(iconGraphic(workIcons[category]||'service'));return symbol}
 function orderVehicle(detail){const car=el('span','am-client-order-car');car.append(vehicleGraphic(detail||''),el('span','',detail||'Автомобиль не указан'));return car}
 function orderVisual(x,request,category){
  const figure=el('div','am-client-order-visual'),placeholder=el('div','am-client-order-visual-fallback'),marker=el('div','am-client-order-visual-marker');
  placeholder.setAttribute('aria-hidden','true');
  marker.append(iconGraphic(workIcons[category]||'service'));
  placeholder.append(marker,el('span','am-client-order-visual-caption',category||'Ремонт автомобиля'));
  figure.append(placeholder);
  const photo=attachments(request||x)[0];
  if(photo){
   const img=el('img');img.alt=photo.source==='demo'?'Демонстрационное вложение заявки':(photo.caption||'Фото пользователя');img.loading='lazy';img.decoding='async';
   const label=el('span','am-client-order-photo-caption',photo.source==='demo'?'Демо-вложение':'Фото заявки');
   img.addEventListener('load',()=>figure.classList.add('has-photo'),{once:true});
   img.addEventListener('error',()=>{figure.classList.remove('has-photo');img.remove();label.remove()},{once:true});
   figure.append(img,label);img.src=photo.url||base+'assets/'+photo.file;
  }
  return figure;
 }
 function activeCard(x){
  const request=x.requestId?findRequest(x.requestId):null,category=request?.category||x.category;
  const card=el('article','am-client-order-active'),body=el('div','am-client-order-active-body'),identity=el('div','am-client-order-active-identity'),copy=el('div','am-client-order-active-copy'),title=el('h3');
  title.append(a(x.href,'am-client-order-title',x.title));
  copy.append(title,orderVehicle(x.detail));identity.append(orderSymbol(category),copy);
  body.append(status(x),identity,progress(x));
  const meta=[];
  if(request){const offers=totalOfferCount(request);meta.push(offers+' '+ruWord(offers,'предложение','предложения','предложений'))}
  if(x.updated&&x.updated!=='—')meta.push('Обновлено '+x.updated);
  if(meta.length)body.append(el('p','am-client-order-meta',meta.join(' · ')));
  body.append(a(x.href,'am-client-order-open','Открыть заказ ›'));card.append(body);
  card.append(orderVisual(x,request,category));
  return card;
 }
 function historyCard(x){
  const request=x.requestId?findRequest(x.requestId):null,category=request?.category||x.category;
  const card=el('article','am-client-order-history'),identity=el('div','am-client-order-history-identity'),symbol=orderSymbol(category),copy=el('div','am-client-order-history-copy');
  copy.append(a(x.href,'am-client-order-title',x.title),orderVehicle(x.detail));identity.append(symbol,copy);
  const state=el('div','am-client-order-history-state');state.append(status(x),el('small','',x.updated&&x.updated!=='—'?x.updated:'История работ'));
  card.append(identity,state,a(x.href,'am-client-order-history-action',x.action||'Открыть ›'));return card;
 }
 function render(){
  for(const [key,btn] of controls)btn.setAttribute('aria-pressed',String(selected===key));
  results.replaceChildren();
  const visible=personal.filter(x=>selected==='all'||x.state===selected),active=visible.filter(x=>x.state!=='done'),history=visible.filter(x=>x.state==='done');
  if(active.length){const block=section(active.length===1?'Активный заказ':'Активные заказы',String(active.length).padStart(2,'0'),'am-client-active-group');active.forEach(x=>block.append(activeCard(x)));results.append(block)}
  if(history.length){const block=section('История обслуживания',history.length+' '+ruWord(history.length,'запись','записи','записей'),'am-client-history-group');history.forEach(x=>block.append(historyCard(x)));results.append(block)}
  if(!visible.length){const empty=el('section','am-client-order-empty');empty.append(el('h2','','В этом разделе пока нет заказов'),el('p','',selected==='work'?'Здесь появятся заказы, когда начнётся ремонт.':'Заказы появятся здесь при изменении их статуса.'));if(selected!=='all'){const back=interactionButton('Все заказы','am-client-order-open');back.addEventListener('click',()=>{selected='all';render();controls[0][1].focus()});empty.append(back)}else empty.append(a('create.html','am-client-order-open','Создать заявку ›'));results.append(empty)}
 }
 for(const [key,label,short] of items){
  const btn=el('button','am-order-filter am-client-order-filter');btn.type='button';
  const count=key==='all'?personal.length:personal.filter(x=>x.state===key).length;
  btn.setAttribute('aria-label',label+': '+count);
  btn.append(el('span','am-client-filter-full',label),el('span','am-client-filter-short',short),el('b','',String(count)));
  btn.addEventListener('click',()=>{selected=key;render()});controls.push([key,btn]);filters.append(btn)
 }
 render();
}
function mountWorkshopOrders(){
 const main=$('main'),root=$('#am-order-workspace-content'),nav=$('#am-order-workspace-nav'),title=$('#am-workspace-title'),sub=$('#am-workspace-sub'),primary=$('#am-workspace-primary');
 if(!main||!root||!nav||!title||!sub||!primary)return;
 $('.am-desktop-shell')?.classList.add('am-desktop-home');$('.am-catalog-tabs',main)?.remove();
 const provider=canOffer(),currentRole=role(),available=provider&&page==='orders';
 title.textContent=available?'Доступные заявки':'Мои заказы';
 sub.textContent=available?'Открытые заявки автовладельцев, по которым вы можете предложить условия ремонта.':provider?'Согласованные работы и история заказов. Отправленные предложения находятся отдельно.':currentRole==='admin'?'Личные заказы не относятся к административному кабинету.':'Следите за своими заявками, ходом ремонта и завершёнными работами.';
 document.title=title.textContent+' — АвтоМастер';
 if(provider){
  nav.hidden=false;
  for(const [path,label,isCurrent] of [['my-orders.html','Мои заказы',!available],['orders.html','Доступные заявки',available],['my-offers.html','Мои предложения',false]]){const link=a(path,'',label);if(isCurrent)link.setAttribute('aria-current','page');nav.append(link)}
 }
 if(currentRole==='client')primary.append(a('create.html','am-order-primary','＋ Создать заявку'));
 else if(provider)primary.append(a(available?'my-orders.html':'orders.html','am-order-primary',available?'Мои заказы ›':'Найти заявку ›'));
 else primary.append(a('admin.html','am-order-primary','К администрированию ›'));
 const states={waiting:{label:'Ожидает решения',cls:'waiting'},work:{label:'В работе',cls:'work'},done:{label:'Завершён',cls:'done'}};
 function badge(text,kind){const b=el('span','am-order-state am-order-state-'+kind);b.append(el('span','am-order-state-dot'),el('span','',text));return b}
 function board(columns,items,rowFor,empty){
  const box=el('section','am-order-board'),header=el('div','am-order-board-header');columns.forEach(x=>header.append(el('span','',x)));box.append(header);
  if(!items.length)box.append(el('p','am-order-empty',empty));else items.forEach(item=>box.append(rowFor(item)));return box
 }
 function cellTitle(label,details,href){const cell=el('div','am-order-cell-title');cell.append(href?a(href,'am-order-row-name',label):el('b','am-order-row-name',label),el('small','',details));return cell}
 function personalRow(x){
  const row=el('article','am-order-row');row.append(cellTitle(x.title,x.detail,x.href),badge(x.status,x.state),el('span','am-order-row-time',x.updated||'—'),a(x.href,'am-order-row-action',x.action||'Открыть ›'));return row
 }
 if(!available){
  const personal=ownOrders(currentRole);
  if(currentRole==='client'){mountClientOrders(root,main,personal);return}
  const filters=el('div','am-order-status-filters'),results=el('div','am-order-results'),note=el('p','am-order-demo-note','Демонстрационный список — реальные данные заказов и история пока не подключены.');root.append(filters,results,note);
  let selected='all';const items=[['all','Все мои'],['waiting',provider?'Ожидают ответа':'Ожидают мастера'],['work','В работе'],['done','Завершённые']];
  function render(){
   filters.replaceChildren();items.forEach(([key,label])=>{const btn=el('button','am-order-filter');btn.type='button';btn.setAttribute('aria-pressed',String(selected===key));btn.append(el('span','',label),el('b','',String(key==='all'?personal.length:personal.filter(x=>x.state===key).length)));btn.addEventListener('click',()=>{selected=key;render()});filters.append(btn)});
   results.replaceChildren(board(['Заказ','Статус','Обновление','Действие'],personal.filter(x=>selected==='all'||x.state===selected),personalRow,'В этом разделе пока нет заказов.'));
  }
  render();return
 }
 const l=loc(),filterBox=el('section','am-catalog-filterbox am-order-leads-filters'),head=el('div','am-catalog-filter-head'),filters=el('div','am-order-leads-controls'),count=el('p','am-order-list-count'),result=el('div','am-order-results'),more=el('button','am-more','Показать ещё 20');
 head.append(el('h2','','Подбор доступных работ'),a(regionURL(),'am-catalog-location','⌖ '+labelOf(l)+' · Изменить ›'));filterBox.append(head,filters);
 const q=el('input');q.type='search';q.placeholder='Автомобиль, работа или район';const cat=el('select');cat.add(new Option('Все работы',''));topics.forEach(t=>cat.add(new Option(t,t)));const sort=el('select');[['near','Сначала ближе'],['new','Сначала новые'],['few','Меньше предложений']].forEach(([v,t])=>sort.add(new Option(t,v)));
 for(const [label,control] of [['Поиск',q],['Специализация',cat],['Сортировка',sort]]){const lab=el('label');lab.append(el('span','',label),control);filters.append(lab)}
 more.type='button';root.append(filterBox,count,result,more,el('p','am-order-demo-note','Доступные заявки — демонстрационные публикации. Заказ появится в личном списке после согласования условий.'));
 let limit=20;
 function leadRow(r){const href='request.html?id='+encodeURIComponent(r.id)+'&from=orders',row=el('article','am-order-row am-order-lead-row');row.append(cellTitle(r.title,r.car+' · '+r.district,href),el('span','am-order-lead-category',r.category),el('div','am-order-lead-time',formatTime(r.minutes)+' · '+totalOfferCount(r)+' '+ruWord(totalOfferCount(r),'предложение','предложения','предложений')),a(href,'am-order-row-action','Посмотреть ›'));return row}
 function render(reset=true){
  if(reset)limit=20;const needle=q.value.trim().toLocaleLowerCase('ru'),items=availableRequests().filter(r=>(!cat.value||r.category===cat.value)&&(!needle||[r.title,r.car,r.district,r.category].join(' ').toLocaleLowerCase('ru').includes(needle))).sort((a,b)=>sort.value==='few'?totalOfferCount(a)-totalOfferCount(b)||a.minutes-b.minutes:sort.value==='new'?a.minutes-b.minutes:(a.km??0)-(b.km??0)||Number(b.nearDistrict)-Number(a.nearDistrict)||a.minutes-b.minutes);
  count.textContent='Показано '+Math.min(items.length,limit)+' из '+items.length+' · '+labelOf(l);result.replaceChildren(board(['Работа и автомобиль','Специализация','Активность','Действие'],items.slice(0,limit),leadRow,'Нет заявок по этим условиям.'));more.hidden=limit>=items.length;
 }
 q.addEventListener('input',()=>render());[cat,sort].forEach(x=>x.addEventListener('change',()=>render()));more.addEventListener('click',()=>{limit+=20;render(false)});render();
}

function buildOrders(){
 const main=$('main');if(!main)return;const title=$('.page-title',main),footer=$('.foot',main);
 if(title)$('p',title).textContent='Открытые заявки в выбранном городе · демонстрационные данные';
 for(const child of [...main.children])if(!child.matches('.am-catalog-tabs,.crumb,.page-title,.foot'))child.remove();
 const controls=el('div','am-feed-controls'),search=el('input'),category=el('select'),car=el('select'),sort=el('select');car.id='am-feed-car';car.setAttribute('aria-label','Автомобиль');car.add(new Option('Все автомобили',''));search.id='am-feed-search';search.type='search';search.placeholder='Поиск по авто, работе или району';search.setAttribute('aria-label','Поиск по заявкам');category.id='am-feed-category';category.setAttribute('aria-label','Категория');category.add(new Option('Все работы',''));sort.id='am-feed-sort';sort.setAttribute('aria-label','Порядок заявок');[['near','Сначала ближе'],['new','Сначала новые'],['active','Активные обсуждения']].forEach(([v,t])=>sort.add(new Option(t,v)));controls.append(search,car,category,sort);
 const meta=el('div','am-feed-meta'),count=el('span');count.id='am-feed-count';count.setAttribute('aria-live','polite');meta.append(count);
 const feed=el('div','am-request-feed');feed.id='am-request-feed';
 const more=el('div','am-feed-more'),button=el('button','am-more','Показать ещё 20'),end=el('p'),sent=el('div');button.id='am-load-more';button.type='button';end.id='am-feed-end';sent.id='am-feed-sentinel';more.append(button,end,sent);
 for(const x of [a(regionURL(),'am-catalog-location','⌖ '+labelOf(loc())+' · Изменить ›'),controls,meta,feed,more])main.insertBefore(x,footer||null);
 mountFeed(feed);
}

// Optional local photo uploads. The prototype never submits files to a server.
const draftKey='am-photo-draft-v45';
function draftRead(){try{return JSON.parse(sessionStorage.getItem(draftKey))}catch{return null}}
function draftWrite(v){try{sessionStorage.setItem(draftKey,JSON.stringify(v));return true}catch{return false}}
function preparePhoto(file){
 return new Promise((resolve,reject)=>{
  if(!file.type.startsWith('image/')||file.size>12*1024*1024){reject(new Error('type/size'));return}
  const img=new Image(),url=URL.createObjectURL(file);
  img.onload=()=>{try{const max=1100,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='#242120';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);const data=canvas.toDataURL('image/jpeg',.76);if(!data.startsWith('data:image/jpeg'))throw Error('encoding');resolve({url:data,caption:'Фото пользователя',source:'user'})}catch(e){reject(e)}finally{URL.revokeObjectURL(url)}};
  img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('decode'))};img.src=url;
 });
}
function mountPhotoUpload(){
 const main=$('main'),input=main&&$('input[type=file]',main);if(!input)return;
 const label=input.closest('label'),panel=input.closest('.panel'),action=panel&&$('a.btn:last-child',panel);if(!label||!action)return;
 const box=el('div','am-upload-preview'),grid=el('div','am-upload-grid'),status=el('p','am-upload-status'),clear=el('button','am-text-button','Очистить фото');clear.type='button';
 status.setAttribute('role','status');box.append(grid,status,clear);label.after(box);
 const previous=draftRead();let photos=previous?.form===page&&(!previous.ownerRole||previous.ownerRole===role())&&Array.isArray(previous.photos)?previous.photos:[],busy=false,generation=0;
 function render(){clear.hidden=!photos.length;grid.replaceChildren();photos.forEach(p=>{const f=mediaPhoto(p);if(f)grid.append(f)});status.textContent=photos.length?photos.length+' фото · сохраняются только в вашем браузере.':'До 4 фото. Они появятся в предпросмотре заявки.'}
 if(previous?.form===page&&(!previous.ownerRole||previous.ownerRole===role())){const t=$('input[type=text]',panel),d=$('textarea',panel);if(t&&previous.title)t.value=previous.title;if(d&&previous.desc)d.value=previous.desc;for(const lab of $$('label',panel)){const key=lab.firstChild?.textContent?.trim(),control=$('input:not([type=file]),select,textarea',lab);if(key&&control&&!lab.closest('.am-form-location')&&Object.hasOwn(previous.fields||{},key))control.value=previous.fields[key]}if(previous.vehicle&&!previous.fields){const car=$('select',panel);if(car)car.value=previous.vehicle}}
 render();
 clear.addEventListener('click',()=>{generation++;busy=false;photos=[];input.value='';try{sessionStorage.removeItem(draftKey)}catch{}render()});
 input.addEventListener('change',async()=>{const seq=++generation;busy=true;status.textContent='Подготавливаем изображения…';const selected=[...input.files].slice(0,4);const items=await Promise.allSettled(selected.map(preparePhoto));if(seq!==generation)return;photos=items.filter(x=>x.status==='fulfilled').map(x=>x.value);busy=false;render();if(items.some(x=>x.status==='rejected'))status.textContent+=' Некоторые файлы не удалось открыть.';if(input.files.length>4)status.textContent+=' Показаны первые четыре.';
  // Clear the old draft if a new selection has replaced it.
  if(!photos.length)try{sessionStorage.removeItem(draftKey)}catch{}
 });
 action.addEventListener('click',e=>{
  if(busy){e.preventDefault();status.textContent='Подождите, изображения ещё подготавливаются.';return}
  e.preventDefault();
  const title=$('input[type=text]',panel)?.value||'',desc=$('textarea',panel)?.value||'',vehicle=$('select',panel)?.value||'';
  const fields={};for(const lab of $$('label',panel)){const key=lab.firstChild?.textContent?.trim(),control=$('input:not([type=file]),select,textarea',lab);if(key&&control&&!lab.closest('.am-form-location'))fields[key]=control.value}if(!title.trim()||!desc.trim()){status.textContent='Укажите заголовок и описание публикации.';return}const p={form:page,ownerRole:role(),title:title.trim(),desc:desc.trim(),vehicle,photos,fields,location:normalize(read('am-location-form-v44-'+(page==='create-service'?'draft-service':'draft-request'),loc()))};
  if(!draftWrite(p)){e.preventDefault();status.textContent='Браузер не смог сохранить черновик. Уменьшите количество фотографий или повторите попытку.';return}
  const href=action.getAttribute('href').split('?')[0];location.href=href+'?photoDraft=1';
 });
}
function mountPhotoDraft(){
 const draft=draftRead(),expected={'request':'create-known','diagnostic':'create-question','service':'create-service','published':draft?.form}[page],allowed=draft?.form==='create-service'?canOffer():canRequest();
 if(!draft||!Array.isArray(draft.photos)||!['create-known','create-question','create-service'].includes(draft.form)||draft.form!==expected||!allowed||draft.ownerRole&&draft.ownerRole!==role()){
  showRoleNotice('Черновик недоступен','Создайте публикацию в соответствующей демо-роли. Старые примеры не подставляются вместо черновика.','create.html','Вернуться к созданию');return
 }
 const main=$('main'),foot=resetMain(main),locationData=normalize(draft.location);
 const title=el('div','page-title');title.append(el('h1','',draft.title),el('p','',draft.vehicle+' · '+labelOf(locationData)));
 document.title=draft.title+' — Предпросмотр · АвтоМастер';const crumb=$('.crumb',main);if(crumb)crumb.lastElementChild.textContent='Предпросмотр';
 const body=el('section','panel am-detail');body.append(el('span','am-category','Предпросмотр · не опубликовано'),el('h2','','Как публикация будет выглядеть в ленте'));
 const sample={id:'draft',category:draft.form==='create-question'?'Диагностика':draft.form==='create-service'?'ТО':'Работы',car:draft.vehicle||'Автомобиль не указан',title:draft.title,description:draft.desc,photos:draft.photos.slice(0,4),author:demoPerson(),minutes:0,comments:0,offers:0,city:locationData.city,district:locationData.district,service:draft.form==='create-service',price:draft.fields?.['Стоимость от, ₽']?'от '+draft.fields['Стоимость от, ₽']+' ₽':'Цена после уточнения'};
 body.append(publicationCard(sample,{mode:'profile',readOnly:true,preview:true}));
 const details=Object.entries(draft.fields||{}).filter(([key,value])=>!['Заголовок','Описание','Автомобиль'].includes(key)&&value);
 if(details.length){const section=el('div','am-draft-fields');details.forEach(([k,v])=>{const row=el('div','line');row.append(el('span','',k),el('b','',v));section.append(row)});body.append(section)}
 const gallery=fullGallery(sample);if(gallery){gallery.id='draft-gallery';body.append(el('h2','','Фотографии публикации'),gallery)}
 const actions=el('div','buttons'),discard=interactionButton('Удалить локальный черновик','btn secondary');discard.addEventListener('click',()=>{try{sessionStorage.removeItem(draftKey);location.href='create.html'}catch{body.append(el('p','am-picker-note','Не удалось удалить черновик.'))}});actions.append(a(draft.form+'.html','am-new-request','Вернуться к редактированию'),discard);body.append(el('p','am-picker-note','Черновик находится только в браузере. Реальная публикация и отправка ещё не подключены.'),actions);
 main.insertBefore(title,foot||null);main.insertBefore(body,foot||null);
}
/* Apply the approved workshop shell without altering the existing forms and detail logic. */
function mountWorkshopInner(){
 const shell=$('.am-desktop-shell');if(shell)shell.classList.add('am-desktop-home');
 const extra=$('.am-rail-more .am-rail-sub');if(extra&&!$('a[href*="region.html"]',extra))extra.append(a(regionURL(),'','Местоположение ›'));
 const regionLink=$('.am-mobile-head a[aria-label^="Выбрать местоположение"]');if(regionLink)regionLink.href=regionURL();
}
if(document.body.classList.contains('am-workshop-inner'))mountWorkshopInner();
if(home)mountFeed($('#am-request-feed'));
if(page==='region')mountLocationPage();
if(['settings','mechanic-join','create-known','create-question','create-service'].includes(page))attachLocationToForm();
if((['create-known','create-question'].includes(page)&&canRequest())||(page==='create-service'&&canOffer()))mountPhotoUpload();
if(['services','mechanics','prices'].includes(page)&&document.body.classList.contains('am-catalog-workshop'))mountWorkshopCatalog();else if(['discussion','services'].includes(page)&&document.body.classList.contains('am-workshop-section'))mountWorkshopSection();else if(['services','mechanics'].includes(page))mountCatalog();
if(['orders','my-orders'].includes(page)&&document.body.classList.contains('am-orders-workshop'))mountWorkshopOrders();else if(page==='orders')buildOrders();
if(page==='saved'){
 const main=$('main'),footer=$('.foot',main),title=$('.page-title',main);
 if(main){
  for(const child of [...main.children])if(!child.matches('.am-catalog-tabs,.crumb,.page-title,.foot'))child.remove();
  if(title)$('p',title).textContent='Публикации, которые вы сохранили на этом устройстве.';
  const selected=new Set(read('am-saved-requests-v44',[])),list=el('div','am-publication-list am-request-feed');
  function render(){list.replaceChildren();const items=[standaloneQuestion,...rows].filter(r=>selected.has(r.id));if(!items.length){const empty=el('section','panel am-empty-publications');empty.append(el('h2','','Пока нет сохранённых публикаций'),el('p','','Добавляйте интересные заявки и обсуждения в избранное.'),a('index.html','btn','Перейти к ленте'));list.append(empty)}items.forEach(r=>list.append(publicationCard(r,{mode:'saved',saved:selected,onSaveChange:()=>{render();favoriteNotice('Удалено из избранного')}})))}
  main.insertBefore(list,footer||null);render();
 }
}
const params=new URLSearchParams(location.search);
if(page==='request'&&!params.has('photoDraft'))mountRequestDetail(params.get('id'));
if(page==='diagnostic'&&!params.has('photoDraft'))mountRequestDetail('r0-0');
if(['request','diagnostic','my-orders'].includes(page)&&!canOffer())$$('main a[href^="offer.html"]').forEach(x=>x.remove());
if(page==='offer')guardOfferPage(params.get('id'));
if(page==='my-offers')mountSentOffers();
if(page==='estimate')mountEstimate();
if(['request','diagnostic','service'].includes(page)&&params.has('photoDraft')||page==='published')mountPhotoDraft();
if(['mechanic','sto','service'].includes(page)&&params.has('pid')&&!params.has('photoDraft'))mountProviderDetail(params.get('pid'));

/* V4.37 — shared visual hierarchy; no change to roles, order or request logic. */
function enhanceFilterDisclosure(host){
 if(!host||host.querySelector('.am-filter-disclosure'))return;
 const selects=$$('select',host);if(!selects.length)return;
 const disclosure=el('details','am-filter-disclosure'),summary=el('summary','am-filter-trigger'),glyph=el('span','am-filter-glyph'),count=el('span','am-filter-count');
 glyph.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16M9 4v4M15 10v4M10 16v4"/></svg>';
 count.hidden=true;summary.append(glyph,el('span','','Фильтры'),count);disclosure.append(summary);
 const panel=el('div','am-filter-panel');
 for(const select of selects){let label=select.closest('label');if(!label||!host.contains(label)){label=el('label');label.append(el('span','',select.getAttribute('aria-label')||'Параметр'),select)}panel.append(label)}
 const motion=host.matches('.am-feed-controls')?$('#am-feed-motion'):null;
 if(motion)panel.append(motion);
 const done=el('button','am-filter-done','Готово');done.type='button';done.addEventListener('click',()=>{disclosure.open=false;summary.focus()});panel.append(done);disclosure.append(panel);host.append(disclosure);
 const update=()=>{const n=selects.filter(x=>x.id==='am-feed-sort'?x.value!==($('[data-feed-mode="discussions"]')?.hasAttribute('aria-current')?'new':'near'):x.selectedIndex>0).length;count.hidden=!n;count.textContent=n||''};
 host.addEventListener('change',update);document.addEventListener('click',e=>{if(!disclosure.contains(e.target))disclosure.open=false;requestAnimationFrame(update)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&disclosure.open){disclosure.open=false;summary.focus()}});
 disclosure.addEventListener('toggle',()=>{if(disclosure.open){host.querySelectorAll('details[open]').forEach(x=>{if(x!==disclosure)x.open=false});update()}});update();
}
function mountLegacyCompare(){const table=$('main table');if(!table)return;const offers=legacyOffers(),fmt=n=>(Number(n)||0).toLocaleString('ru-RU')+' ₽';const thead=$('thead tr',table),body=$('tbody',table);if(!thead||!body)return;thead.replaceChildren(el('th','','Работа'),...offers.map(o=>el('th','',o.provider)));body.replaceChildren();for(const [label,values] of [['Замена сцепления',offers.map(o=>fmt(o.price))],['Прочие работы',offers.map(o=>fmt(o.extra))],['Запчасти',offers.map(o=>o.parts)],['Условия',offers.map(o=>o.terms)],['Итого',offers.map(o=>fmt(o.price+o.extra))]]){const row=el('tr');row.append(el('td','',label),...values.map(v=>el('td','',v)));body.append(row)}const link=$('main a[href="estimate.html"]');if(link){link.href='request.html?id=legacy#offers';link.textContent='К предложениям заявки'}}
function mountDesignSystem(){
 if(page==='compare')mountLegacyCompare();
 document.body.classList.add('am-design-v437');if(home)document.body.classList.add('am-feed-page');
 if(['post','request','diagnostic'].includes(page))document.body.classList.add('am-reading-page');
 if(['create-known','create-question','create-service','add-car','offer','settings','login','mechanic-join','region'].includes(page))document.body.classList.add('am-form-page');
 if(page==='garage')document.body.classList.add('am-garage-page');
 if(page==='saved')document.body.classList.add('am-saved-page');
 const isSto=page==='sto'||(page==='service'&&params.get('provider')==='sto');const service={id:isSto?'legacy-sto-service':'legacy-service',href:'service.html'+(isSto?'?provider=sto':''),authorHref:isSto?'sto.html':'mechanic.html',title:'Замена масла и фильтра',description:'Замена моторного масла и масляного фильтра. Можно со своими расходниками.',category:'ТО',car:'LADA · Renault · Kia · Hyundai',author:isSto?'Автосервис Мотор':'Гараж Александра',minutes:60,comments:6,city:'Москва',district:'',photos:[{file:'oil.webp',caption:'Демо-вложение',source:'demo'}],service:true,price:'от 800 ₽'};
 if(page==='service'&&!params.has('pid')&&!params.has('photoDraft')){const sub=$('main .page-title p');if(sub)sub.textContent=service.author+' · Москва';const link=$('main a[href="mechanic.html"]');if(link){link.href=service.authorHref;link.textContent=isSto?'Профиль СТО':'Профиль мастера'}}
 const post=$('main [data-am-publication]');
 if(post&&page==='profile')post.replaceWith(publicationCard(standaloneQuestion,{mode:'profile'}));
 if(post&&page==='post'){
  post.replaceWith(publicationCard(standaloneQuestion,{mode:'profile',detail:true}));
  const main=$('main'),old=$('main [data-am-comments]');const providersForPost=providers.filter(p=>p.city===standaloneQuestion.city);if(old)old.replaceWith(commentSection(standaloneQuestion,providersForPost));
  const diagnostic=$('main a[href="diagnostic.html"]');if(diagnostic)diagnostic.href='request.html?id=r0-0';
  if(location.hash==='#comments')requestAnimationFrame(()=>$('#comments')?.scrollIntoView());
 }
 if(post&&['mechanic','sto','service'].includes(page)&&!params.has('pid')&&!params.has('photoDraft'))post.replaceWith(publicationCard(service,{mode:'profile',detail:page==='service'}));
 if(post&&page==='admin-report')post.replaceWith(publicationCard(legacyRequest,{mode:'profile',readOnly:true}));
 $$('.am-feed-controls,.am-catalog-workshop-filters,.am-order-leads-controls').forEach(enhanceFilterDisclosure);
}
mountDashboardData();mountDesignSystem();enforceDemoRoles();
})();
