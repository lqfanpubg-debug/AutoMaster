/* AutoMaster V4.46 — single account, local demo only. */
(() => {
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const node = (tag, cls, value) => {
    const n=document.createElement(tag); if(cls)n.className=cls; if(value!==undefined)n.textContent=value; return n;
  };
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
  const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}};
  const ACCOUNT='am-account-profile-v446', GARAGE='am-account-garage-v446', INVITE='am-account-invite-v446';
  const TYPES={client:['Автовладелец','Ищете мастера и обслуживаете свой автомобиль'],mechanic:['Автомеханик','Выполняете ремонт самостоятельно'],sto:['СТО','Представляете автосервис или мастерскую']};
  const paths={car:'M4 16V10l3-5h10l3 5v6 M4 17h16 M4 16v4h3v-4 M17 16v4h3v-4 M4 11h16 M7 14h2 M15 14h2',chevron:'M9 5l7 7-7 7',close:'M5 5l14 14 M19 5L5 19',tool:'M14 6l4-4a6 6 0 0 1-7 8L4 17a2 2 0 0 0 8-7l-4 4z',calendar:'M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18',profile:'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10 M3 22v-3a9 9 0 0 1 18 0v3'};
  const icon=k=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.7');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');p.setAttribute('d',paths[k]);s.append(p);return s};
  if(!$('#am-account-name'))return;
  let account=read(ACCOUNT,{name:'Алексей П.',avatar:'',professional:{}});
  if(!account||typeof account!=='object')account={name:'Алексей П.',avatar:'',professional:{}};
  const defaultCars=[{id:'largus',title:'LADA Largus',year:'2019',engine:'1.6 8V',gear:'МКПП',detail:'2019 · 1.6 8V · МКПП'},{id:'focus',title:'Ford Focus III',year:'2013',engine:'1.6',gear:'МКПП',detail:'2013 · 1.6 · МКПП'}];
  let cars=read(GARAGE,defaultCars);if(!Array.isArray(cars))cars=defaultCars;
  let role='client';try{const r=sessionStorage.getItem('am-demo-role');if(Object.hasOwn(TYPES,r))role=r}catch{}
  const avatar=()=>typeof account.avatar==='string'&&/^data:image\/(png|jpeg|webp);base64,/.test(account.avatar)?account.avatar:'assets/alex.webp';
  const modal=(title)=>{
    const dialog=node('dialog','am-account-dialog');const head=node('div','am-account-dialog-head'),h=node('h2','',title),close=node('button','am-account-icon-btn');
    close.type='button';close.setAttribute('aria-label','Закрыть');close.append(icon('close'));head.append(h,close);dialog.append(head);
    close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});document.body.append(dialog);return dialog;
  };
  const button=(label,cls='am-account-primary')=>{const b=node('button',cls,label);b.type='button';return b};
  const field=(form,label,name,value='',placeholder='')=>{const wrap=node('label','am-account-field',label),input=node('input');input.name=name;input.value=value;input.placeholder=placeholder;input.maxLength=80;wrap.append(input);form.append(wrap);return input};
  const message=(form)=>{const n=node('p','am-account-form-message');n.setAttribute('role','status');form.append(n);return n};
  function renderIdentity(){
    $('#am-account-name').textContent=String(account.name||'Алексей П.');
    $('#am-account-role').textContent=TYPES[role][0];$('#am-account-avatar').src=avatar();
    document.querySelectorAll('header .head-avatar').forEach(img=>img.src=avatar());
    const l=read('am-location-v44',{city:'Москва',district:'Тушино'});
    $('#am-account-location').textContent=[l.city||'Москва',l.district].filter(Boolean).join(' · ');
  }
  function chooseRole(){
    const d=modal('Тип профиля');d.append(node('p','am-account-dialog-note','Один аккаунт — разные типы профиля.'));
    const list=node('div','am-role-options');
    Object.entries(TYPES).forEach(([id,[label,desc]])=>{
      const b=button('','am-role-option');const mark=node('span','am-role-dot'),copy=node('span','am-role-option-copy');copy.append(node('b','',label),node('small','',id===role?'Текущий профиль':desc));b.append(mark,copy);
      if(id===role){b.classList.add('is-current');b.setAttribute('aria-current','true')}
      b.addEventListener('click',()=>{if(id===role){d.close();return}try{localStorage.setItem('am-account-role-v446',id);sessionStorage.setItem('am-demo-role',id)}catch{d.append(node('p','am-account-form-message','Не удалось сохранить тип профиля.'));return}location.reload()});
      list.append(b);
    });
    d.append(list,node('p','am-account-dialog-note','Данные аккаунта, гараж, избранное и история сохраняются. Профессиональные данные заполняются отдельно.'));d.showModal();
  }
  function editIdentity(){
    const d=modal('Редактировать профиль'),form=node('form','am-account-form'),name=field(form,'Имя','name',account.name||'Алексей П.');name.required=true;
    const wrap=node('label','am-account-field','Аватарка'),file=node('input');file.type='file';file.accept='image/png,image/jpeg,image/webp';wrap.append(file);form.append(wrap);
    const region=node('a','am-account-place','Изменить город и район');region.href='region.html?return=profile.html';form.append(region);
    const note=message(form),save=button('Сохранить');save.type='submit';form.append(save);d.append(form);
    form.addEventListener('submit',async e=>{e.preventDefault();const next={...account,name:name.value.trim()};if(!next.name){note.textContent='Укажите имя.';return}save.disabled=true;
      try{if(file.files[0]){const f=file.files[0];if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>8*1024*1024)throw Error('Выберите PNG, JPEG или WebP до 8 МБ.');const bitmap=await createImageBitmap(f),canvas=document.createElement('canvas'),s=Math.min(bitmap.width,bitmap.height);canvas.width=canvas.height=192;canvas.getContext('2d').drawImage(bitmap,(bitmap.width-s)/2,(bitmap.height-s)/2,s,s,0,0,192,192);bitmap.close();next.avatar=canvas.toDataURL('image/jpeg',.86)}
        if(!write(ACCOUNT,next))throw Error('Не удалось сохранить профиль в браузере.');account=next;renderIdentity();d.close();
      }catch(err){note.textContent=err.message;save.disabled=false}
    });d.showModal();
  }
  function renderCars(){
    const host=$('#am-account-cars');host.replaceChildren();
    for(const c of cars){
      const b=button('','am-car-row'),glyph=node('span','am-car-glyph'),info=node('span','am-car-copy');
      glyph.append(icon('car'));info.append(node('b','',c.title),node('small','',c.detail));b.append(glyph,info,icon('chevron'));b.addEventListener('click',()=>editCar(c));host.append(b);
    }
    if(!cars.length)host.append(node('p','am-account-empty','Добавьте автомобиль, чтобы быстрее создавать заявки.'));
  }
  function editCar(car){
    const d=modal(car?'Редактировать автомобиль':'Добавить автомобиль'),form=node('form','am-account-form');
    const title=field(form,'Марка и модель','title',car?.title||'','Например, LADA Largus'),year=field(form,'Год выпуска','year',car?.year||'','2019'),engine=field(form,'Двигатель','engine',car?.engine||'','1.6 8V');
    title.required=true;year.inputMode='numeric';year.maxLength=4;
    const wrap=node('label','am-account-field','Коробка передач'),gear=node('select');['МКПП','АКПП','Робот','Вариатор'].forEach(v=>{const opt=node('option','',v);opt.value=v;gear.append(opt)});gear.value=car?.gear||'МКПП';wrap.append(gear);form.append(wrap);
    const note=message(form),save=button('Сохранить');save.type='submit';form.append(save);
    form.addEventListener('submit',e=>{e.preventDefault();if(!title.value.trim()){note.textContent='Укажите марку и модель.';return}if(year.value&&!/^(19|20)\d{2}$/.test(year.value)){note.textContent='Введите год из четырёх цифр.';return}
      const item={id:car?.id||'car-'+Date.now().toString(36),title:title.value.trim(),year:year.value.trim(),engine:engine.value.trim(),gear:gear.value};item.detail=[item.year,item.engine,item.gear].filter(Boolean).join(' · ');
      const next=car?cars.map(c=>c.id===car.id?item:c):[...cars,item];if(!write(GARAGE,next)){note.textContent='Не удалось сохранить автомобиль.';return}cars=next;renderCars();d.close()});
    d.append(form);d.showModal();
  }
  function editProfessional(){
    const d=modal('Данные исполнителя'),form=node('form','am-account-form'),p=account.professional?.[role]||{};
    const name=field(form,role==='sto'?'Название СТО':'Рабочее имя','name',p.name||'');
    const specialty=field(form,'Специализация','specialty',p.specialty||'','Например, подвеска и ТО');
    const address=field(form,'Район работы','address',p.address||'');
    name.required=true;const note=message(form),save=button('Сохранить');save.type='submit';form.append(save);
    form.addEventListener('submit',e=>{e.preventDefault();if(!name.value.trim())return;const next={...account,professional:{...account.professional,[role]:{name:name.value.trim(),specialty:specialty.value.trim(),address:address.value.trim()}}};if(!write(ACCOUNT,next)){note.textContent='Не удалось сохранить данные.';return}account=next;renderProfessional();d.close()});
    d.append(form);d.showModal();
  }
  function renderProfessional(){
    const section=$('#am-account-work');section.hidden=role==='client';if(role==='client')return;
    const p=account.professional?.[role];$('#am-work-title').textContent=p?.name||'Рабочий профиль · '+TYPES[role][0];
    const host=$('#am-work-links');host.replaceChildren();
    const links=[[role==='sto'?'sto-dashboard.html':'mechanic-dashboard.html','Рабочий кабинет','Заявки и управление работами','tool'],['orders.html','Новые заявки','Найти подходящий заказ','calendar'],['my-offers.html','Мои предложения','Сметы и условия ремонта','calendar'],[role==='sto'?'sto.html':'mechanic.html','Публичная карточка','Как вас видят клиенты','profile']];
    for(const [href,title,desc,kind] of links){const a=node('a','am-account-shortcut'),copy=node('span');a.href=href;copy.append(node('b','',title),node('small','',desc));a.append(icon(kind),copy,icon('chevron'));host.append(a)}
  }
  // A real, local QR payload (Version 6-L, byte mode and mask 0). Registration
  // authentication/one-use enforcement requires a server; this is a demo link.
  function qrMatrix(value){
    const bytes=new TextEncoder().encode(value);if(bytes.length>134)throw Error('Ссылка слишком длинная для QR.');
    const bits=[],add=(n,len)=>{for(let i=len-1;i>=0;i--)bits.push(n>>>i&1)};
    add(4,4);add(bytes.length,8);for(const n of bytes)add(n,8);add(0,Math.min(4,1088-bits.length));while(bits.length%8)bits.push(0);
    const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));
    for(let i=0;data.length<136;i++)data.push(i%2?17:236);
    const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((y>>>i)&1)*x}return z};
    const divisor=Array(18).fill(0);divisor[17]=1;let root=1;for(let i=0;i<18;i++){for(let j=0;j<18;j++){divisor[j]=mul(divisor[j],root);if(j+1<18)divisor[j]^=divisor[j+1]}root=mul(root,2)}
    const blocks=[data.slice(0,68),data.slice(68)],ecc=blocks.map(block=>{const r=Array(18).fill(0);for(const b of block){const factor=b^r.shift();r.push(0);for(let i=0;i<18;i++)r[i]^=mul(divisor[i],factor)}return r});
    const words=[];for(let i=0;i<68;i++)for(const b of blocks)words.push(b[i]);for(let i=0;i<18;i++)for(const b of ecc)words.push(b[i]);
    const n=41,m=Array.from({length:n},()=>Array(n).fill(false)),reserved=Array.from({length:n},()=>Array(n).fill(false));
    const set=(x,y,v)=>{if(x>=0&&x<n&&y>=0&&y<n){m[y][x]=!!v;reserved[y][x]=true}};
    for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
    for(const [cx,cy] of [[3,3],[n-4,3],[3,n-4]])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.max(Math.abs(x),Math.abs(y));set(cx+x,cy+y,d!==2&&d!==4)}
    for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)set(34+x,34+y,Math.max(Math.abs(x),Math.abs(y))!==1);
    let rem=8;for(let i=0;i<10;i++)rem=(rem<<1)^((rem>>>9)*0x537);const fmt=((8<<10)|rem)^0x5412,bit=i=>(fmt>>>i)&1;
    for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));for(let i=9;i<15;i++)set(14-i,8,bit(i));
    for(let i=0;i<8;i++)set(n-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,n-15+i,bit(i));set(8,n-8,1);
    let k=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<n;v++){const y=((right+1)&2)===0?n-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(reserved[y][x])continue;const b=k<words.length*8?(words[k>>>3]>>>(7-(k&7)))&1:0;m[y][x]=!!(b^((x+y)%2===0));k++}}}
    return m;
  }
  function qrSvg(value){
    const m=qrMatrix(value),svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS(svg.namespaceURI,'path');
    svg.setAttribute('viewBox','0 0 49 49');svg.setAttribute('shape-rendering','crispEdges');svg.setAttribute('role','img');svg.setAttribute('aria-label','QR-код приглашения');
    let d='';m.forEach((row,y)=>row.forEach((v,x)=>{if(v)d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}));path.setAttribute('d',d);path.setAttribute('fill','#000');svg.append(path);return svg;
  }
  let invite=read(INVITE,null),currentPayload='',currentSvg=null;const qrHost=$('#am-qr'),timer=$('#am-qr-timer'),progress=$('.am-qr-progress');let big=null;
  function newInvite(){
    const a=crypto.getRandomValues(new Uint8Array(8));invite={token:Array.from(a,x=>x.toString(16).padStart(2,'0')).join(''),expires:Date.now()+300000};write(INVITE,invite);
  }
  function updateInvite(){
    if(!invite||!/^\w{16}$/.test(invite.token)||!Number.isFinite(invite.expires)||invite.expires<=Date.now()||invite.expires>Date.now()+300000)newInvite();
    const payload=new URL('login.html',location.href);payload.searchParams.set('invite',invite.token+'.'+Math.floor(invite.expires/1000).toString(36));
    if(payload.href!==currentPayload){
      try{currentSvg=qrSvg(payload.href);qrHost.replaceChildren(currentSvg);currentPayload=payload.href;if(big?.isConnected)$('#am-qr-big',big)?.replaceChildren(currentSvg.cloneNode(true))}
      catch(err){qrHost.textContent='QR недоступен';currentSvg=null;$('#am-qr-expand').disabled=true}
    }
    const sec=Math.max(0,Math.ceil((invite.expires-Date.now())/1000));const time=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');timer.textContent=time;progress.setAttribute('aria-valuenow',String(sec));progress.firstElementChild.style.width=(sec/3)+'%';if(big?.isConnected)$('#am-qr-big-time',big).textContent=time;
  }
  function expandQr(){
    if(!currentSvg)return;big=modal('Пригласить друга');const box=node('div','am-qr am-qr-big');box.id='am-qr-big';box.append(currentSvg.cloneNode(true));const time=node('strong','am-qr-big-time',timer.textContent);time.id='am-qr-big-time';big.append(box,time,node('p','am-account-dialog-note','Демонстрационное приглашение. Код обновляется каждые пять минут.'));
    big.showModal();
  }
  renderIdentity();renderCars();renderProfessional();updateInvite();setInterval(updateInvite,250);
  $('#am-account-switch').addEventListener('click',chooseRole);$('#am-account-edit').addEventListener('click',editIdentity);$('#am-garage-add').addEventListener('click',()=>editCar());$('#am-professional-edit').addEventListener('click',editProfessional);$('#am-qr-expand').addEventListener('click',expandQr);
  const params=new URLSearchParams(location.search);
  if(params.get('edit')==='1'){history.replaceState(null,'','profile.html');editIdentity()}
  if(params.get('car')==='add'){history.replaceState(null,'','profile.html#garage');editCar()}
})();
