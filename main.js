/* ==========================================================================
   Kairo Client — configuration and interactions
   Change REPO to your GitHub repository (owner/name).
   ========================================================================== */

import { currentLang, onLangChange } from "./i18n.js";

const REPO = "KAIRO-CLLIENT/Launcher";

const RELEASES = `https://github.com/${REPO}/releases`;
const LATEST = `${RELEASES}/latest/download`;

const BUILDS = {
  windows: {
    label: { en: "Download for Windows", pl: "Pobierz dla Windows" },
    file: "KairoClient-Setup.exe",
    note: "KairoClient-Setup.exe · Windows 10 / 11 (64-bit)",
  },
  macos: {
    label: { en: "Download for macOS", pl: "Pobierz dla macOS" },
    file: "KairoClient.dmg",
    note: "KairoClient.dmg · macOS 12+ (Apple Silicon and Intel)",
  },
  linux: {
    label: { en: "Download for Linux", pl: "Pobierz dla Linux" },
    file: "KairoClient.AppImage",
    note: "KairoClient.AppImage · Linux x86_64",
  },
};

/* ---------- links ---------- */

document.querySelectorAll("[data-github]").forEach((link) => {
  link.href = `https://github.com/${REPO}`;
});

document.querySelectorAll("[data-releases]").forEach((link) => {
  link.href = RELEASES;
});

/* ---------- download ---------- */

const tabs = Array.from(document.querySelectorAll("[data-os]"));
const dlButton = document.getElementById("dl-button");
const dlLabel = document.getElementById("dl-label");
const dlFile = document.getElementById("dl-file");

let currentOs = "windows";

function selectBuild(os) {
  currentOs = BUILDS[os] ? os : "windows";
  const build = BUILDS[currentOs];

  tabs.forEach((tab) => {
    const active = tab.dataset.os === currentOs;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  if (dlButton) dlButton.href = `${LATEST}/${build.file}`;
  if (dlLabel) dlLabel.textContent = build.label[currentLang()] || build.label.en;
  if (dlFile) dlFile.textContent = build.note;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => selectBuild(tab.dataset.os));
});

const platform = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent;
const detected = /mac/i.test(platform) ? "macos" : /linux/i.test(platform) ? "linux" : "windows";
selectBuild(tabs.length ? detected : "windows");

/* the download label follows the language switch */
onLangChange(() => selectBuild(currentOs));

/* ---------- navigation ---------- */

const nav = document.getElementById("nav");
const onScroll = () => nav?.classList.toggle("is-scrolled", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- reveal animations ---------- */

const revealItems = Array.from(document.querySelectorAll(".reveal"));
let revealQueued = false;

function revealVisible() {
  revealQueued = false;
  const limit = window.innerHeight * 0.94;

  revealItems.forEach((item) => {
    if (item.classList.contains("in")) return;
    if (item.getBoundingClientRect().top < limit) item.classList.add("in");
  });
}

function queueReveal() {
  if (revealQueued) return;
  revealQueued = true;
  requestAnimationFrame(revealVisible);
}

revealVisible();
window.addEventListener("scroll", queueReveal, { passive: true });
window.addEventListener("resize", queueReveal);
window.addEventListener("load", queueReveal);

/* ---------- FAQ: one answer at a time ---------- */

const faqItems = Array.from(document.querySelectorAll(".faq details"));

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

/* ---------- footer year ---------- */

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
