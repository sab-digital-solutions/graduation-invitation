/* ============ EDIT HERE ============ */
const CONFIG = {
  graduateAr: "لونا أبو صلاح",
  graduateEn: "Luna Abu Salah",
  university: "[اسم الجامعة]",          // <- replace with the university name, e.g. "جامعة النجاح الوطنية"
  venueName: "قاعة المناقشات",
  specialization: "الأدب الإنجليزي — فرعي الترجمة",
  projectTitle: "Visual Conceptual Metaphors in Literary Translation: The Perspectives of Congenitally Blind Translators",
  date: "2026-12-21",                      // YYYY-MM-DD
  time: "12:00",                           // 24h, local time in the timezone below
  timezone: "Asia/Hebron",
  dateText: "الاثنين، 21 ديسمبر 2026",
  timeText: "12:00 ظهرًا",
  afterMessageHoursFromStart: 12           // thank-you line appears this many hours after start
};
/* =================================== */

const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");

// Fill content from config
$("venue").textContent = `${CONFIG.venueName} — ${CONFIG.university}`;
$("spec").textContent = CONFIG.specialization;
(function(){ // editorial split: main title / subtitle (text stays exactly as configured)
  const t = CONFIG.projectTitle, i = t.indexOf(": "), el = $("title");
  el.textContent = "";
  if (i < 0) { el.textContent = t; return; }
  const a = document.createElement("span"), b = document.createElement("span");
  a.className = "t1"; a.textContent = t.slice(0, i + 1);
  b.className = "t2"; b.textContent = t.slice(i + 2);
  el.append(a, " ", b);
})();
$("dateText").textContent = CONFIG.dateText;
$("timeText").textContent = CONFIG.timeText;

// Wall-clock time in a named zone -> UTC timestamp (DST-aware via Intl)
function zoneOffset(ts, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
    hour: "numeric", minute: "numeric", second: "numeric"
  }).formatToParts(new Date(ts)).map(x => [x.type, +x.value]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ts / 1000) * 1000;
}
function zonedToUtc(dateStr, timeStr, tz) {
  const [y, mo, d] = dateStr.split("-").map(Number);
  const [h, mi] = timeStr.split(":").map(Number);
  const wall = Date.UTC(y, mo - 1, d, h, mi);
  let ts = wall - zoneOffset(wall, tz);
  ts = wall - zoneOffset(ts, tz); // second pass handles DST boundaries
  return ts;
}
const TARGET = zonedToUtc(CONFIG.date, CONFIG.time, CONFIG.timezone);

function setNum(id, v) {
  const el = $(id);
  if (el.textContent === v) return;
  const first = el.dataset.init !== "1";
  el.textContent = v; el.dataset.init = "1";
  if (first) return;
  el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick");
}
function tick() {
  const diff = TARGET - Date.now();
  if (diff <= 0) {
    $("grid").hidden = true;
    $("now").hidden = false;
    $("after").hidden = Date.now() < TARGET + CONFIG.afterMessageHoursFromStart * 3600e3;
    return;
  }
  const t = Math.floor(diff / 1000);
  setNum("d", pad(Math.floor(t / 86400)));
  setNum("h", pad(Math.floor(t % 86400 / 3600)));
  setNum("m", pad(Math.floor(t % 3600 / 60)));
  setNum("s", pad(t % 60));
  setTimeout(tick, 1000 - Date.now() % 1000);
}
tick();
if (Date.now() >= TARGET) setInterval(tick, 60000);

// Envelope -> invitation (the finished card is revealed directly beneath the opening flaps)
const scene = $("scene"), env = $("envelope"), page = $("invitation");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let opened = false;
env.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  env.setAttribute("aria-disabled", "true");
  page.querySelectorAll("[data-r]").forEach((el, i) => el.style.setProperty("--i", reduce ? 0 : i));
  page.hidden = false;
  window.scrollTo(0, 0);
  scene.classList.add("opening");
  requestAnimationFrame(() => requestAnimationFrame(() => page.classList.add("show")));
  setTimeout(() => {
    scene.hidden = true;
    page.setAttribute("tabindex", "-1");
    page.focus({ preventScroll: true });
  }, reduce ? 50 : 2300);
});
