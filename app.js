document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const open = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "✕" : "☰";
    });
    navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    }));
  }

  const stories = {
    feature: {
      title: "د افغانستان له بېلابېلو سیمو تازه خبرونه او راپورونه",
      category: "ځانګړی راپور",
      image: "https://static.dw.com/image/63943716_605.jpg",
      text: "دا د سکون FM د مخکینۍ پاڼې د ځانګړي راپور لپاره نمونه‌ییز متن دی. دلته د خبر بشپړ متن، د پېښې ځای، نېټه، د راپور سرچینې، د خبریال نوم او اړوند معلومات ولیکئ. د خپرېدو مخکې باید ټول معلومات له باوري سرچینو تایید شي."
    },
    kabul: {
      title: "د کابل ښار؛ د ژوند او بدلونونو انځور",
      category: "افغانستان · کابل",
      image: "https://static.dw.com/image/63943716_605.jpg",
      text: "کابل د افغانستان پلازمېنه او د هېواد یو مهم سیاسي، اقتصادي او کلتوري مرکز دی. دا متن د خبر د بشپړ متن لپاره نمونه ده. د حقیقي راپور په خپرولو کې د پېښې جزئیات، د خلکو نظرونه، رسمي معلومات، نېټه او د سرچینو نومونه دلته ځای پر ځای کړئ."
    },
    bamyan: {
      title: "بند امیر؛ د افغانستان طبیعي ښکلا",
      category: "افغانستان · بامیان",
      image: "https://c2.staticflickr.com/8/7353/11177318405_04c2bdcc9e_b.jpg",
      text: "بند امیر د بامیان ولایت له مشهورو طبیعي سیمو څخه دی چې د خپلو آبي جهیلونو او لوړو ډبرو له امله پېژندل کېږي. دا د مقالې نمونه‌ییز متن دی؛ د خپرېدو لپاره پکې د سیمې د اوسېدونکو خبرې، د چاپېریال معلومات او د راپور کره سرچینې ورزیاتې کړئ."
    },
    mazar: {
      title: "د مزار شریف تاریخي او کلتوري ښکلا",
      category: "افغانستان · بلخ",
      image: "https://d36tnp772eyphs.cloudfront.net/blogs/1/2019/01/Blue-Mosque-in-Afghanistan.jpg",
      text: "مزار شریف د بلخ ولایت مرکز او د افغانستان له پېژندل شویو تاریخي ښارونو څخه دی. د روضې مبارکې ودانۍ د ښار له مهمو تاریخي او کلتوري نښو څخه ګڼل کېږي. دا متن نمونه دی؛ د بشپړ خبر لپاره کره معلومات او سرچینې ورزیاتې کړئ."
    },
    nangarhar: {
      title: "ننګرهار؛ د سیندونو او شنو سیمو ښکلا",
      category: "افغانستان · ننګرهار",
      image: "https://gdb.voanews.com/efabb082-2e2b-471f-aa60-8f928b370087_w1080_r0_s.jpg",
      text: "ننګرهار د افغانستان په ختیځ کې پروت ولایت دی چې د کرنې، سیندونو او طبیعي منظرو له امله پېژندل کېږي. دا د راپور لپاره نمونه‌ییز متن دی؛ د سیمې د خلکو نظرونه، د کرنې وضعیت او د اړوندو ادارو معلومات باید د اصلي خبر په متن کې ورزیات شي."
    },
    herat: {
      title: "هرات؛ د هنر او معمارۍ تاریخي ښار",
      category: "افغانستان · هرات",
      image: "https://www.viaggitribali.it/sites/default/files/images/2024/07/viaggio-afghanistan-viaggitribali-moschea-blu.jpg",
      text: "هرات د افغانستان له تاریخي او فرهنګي ښارونو څخه دی. د دې ښار تاریخي ودانۍ، جوماتونه او کاشي‌کاري د سیمې د هنر او معمارۍ د بډاینې څرګندونه کوي. دا نمونه‌ییز متن دی؛ د خپرېدو لپاره یې د کره سرچینو او تازه معلوماتو له مخې بشپړ کړئ."
    },
    kandahar: {
      title: "کندهار؛ د سوېل تاریخي او فرهنګي مرکز",
      category: "افغانستان · کندهار",
      image: "https://tourweek.ru/file/image?path=uploads%2Fgallery_media%2FwLjMMe7slUlGIE_9Mjv_Hv247g5lhiQV.jpg&s=1604154903d793ad4fd6b9b0d33381a7",
      text: "کندهار د افغانستان په سوېل کې مهم تاریخي او فرهنګي ښار دی. دا د خبر د تفصیلي متن لپاره نمونه ده؛ د موضوع اړوند پېښې، د سیمې د خلکو خبرې، نېټه او باوري سرچینې باید د اصلي راپور له مخې دلته ولیکل شي."
    }
  };

  const modal = document.getElementById("article-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalText = document.getElementById("modal-text");
  const modalImage = document.getElementById("modal-image");
  function openArticle(key) {
    const story = stories[key];
    if (!story || !modal) return;
    modalTitle.textContent = story.title;
    modalCategory.textContent = story.category;
    modalText.textContent = story.text;
    modalImage.src = story.image;
    modalImage.alt = story.title;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  document.querySelectorAll("[data-article]").forEach(button => {
    button.addEventListener("click", () => openArticle(button.dataset.article));
  });
  function closeArticle() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeArticle));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal?.classList.contains("open")) closeArticle();
  });

  const audio = document.getElementById("radio-audio");
  const playButton = document.getElementById("play-button");
  const status = document.getElementById("radio-status");
  if (audio && playButton) {
    playButton.addEventListener("click", async () => {
      if (audio.paused) {
        status.textContent = "راډیو نښلول کېږي...";
        try {
          await audio.play();
          playButton.textContent = "Ⅱ";
          playButton.setAttribute("aria-label", "راډیو درول");
          status.textContent = "راډیو ژوندۍ ده — ښه اورېدنه!";
        } catch {
          status.textContent = "راډیو ونه چلېده؛ د انټرنېټ اتصال وګورئ.";
          playButton.textContent = "▶";
        }
      } else {
        audio.pause();
        playButton.textContent = "▶";
        playButton.setAttribute("aria-label", "راډیو چالانول");
        status.textContent = "راډیو بنده ده.";
      }
    });
    audio.addEventListener("error", () => {
      status.textContent = "د راډیو په اتصال کې ستونزه ده.";
      playButton.textContent = "▶";
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b === button));
      const lang = button.dataset.lang;
      if (lang === "ps") alert("پښتو ژبه فعاله ده.");
      else if (lang === "fa") alert("نسخه دری به زودی آماده می‌شود.");
      else alert("The English version is coming soon.");
    });
  });
});
