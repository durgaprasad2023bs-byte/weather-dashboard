const $ = (id) => document.getElementById(id);
const form = $("search-form"), input = $("city-input"), message = $("message");
const current = $("current"), forecast = $("forecast"), langSelect = $("lang-select");

/* name, title, placeholder, search, temp, humidity, wind, max, min, loading, notFound, error */
const RAW = {
  en: ["English", "Weather Dashboard", "Enter city name", "Search", "Temperature", "Humidity", "Wind", "Max", "Min", "Loading...", "City not found", "Something went wrong. Try again."],
  te: ["తెలుగు", "వాతావరణ డాష్‌బోర్డ్", "నగరం పేరు నమోదు చేయండి", "వెతకండి", "ఉష్ణోగ్రత", "తేమ", "గాలి", "గరిష్టం", "కనిష్టం", "లోడ్ అవుతోంది...", "నగరం కనుగొనబడలేదు", "ఏదో తప్పు జరిగింది. మళ్లీ ప్రయత్నించండి."],
  hi: ["हिन्दी", "मौसम डैशबोर्ड", "शहर का नाम दर्ज करें", "खोजें", "तापमान", "नमी", "हवा", "अधिकतम", "न्यूनतम", "लोड हो रहा है...", "शहर नहीं मिला", "कुछ गलत हो गया। फिर कोशिश करें।"],
  ta: ["தமிழ்", "வானிலை டாஷ்போர்டு", "நகரத்தின் பெயரை உள்ளிடவும்", "தேடு", "வெப்பநிலை", "ஈரப்பதம்", "காற்று", "அதிகபட்சம்", "குறைந்தபட்சம்", "ஏற்றுகிறது...", "நகரம் கிடைக்கவில்லை", "ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்."],
  kn: ["ಕನ್ನಡ", "ಹವಾಮಾನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "ನಗರದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ", "ಹುಡುಕಿ", "ತಾಪಮಾನ", "ಆರ್ದ್ರತೆ", "ಗಾಳಿ", "ಗರಿಷ್ಠ", "ಕನಿಷ್ಠ", "ಲೋಡ್ ಆಗುತ್ತಿದೆ...", "ನಗರ ಕಂಡುಬಂದಿಲ್ಲ", "ಏನೋ ತಪ್ಪಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."],
  ml: ["മലയാളം", "കാലാവസ്ഥ ഡാഷ്ബോർഡ്", "നഗരത്തിന്റെ പേര് നൽകുക", "തിരയുക", "താപനില", "ഈർപ്പം", "കാറ്റ്", "കൂടിയത്", "കുറഞ്ഞത്", "ലോഡ് ചെയ്യുന്നു...", "നഗരം കണ്ടെത്താനായില്ല", "എന്തോ പിശക് സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കുക."],
  es: ["Español", "Panel del clima", "Introduce el nombre de la ciudad", "Buscar", "Temperatura", "Humedad", "Viento", "Máx", "Mín", "Cargando...", "Ciudad no encontrada", "Algo salió mal. Inténtalo de nuevo."],
  fr: ["Français", "Tableau météo", "Entrez le nom de la ville", "Rechercher", "Température", "Humidité", "Vent", "Max", "Min", "Chargement...", "Ville introuvable", "Une erreur s'est produite. Réessayez."],
  ar: ["العربية", "لوحة الطقس", "أدخل اسم المدينة", "بحث", "درجة الحرارة", "الرطوبة", "الرياح", "الأعلى", "الأدنى", "جارٍ التحميل...", "لم يتم العثور على المدينة", "حدث خطأ. حاول مرة أخرى."],
  zh: ["中文", "天气仪表板", "输入城市名称", "搜索", "温度", "湿度", "风速", "最高", "最低", "加载中...", "未找到城市", "出错了，请重试。"]
};
/* feels, rain, uv, sunrise, sunset, aqi, aq levels, 4 tips + good-weather tip */
const EXTRA = {
  en: ["Feels like", "Rain chance", "UV index", "Sunrise", "Sunset", "Air quality", ["Good", "Moderate", "Sensitive", "Unhealthy", "Very unhealthy", "Hazardous"], "Take an umbrella ☔", "Use sunscreen 🕶️", "Wear a jacket 🧥", "Wear light clothes, drink water 💧", "Nice weather 😊"],
  te: ["అనిపించే ఉష్ణోగ్రత", "వర్షం అవకాశం", "UV సూచిక", "సూర్యోదయం", "సూర్యాస్తమయం", "గాలి నాణ్యత", ["మంచిది", "మధ్యస్థం", "సున్నితం", "అనారోగ్యకరం", "చాలా అనారోగ్యకరం", "ప్రమాదకరం"], "గొడుగు తీసుకెళ్లండి ☔", "సన్‌స్క్రీన్ వాడండి 🕶️", "జాకెట్ వేసుకోండి 🧥", "తేలికపాటి దుస్తులు, నీళ్లు తాగండి 💧", "మంచి వాతావరణం 😊"],
  hi: ["महसूस होता है", "बारिश की संभावना", "यूवी इंडेक्स", "सूर्योदय", "सूर्यास्त", "वायु गुणवत्ता", ["अच्छी", "मध्यम", "संवेदनशील", "अस्वास्थ्यकर", "बहुत अस्वास्थ्यकर", "खतरनाक"], "छाता साथ रखें ☔", "सनस्क्रीन लगाएं 🕶️", "जैकेट पहनें 🧥", "हल्के कपड़े पहनें, पानी पिएं 💧", "मौसम अच्छा है 😊"],
  ta: ["உணரும் வெப்பநிலை", "மழை வாய்ப்பு", "UV குறியீடு", "சூரிய உதயம்", "சூரிய அஸ்தமனம்", "காற்றின் தரம்", ["நல்லது", "மிதமானது", "உணர்திறன்", "ஆரோக்கியமற்றது", "மிகவும் ஆரோக்கியமற்றது", "ஆபத்தானது"], "குடை எடுத்துச் செல்லுங்கள் ☔", "சன்ஸ்கிரீன் பயன்படுத்துங்கள் 🕶️", "ஜாக்கெட் அணியுங்கள் 🧥", "லேசான உடை, தண்ணீர் குடியுங்கள் 💧", "நல்ல வானிலை 😊"],
  kn: ["ಅನಿಸುವ ತಾಪಮಾನ", "ಮಳೆಯ ಸಾಧ್ಯತೆ", "UV ಸೂಚ್ಯಂಕ", "ಸೂರ್ಯೋದಯ", "ಸೂರ್ಯಾಸ್ತ", "ಗಾಳಿಯ ಗುಣಮಟ್ಟ", ["ಉತ್ತಮ", "ಮಧ್ಯಮ", "ಸೂಕ್ಷ್ಮ", "ಅನಾರೋಗ್ಯಕರ", "ಬಹಳ ಅನಾರೋಗ್ಯಕರ", "ಅಪಾಯಕಾರಿ"], "ಛತ್ರಿ ತೆಗೆದುಕೊಳ್ಳಿ ☔", "ಸನ್‌ಸ್ಕ್ರೀನ್ ಬಳಸಿ 🕶️", "ಜಾಕೆಟ್ ಧರಿಸಿ 🧥", "ಹಗುರ ಬಟ್ಟೆ, ನೀರು ಕುಡಿಯಿರಿ 💧", "ಒಳ್ಳೆಯ ಹವಾಮಾನ 😊"]
};
const K1 = ["n", "title", "ph", "search", "temp", "hum", "wind", "max", "min", "load", "nf", "err"];
const K2 = ["feels", "rain", "uv", "sunrise", "sunset", "aqi", "aq", "tUmb", "tSun", "tCold", "tHot", "tOk"];
const zip = (k, v) => Object.fromEntries(k.map((x, i) => [x, v[i]]));
const LANGS = {};
for (const c in RAW) LANGS[c] = { ...zip(K1, RAW[c]), ...zip(K2, EXTRA[c] || EXTRA.en) };

const SPEECH = { en: "en-IN", te: "te-IN", hi: "hi-IN", ta: "ta-IN", kn: "kn-IN", ml: "ml-IN", es: "es-ES", fr: "fr-FR", ar: "ar-SA", zh: "zh-CN" };
const AQI_COLORS = ["#2a9d3f", "#d4a000", "#f08c00", "#e03131", "#8e44ad", "#7b1e1e"];

/* ---------- state ---------- */
const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let lang = get("lang", "en");
if (!LANGS[lang]) lang = "en";
let unit = get("unit", "C");
let dark = get("dark", matchMedia("(prefers-color-scheme: dark)").matches);
let place = null, weather = null, chart = null, sugg = {}, installEv = null;

const t = (k) => LANGS[lang][k];
const conv = (c) => (unit === "C" ? c : (c * 9) / 5 + 32);
const fmt = (c) => `${conv(c).toFixed(1)} °${unit}`;
const short = (c) => `${Math.round(conv(c))}°`;
const clock = (s) => new Date(s).toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" });
const day = (s) => new Date(s + "T00:00:00").toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" });
const icon = (c, d = 1) =>
  c === 0 ? (d ? "☀️" : "🌙") : c <= 2 ? (d ? "🌤️" : "☁️") : c === 3 ? "☁️" :
  c <= 48 ? "🌫️" : c <= 57 ? "🌦️" : c <= 67 ? "🌧️" : c <= 77 ? "❄️" : c <= 82 ? "🌧️" : c <= 86 ? "❄️" : "⛈️";

function theme(code, isDay) {
  document.body.dataset.theme = !isDay ? "night" : code >= 95 ? "storm" :
    (code >= 71 && code <= 77) || code === 85 || code === 86 ? "snow" :
    code >= 51 ? "rain" : code >= 45 ? "fog" : code >= 2 ? "cloudy" : "clear-day";
}

/* ---------- setup ---------- */
for (const c in LANGS) langSelect.add(new Option(LANGS[c].n, c));
langSelect.value = lang;

function applyDark() {
  document.body.classList.toggle("dark", dark);
  $("dark-btn").textContent = dark ? "☀️" : "🌙";
  if (weather) drawChart();
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = ["ar", "ur"].includes(lang) ? "rtl" : "ltr";
  document.title = $("title").textContent = t("title");
  input.placeholder = t("ph");
  $("search-btn").textContent = t("search");
  renderFavs();
  if (weather) render();
}
const hide = () => {
  ["current", "tips", "hourly-wrap", "chart-wrap"].forEach((i) => $(i).classList.add("hidden"));
  forecast.innerHTML = "";
};

/* ---------- render ---------- */
function render() {
  const c = weather.current, d = weather.daily, p = weather.place;
  theme(c.weather_code, c.is_day);
  $("city-name").textContent = p.country ? `${p.name}, ${p.country}` : p.name;
  $("temp").textContent = `${icon(c.weather_code, c.is_day)} ${t("temp")}: ${fmt(c.temperature_2m)}`;
  $("feels").textContent = `${t("feels")}: ${fmt(c.apparent_temperature)}`;
  $("humidity").textContent = `${t("hum")}: ${c.relative_humidity_2m} %`;
  $("wind").textContent = `${t("wind")}: ${c.wind_speed_10m} km/h`;
  $("rain").textContent = `☔ ${t("rain")}: ${d.precipitation_probability_max[0] ?? 0} %`;
  $("uv").textContent = `☀️ ${t("uv")}: ${d.uv_index_max[0]}`;
  $("sunrise").textContent = `🌅 ${t("sunrise")}: ${clock(d.sunrise[0])}`;
  $("sunset").textContent = `🌇 ${t("sunset")}: ${clock(d.sunset[0])}`;

  const a = weather.aqi;
  if (a == null) $("aqi").textContent = "";
  else {
    const lv = a <= 50 ? 0 : a <= 100 ? 1 : a <= 150 ? 2 : a <= 200 ? 3 : a <= 300 ? 4 : 5;
    $("aqi").innerHTML = `${t("aqi")}: <span class="aqi" style="background:${AQI_COLORS[lv]}">${a} · ${t("aq")[lv]}</span>`;
  }
  current.classList.remove("hidden");
  $("fav-btn").textContent = getFavs().some((f) => same(f, p)) ? "⭐" : "☆";

  /* tips */
  const code = c.weather_code, rain = d.precipitation_probability_max[0] ?? 0, tips = [];
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95 || rain >= 50) tips.push(t("tUmb"));
  if (c.is_day && d.uv_index_max[0] >= 6) tips.push(t("tSun"));
  if (c.apparent_temperature <= 15) tips.push(t("tCold"));
  if (c.apparent_temperature >= 32) tips.push(t("tHot"));
  if (!tips.length) tips.push(t("tOk"));
  $("tips-title").textContent = "👗";
  $("tips-list").innerHTML = tips.map((x) => `<li>${x}</li>`).join("");
  $("tips").classList.remove("hidden");

  /* hourly */
  const h = weather.hourly, now = c.time.slice(0, 13);
  const s = Math.max(0, h.time.findIndex((x) => x.slice(0, 13) >= now));
  $("hourly-title").textContent = "🕐 24h";
  $("hourly").innerHTML = h.time.slice(s, s + 24).map((tm, j) => {
    const i = s + j, dt = new Date(tm), hr = dt.getHours();
    return `<div class="hr"><span>${dt.toLocaleTimeString(lang, { hour: "numeric" })}</span>` +
      `<span class="icon">${icon(h.weather_code[i], hr >= 6 && hr < 18 ? 1 : 0)}</span>` +
      `<b>${short(h.temperature_2m[i])}</b><small>💧${h.precipitation_probability[i] ?? 0}%</small></div>`;
  }).join("");
  $("hourly-wrap").classList.remove("hidden");

  /* 5-day */
  forecast.innerHTML = d.time.slice(0, 5).map((tm, i) =>
    `<div class="day"><h3>${day(tm)}</h3><div class="icon">${icon(d.weather_code[i])}</div>` +
    `<p>${t("max")}: ${fmt(d.temperature_2m_max[i])}</p><p>${t("min")}: ${fmt(d.temperature_2m_min[i])}</p></div>`
  ).join("");
  drawChart();
}

function drawChart() {
  if (!weather || !window.Chart) return;
  const d = weather.daily, r = (v) => Math.round(conv(v) * 10) / 10;
  $("chart-title").textContent = `📈 ${t("max")} / ${t("min")}`;
  $("chart-wrap").classList.remove("hidden");
  if (chart) chart.destroy();
  Chart.defaults.color = dark ? "#e2e8f0" : "#333";
  chart = new Chart($("trend"), {
    type: "line",
    data: {
      labels: d.time.slice(0, 5).map(day),
      datasets: [
        { label: `${t("max")} °${unit}`, data: d.temperature_2m_max.slice(0, 5).map(r), borderColor: "#e63946", backgroundColor: "#e63946", tension: 0.3 },
        { label: `${t("min")} °${unit}`, data: d.temperature_2m_min.slice(0, 5).map(r), borderColor: "#1d6fd8", backgroundColor: "#1d6fd8", tension: 0.3 }
      ]
    },
    options: { plugins: { legend: { position: "bottom" } } }
  });
}

/* ---------- favorites ---------- */
const getFavs = () => get("favs", []);
const same = (a, b) => Math.abs(a.latitude - b.latitude) < 0.01 && Math.abs(a.longitude - b.longitude) < 0.01;
function renderFavs() {
  const list = getFavs(), box = $("fav-list");
  box.innerHTML = "";
  $("favs").classList.toggle("hidden", !list.length);
  $("fav-title").textContent = "⭐";
  list.forEach((f) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = f.name;
    b.onclick = () => loadPlace(f);
    box.appendChild(b);
  });
}
$("fav-btn").onclick = () => {
  if (!place) return;
  const list = getFavs(), i = list.findIndex((f) => same(f, place));
  if (i >= 0) list.splice(i, 1);
  else list.push(place);
  set("favs", list);
  renderFavs();
  $("fav-btn").textContent = i >= 0 ? "☆" : "⭐";
};

/* ---------- data ---------- */
async function geo(q, n) {
  const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=${n}&language=${lang}`);
  return (await r.json()).results || [];
}
const toPlace = (r) => ({ latitude: r.latitude, longitude: r.longitude, name: r.name, country: r.country || "" });

async function loadPlace(p) {
  message.textContent = t("load");
  hide();
  place = p;
  try {
    const f = `https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m` +
      `&hourly=temperature_2m,weather_code,precipitation_probability` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto`;
    const a = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${p.latitude}&longitude=${p.longitude}&current=us_aqi`;
    const [fr, ar] = await Promise.all([fetch(f), fetch(a).catch(() => null)]);
    const data = await fr.json();
    if (!data.current) throw new Error();
    let aqi = null;
    try { aqi = (await ar.json()).current.us_aqi ?? null; } catch {}
    weather = { place: p, current: data.current, daily: data.daily, hourly: data.hourly, aqi };
    set("place", p);
    set("cache", weather);
    input.value = p.name;
    render();
    message.textContent = "";
  } catch {
    const c = get("cache", null);
    if (c) { weather = c; place = c.place; render(); message.textContent = "📴"; }
    else message.textContent = t("err");
  }
}

/* ---------- events ---------- */
form.onsubmit = async (e) => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) return;
  if (sugg[q]) return loadPlace(sugg[q]);
  message.textContent = t("load");
  hide();
  try {
    const r = await geo(q, 1);
    if (!r.length) message.textContent = t("nf");
    else loadPlace(toPlace(r[0]));
  } catch { message.textContent = t("err"); }
};

let timer;
input.oninput = () => {
  clearTimeout(timer);
  const q = input.value.trim();
  if (q.length < 2 || sugg[q]) return;
  timer = setTimeout(async () => {
    try {
      const r = await geo(q, 6);
      sugg = {};
      $("city-list").innerHTML = "";
      r.forEach((x) => {
        const label = [x.name, x.admin1, x.country].filter(Boolean).join(", ");
        sugg[label] = toPlace(x);
        $("city-list").appendChild(new Option(label, label));
      });
    } catch {}
  }, 300);
};

langSelect.onchange = () => { lang = langSelect.value; set("lang", lang); applyLang(); };
$("unit-btn").onclick = () => {
  unit = unit === "C" ? "F" : "C";
  set("unit", unit);
  $("unit-btn").textContent = unit === "C" ? "°C → °F" : "°F → °C";
  if (weather) render();
};
$("dark-btn").onclick = () => { dark = !dark; set("dark", dark); applyDark(); };

$("loc-btn").onclick = () => {
  if (!navigator.geolocation) { message.textContent = "📍 ✕"; return; }
  message.textContent = t("load");
  navigator.geolocation.getCurrentPosition(async ({ coords }) => {
    const { latitude, longitude } = coords;
    let name = "📍", country = "";
    try {
      const j = await (await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=${lang}`)).json();
      name = j.city || j.locality || j.principalSubdivision || name;
      country = j.countryName || "";
    } catch {}
    loadPlace({ latitude, longitude, name, country });
  }, () => { message.textContent = "📍 ✕"; }, { timeout: 10000 });
};

$("voice-btn").onclick = () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { message.textContent = "🎤 ✕"; return; }
  const rec = new SR();
  rec.lang = SPEECH[lang];
  rec.onresult = (e) => {
    input.value = e.results[0][0].transcript.replace(/[.。]$/, "");
    form.requestSubmit();
  };
  rec.start();
};

$("speak-btn").onclick = () => {
  if (!weather || !window.speechSynthesis) return;
  const c = weather.current;
  const u = new SpeechSynthesisUtterance(
    `${weather.place.name}. ${t("temp")} ${Math.round(conv(c.temperature_2m))} °${unit}. ${t("hum")} ${c.relative_humidity_2m} %. ${t("wind")} ${c.wind_speed_10m} km/h.`
  );
  u.lang = SPEECH[lang];
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
};

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installEv = e;
  $("install-btn").classList.remove("hidden");
});
$("install-btn").onclick = async () => {
  if (!installEv) return;
  installEv.prompt();
  await installEv.userChoice;
  installEv = null;
  $("install-btn").classList.add("hidden");
};
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

/* ---------- start ---------- */
$("unit-btn").textContent = unit === "C" ? "°C → °F" : "°F → °C";
applyDark();
applyLang();
const saved = get("place", null);
if (saved) loadPlace(saved);