const icons={
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 heart:'<path d="M20.8 8.5c0 4.3-8.8 10.5-8.8 10.5S3.2 12.8 3.2 8.5a4.8 4.8 0 0 1 8.8-2.7 4.8 4.8 0 0 1 8.8 2.7Z"/>',
 sort:'<path d="M4 7h16M7 12h10M10 17h4"/>',
 code:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
 chart:'<path d="M4 20h16M7 16v-5m5 5V5m5 11V8"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
 people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/>',
 factory:'<path d="M3 20V9l6 4V9l6 4V4h4l2 16Z"/>',
 home:'<path d="m3 11 9-8 9 8M5 10v10h14V10m-10 10v-7h6v7"/>',
 check:'<path d="m5 12 5 5L19 7"/>',
 all:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'
};
const icon=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||'')+'</svg>';
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key,fallback){try{return JSON.parse(localStorage.getItem('jobmvp.'+key))??fallback}catch{return fallback}}
function save(key,value){localStorage.setItem('jobmvp.'+key,JSON.stringify(value))}
const seed=[
 [1,'Frontend-разработчик React','Atlas Digital','K','Алматы',700000,1000000,'3–6 лет','Гибрид','IT','Разработка интерфейсов на React и TypeScript. Работа с продуктовой командой и дизайн-системой.'],
 [2,'HR Business Partner','Metall Group','Q','Темиртау',550000,750000,'3–6 лет','В офисе','HR','Развитие кадровых процессов, поддержка руководителей и работа с командами.'],
 [3,'Финансовый аналитик','Orion Finance','H','Алматы',450000,650000,'1–3 года','В офисе','Финансы','Подготовка финансовых моделей и аналитической отчётности.'],
 [4,'Менеджер по продажам','Urban Build','BI','Астана',350000,600000,'1–3 года','В офисе','Продажи','Консультации клиентов и сопровождение сделок.'],
 [5,'Data Analyst','Nova Capital','FF','Астана',500000,800000,'1–3 года','Удалённо','IT','Анализ данных, построение дашбордов и работа с SQL.'],
 [6,'Инженер по производству','Terra Metals','KZ','Караганда',480000,700000,'3–6 лет','В офисе','Производство','Контроль производственных процессов и технической документации.'],
 [7,'Специалист по подбору персонала','City Market','M','Алматы',320000,450000,'1–3 года','Гибрид','HR','Подбор специалистов, интервью и взаимодействие с нанимающими менеджерами.'],
 [8,'Маркетолог','Vector Telecom','K','Алматы',400000,600000,'1–3 года','Гибрид','Маркетинг','Планирование маркетинговых кампаний и анализ результатов.'],
 [9,'Бухгалтер','Sky Air','A','Алматы',380000,550000,'3–6 лет','В офисе','Финансы','Ведение бухгалтерского учёта и подготовка отчётности.'],
 [10,'Junior QA Engineer','IT Academy','IT','Астана',250000,380000,'Без опыта','Удалённо','IT','Ручное тестирование веб-приложений и оформление дефектов.'],
 [11,'Логист','Transit Express','D','Атырау',350000,500000,'1–3 года','В офисе','Производство','Координация поставок и транспортной логистики.'],
 [12,'Руководитель отдела продаж','Retail Group','R','Шымкент',600000,900000,'Более 6 лет','В офисе','Продажи','Управление командой продаж и планирование показателей.']
].map(([id,title,company,initial,city,min,max,experience,format,category,description])=>({id,title,company,initial,city,min,max,experience,format,category,description}));
const colors=[['#e6efff','#3263bb'],['#ffe8e3','#bd4a39'],['#e1f4ed','#278165'],['#f1e8ff','#7950b2'],['#fff0d8','#a16a20']];
let posts=read('posts',[]), saved=new Set(read('saved',[])), applied=new Set(read('applied',[])), profile=read('profile',''), applications=read('applications',[]);
let category='',favorites=false,search='',city='';
const exp=['Без опыта','1–3 года','3–6 лет','Более 6 лет'], formats=['В офисе','Гибрид','Удалённо'];
const categories=[['','Все вакансии','all'],['IT','IT и разработка','code'],['HR','HR и подбор','people'],['Финансы','Финансы','chart'],['Продажи','Продажи','brief'],['Производство','Производство','factory'],['Удалённо','Удалённая работа','home']];
function checks(id,values,name){$(id).innerHTML=values.map(v=>'<label class="check"><input type="checkbox" name="'+name+'" value="'+esc(v)+'"> '+esc(v)+'</label>').join('')}
checks('experienceFilters',exp,'experience');checks('formatFilters',formats,'format');
function chips(){$('chips').innerHTML=categories.map(([key,label,i])=>'<button class="chip '+(category===key&&!favorites&&key?'active':'')+'" data-cat="'+esc(key)+'">'+icon(i)+esc(label)+'</button>').join('')}
const money=n=>Number(n).toLocaleString('ru-RU');
function pay(j){return j.min||j.max ? (j.min&&j.max?money(j.min)+' – '+money(j.max):j.min?'от '+money(j.min):'до '+money(j.max))+' ₸' : 'Зарплата не указана'}
function list(){return [...posts,...seed]}
function checked(name){return [...document.querySelectorAll('input[name="'+name+'"]:checked')].map(e=>e.value)}
function render(){
 chips();
 const experiences=checked('experience'),fs=checked('format'),min=Number($('salary').value)||0;
 let rows=list().filter(j=>{
  const hay=[j.title,j.company,j.category,j.description].join(' ').toLowerCase();
  return (!favorites||saved.has(j.id))&&(!search||search.toLowerCase().split(/\s+/).every(w=>hay.includes(w)))&&(!city||j.city===city)&&(!category||(category==='Удалённо'?j.format==='Удалённо':j.category===category))&&(!experiences.length||experiences.includes(j.experience))&&(!fs.length||fs.includes(j.format))&&(!min||(j.min||j.max)>=min)&&(!$('salaryOnly').checked||j.min||j.max);
 });
 if($('sort').value==='salary')rows.sort((a,b)=>(b.max||b.min)-(a.max||a.min));
 $('resultsTitle').textContent=favorites?'Избранные вакансии':search?'Результаты поиска':'Подходящие вакансии';
 $('count').textContent='Найдено вакансий: '+rows.length;
 $('cards').innerHTML=rows.length?rows.map(j=>{
 const c=colors[(j.id-1)%colors.length]||colors[0];
 return '<article class="card"><div class="card-top"><div class="company-icon" style="background:'+c[0]+';color:'+c[1]+'">'+esc(j.initial)+'</div><button class="heart '+(saved.has(j.id)?'saved':'')+'" data-save="'+j.id+'" aria-label="В избранное" aria-pressed="'+saved.has(j.id)+'">'+icon('heart')+'</button></div><button class="card-title" data-open="'+j.id+'">'+esc(j.title)+'</button><div class="pay">'+pay(j)+'</div><div class="company">'+esc(j.company)+' <span class="verified" title="Компания">'+icon('check')+'</span></div><div class="meta"><span class="tag">'+esc(j.experience)+'</span><span class="tag">'+esc(j.format)+'</span></div><div class="card-bottom"><span class="location">'+icon('pin')+esc(j.city)+'</span><span class="date">'+(j.created?'Сегодня':'Недавно')+'</span></div></article>'
 }).join(''):'<div class="empty"><strong>Вакансий не найдено</strong><p>Попробуйте изменить запрос или сбросить фильтры.</p><button class="secondary" data-reset>Сбросить условия</button></div>';
}
function reset(){category='';favorites=false;search='';city='';$('query').value='';$('city').value='';$('salary').value='';$('salaryOnly').checked=false;document.querySelectorAll('.filters input[type=checkbox]').forEach(e=>e.checked=false);$('sort').value='new';render()}
function scrollResults(){$('resultsTitle').scrollIntoView({behavior:'smooth',block:'start'})}
$('searchForm').addEventListener('submit',e=>{e.preventDefault();search=$('query').value.trim();city=$('city').value;category='';favorites=false;render();scrollResults()});
$('city').addEventListener('change',()=>{city=$('city').value;favorites=false;render()});
$('chips').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;category=b.dataset.cat;favorites=false;search='';$('query').value='';render();scrollResults()});
$('salary').addEventListener('input',render);$('salaryOnly').addEventListener('change',render);$('sort').addEventListener('change',render);
document.querySelectorAll('input[name=experience],input[name=format]').forEach(e=>e.addEventListener('change',render));
$('resetFilters').onclick=reset;$('jobsNav').onclick=()=>{reset();window.scrollTo({top:0,behavior:'smooth'})};
$('favoritesNav').innerHTML=icon('heart');$('favoritesNav').onclick=()=>{reset();favorites=true;render();scrollResults()};
let toastTimer;
function toast(t){$('toast').textContent=t;$('toast').style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').style.display='none',2600)}
function modal(html){$('modalContent').innerHTML=html;if(!$('modal').open)$('modal').showModal()}
$('closeModal').onclick=()=>$('modal').close();
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))$('modal').close()});
function detail(id){const j=list().find(x=>x.id===id);if(!j)return;
 modal('<h2>'+esc(j.title)+'</h2><div class="pay">'+pay(j)+'</div><div class="company">'+esc(j.company)+'</div><div class="meta"><span class="tag">'+esc(j.city)+'</span><span class="tag">'+esc(j.experience)+'</span><span class="tag">'+esc(j.format)+'</span></div><p>'+esc(j.description)+'</p><div class="modal-actions"><button class="primary" data-apply="'+id+'" '+(applied.has(id)?'disabled':'')+'>'+(applied.has(id)?'Вы откликнулись':'Откликнуться')+'</button><button class="secondary" data-save="'+id+'">'+(saved.has(id)?'В избранном':'В избранное')+'</button></div>');
}
function toggleSave(id){if(saved.has(id)){saved.delete(id);toast('Удалено из избранного')}else{saved.add(id);toast('Добавлено в избранное')}save('saved',[...saved]);render()}
document.addEventListener('click',e=>{
 const s=e.target.closest('[data-save]');if(s){const id=Number(s.dataset.save);toggleSave(id);if($('modal').open)detail(id);return}
 const o=e.target.closest('[data-open]');if(o){detail(Number(o.dataset.open));return}
 const a=e.target.closest('[data-apply]');if(a){const id=Number(a.dataset.apply);modal('<h2>Отклик на вакансию</h2><form id="applyForm"><input name="name" placeholder="Ваше имя" required value="'+esc(profile)+'"><textarea name="message" placeholder="Сопроводительное письмо" rows="4"></textarea><button class="primary">Отправить отклик</button></form>');$('applyForm').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target);applications.push({id,name:f.get('name').trim(),message:f.get('message'),date:new Date().toISOString()});save('applications',applications);applied.add(id);save('applied',[...applied]);$('modal').close();toast('Отклик сохранён локально')};return}
 if(e.target.closest('[data-reset]'))reset();
});
function applicationList(own=false){
 const rows=applications.filter(a=>!own||posts.some(j=>j.id===a.id));
 return rows.length?rows.map(a=>'<div class="application-row"><strong>'+esc(list().find(j=>j.id===a.id)?.title||'Вакансия')+'</strong><p>'+esc(a.name)+' · '+esc(new Date(a.date).toLocaleDateString('ru-RU'))+'</p>'+(a.message?'<p>'+esc(a.message)+'</p>':'')+'</div>').join(''):'<p>Пока нет откликов.</p>';
}
function login(){modal('<h2>Вход в профиль</h2><p>Демонстрационный профиль хранится на этом устройстве.</p><form id="loginForm"><input name="name" placeholder="Ваше имя" required value="'+esc(profile)+'"><button class="primary">Продолжить</button></form>');$('loginForm').onsubmit=e=>{e.preventDefault();profile=new FormData(e.target).get('name').trim();save('profile',profile);$('loginBtn').textContent=profile||'Войти';$('modal').close();toast('Профиль сохранён')}}
$('loginBtn').onclick=()=>{if(!profile){login();return}modal('<h2>Мой профиль</h2><p>'+esc(profile)+'</p><h3>Мои отклики</h3>'+applicationList()+'<button class="secondary" id="editProfile">Изменить имя</button>');$('editProfile').onclick=login};if(profile)$('loginBtn').textContent=profile;
function publish(){modal('<h2>Разместить вакансию</h2><p>Вакансия появится в локальном каталоге.</p><form id="publishForm"><input name="title" placeholder="Название должности" required><input name="company" placeholder="Компания" required><select name="city">'+['Алматы','Астана','Караганда','Темиртау','Атырау','Шымкент'].map(v=>'<option>'+v+'</option>').join('')+'</select><input name="salary" type="number" min="0" placeholder="Зарплата от, ₸"><select name="experience">'+exp.map(v=>'<option>'+v+'</option>').join('')+'</select><select name="format">'+formats.map(v=>'<option>'+v+'</option>').join('')+'</select><select name="category" aria-label="Категория">'+categories.filter(([key])=>key&&key!=='Удалённо').map(([key,label])=>'<option value="'+esc(key)+'">'+esc(label)+'</option>').join('')+'</select><textarea name="description" placeholder="Описание вакансии" required rows="3"></textarea><button class="primary">Опубликовать</button></form>');
 $('publishForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),id=Math.max(...list().map(j=>j.id))+1;posts.unshift({id,title:f.get('title').trim(),company:f.get('company').trim(),initial:f.get('company').trim().slice(0,2).toUpperCase(),city:f.get('city'),min:Number(f.get('salary')),max:0,experience:f.get('experience'),format:f.get('format'),category:f.get('category'),description:f.get('description'),created:true});save('posts',posts);$('modal').close();reset();toast('Вакансия опубликована');scrollResults()};
}
$('publishBtn').onclick=publish;$('employerNav').onclick=()=>{modal('<h2>Кабинет работодателя</h2><p>Локальные вакансии и отклики.</p><button class="primary" id="newPost">Разместить вакансию</button><h3>Мои вакансии</h3>'+(posts.length?posts.map(j=>'<div class="application-row"><button class="card-title" data-open="'+j.id+'">'+esc(j.title)+'</button></div>').join(''):'<p>Пока нет вакансий.</p>')+'<h3>Отклики на мои вакансии</h3>'+applicationList(true));$('newPost').onclick=publish};
render();

$('filterToggle').onclick=()=>{const open=document.querySelector('.filters').classList.toggle('expanded');$('filterToggle').setAttribute('aria-expanded',String(open))};
