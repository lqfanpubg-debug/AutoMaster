/* AutoMaster V4.3 — shared navigation, role context is demo-only. */
(() => {
  const home = location.pathname.endsWith('/preview-v3/') || location.pathname.endsWith('/preview-v3/index.html') || location.pathname.endsWith('/preview-v3');
  const page = home ? 'home' : location.pathname.split('/').pop().replace(/\.html$/,'') || 'home';
  const base = home ? '../' : '';
  const url = name => name === 'home' ? 'index.html' : base + name + '.html';
  const roles = {
    client: {name:'Автовладелец', dashboard:'client-dashboard', links:[['client-dashboard','Мой кабинет'],['garage','Мой гараж'],['my-orders','Мои заказы'],['saved','Избранное'],['profile','Мой профиль'],['invite','QR-приглашения'],['settings','Настройки']]},
    mechanic: {name:'Частный мастер',dashboard:'mechanic-dashboard',links:[['mechanic-dashboard','Кабинет мастера'],['orders','Новые заявки'],['my-offers','Мои предложения'],['my-orders','Мои заказы'],['create-service','Разместить услугу'],['mechanic','Публичный профиль'],['reviews','Отзывы'],['invite','QR-приглашения'],['settings','Настройки']]},
    sto: {name:'Автосервис / СТО',dashboard:'sto-dashboard',links:[['sto-dashboard','Кабинет СТО'],['orders','Новые заявки'],['my-offers','Мои предложения'],['my-orders','Заказы СТО'],['create-service','Разместить услугу'],['sto','Публичный профиль СТО'],['reviews','Отзывы'],['invite','QR-приглашения'],['settings','Настройки']]},
    admin: {name:'Администратор',dashboard:'admin',links:[['admin','Обзор площадки'],['admin-users','Пользователи'],['admin-publications','Публикации'],['admin-report','Жалобы'],['admin-profile','Профиль администратора']]}
  };
  let role='client';
  try {const saved=sessionStorage.getItem('am-demo-role');if(Object.hasOwn(roles,saved))role=saved;}catch{}
  const explicit=Object.keys(roles).find(k=>roles[k].dashboard===page);
  if(explicit)role=explicit;
  if(page.startsWith('admin-'))role='admin';
  try{sessionStorage.setItem('am-demo-role',role)}catch{}
  const current=roles[role];
  const isProvider=['mechanic','sto'].includes(role);
  const ownProfile={client:'profile',mechanic:'mechanic',sto:'sto',admin:'admin-profile'}[role];
  for(const entry of document.querySelectorAll('header a[aria-label="Профиль"]')){entry.href=url(ownProfile);const image=entry.querySelector('img');if(image&&isProvider)image.src=base+'assets/master.webp';}
  const groups={
    home:['home','discussion','post','request','diagnostic'],
    catalog:['services','service','mechanics','mechanic','sto','prices','empty'],
    create:['create','create-question','create-known','create-service','published'],
    orders:['orders','my-orders','my-offers','estimate','compare','offer','contacts']
  };
  const from=new URLSearchParams(location.search).get('from');
  const detail=['request','diagnostic','post'].includes(page),isDraft=new URLSearchParams(location.search).has('photoDraft'),fromOrders=detail&&!isDraft&&(from==='my-orders'||(from==='orders'&&isProvider)),fromOffers=detail&&from==='my-offers'&&isProvider;
  const active=isDraft?'create':fromOrders||fromOffers?'orders':Object.keys(groups).find(k=>groups[k].includes(page))||'cabinet';
  document.querySelectorAll('.am-workshop-discussion').forEach(x=>x.remove());
  if(detail){const back=document.querySelector('main .crumb a');if(back){back.href=isDraft?url('create'):fromOrders||fromOffers?url(from):from==='discussions'?'preview-v3/?feed=discussions':from==='requests'?'preview-v3/?feed=requests':url('home');back.textContent=isDraft?'Создать публикацию':fromOffers?'Мои предложения':fromOrders?(from==='orders'?'Доступные заявки':'Мои заказы'):'Лента'}}
  if(page==='post'){const commentSection=[...document.querySelectorAll('main section')].find(x=>x.querySelector('h2')?.textContent.startsWith('Комментарии'));if(commentSection)commentSection.id='comments';}
  const path={
    home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3z',
    catalog:'M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z',
    create:'M12 5v14 M5 12h14',
    orders:'M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M7 14h5',
    cabinet:'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10 M3 22v-3a9 9 0 0 1 18 0v3',
    region:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13z M12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
    bell:'M5 17h14l-2-4V9a5 5 0 0 0-10 0v4z M10 21h4',
    search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M15 15l6 6'
  };
  const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path[k]+'"/></svg>';
  const cur=(key)=>key===active?' aria-current="location"':'';
  const link=(key,label,target)=>'<a class="am-tab'+(key==='create'?' am-create':'')+'"'+cur(key)+' href="'+url(target)+'">'+icon(key)+'<span>'+label+'</span></a>';
  const nav=document.createElement('nav');nav.className='am-bottom';nav.setAttribute('aria-label','Основная мобильная навигация');
  nav.innerHTML=link('home','Лента','home')+link('catalog','Каталог','services')+link('create','Создать','create')+link('orders','Заказы','my-orders')+'<button type="button" class="am-tab" aria-haspopup="dialog" aria-controls="am-cabinet"'+cur('cabinet')+'>'+icon('cabinet')+'<span>Кабинет</span></button>';
  const hdr=document.createElement('div');hdr.className='am-mobile-head';
  hdr.innerHTML=(home?'<button type="button" class="am-search" aria-label="Поиск по ленте">'+icon('search')+'</button>':'')+'<a href="'+url('region')+'" aria-label="Выбрать регион">'+icon('region')+'</a><a href="'+url('notifications')+'" class="am-alert" aria-label="Уведомления">'+icon('bell')+'</a>';
  document.querySelector('.head-inner')?.append(hdr);
  hdr.querySelector('.am-search')?.addEventListener('click',()=>document.getElementById('search-dialog')?.showModal());
  const sheet=document.createElement('dialog');sheet.id='am-cabinet';sheet.className='am-cabinet';sheet.setAttribute('aria-labelledby','am-cabinet-title');
  const section=(title,links)=>'<h3>'+title+'</h3><div class="am-sheet-links">'+links.map(([target,label,tail])=>'<a class="am-sheet-link" href="'+url(target)+'"'+(page===target?' aria-current="page"':'')+'><span>'+label+'</span><small>'+(tail||'›')+'</small></a>').join('')+'</div>';
  sheet.innerHTML='<div class="am-sheet-head"><div><h2 id="am-cabinet-title">Мой кабинет</h2><p class="am-role-label">'+current.name+'</p></div><button class="am-dismiss" type="button" aria-label="Закрыть" autofocus>×</button></div>'+
    '<div class="am-role-picker"><label for="am-role-select">Демо-роль</label><select id="am-role-select">'+Object.entries(roles).map(([k,r])=>'<option value="'+k+'"'+(k===role?' selected':'')+'>'+r.name+'</option>').join('')+'</select></div>'+section('Личные разделы',current.links)+
    section('Площадка',[...(isProvider?[['orders','Доступные заявки']]:[]),['mechanics','Найти мастера'],['services','Услуги и цены'],['prices','Статистика цен'],['region','Регион'],['notifications','Уведомления']].filter(([p])=>!current.links.some(([q])=>p===q)))+
    section('Помощь',[['help','Помощь и правила'],['about','О проекте'],['login','Вход / регистрация']])+
    '<p class="am-role-note">Демонстрационные кабинеты. Роли не являются реальной авторизацией.</p>'+section('Для проверки шаблона',[['directory','Все страницы проекта']]);
  document.body.append(nav,sheet);
  sheet.querySelector('#am-role-select').addEventListener('change',e=>{const next=roles[e.target.value];if(!next)return;if(['request','offer','estimate','create','create-service','my-offers','compare'].includes(page)){try{sessionStorage.setItem('am-demo-role',e.target.value)}catch{}location.reload()}else location.href=url(next.dashboard)});
  const trigger=nav.querySelector('button');
  trigger.setAttribute('aria-expanded','false');
  trigger.addEventListener('click',()=>{sheet.showModal();trigger.setAttribute('aria-expanded','true')});
  sheet.querySelector('.am-dismiss').addEventListener('click',()=>sheet.close());
  sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right)sheet.close()}});
  sheet.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');if(matchMedia('(max-width:900px)').matches)trigger.focus()});
  matchMedia('(max-width:900px)').addEventListener('change',e=>{if(!e.matches&&sheet.open)sheet.close()});
  if(active==='orders'&&!detail){
    const sub=document.createElement('nav');sub.className='am-catalog-tabs am-orders-tabs';sub.setAttribute('aria-label','Разделы заказов');
    const selected=isProvider&&['my-offers','offer','estimate'].includes(page)?'my-offers':!isProvider||['my-orders','compare','contacts','estimate'].includes(page)?'my-orders':'orders';
    sub.innerHTML=(isProvider?[['my-orders','Мои заказы'],['orders','Доступные заявки'],['my-offers','Мои предложения']]:[['my-orders','Мои заказы']]).map(([p,l])=>'<a href="'+url(p)+'"'+(selected===p?' aria-current="location"':'')+'>'+l+'</a>').join('');
    document.querySelector('main')?.prepend(sub);
  }
  if(active==='catalog'){
    const sub=document.createElement('nav');sub.className='am-catalog-tabs';sub.setAttribute('aria-label','Разделы каталога');
    const chosen=page==='prices'?'prices':['mechanics','mechanic','sto','empty'].includes(page)?'mechanics':'services';
    sub.innerHTML=[['services','Услуги'],['mechanics','Мастера и СТО'],['prices','Цены']].map(([p,l])=>'<a href="'+url(p)+'"'+(chosen===p?' aria-current="location"':'')+'>'+l+'</a>').join('');
    document.querySelector('main')?.prepend(sub);
  }
  // Desktop uses the same five destinations and current role as the mobile bar.
  // The original layout stays intact on mobile; its desktop shell is presentational.
  const layout=document.querySelector('.layout');
  if(layout){
    const shell=document.createElement('div');shell.className='am-desktop-shell'+(home?' am-desktop-home':'');
    const rail=document.createElement('aside');rail.className='am-desktop-rail';
    const workspace=document.createElement('div');workspace.className='am-desktop-workspace';
    const desktopLinks=link('home','Лента','home')+link('catalog','Каталог','services')+link('create','Создать','create')+link('orders','Заказы','my-orders')+link('cabinet','Кабинет',current.dashboard);
    const deskSub=(links)=>links.map(([p,l])=>'<a href="'+url(p)+'"'+(page===p?' aria-current="page"':'')+'><span>'+l+'</span><span aria-hidden="true">›</span></a>').join('');
    rail.innerHTML='<div class="am-rail-caption">Основное меню</div><nav class="am-desktop-nav" aria-label="Основная навигация">'+desktopLinks+'</nav>'+
      '<div class="am-desktop-role"><label for="am-desktop-role-select">Демо-режим</label><select id="am-desktop-role-select" aria-label="Выбрать демо-роль">'+Object.entries(roles).map(([k,r])=>'<option value="'+k+'"'+(k===role?' selected':'')+'>'+r.name+'</option>').join('')+'</select></div>'+
      (active==='cabinet'?'<nav class="am-rail-sub" aria-label="Разделы кабинета"><div class="am-rail-caption">Личный кабинет</div>'+deskSub(current.links.filter(([p])=>p!==current.dashboard))+'</nav>':'')+
      '<details class="am-rail-more"'+(['help','about','directory','login','mechanic-join'].includes(page)?' open':'')+'><summary>Дополнительно</summary><nav aria-label="Дополнительные разделы" class="am-rail-sub">'+deskSub([['help','Помощь и правила'],['about','О проекте'],['login','Вход / регистрация'],['mechanic-join','Стать мастером'],['directory','Все экраны проекта']])+'</nav></details>'+
      '<p class="am-desktop-demo-note">Демо-версия · данные вымышлены</p>';
    rail.querySelector('#am-desktop-role-select').addEventListener('change',e=>{const next=roles[e.target.value];if(!next)return;if(['request','offer','estimate','create','create-service','my-offers','compare'].includes(page)){try{sessionStorage.setItem('am-demo-role',e.target.value)}catch{}location.reload()}else location.href=url(next.dashboard)});
    layout.before(shell);shell.append(rail,workspace);
    if(home){
      const hero=document.querySelector('.hero');if(hero)workspace.append(hero);
      const popular=layout.querySelector('.left .popular'),right=layout.querySelector('.right');
      if(popular&&right){const copy=popular.cloneNode(true);copy.classList.add('am-desktop-popular');right.append(copy)}
      const desktopSearch=document.createElement('button');desktopSearch.type='button';desktopSearch.className='am-desktop-search';desktopSearch.innerHTML=icon('search')+'<span>Поиск по ленте</span>';
      desktopSearch.addEventListener('click',()=>document.getElementById('search-dialog')?.showModal());
      document.querySelector('.head-actions')?.prepend(desktopSearch);
    }
    workspace.append(layout);
    document.documentElement.classList.add('am-desktop-ready');
  }
  document.documentElement.classList.add('am-mobile-ready');
})();