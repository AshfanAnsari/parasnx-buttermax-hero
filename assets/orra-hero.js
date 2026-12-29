(function(){
var slides=[
{img:'./images/orra-jadau.webp',eye:'Jadau Kundan',h:'The Jadau<br>Choker',sub:'Emerald drops on antique gold — 1 gram gold with a real gold presence, from Begum Bazar.'},
{img:'./images/orra-haram.webp',eye:'Temple Collection',h:'The Temple<br>Haram',sub:'Nakshi temple work, worn the South Indian way. Wholesale, retail and online.'},
{img:'./images/orra-bangles.webp',eye:'Kemp & Ruby',h:'Bridal<br>Bangles',sub:'Ruby kemp stones set in antique gold — made for the wedding morning.'},
{img:'./images/orra-vaddanam.webp',eye:'Bridal Edit',h:'The<br>Vaddanam',sub:'The waist belt that finishes the bridal silhouette, crafted in Hyderabad.'}
];
function build(){
var header=document.querySelector('#root header');
if(!header||document.getElementById('orra-hero'))return !!header;
var s=document.createElement('section');s.id='orra-hero';s.setAttribute('aria-label','Paras NX featured collections');
s.innerHTML=slides.map(function(x,i){
return '<div class="oh-slide'+(i===0?' on':'')+'"><img src="'+x.img+'" alt="Paras NX '+x.eye+'" '+(i?'loading="lazy"':'')+'><div class="oh-shade"></div>'+
'<div class="oh-copy"><p class="oh-eyebrow">'+x.eye+'</p><h1>'+x.h+'</h1><p class="oh-sub">'+x.sub+'</p>'+
'<div class="oh-ctas"><a class="oh-btn solid" href="#categories">Shop Collection</a>'+
'<a class="oh-btn ghost" href="https://wa.me/919515232063" target="_blank" rel="noopener">Order on WhatsApp</a></div></div></div>';
}).join('')+
'<button class="oh-arrow oh-prev" aria-label="Previous">&#8249;</button><button class="oh-arrow oh-next" aria-label="Next">&#8250;</button>'+
'<div class="oh-dots">'+slides.map(function(_,i){return '<button class="oh-dot'+(i===0?' on':'')+'" aria-label="Slide '+(i+1)+'"></button>'}).join('')+'</div>';
header.after(s);
var cur=0,timer=null,els=s.querySelectorAll('.oh-slide'),dots=s.querySelectorAll('.oh-dot');
function go(n){cur=(n+slides.length)%slides.length;els.forEach(function(e,i){e.classList.toggle('on',i===cur)});dots.forEach(function(e,i){e.classList.toggle('on',i===cur)})}
function play(){clearInterval(timer);timer=setInterval(function(){go(cur+1)},4200)}
s.querySelector('.oh-prev').onclick=function(){go(cur-1);play()};
s.querySelector('.oh-next').onclick=function(){go(cur+1);play()};
dots.forEach(function(d,i){d.onclick=function(){go(i);play()}});
s.addEventListener('mouseenter',function(){clearInterval(timer)});
s.addEventListener('mouseleave',play);
var tx=null;
s.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
s.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>42)go(cur+(dx<0?1:-1));tx=null;play()},{passive:true});
play();return true;
}
if(!build()){var mo=new MutationObserver(function(){if(build())mo.disconnect()});mo.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000)}
})();
