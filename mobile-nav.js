/* AutoMaster V4.46 — unified profile navigation; all roles remain demo-only. */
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
  try {
    const session=sessionStorage.getItem('am-demo-role');
    const saved=session==='admin'?session:(localStorage.getItem('am-account-role-v446')||session);
    if(Object.hasOwn(roles,saved))role=saved;
  }catch{}
  const query=new URLSearchParams(location.search);
  const adminPage=page==='admin'||page.startsWith('admin-');
  if(adminPage)role='admin';
  if(query.get('account')==='1'&&page==='profile'){try{role=localStorage.getItem('am-account-role-v446')||'client'}catch{role='client'}}
  if(page==='profile'&&role==='admin')role='client';
  if(['client-dashboard','settings','garage','add-car','invite-expired'].includes(page)||(page==='invite'&&role==='client')){
    location.replace(url('profile')+(page==='settings'?'?edit=1':page==='add-car'?'?car=add':'')+(page==='invite'||page==='invite-expired'?'#invite':page==='garage'||page==='add-car'?'#garage':''));
    return;
  }
  if(['mechanic-dashboard','sto-dashboard'].includes(page)&&roles[role].dashboard!==page){
    // Only the explicit test directory can open a different demo role directly.
    if(query.get('demo')==='1'){
      role=page==='sto-dashboard'?'sto':'mechanic';
      try{localStorage.setItem('am-account-role-v446',role)}catch{}
    }else{location.replace(url('profile'));return;}
  }
  try{sessionStorage.setItem('am-demo-role',role)}catch{}
  const current=roles[role];
  const isProvider=['mechanic','sto'].includes(role);
  const ownProfile=role==='admin'?'admin-profile':'profile';
  let account={};
  try{account=JSON.parse(localStorage.getItem('am-account-profile-v446')||'{}')}catch{}
  if(!account||typeof account!=='object')account={};
  const avatarSrc=typeof account.avatar==='string'&&/^data:image\/(png|jpeg|webp);base64,/.test(account.avatar)?account.avatar:base+'assets/alex.webp';
  for(const entry of document.querySelectorAll('header a[aria-label="Профиль"]')){
    entry.href=url(ownProfile);const image=entry.querySelector('img');if(image&&role!=='admin')image.src=avatarSrc;
  }
  const groups={
    home:['home','post','request','diagnostic','public-profile'],
    catalog:['services','service','mechanics','mechanic','sto','prices','empty'],
    create:['create','create-question','create-known','create-service','published'],
    orders:['orders','my-orders','my-offers','estimate','compare','offer','contacts']
  };
  const from=new URLSearchParams(location.search).get('from');
  const detail=['request','diagnostic','post'].includes(page),isDraft=new URLSearchParams(location.search).has('photoDraft'),fromOrders=detail&&!isDraft&&(from==='my-orders'||(from==='orders'&&isProvider)),fromOffers=detail&&from==='my-offers'&&isProvider;
  const active=isDraft?'create':fromOrders||fromOffers?'orders':Object.keys(groups).find(k=>groups[k].includes(page))||'cabinet';
  if(detail){const back=document.querySelector('main .crumb a');if(back){back.href=isDraft?url('create'):fromOrders||fromOffers?url(from):from==='requests'?'preview-v3/?feed=requests':url('home');back.textContent=isDraft?'Создать публикацию':fromOffers?'Мои предложения':fromOrders?(from==='orders'?'Доступные заявки':'Мои заказы'):from==='requests'?'Заявки рядом':'Лента'}}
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
  nav.innerHTML=link('home','Лента','home')+link('catalog','Каталог','services')+link('create','Создать','create')+link('orders','Мои заказы','my-orders')+link('cabinet','Профиль',ownProfile);
  const hdr=document.createElement('div');hdr.className='am-mobile-head';
  hdr.innerHTML=(home?'<button type="button" class="am-search" aria-label="Поиск по ленте">'+icon('search')+'</button>':'')+(!home&&page!=='profile'?'<a href="'+url('region')+'" aria-label="Выбрать регион">'+icon('region')+'</a>':'')+'<a href="'+url('notifications')+'" class="am-alert" aria-label="Уведомления">'+icon('bell')+'</a><a href="'+url(ownProfile)+'" class="am-mobile-profile" aria-label="Профиль"><img class="head-avatar" alt=""></a>';
  hdr.querySelector('img').src=avatarSrc;
  document.querySelector('.head-inner')?.append(hdr);
  hdr.querySelector('.am-search')?.addEventListener('click',()=>document.getElementById('search-dialog')?.showModal());
  document.body.append(nav);
  // Remove obsolete navigational copies from the rendered application.
  document.querySelectorAll('header .nav,header .mobile-menu,nav.mobile-nav,#menu-dialog,.layout>.left').forEach(node=>{if(node.matches('.layout>.left')&&home)return;node.remove()});
  if(!home)document.querySelector('.layout>.right')?.remove();
  if(page!=='directory'&&!adminPage)document.querySelectorAll('.foot a[href$="directory.html"]').forEach(node=>node.remove());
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
    const desktopLinks=link('home','Лента','home')+link('catalog','Каталог','services')+link('create','Создать','create')+link('orders','Мои заказы','my-orders')+link('cabinet','Профиль',ownProfile);
    const deskSub=(links)=>links.map(([p,l])=>'<a href="'+url(p)+'"'+(page===p?' aria-current="page"':'')+'><span>'+l+'</span><span aria-hidden="true">›</span></a>').join('');
    rail.innerHTML='<nav class="am-desktop-nav" aria-label="Основная навигация">'+desktopLinks+'</nav>'+
      (role==='admin'?'<nav class="am-rail-sub" aria-label="Администрирование">'+deskSub(current.links)+'</nav><button type="button" class="am-exit-admin">Выйти из демо-администрирования</button>':'')+
      '<div class="am-rail-footer"><p class="am-desktop-demo-note">Демо · '+({client:'автовладелец',mechanic:'автомеханик',sto:'СТО',admin:'администратор'}[role])+'</p></div>';
    rail.querySelector('.am-exit-admin')?.addEventListener('click',()=>{
      try{sessionStorage.setItem('am-demo-role',localStorage.getItem('am-account-role-v446')||'client')}catch{}
      location.href=url('profile');
    });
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
  if(adminPage){const section=document.createElement('nav');section.className='am-mobile-admin-links';section.setAttribute('aria-label','Администрирование');section.innerHTML=current.links.map(([p,l])=>'<a href="'+url(p)+'">'+l+'</a>').join('')+'<a href="'+url('profile')+'?account=1">Выйти из демо-администрирования</a>';document.querySelector('main')?.prepend(section);}
  if(page==='directory')document.querySelectorAll('main a[href="mechanic-dashboard.html"],main a[href="sto-dashboard.html"]').forEach(a=>a.href+='?demo=1');
  document.documentElement.classList.add('am-mobile-ready');
})();