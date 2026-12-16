document.addEventListener("DOMContentLoaded",()=>{
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.textContent="☰"}))}
// Featured news carousel: rotates every five seconds, with manual controls.
const slides=[...document.querySelectorAll(".hero-slide")];
const dots=[...document.querySelectorAll("[data-go-slide]")];
const progress=document.getElementById("slider-progress");
const slider=document.querySelector(".hero-slider");
let currentSlide=0, slideTimer=null, progressTimer=null, progressStart=0;
const slideDuration=5000;
function showSlide(index){
  if(!slides.length)return;
  currentSlide=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle("active",i===currentSlide));
  dots.forEach((dot,i)=>dot.classList.toggle("active",i===currentSlide));
  if(progress)progress.style.width="0%";
  progressStart=Date.now();
}
function stopCarousel(){clearInterval(slideTimer);clearInterval(progressTimer)}
function startCarousel(){
  stopCarousel();
  if(slides.length<2)return;
  progressStart=Date.now();
  progressTimer=setInterval(()=>{if(progress)progress.style.width=Math.min(100,((Date.now()-progressStart)/slideDuration)*100)+"%"},50);
  slideTimer=setInterval(()=>showSlide(currentSlide+1),slideDuration);
}
if(slides.length){
  document.getElementById("slide-prev")?.addEventListener("click",()=>{showSlide(currentSlide-1);startCarousel()});
  document.getElementById("slide-next")?.addEventListener("click",()=>{showSlide(currentSlide+1);startCarousel()});
  dots.forEach(dot=>dot.addEventListener("click",()=>{showSlide(Number(dot.dataset.goSlide));startCarousel()}));
  slider?.addEventListener("mouseenter",stopCarousel);
  slider?.addEventListener("mouseleave",startCarousel);
  slider?.addEventListener("focusin",stopCarousel);
  slider?.addEventListener("focusout",startCarousel);
  showSlide(0);startCarousel();
}
const stories={
lead:{title:"د افغانستان او نړۍ تازه خبرونه، راپورونه او شننې",category:"ځانګړی راپور",image:"https://static.dw.com/image/63943716_605.jpg",text:"دا د مخکیني ځانګړي خبر نمونه‌ییز متن دی. دلته د خبر بشپړ متن، د پېښې ځای، نېټه، د راپور سرچینې او د خبریال نوم ولیکئ. د خپرېدو مخکې ټول معلومات له باوري سرچینو تایید کړئ."},
kabul:{title:"د کابل ښار؛ د ژوند او بدلونونو انځور",category:"افغانستان · کابل",image:"https://static.dw.com/image/63943716_605.jpg",text:"کابل د افغانستان پلازمېنه او د هېواد مهم سیاسي، اقتصادي او کلتوري مرکز دی. دا د مقالې نمونه ده؛ د حقیقي راپور جزئیات، د خلکو نظرونه، نېټه او سرچینې باید ورزیاتې شي."},
bamyan:{title:"بند امیر؛ د افغانستان طبیعي ښکلا",category:"افغانستان · بامیان",image:"https://c2.staticflickr.com/8/7353/11177318405_04c2bdcc9e_b.jpg",text:"بند امیر د بامیان له مشهورو طبیعي سیمو څخه دی. دا نمونه‌ییز متن دی؛ د حقیقي خبر لپاره کره معلومات، د سیمې د خلکو خبرې او سرچینې ورزیاتې کړئ."},
mazar:{title:"د مزار شریف تاریخي او کلتوري ښکلا",category:"افغانستان · بلخ",image:"https://d36tnp772eyphs.cloudfront.net/blogs/1/2019/01/Blue-Mosque-in-Afghanistan.jpg",text:"مزار شریف د بلخ ولایت مرکز او تاریخي ښار دی. دا نمونه‌ییز متن دی؛ د اصلي راپور لپاره تازه او تایید شوي معلومات ورزیات کړئ."},
nangarhar:{title:"ننګرهار؛ د سیندونو او شنو سیمو ښکلا",category:"افغانستان · ننګرهار",image:"https://gdb.voanews.com/efabb082-2e2b-471f-aa60-8f928b370087_w1080_r0_s.jpg",text:"ننګرهار د افغانستان په ختیځ کې پروت ولایت دی. دا د راپور نمونه ده؛ د اصلي خبر جزئیات او سرچینې باید ورزیاتې شي."},
herat:{title:"هرات؛ د هنر او معمارۍ تاریخي ښار",category:"افغانستان · هرات",image:"https://www.viaggitribali.it/sites/default/files/images/2024/07/viaggio-afghanistan-viaggitribali-moschea-blu.jpg",text:"هرات د افغانستان له تاریخي او فرهنګي ښارونو څخه دی. دا نمونه‌ییز متن دی؛ د خپرېدو لپاره یې د کره سرچینو له مخې بشپړ کړئ."},
kandahar:{title:"کندهار؛ د سوېل تاریخي او فرهنګي مرکز",category:"افغانستان · کندهار",image:"https://tourweek.ru/file/image?path=uploads%2Fgallery_media%2FwLjMMe7slUlGIE_9Mjv_Hv247g5lhiQV.jpg&s=1604154903d793ad4fd6b9b0d33381a7",text:"کندهار د افغانستان په سوېل کې مهم تاریخي او فرهنګي ښار دی. دا نمونه‌ییز متن دی؛ د حقیقي راپور لپاره سرچینې او تازه معلومات ورزیات کړئ."}
};
const modal=document.getElementById("article-modal");
document.querySelectorAll("[data-article]").forEach(btn=>btn.addEventListener("click",()=>{const s=stories[btn.dataset.article];if(!s)return;document.getElementById("modal-title").textContent=s.title;document.getElementById("modal-category").textContent=s.category;document.getElementById("modal-text").textContent=s.text;document.getElementById("modal-image").src=s.image;document.getElementById("modal-image").alt=s.title;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
function close(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelectorAll("[data-close]").forEach(x=>x.addEventListener("click",close));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))close()});
const audio=document.getElementById("radio-audio"),play=document.getElementById("play-button"),status=document.getElementById("radio-status");
const floatingPlay=document.getElementById("floating-play");
function syncRadioButtons(playing){if(play)play.textContent=playing?"Ⅱ":"▶";if(floatingPlay)floatingPlay.textContent=playing?"Ⅱ":"▶";}
floatingPlay?.addEventListener("click",async()=>{if(audio.paused){try{await audio.play();syncRadioButtons(true);if(status)status.textContent="راډیو ژوندۍ ده — ښه اورېدنه!"}catch{if(status)status.textContent="راډیو ونه چلېده؛ انټرنېټ وګورئ"}}else{audio.pause();syncRadioButtons(false);if(status)status.textContent="راډیو بنده ده."}});
audio.addEventListener("play",()=>syncRadioButtons(true));
audio.addEventListener("pause",()=>syncRadioButtons(false));

play.addEventListener("click",async()=>{if(audio.paused){status.textContent="راډیو نښلول کېږي...";try{await audio.play();syncRadioButtons(true);status.textContent="راډیو ژوندۍ ده — ښه اورېدنه!"}catch{status.textContent="راډیو ونه چلېده؛ انټرنېټ وګورئ"}}else{audio.pause();syncRadioButtons(false);status.textContent="راډیو بنده ده."}});
audio.addEventListener("error",()=>{status.textContent="د راډیو په اتصال کې ستونزه ده";play.textContent="▶"});
document.getElementById("year").textContent=new Date().getFullYear();
});
