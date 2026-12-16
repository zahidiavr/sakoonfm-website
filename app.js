const audio=document.querySelector("#radio-audio");
const play=document.querySelector("#play-button");
const statusText=document.querySelector("#radio-status");
play.addEventListener("click",async()=>{
  if(audio.paused){
    statusText.textContent="نښلول کېږي...";
    try{await audio.play();play.textContent="Ⅱ";statusText.textContent="ژوندۍ خپرونه روانه ده";}
    catch(error){statusText.textContent="اوس مهال د راډیو غږ نه چلېږي؛ لږ وروسته هڅه وکړئ.";}
  }else{audio.pause();play.textContent="▶";statusText.textContent="راډیو درول شوې ده";}
});
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menuButton.addEventListener("click",()=>{
  const opened=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(opened));
});
document.querySelector("#year").textContent=new Date().getFullYear();

// ژبنی انتخاب: د بشپړې درې ژبنۍ ژباړې متنونه به د محتوا د چمتو کېدو پر مهال ورزیات شي.
document.querySelectorAll("[data-lang]").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll("[data-lang]").forEach(item=>item.classList.remove("active"));
    button.classList.add("active");
    const language=button.dataset.lang;
    document.documentElement.lang=language;
    document.documentElement.dir=language==="en"?"ltr":"rtl";
    statusText.textContent=language==="en"?"Live radio is ready":language==="fa"?"رادیو زنده آماده است":"د اورېدو لپاره Play کېکاږئ";
  });
});
