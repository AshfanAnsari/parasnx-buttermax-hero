(function(){
/* Paras V1 Orra fix 2026-12-29: separate mobile/laptop hero pictures, words over
   the picture, zero clickable hero elements (auto-advance only), Orra category
   rail built from the existing category buttons (clicks proxy to the originals). */
var slides=[
{name:'jadau',eye:'Jadau Kundan',h:'The Jadau<br>Choker',sub:'Emerald drops on antique gold — 1 gram gold with a real gold presence, from Begum Bazar.'},
{name:'haram',eye:'Temple Collection',h:'The Temple<br>Haram',sub:'Nakshi temple work, worn the South Indian way. Wholesale, retail and online.'},
{name:'bangles',eye:'Kemp & Ruby',h:'Bridal<br>Bangles',sub:'Ruby kemp stones set in antique gold — made for the wedding morning.'},
{name:'vaddanam',eye:'Bridal Edit',h:'The<br>Vaddanam',sub:'The waist belt that finishes the bridal silhouette, crafted in Hyderabad.'}
];
function buildHero(header){
if(document.getElementById('orra-hero'))return;
var s=document.createElement('section');s.id='orra-hero';s.setAttribute('aria-label','Paras NX featured collections');
s.innerHTML=slides.map(function(x,i){
return '<div class="oh-slide'+(i===0?' on':'')+'" aria-hidden="'+(i!==0)+'">'+
'<picture><source media="(max-width:640px)" srcset="./images/hero-mobile-'+x.name+'.webp">'+
'<img src="./images/hero-laptop-'+x.name+'.webp" alt="Paras NX '+x.eye+'" '+(i?'loading="lazy"':'fetchpriority="high"')+'></picture>'+
'<div class="oh-shade"></div>'+
'<div class="oh-copy"><p class="oh-eyebrow">'+x.eye+'</p>'+(i===0?'<h1>':'<p class="oh-title">')+x.h+(i===0?'</h1>':'</p>')+
'<p class="oh-sub">'+x.sub+'</p></div></div>';
}).join('');
header.after(s);
var cur=0,timer=null,els=s.querySelectorAll('.oh-slide');
function go(n){cur=(n+slides.length)%slides.length;els.forEach(function(e,i){e.classList.toggle('on',i===cur);e.setAttribute('aria-hidden',i!==cur)})}
function play(){clearInterval(timer);timer=setInterval(function(){go(cur+1)},4200)}
s.addEventListener('mouseenter',function(){clearInterval(timer)});
s.addEventListener('mouseleave',play);
play();
}
function buildRail(){
var cats=document.getElementById('categories');
if(!cats||document.querySelector('.pnx-catrail-sec'))return !!cats;
var btns=[].slice.call(cats.querySelectorAll('button'));
if(btns.length<2)return false;
var rail=document.createElement('section');rail.className='pnx-catrail-sec';rail.setAttribute('aria-label','Shop by categories');
var head=cats.querySelector('h2'),sub=cats.querySelector('p');
rail.innerHTML='<h2>'+(head?head.textContent:'Shop By Categories')+'</h2>'+
(sub?'<p class="pnx-rail-sub">'+sub.textContent+'</p>':'')+
'<div class="pnx-rail">'+btns.map(function(b,i){
var img=b.querySelector('img'),h=b.querySelector('h3');
var label=h?h.textContent:(img?img.alt:'');
return '<button type="button" class="pnx-cat" data-i="'+i+'"><span class="pnx-cat-img"><img src="'+(img?img.getAttribute('src'):'')+'" alt="'+label+'" loading="lazy"></span><span class="pnx-cat-label">'+label+'</span></button>';
}).join('')+'</div>';
cats.parentNode.insertBefore(rail,cats);
cats.removeAttribute('id');cats.classList.add('pnx-cats-hidden');
rail.id='categories'; /* nav anchor lands on the rail */
rail.querySelectorAll('.pnx-cat').forEach(function(el){
el.addEventListener('click',function(){btns[+el.getAttribute('data-i')].click()});
});
return true;
}
function tagCollections(){
document.querySelectorAll('#root section').forEach(function(sec){
if(!sec.id&&/Nakshi Bangles/.test(sec.textContent)&&/Wholesale Desk/.test(sec.textContent))sec.classList.add('pnx-collections');
});
}
function build(){
var header=document.querySelector('#root header');
if(!header)return false;
buildHero(header);buildRail();tagCollections();
return true;
}
if(!build()){var mo=new MutationObserver(function(){if(build())mo.disconnect()});mo.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000)}
})();
