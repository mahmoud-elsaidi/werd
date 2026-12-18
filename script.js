const adhkar = {
  morning: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, source: "صحيح مسلم، من أذكار الصباح والمساء" },
    { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.", count: 1, source: "سنن أبي داود والترمذي" },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", count: 100, source: "صحيح البخاري وصحيح مسلم" }
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, source: "صحيح مسلم، من أذكار الصباح والمساء" },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.", count: 1, source: "سنن أبي داود والترمذي" },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", count: 100, source: "صحيح البخاري وصحيح مسلم" }
  ]
};

function updateTodayLabel() {
  document.getElementById("todayLabel").textContent = new Date().toLocaleDateString("ar-EG", { weekday:"long", year:"numeric", month:"long", day:"numeric" });
}

/* ---- مفتاح اليوم بالتوقيت المحلي: يتغير مع منتصف الليل المحلي، ويطابق التاريخ المعروض ---- */
const COUNTS_KEY = "werd-counts";

function localDateKey(date) {
  const d = date || new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

/* ---- حفظ عداد كل ذكر ليومه ووقته ---- */
function loadCounts() {
  try {
    const saved = JSON.parse(localStorage.getItem(COUNTS_KEY) || "null");
    if (!saved || saved.date !== dateKey || !saved.counts || typeof saved.counts !== "object") return {};
    return saved.counts;
  } catch (err) {
    return {};
  }
}

function saveCounts() {
  try {
    localStorage.setItem(COUNTS_KEY, JSON.stringify({ date: dateKey, counts: counts }));
  } catch (err) {}
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("werd-progress-" + dateKey) || "null");
    return { morning: !!(saved && saved.morning), evening: !!(saved && saved.evening) };
  } catch (err) {
    return { morning: false, evening: false };
  }
}

/* ---- رسائل داخل الصفحة بدل alert ---- */
let toastTimer = 0;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3600);
}

/* ---- إذا تغيّر اليوم والصفحة مفتوحة، يبدأ ورد جديد ---- */
function checkRollover() {
  const today = localDateKey();
  if (today === dateKey) return false;
  dateKey = today;
  counts = {};
  saveCounts();
  progress = loadProgress();
  saveProgress();
  updateTodayLabel();
  renderAzkar();
  return true;
}

function scheduleMidnightCheck() {
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1, 0);
  const wait = Math.max(1000, nextMidnight.getTime() - now.getTime());
  setTimeout(function () { checkRollover(); scheduleMidnightCheck(); }, wait);
}

let dateKey = localDateKey();
let period = "morning";
let counts = loadCounts();
let tasbeeh = Number(localStorage.getItem("werd-tasbeeh") || 0);
let phrase = "سبحان الله";
let progress = loadProgress();
updateTodayLabel();
saveCounts();

function saveProgress() {
  localStorage.setItem("werd-progress-" + dateKey, JSON.stringify(progress));
  document.getElementById("morningStatus").textContent = progress.morning ? "مكتمل ✓" : "لم يكتمل بعد";
  document.getElementById("eveningStatus").textContent = progress.evening ? "مكتمل ✓" : "لم يكتمل بعد";
}
function renderAzkar() {
  const list = document.getElementById("azkarList");
  list.innerHTML = "";
  adhkar[period].forEach((zikr, i) => {
    const key = period + "-" + i;
    const current = counts[key] || 0;
    const card = document.createElement("article");
    card.className = "zikr-card";
    const top = document.createElement("div");
    top.className = "zikr-top";
    top.innerHTML = `<span class="zikr-number">الذكر ${i+1}</span><span class="repeat">عدد المرات: ${zikr.count}</span>`;
    const text = document.createElement("p");
    text.className = "zikr-text";
    text.textContent = zikr.text;
    const source = document.createElement("small");
    source.className = "count-label";
    source.textContent = "المصدر: " + zikr.source;
    const bottom = document.createElement("div");
    bottom.className = "zikr-bottom";
    const label = document.createElement("span");
    label.className = "count-label";
    label.textContent = `تم ${current} من ${zikr.count}`;
    const btn = document.createElement("button");
    btn.className = "count-btn";
    btn.textContent = current >= zikr.count ? "اكتمل ✓" : "تسبيح +";
    btn.disabled = current >= zikr.count;
    btn.addEventListener("click", () => {
      checkRollover();
      counts[key] = Math.min((counts[key] || 0) + 1, zikr.count);
      saveCounts();
      renderAzkar();
    });
    bottom.append(label, btn);
    card.append(top, text, source, bottom);
    list.append(card);
  });
  updateCompletion();
}
function updateCompletion() {
  const total = adhkar[period].reduce((sum, z) => sum + z.count, 0);
  const done = adhkar[period].reduce((sum, z, i) => sum + Math.min(counts[period+"-"+i] || 0, z.count), 0);
  const percent = Math.round(done / total * 100);
  document.getElementById("progressPercent").textContent = percent + "%";
  document.getElementById("progressRing").style.background = `conic-gradient(var(--gold) ${percent*3.6}deg, #e8e5d9 0deg)`;
  document.getElementById("completionText").textContent = percent === 100 ? "أحسنت، أتممت الأذكار المعروضة." : "أنجزت " + percent + "% من الورد المعروض.";
}
document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
  checkRollover();
  period = tab.dataset.period;
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t === tab));
  renderAzkar();
}));
document.getElementById("completeBtn").addEventListener("click", () => {
  const complete = adhkar[period].every((z,i) => (counts[period+"-"+i] || 0) >= z.count);
  if (!complete) {
    showToast("لسه فيه أذكار لم تكتمل. خذ وقتك وأكملها براحتك.");
    return;
  }
  progress[period] = true;
  saveProgress();
  showToast("تقبّل الله منك 🌿");
});
document.getElementById("tasbeehButton").addEventListener("click", () => {
  tasbeeh++;
  document.getElementById("tasbeehCount").textContent = tasbeeh;
  localStorage.setItem("werd-tasbeeh", tasbeeh);
});
document.getElementById("resetTasbeeh").addEventListener("click", () => {
  tasbeeh = 0;
  document.getElementById("tasbeehCount").textContent = tasbeeh;
  localStorage.setItem("werd-tasbeeh", tasbeeh);
});
document.querySelectorAll(".phrase-chip").forEach(chip => chip.addEventListener("click", () => {
  phrase = chip.dataset.phrase;
  document.getElementById("tasbeehPhrase").textContent = phrase;
  document.querySelectorAll(".phrase-chip").forEach(c => c.classList.toggle("selected", c === chip));
}));
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  document.getElementById("themeToggle").textContent = isDark ? "☀" : "☾";
  localStorage.setItem("werd-theme", isDark ? "dark" : "light");
});
if (localStorage.getItem("werd-theme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeToggle").textContent = "☀";
}
document.getElementById("tasbeehCount").textContent = tasbeeh;
saveProgress();
renderAzkar();
scheduleMidnightCheck();
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkRollover(); });
window.addEventListener("focus", () => { checkRollover(); });
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
