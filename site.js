(function(){var d=document,$=function(i){return d.getElementById(i)},A=function(s,r){return[].slice.call((r||d).querySelectorAll(s))},R=matchMedia('(prefers-reduced-motion:reduce)').matches,TF=window.TF||{};
function nm(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')}
function tg(t){var u='https://t.me/Sovgalar_ilyos?text='+encodeURIComponent(t),w=open(u,'_blank','noopener')}
/* корзина живёт в браузере покупателя */
var C={};try{C=JSON.parse(localStorage.getItem('turfa')||'{}')}catch(e){}
for(var k in C)if(!TF[k])delete C[k];
function save(){try{localStorage.setItem('turfa',JSON.stringify(C))}catch(e){}var n=0;for(var k in C)n+=C[k];A('[data-n]').forEach(function(b){b.hidden=!n;b.textContent=n;b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')});A('[data-add]').forEach(mark);kz()}
function mark(b){var i=C[b.dataset.add];b.classList.toggle('in',!!i);if(b.classList.contains('ad'))b.textContent=i?'В корзине: '+i:'В корзину';else if(b.classList.contains('btn'))b.textContent=i?'В корзине: '+i+'. Ещё одну':'Положить в корзину'}
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-add]');if(b){C[b.dataset.add]=(C[b.dataset.add]||0)+1;save()}});
function kz(){var z=$('kz');if(!z)return;var ks=Object.keys(C),t=0;if(!ks.length){z.innerHTML='<p>Пока пусто. Начните с <a href="podbor.html">подбора по бюджету</a> или сразу с <a href="katalog.html">каталога</a>.</p>';return}var h='';ks.forEach(function(k){var p=TF[k];t+=p[1]*C[k];h+='<div class="kl"><img src="img/'+p[3]+'.jpg" alt=""><a href="'+p[5]+'">'+p[0]+(k[0]==='b'?'<br><small>'+p[4]+'</small>':'')+'</a><div><button type="button" data-k="'+k+'" data-q="-1" aria-label="Меньше">−</button><output>'+C[k]+'</output><button type="button" data-k="'+k+'" data-q="1" aria-label="Больше">+</button></div><b>'+nm(p[1]*C[k])+' сум</b></div>'});
h+='<p class="tot">Итого '+nm(t)+' сум</p><div class="f2"><label>Имя<input id="kn" autocomplete="name"></label><label>Город и район доставки<input id="ka"></label></div><button type="button" class="btn" id="ks">Отправить заказ в Telegram</button><p class="nt">Откроется чат с Ильёсом, текст заказа уже будет внутри. Доставку посчитают отдельно.</p>';z.innerHTML=h;
$('ks').onclick=function(){tg('Здравствуйте! Заказ с сайта:\n'+ks.map(function(k){var p=TF[k];return'- '+p[0]+(k[0]==='b'?' ('+p[4]+')':'')+', '+C[k]+' шт., '+nm(p[1]*C[k])+' сум'}).join('\n')+'\nИтого: '+nm(t)+' сум'+($('kn').value?'\nИмя: '+$('kn').value:'')+($('ka').value?'\nКуда: '+$('ka').value:''))}}
if($('kz'))$('kz').addEventListener('click',function(e){var b=e.target.closest('[data-q]');if(!b)return;C[b.dataset.k]+=+b.dataset.q;if(C[b.dataset.k]<1)delete C[b.dataset.k];save()});
save();
/* меню */
var mb=d.querySelector('.mb');mb.onclick=function(){var o=d.body.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Закрыть':'Меню'};
/* появление */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});A('[data-r]').forEach(function(x){io.observe(x)});
/* подарок */
var g=$('gift');if(g){var tl=d.querySelector('.tl'),un=$('un'),pr=function(){return Math.min(1,Math.max(0,-g.getBoundingClientRect().top/Math.max(1,g.offsetHeight-innerHeight)))},G=window.Gift&&Gift($('cv'),pr,$('lb'));
if(G){var fb=d.querySelector('.fb');if(fb)fb.remove()}else{g.style.height='100vh';A('#lb a').forEach(function(a,i){a.style.cssText='opacity:1;left:'+(6+i%4*24)+'%;top:'+(i<4?74:84)+'%'})}
var sc=function(){var p=pr(),o=Math.max(0,1-p*7);tl.style.opacity=o;tl.firstChild.style.transform='translateY('+-p*160+'px)';if(G){un.textContent=p>.5?'Перейти к подбору':'Открыть коробку';un.parentNode.classList.toggle('end',p>.5)}d.body.classList.toggle('past',g.getBoundingClientRect().bottom<80)};if(!R)addEventListener('scroll',sc,{passive:true});sc();
un.onclick=function(){var e=g.offsetTop+g.offsetHeight-innerHeight,a=scrollY,p=pr();if(p>.5||R||!G){d.querySelector('.bud').scrollIntoView();return}var t0=performance.now(),stop=false;['wheel','touchstart','keydown'].forEach(function(n){addEventListener(n,function(){stop=true},{once:true,passive:true})});d.documentElement.style.scrollBehavior='auto';(function f(n){var u=Math.min(1,(n-t0)/2400);u=Math.max(0,u);scrollTo(0,a+(e-a)*u);if(u<1&&!stop)requestAnimationFrame(f);else d.documentElement.style.scrollBehavior=''})(t0)}}
/* подбор по бюджету */
var bd=$('bd');if(bd){var who=d.querySelector('.who [aria-pressed=true]').dataset.w.split(' '),res=$('res'),N=+res.dataset.n,last=null;
var preset=null;var val=function(){if(preset!==null)return preset;var v=5000*Math.pow(240,bd.value/100),s=v<20000?1000:v<100000?5000:v<400000?10000:50000;return Math.round(v/s)*s},show=function(){var v=val();$('bo').textContent=nm(v);var L=Object.keys(TF).map(function(k){return[k].concat(TF[k])}).filter(function(p){return who.indexOf(p[3])>-1&&p[2]<=v}).sort(function(a,b){return b[2]-a[2]}),out=[],cnt={};L.forEach(function(p){cnt[p[3]]=cnt[p[3]]||0;if(out.length<N&&cnt[p[3]]<Math.ceil(N/who.length)+(N>6?0:0)){out.push(p);cnt[p[3]]++}});L.forEach(function(p){if(out.length<N&&out.indexOf(p)<0)out.push(p)});var key=out.map(function(p){return p[0]}).join();if(key===last)return;last=key;res.innerHTML=out.map(function(p,i){return'<a style="--i:'+i+'" href="'+p[6]+'"><img src="img/'+p[4]+'.jpg" alt=""><b>'+p[1]+'</b><span>'+nm(p[2])+' сум</span></a>'}).join('')||'<p>В этом бюджете подходящих подарков пока нет. Измените сумму или посмотрите <a href="upakovka.html">упаковку</a>.</p>'};
var options=d.createElement('div');
options.className='budget-options';options.setAttribute('role','group');options.setAttribute('aria-label','Быстрый выбор бюджета');
bd.after(options);
var picks=[50000,100000,200000,500000];
var presetButtons=picks.map(function(price){
 var btn=d.createElement('button');btn.type='button';btn.textContent=nm(price)+' сум';
 btn.onclick=function(){preset=price;bd.value=Math.round(100*Math.log(price/5000)/Math.log(240));paint()};options.appendChild(btn);return btn
});
var giftLink=d.createElement('a');
giftLink.className='check-gift';giftLink.textContent='Спросить о наличии в Telegram';
res.after(giftLink);
function paint(){
 show();
 var cost=val(),person=d.querySelector('.who [aria-pressed=true]').textContent;
 bd.setAttribute('aria-valuetext',nm(cost)+' сум');
 presetButtons.forEach(function(b,i){b.setAttribute('aria-pressed',String(picks[i]===cost))});
 var more=d.querySelector('.bud .mr a');
 var ix=A('.who button').findIndex(function(b){return b.getAttribute('aria-pressed')==='true'});
 if(more)more.href='podbor.html?for='+ix+'&budget='+cost;
 var need=person==='На новоселье'?'на новоселье':person.toLowerCase();
 giftLink.href='https://t.me/Sovgalar_ilyos?text='+encodeURIComponent('Здравствуйте! Ищу подарок '+need+' до '+nm(cost)+' сум. Какие варианты есть в наличии?')
}
bd.oninput=function(){preset=null;paint()};A('.who button').forEach(function(b){b.onclick=function(){A('.who button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});who=b.dataset.w.split(' ');paint()}});
var params=new URLSearchParams(location.search),amount=Number(params.get('budget')),whoIndex=Number(params.get('for'));
if(amount>=5000&&amount<=1200000&&Number.isInteger(amount)){preset=amount;bd.value=Math.round(100*Math.log(amount/5000)/Math.log(240))}
var pick=A('.who button')[whoIndex];if(pick)pick.click();else paint()}
/* сортировка, свет, фото */
var st=$('srt');if(st){var gr=$('gr'),o0=A('.cd',gr);st.onchange=function(){var v=+st.value,l=o0.slice();if(v)l.sort(function(a,b){return v*(a.dataset.p-b.dataset.p)});l.forEach(function(x){x.classList.add('v');x.classList.toggle('big',gr.classList.contains('lay-b')&&x===l[0]);gr.appendChild(x)})}}
var sw=$('sw');if(sw)sw.onclick=function(){var o=d.body.classList.toggle('dark');sw.setAttribute('aria-pressed',o);sw.lastChild.textContent=o?'Включить свет':'Погасить свет'};
A('.th button').forEach(function(b){b.onclick=function(){$('pic').src='img/'+b.dataset.im+'.jpg';$('pic').removeAttribute('width');$('pic').removeAttribute('height');A('.th button').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});
/* часы: время Коканда */
var w=$('wall');if(w)(function f(){var n=new Date(Date.now()+18e6),s=n.getUTCSeconds(),m=n.getUTCMinutes()+s/60,h=n.getUTCHours()%12+m/60;A('.h',w).forEach(function(x){x.style.transform='rotate('+h*30+'deg)'});A('.m',w).forEach(function(x){x.style.transform='rotate('+m*6+'deg)'});A('.s',w).forEach(function(x){x.style.transform='rotate('+s*6+'deg)'});setTimeout(f,1000)})();
/* поиск */
var q=$('q');if(q){var F=$('found'),im=$('ixp');q.oninput=function(){var v=q.value.trim().toLowerCase().replace(/ё/g,'е');F.innerHTML=v.length<2?'':Object.keys(TF).filter(function(k){var p=TF[k];return(p[0]+' '+k+' '+p[4]+' '+(TFC[p[2]]||'пакеты')).toLowerCase().replace(/ё/g,'е').indexOf(v)>-1}).slice(0,18).map(function(k){var p=TF[k];return'<a href="'+p[5]+'"><img src="img/'+p[3]+'.jpg" alt=""><b>'+p[0]+'</b>'+nm(p[1])+' сум</a>'}).join('')||'<p>Такого в показанных товарах нет. Спросите в Telegram.</p>'};
A('#ix a').forEach(function(a){var s=function(){im.src='img/'+a.dataset.im+'.jpg';im.style.transform='translateY('+(a.offsetTop-90)+'px)';im.classList.add('on')};a.onmouseenter=s;a.onfocus=s});$('ix').onmouseleave=function(){im.classList.remove('on')}}
/* пакет по размеру */
var ft=$('fit');if(ft){var S=$('st'),bx=S.querySelector('.bg3'),gf=S.querySelector('.gf'),sz=function(a){return a.slice().sort(function(x,y){return x-y})},all=[];A('#bags [data-d]').forEach(function(b){all.push([b,b.dataset.d.split(',').map(Number)])});
var fit=function(){var G=[+ft.h.value,+ft.w.value,+ft.d.value],s=sz(G);A('label',ft).forEach(function(l,i){l.querySelector('output').textContent=G[i]+' см'});var best=null,n=0;all.forEach(function(x){var t=sz(x[1]),ok=s[0]<t[0]&&s[1]<t[1]&&s[2]<t[2];x[0].classList.toggle('off',!ok);if(ok){n++;var v=t[0]*t[1]*t[2];if(!best||v<best.v)best={v:v,d:x[1]}}});A('#bags figure').forEach(function(f){var b=A('[data-d]',f);f.classList.toggle('off',b.length>0&&b.every(function(x){return x.classList.contains('off')}))});
var D=best?best.d:[44,31,12],wd=Math.max(D[0],D[1]),o=sz([D[1],D[2]]);[['h',D[0]],['w',D[1]],['d',D[2]]].forEach(function(a){bx.style.setProperty('--'+a[0],a[1])});var q=best?(function(){var r=[0,1,2].sort(function(a,b){return D[a]-D[b]}),g=[];r.forEach(function(ix,i){g[ix]=s[i]});return g})():G;gf.style.setProperty('--h',q[0]);gf.style.setProperty('--w',q[1]);gf.style.setProperty('--d',q[2]);S.classList.toggle('no',!best);bx.style.transform='rotateX(-14deg) rotateY('+(-32+G[1]*.5)+'deg)';
$('ans').textContent=best?'Войдёт. Самый маленький пакет: '+best.d.join(' × ')+' см. Всего подходит вариантов: '+n+'.':'Такой большой пакет в канале не показывали. Спросите продавца или возьмите коробку.'};ft.oninput=fit;fit()}
/* карта */
var sm=$('sm');if(sm){var cc=function(){var v=+sm.value.replace(/\D/g,'')||0;$('sv').textContent=nm(Math.round(v*.05))+' сум'};sm.oninput=cc;sm.onblur=function(){sm.value=nm(sm.value.replace(/\D/g,''))};cc()}
})();
