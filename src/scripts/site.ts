// Small islands of behaviour: mobile path tabs, menu closing, bottom bar. Content works without this file.

// 1. Paths: tabs on phones (role="tablist"); hero branches open the matching tab.
const tablist = document.querySelector<HTMLElement>(".paths__tabs");
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>(".paths__tab"));
const panels = Array.from(document.querySelectorAll<HTMLElement>(".path"));
const mobile = window.matchMedia("(max-width: 899px)");

function select(tab: string, focus = false): void {
  tabs.forEach((t) => {
    const on = t.dataset.tab === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  panels.forEach((p) => p.classList.toggle("is-active", p.dataset.tab === tab));
}

function applyMode(): void {
  if (!tablist) return;
  const on = mobile.matches;
  tablist.hidden = !on;
  document.querySelector(".paths__cols")?.classList.toggle("is-tabbed", on);
  panels.forEach((p) => {
    if (on) {
      p.setAttribute("role", "tabpanel");
      p.setAttribute("aria-labelledby", `tab-${p.dataset.tab}`);
      p.tabIndex = 0;
    } else {
      p.removeAttribute("role");
      p.setAttribute("aria-labelledby", `${p.id}-title`);
      p.removeAttribute("tabindex");
    }
  });
}

if (tablist && tabs.length) {
  applyMode();
  mobile.addEventListener("change", applyMode);
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t.dataset.tab ?? "self"));
    t.addEventListener("keydown", (e) => {
      const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
      if (e.key in keys) {
        e.preventDefault();
        const next = tabs[(i + keys[e.key] + tabs.length) % tabs.length];
        select(next.dataset.tab ?? "self", true);
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        const next = e.key === "Home" ? tabs[0] : tabs[tabs.length - 1];
        select(next.dataset.tab ?? "self", true);
      }
    });
  });
  document.querySelectorAll<HTMLAnchorElement>(".fork__branch").forEach((a) => {
    a.addEventListener("click", (e) => {
      const tab = a.dataset.tab;
      if (!tab || !mobile.matches) return;
      e.preventDefault();
      select(tab);
      document.getElementById("paths")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", `#${a.getAttribute("href")?.slice(1)}`);
    });
  });
  const fromHash = panels.find((p) => `#${p.id}` === location.hash);
  if (fromHash?.dataset.tab) select(fromHash.dataset.tab);
}

// 2. Menu (details/summary): close on link click and on Escape.
const menu = document.querySelector<HTMLDetailsElement>(".menu");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
  });
}

// 3. Bottom bar appears once the first screen has been scrolled past.
const bar = document.querySelector<HTMLElement>(".mbar");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("is-shown", !entry.isIntersecting);
  }, { threshold: 0, rootMargin: "-40% 0px 0px 0px" }).observe(hero);
} else if (bar) {
  bar.classList.add("is-shown");
}

// 4. FutureLink note: keep the hint inside the screen near the right edge.
document.querySelectorAll<HTMLElement>(".future-link").forEach((el) => {
  const place = (): void => {
    const note = el.querySelector<HTMLElement>(".future-link__note");
    if (!note) return;
    el.classList.toggle("is-end", el.getBoundingClientRect().left + note.offsetWidth > document.documentElement.clientWidth - 8);
  };
  el.addEventListener("mouseenter", place);
  el.addEventListener("focus", place);
});
