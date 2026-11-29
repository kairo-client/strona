/* ==========================================================================
   Kairo Client — language switch (EN / PL)
   English text lives in the HTML; this file only holds the Polish strings.
   Any element with data-i18n / data-i18n-html / data-i18n-attr is switched.
   ========================================================================== */

const STORE = "kairo:lang";
const LANGS = ["en", "pl"];

const pl = {
  /* ---------- shared ---------- */
  "skip": "Przejdź do treści",
  "nav.features": "Funkcje",
  "nav.hud": "HUD",
  "nav.download": "Pobierz",
  "nav.faq": "FAQ",
  "nav.cta": "Pobierz",
  "nav.lang": "Język",
  "nav.home": "Kairo Client — strona główna",
  "nav.top": "Kairo Client — wróć na górę",
  "nav.github": "Kairo Client na GitHubie",
  "nav.sections": "Sekcje strony",
  "nav.footer": "Linki w stopce",
  "footer.rights": "Wszelkie prawa zastrzeżone.",
  "footer.disclaimer":
    "Niepowiązane z Mojang Studios ani Microsoftem. Minecraft jest znakiem towarowym Mojang AB.",

  /* ---------- home ---------- */
  "home.title": "Kairo Client — klient Minecrafta",
  "home.desc":
    "Kairo Client to lekki klient Minecrafta: więcej klatek, czysty HUD i dopracowane detale. Wersje 1.8.9–1.21 na Fabric i Forge. Pobierz dla Windows, macOS i Linux.",
  "home.ogTitle": "Kairo Client — klient Minecrafta",
  "home.ogDesc":
    "Więcej klatek, czysty HUD i nic zbędnego. Pobierz Kairo Client dla Windows, macOS i Linux.",

  "hero.badge": "Minecraft · Fabric i Forge",
  "hero.lede":
    "Klient Minecrafta, który po prostu działa. Więcej klatek, przejrzysty interfejs i dopracowane detale — bez zbędnych dodatków, które tylko przeszkadzają w grze.",
  "hero.ctaDownload": "Pobierz Kairo",
  "hero.ctaGithub": "Zobacz na GitHubie",
  "hero.version": "Wersja 2.4.0",
  "hero.logoAlt": "Logo Kairo Client",
  "hero.previewAlt": "Podgląd świata Minecrafta z interfejsem Kairo Client",

  "hud.mods": "Moduły <span>5 / 6</span>",
  "strip.mods": "40+ modułów HUD",
  "strip.open": "Open source na GitHubie",

  "feat.eyebrow": "Funkcje",
  "feat.title": "Wszystko, czego potrzebujesz. <span>Nic więcej.</span>",
  "feat.lede":
    "Kairo nie dokłada pracy. Zostawia to, co w kliencie naprawdę pomaga, a resztę chowa — patrzysz na świat, a nie na menu.",

  "feat1.t": "Więcej klatek",
  "feat1.d":
    "Odchudzone renderowanie i mądrzejsze sortowanie chunków. Tam, gdzie było 90 FPS, jest ich teraz znacznie więcej.",
  "feat2.t": "Czysty HUD",
  "feat2.d":
    "FPS, CPS, klawisze, współrzędne i ping — ułożone tak, żeby nigdy nie zasłaniały ekwipunku ani walki.",
  "feat3.t": "Profile",
  "feat3.d":
    "Osobny zestaw ustawień dla PvP, survivala i SkyBlocka. Zmiana profilu jednym kliknięciem, bez przeklikiwania wszystkiego od nowa.",
  "feat4.t": "Detale i motywy",
  "feat4.d":
    "Menu, czcionki i akcenty, które do siebie pasują. Interfejs jasny, ciemny albo całkiem przezroczysty — jak wolisz.",
  "feat5.t": "Każda wersja",
  "feat5.d":
    "Od 1.8.9 do 1.21 — na Fabric albo Forge. Jeden klient, jeden folder, bez przeskakiwania między instalacjami.",
  "feat6.t": "Prosta instalacja",
  "feat6.d":
    "Pobierz, uruchom, wybierz wersję. Aktualizacje przychodzą same, a pliki gry zostają nietknięte.",

  "hud.eyebrow": "HUD",
  "hud.title": "HUD, który układasz <span>po swojemu</span>",
  "hud.lede":
    "Przeciągnij elementy tam, gdzie chcesz. Zmień skalę, krycie i kolor. Kairo zapamiętuje układ osobno dla każdego profilu, więc PvP i budowanie mogą wyglądać zupełnie inaczej.",
  "hud.chips": "Moduły HUD",
  "hud.chips.keystrokes": "Klawisze",
  "hud.chips.coordinates": "Współrzędne",
  "hud.chips.armor": "Pancerz",
  "hud.chips.effects": "Efekty",
  "hud.chips.scoreboard": "Tablica wyników",
  "hud.editor.title": "Edytor HUD",
  "hud.editor.profile": "Profil · PvP",
  "hud.editor.keystrokes": "Klawisze",
  "hud.editor.coordinates": "Współrzędne",
  "hud.editor.effects": "Efekty",
  "hud.editor.scale": "Skala 100%",
  "hud.editor.opacity": "Krycie 80%",

  "dl.eyebrow": "Pobierz",
  "dl.title": "Zainstaluj Kairo w minutę",
  "dl.lede":
    "Jeden plik, bez dodatkowych instalatorów. Pobierz wersję dla swojego systemu — resztą zajmie się launcher.",
  "dl.n1": "Wersja 2.4.0 · Minecraft 1.8.9 – 1.21",
  "dl.n2": "Pliki hostowane na GitHub Releases",
  "dl.n3": "Darmowe aktualizacje w ramach wersji",
  "dl.tabs": "System operacyjny",
  "dl.all": "Wszystkie wydania i sumy kontrolne →",

  "faq.eyebrow": "FAQ",
  "faq.title": "Krótko i na temat",
  "faq1.q": "Czy Kairo Client jest darmowy?",
  "faq1.a": "Tak. Klient jest darmowy — pobierzesz go prosto z GitHuba, bez konta i bez płatności.",
  "faq2.q": "Jakie wersje Minecrafta obsługuje?",
  "faq2.a":
    "Obsługujemy wersje od 1.8.9 do 1.21, na Fabric i Forge. Podczas instalacji wybierasz wersję gry i loader.",
  "faq3.q": "Czy mogę dostać bana za grę na Kairo?",
  "faq3.a":
    "Kairo nie zawiera cheatów ani funkcji dających przewagę, której nie da się zdobyć w grze. Każdy serwer ma jednak własne zasady — sprawdź regulamin serwera, na którym grasz, zanim dołączysz.",
  "faq4.q": "Jak wygląda instalacja?",
  "faq4.a":
    "Pobierz plik dla swojego systemu, uruchom go i wybierz wersję Minecrafta. Launcher dociąga potrzebne biblioteki i utrzymuje klienta na bieżąco.",
  "faq5.q": "Czy Kairo jest powiązane z Mojang lub Microsoftem?",
  "faq5.a":
    "Nie. Kairo Client to niezależny projekt społeczności, niepowiązany z Mojang Studios ani Microsoftem. Do gry nadal potrzebujesz własnego konta Minecraft.",
  "faq6.q": "Gdzie zgłaszać błędy i pomysły?",
  "faq6.a": "Na GitHubie, w zakładce Issues. Chętnie czytamy też propozycje nowych modułów HUD.",

  "footer.tagline": "Lekki klient Minecrafta. Robiony po godzinach, dla ludzi, którzy lubią czysty ekran.",
  "footer.client": "Klient",
  "footer.features": "Funkcje",
  "footer.hudEditor": "Edytor HUD",
  "footer.download": "Pobierz",
  "footer.project": "Projekt",
  "footer.releases": "Wydania",
  "footer.info": "Informacje",
  "footer.privacy": "Prywatność",
  "footer.terms": "Regulamin",
  "footer.contact": "Kontakt",

  /* ---------- legal pages ---------- */
  "legal.home": "Strona główna",
  "legal.download": "Pobierz",
  "legal.privacy": "Polityka prywatności",
  "legal.terms": "Regulamin",

  "privacy.title": "Polityka prywatności — Kairo Client",
  "privacy.desc": "Jakie dane przetwarza Kairo Client i dlaczego.",
  "privacy.h1": "Polityka prywatności",
  "privacy.updated": "Ostatnia aktualizacja: 29 listopada 2026",
  "privacy.lead":
    "Kairo Client to darmowy, niezależny klient Minecrafta. Ta strona wyjaśnia, jakie dane są przetwarzane, gdy korzystasz ze strony i samego klienta.",
  "privacy.website.h": "Strona internetowa",
  "privacy.website.p":
    "Strona jest statyczna i nie zawiera formularzy, kont użytkowników ani analityki. Nie zapisujemy plików cookies i nie zbieramy adresów IP w celach marketingowych. Pliki są pobierane bezpośrednio z GitHub Releases, więc w tym zakresie obowiązuje polityka prywatności GitHuba.",
  "privacy.ms.h": "Konto Microsoft",
  "privacy.ms.p":
    "Logowanie do Minecrafta odbywa się przez oficjalny proces logowania Microsoftu. Kairo Client otrzymuje wyłącznie token dostępu potrzebny do uruchomienia gry — nigdy nie widzi ani nie przechowuje Twojego hasła. Token zapisuje się lokalnie na Twoim komputerze i możesz go usunąć, wylogowując się w launcherze.",
  "privacy.device.h": "Dane na Twoim urządzeniu",
  "privacy.device.p": "Klient przechowuje lokalnie tylko dane potrzebne do działania:",
  "privacy.device.li1": "ustawienia klienta, profile i układy HUD,",
  "privacy.device.li2": "listę zainstalowanych wersji i modułów,",
  "privacy.device.li3": "logi techniczne, przydatne przy zgłaszaniu błędów.",
  "privacy.device.after":
    "Te dane nie są wysyłane na żaden serwer. Możesz je usunąć w każdej chwili, czyszcząc folder konfiguracji klienta.",
  "privacy.bugs.h": "Zgłaszanie błędów",
  "privacy.bugs.p":
    "Jeśli sam zgłosisz błąd w zakładce GitHub Issues, dobrowolnie publikujesz treść tego zgłoszenia i opcjonalnie fragment logów. Zakres tych danych zależy wyłącznie od Ciebie.",
  "privacy.contact.h": "Kontakt",
  "privacy.contact.p":
    'Pytania o prywatność i przetwarzane dane: <a href="mailto:kontakt@kairoclient.com">kontakt@kairoclient.com</a> lub zgłoszenie na <a href="https://github.com/kairoclient/kairo-client/issues" target="_blank" rel="noreferrer">GitHubie</a>. Zasady korzystania opisuje nasz <a href="terms.html">regulamin</a>.',
  "privacy.changes.h": "Zmiany",
  "privacy.changes.p":
    "Jeśli zakres przetwarzanych danych się zmieni, zaktualizujemy tę stronę oraz datę na początku dokumentu.",
  "privacy.note":
    "Kairo Client nie jest powiązany z Mojang Studios ani Microsoftem. Minecraft jest znakiem towarowym Mojang AB.",

  "terms.title": "Regulamin — Kairo Client",
  "terms.desc":
    "Zasady korzystania z Kairo Client: licencja, konto Microsoft, aktualizacje, odpowiedzialność i kontakt.",
  "terms.h1": "Regulamin",
  "terms.updated": "Wersja 1.0 · Ostatnia aktualizacja: 29 listopada 2026",
  "terms.lead":
    "Ten regulamin opisuje zasady korzystania ze strony oraz z aplikacji Kairo Client („Klient”). Pobranie lub uruchomienie Klienta oznacza, że zapoznałeś się z regulaminem i go akceptujesz. Jeśli się z nim nie zgadzasz, nie korzystaj z Klienta.",
  "terms.s1.h": "1. Czym jest Kairo Client",
  "terms.s1.p":
    "Kairo Client to darmowy, niezależny klient Minecrafta Java Edition, rozwijany hobbystycznie przez społeczność. Klient nie jest produktem Mojang Studios ani Microsoftu i nie jest przez nie wspierany. Nie zastępuje zakupu gry — do korzystania potrzebujesz własnego, ważnego konta Minecraft.",
  "terms.s2.h": "2. Konto i logowanie Microsoft",
  "terms.s2.p":
    'Uruchomienie gry wymaga zalogowania się na własne konto Microsoft, które posiada licencję Minecraft: Java Edition. Logowanie odbywa się w oficjalnym oknie Microsoftu; Klient otrzymuje wyłącznie token potrzebny do rozpoczęcia sesji gry i nie ma dostępu do Twojego hasła ani do innych usług na koncie. Szczegóły opisuje <a href="privacy.html">polityka prywatności</a>.',
  "terms.s2.p2":
    "Odpowiadasz za bezpieczeństwo swojego konta. Nie udostępniaj nikomu plików sesji, tokenów ani kopii folderu konfiguracji Klienta.",
  "terms.s3.h": "3. Licencja",
  "terms.s3.p":
    "Otrzymujesz niewyłączną, darmową i nieprzenoszalną licencję na instalowanie i używanie Klienta na własnych urządzeniach w celach prywatnych. Licencja obowiązuje tak długo, jak długo przestrzegasz tego regulaminu.",
  "terms.s3.p2": "Bez uprzedniej zgody autora nie możesz:",
  "terms.s3.li1": "sprzedawać Klienta ani udostępniać go osobom trzecim za opłatą,",
  "terms.s3.li2": "rozpowszechniać zmodyfikowanych wersji pod nazwą Kairo Client,",
  "terms.s3.li3": "usuwać informacji o autorze i licencji,",
  "terms.s3.li4": "używać logo i nazwy projektu we własnych produktach.",
  "terms.s3.p3":
    "Kod źródłowy Klienta jest publicznie dostępny na GitHubie i objęty licencją wskazaną w repozytorium. Jeśli licencja repozytorium i ten regulamin są sprzeczne, kod źródłowy podlega licencji repozytorium.",
  "terms.s4.h": "4. Uczciwa gra",
  "terms.s4.p":
    "Kairo Client dostarcza funkcje interfejsu i wydajności — nie zawiera cheatów, automatyzacji rozgrywki ani obejść po stronie serwera. Nie możesz używać Klienta ani go modyfikować w sposób, który łamie zasady serwera, na którym grasz, albo daje przewagę niedostępną w grze. Przestrzeganie zasad konkretnego serwera jest wyłącznie odpowiedzialnością gracza.",
  "terms.s5.h": "5. Aktualizacje i dostępność",
  "terms.s5.p":
    "Klient może samodzielnie pobierać i instalować aktualizacje. Wydania publikujemy w miarę możliwości autorów, bez gwarancji regularności. Możemy zmienić, wstrzymać lub zakończyć rozwój projektu — informując o tym rozsądnie wcześniej na stronie lub w repozytorium. Nowe wersje są zawsze darmowe.",
  "terms.s6.h": "6. Wyłączenie gwarancji",
  "terms.s6.p":
    "Klient jest udostępniany „tak jak jest”, bez gwarancji przydatności do określonego celu, nieprzerwanego działania ani zgodności z każdą wersją gry, modem i konfiguracją sprzętową. W zakresie dopuszczalnym przez prawo autor nie odpowiada za utratę danych, spadki wydajności, błędy modów ani bany nałożone przez administratorów serwerów. Przed instalacją zrób kopię zapasową światów i konfiguracji.",
  "terms.s6.p2":
    "Powyższe nie ogranicza praw konsumenta wynikających z obowiązującego prawa, w tym prawa do żądania środka naprawczego z tytułu wadliwego produktu na zasadach ogólnych.",
  "terms.s7.h": "7. Własność intelektualna",
  "terms.s7.p":
    "Minecraft, nazwa Mojang i znaki towarowe należą do Mojang AB. Microsoft, Xbox i logo Microsoftu należą do Microsoft Corporation. Kairo Client nie rości sobie praw do tych znaków. Nazwa, logo i identyfikacja wizualna Kairo Client należą do autorów projektu.",
  "terms.s8.h": "8. Zakończenie korzystania",
  "terms.s8.p":
    "Licencja wygasa w razie naruszenia tego regulaminu. Możesz w każdej chwili przestać korzystać z Klienta, usuwając go wraz z folderem konfiguracji. Postanowienia o odpowiedzialności i własności intelektualnej pozostają w mocy.",
  "terms.s9.h": "9. Zmiany regulaminu",
  "terms.s9.p":
    "Regulamin może się zmieniać wraz z rozwojem Klienta. Nowa wersja obowiązuje od dnia publikacji na tej stronie, a data na początku dokumentu wskazuje ostatnią aktualizację. Dalsze korzystanie z Klienta po zmianie oznacza jej akceptację.",
  "terms.s10.h": "10. Prawo właściwe",
  "terms.s10.p":
    "Regulamin podlega prawu polskiemu. Spory rozstrzyga właściwy sąd na zasadach ogólnych, a konsumenci zachowują prawa przyznane im przez bezwzględnie obowiązujące przepisy prawa ich kraju zamieszkania.",
  "terms.s11.h": "11. Kontakt",
  "terms.s11.p":
    'Pytania o regulamin, licencjonowanie i weryfikację aplikacji: <a href="mailto:kontakt@kairoclient.com">kontakt@kairoclient.com</a>. Błędy i pomysły możesz zgłaszać w <a href="https://github.com/kairoclient/kairo-client/issues" target="_blank" rel="noreferrer">zakładce GitHub Issues</a>.',
  "terms.note":
    "Kairo Client nie jest powiązany z Mojang Studios ani Microsoftem. Minecraft jest znakiem towarowym Mojang AB.",
};

/* ---------- state ---------- */

const listeners = [];
let lang = "en";

const textOrig = new Map();
const attrOrig = new Map();

function collect() {
  document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach((el) => {
    if (textOrig.has(el)) return;
    const html = el.hasAttribute("data-i18n-html");
    textOrig.set(el, { html, value: html ? el.innerHTML : el.textContent });
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    if (attrOrig.has(el)) return;
    const map = {};
    (el.getAttribute("data-i18n-attr") || "").split(",").forEach((pair) => {
      const [attr, key] = pair.split(":").map((part) => part.trim());
      if (!attr || !key) return;
      map[attr] = { key, value: el.getAttribute(attr) || "" };
    });
    attrOrig.set(el, map);
  });
}

function translate(key, fallback) {
  if (lang === "pl") {
    const value = pl[key];
    if (value !== undefined) return value;
  }
  return fallback;
}

function apply(next) {
  lang = LANGS.includes(next) ? next : "en";
  document.documentElement.lang = lang;

  textOrig.forEach((entry, el) => {
    const key = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html");
    const value = translate(key, entry.value);
    if (entry.html) el.innerHTML = value;
    else el.textContent = value;
  });

  attrOrig.forEach((map, el) => {
    Object.entries(map).forEach(([attr, entry]) => {
      el.setAttribute(attr, translate(entry.key, entry.value));
    });
  });

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    const active = btn.dataset.setLang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  listeners.forEach((fn) => fn(lang));
}

/* ---------- public API ---------- */

export function currentLang() {
  return lang;
}

export function onLangChange(fn) {
  listeners.push(fn);
}

/* ---------- init ---------- */

collect();

document.querySelectorAll("[data-set-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = btn.dataset.setLang;
    try {
      localStorage.setItem(STORE, next);
    } catch {
      /* storage can be blocked — the switch still works for this visit */
    }
    apply(next);
  });
});

let saved = null;
try {
  saved = localStorage.getItem(STORE);
} catch {
  saved = null;
}

apply(LANGS.includes(saved) ? saved : "en");
