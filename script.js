/* ============ EDIT HERE ============ */
const CONFIG = {
  graduateAr: "لونا أبو صلاح",
  graduateEn: "Luna Abu Salah",
 university: "جامعة النجاح الوطنية – الحرم القديم",
venueName: "قسم اللغة الإنجليزية – قاعة رقم 23120",
  specialization: "تخصص أدب إنجليزي — فرعي ترجمة",
  projectTitle: "Visual Conceptual Metaphors in Literary Translation: The Perspectives of Congenitally Blind Translators",
  date: "2027-01-05",
  time: "12:40",
  timezone: "Asia/Hebron",
  dateText: "الأربعاء، 5 يناير 2027",
  timeText: "12:40 – 01:10 ظهرًا",
  afterMessageHoursFromStart: 12
};
/* =================================== */

const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, "0");

// Fill content from config
$("venue").innerHTML = `${CONFIG.university}<br>${CONFIG.venueName}`;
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

// Opening: seal breaks, the two panels part, the invitation beneath is revealed in place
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
  setTimeout(() => page.classList.add("show"), reduce ? 0 : 950); // content fades in once the panels have parted enough
  setTimeout(() => {
    scene.hidden = true;
    page.setAttribute("tabindex", "-1");
    page.focus({ preventScroll: true });
  }, reduce ? 60 : 2200);
});
