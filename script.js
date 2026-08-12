const welcomeButton = document.querySelector("#welcomeButton");
const message = document.querySelector("#message");
const openPhoto = document.querySelector("#openPhoto");
const closePhoto = document.querySelector("#closePhoto");
const lightbox = document.querySelector("#lightbox");
const themeButton = document.querySelector("#themeButton");

welcomeButton.addEventListener("click", () => {
  message.textContent = "你好 很高興與您認識";
});

function showPhoto() {
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  closePhoto.focus();
}

function hidePhoto() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  openPhoto.focus();
}

openPhoto.addEventListener("click", showPhoto);
closePhoto.addEventListener("click", hidePhoto);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    hidePhoto();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) {
    hidePhoto();
  }
});

themeButton.addEventListener("click", () => {
  const darkModeIsOn = document.body.classList.toggle("dark-mode");
  themeButton.textContent = darkModeIsOn ? "☀️ 淺色模式" : "🌙 深色模式";
  themeButton.setAttribute("aria-pressed", darkModeIsOn);
});
