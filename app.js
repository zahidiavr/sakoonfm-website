
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });
  }

  // Live radio player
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
        } catch (error) {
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

    audio.addEventListener("playing", () => {
      status.textContent = "راډیو ژوندۍ ده — ښه اورېدنه!";
    });

    audio.addEventListener("error", () => {
      status.textContent = "د راډیو په اتصال کې ستونزه ده.";
      playButton.textContent = "▶";
    });
  }

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Language selector — current page is Pashto.
  const languageButtons = document.querySelectorAll("[data-lang]");
  languageButtons.forEach(button => {
    button.addEventListener("click", () => {
      const language = button.dataset.lang;
      languageButtons.forEach(item => item.classList.toggle("active", item === button));

      if (language === "ps") {
        document.documentElement.lang = "ps";
        document.documentElement.dir = "rtl";
        alert("پښتو ژبه فعاله ده.");
      } else if (language === "fa") {
        alert("نسخه دری به زودی آماده می‌شود.");
      } else if (language === "en") {
        alert("The English version is coming soon.");
      }
    });
  });
});
