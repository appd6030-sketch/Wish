/* ====================== سیٹنگز (یہاں سے بدلیں) ====================== */
const CONFIG = {
  name: "علی",
  pin: "CUPCAKE",                               // خفیہ کوڈ (بڑے حروف میں)
  hint: "اشارہ: میٹھا سا انگریزی لفظ، سب حروف بڑے 🧁",     // کوڈ کا اشارہ
  birthday: "2027-01-03",                        // سالگرہ کی تاریخ (رات 12 بجے کھلے گا)
  waitForBirthday: true,                        // true کریں تو سالگرہ سے پہلے تالا نہیں کھلے گا (فائنل پر true کر دیں)
  since: "2025-01-28",                           // دوستی کی تقریبی شروعات کی تاریخ (سال-مہینہ-دن) اپنی مرضی سے بدلیں
  voice: "voice.mp3",                            // آپ کی آواز کی فائل (اسی فولڈر میں رکھیں)
  from: "آپ کی گندی بچی",                            // دوسرا آپشن: "آپ کی گندی بچی"
  /* اپنی پسند کے کرداروں کی تصاویر (PNG) یہاں لکھیں، مثال: "images/a.png" ؛ خالی ہو تو بنے ہوئے کردار آئیں گے */
  charImages: ["", ""],
  charNames: ["ننھی", "ننھا"]
};


/* خط کا متن (اپنا پیغام یہاں لکھیں) */
const LETTER = {
  greet: "صرف آپ کے لیے 💌",
  pages: ["پیارے شہزادے 👑،\n\nالسلام علیکم!\nپہلے ہی بتا دوں، یہ خط لمبا ہے۔ بیچ میں چھوڑا تو گندی بچی ناراض ہو جائے گی، اور پھر منانا آپ کو ہی پڑے گا 😤\nچائے بنا لیں ☕، آرام سے بیٹھیں اور پڑھنا شروع کریں۔", "کپ کیک 🧁،\n\nیاد ہے ہماری شروعات کیسے ہوئی تھی؟ سیدھی سادی سلام دعا سے نہیں، لڑائی سے! 😂\nآپ مسٹر ہیکر، میں مس ہیکر۔\nاس وقت کس نے سوچا تھا کہ جس سے اتنی بحث ہو رہی ہے، ایک دن اسی کی سالگرہ پر میں یہ سب بنا رہی ہوں گی 🙈", "ہنی بنچ 🍯،\n\nمیں ہوں ہی ایسی۔ ہنستی رہتی ہوں، بولتی رہتی ہوں، اور چین سے آپ کو بیٹھنے نہیں دیتی 🤭\nکبھی بے وقت کا مذاق، کبھی بے وجہ کی شرارت۔\nآپ سر پکڑ لیتے ہوں گے، مگر سچ بتائیں، میرے بغیر اتنی خاموشی آپ کو بھی اچھی نہیں لگے گی 😏", "ڈارلنگ 💞،\n\nاور ہاں، میں ضدی بھی ہوں۔ بہت ضدی! 😌\nجو کہہ دیا وہ کہہ دیا۔ بات منوانی ہو تو منہ بھی پھلاتی ہوں، دس بار پوچھتی بھی ہوں، اور آخر میں جیت بھی جاتی ہوں۔\nیہ ہار نہیں ہے آپ کی، اسے سمجھداری کہتے ہیں 😂\nبس اتنا جان لیں، ضد وہیں کرتی ہوں جہاں اپنا پن ہوتا ہے۔", "بزرگ 👴🏻،\n\nآج آپ ایک سال اور بڑے ہو گئے۔ گھٹنے سلامت ہیں؟ عینک تو نہیں لگ گئی؟ 🤓\nمذاق ایک طرف، آپ کی سمجھداری مجھے اچھی لگتی ہے۔\nجب میں بچوں کی طرح الجھ جاتی ہوں تو آپ کا ٹھہراؤ مجھے سنبھال لیتا ہے۔", "اور بھابھی جی 🙈،\n\nجانتی ہوں یہ پڑھ کر منہ بنے گا، اسی لیے تو لکھا ہے 😂\nآپ کو تنگ کرنا میرا پسندیدہ کام ہے، اور اس سے میں استعفیٰ دینے والی نہیں۔\nمگر جس دن آپ سچ میں اداس ہوں، اس دن کوئی شرارت نہیں، بس آرام سے آپ کی بات سنوں گی 🤍", "شہزادے 👑،\n\nلڑائیاں بھی ہوئیں، ناراضیاں بھی، مگر بات ختم نہیں ہوئی۔ ہر بار کوئی نہ کوئی واپس آ ہی گیا۔\nشاید اسی کو اپنا ہونا کہتے ہیں۔\nاگر کبھی میری کسی بات یا ضد نے آپ کا دل دکھایا ہو تو معاف کر دیجیے گا 🥺", "میرے کپ کیک 🧁،\n\nاس سال کے لیے میری دعا ہے کہ آپ کی صحت اچھی رہے، رزق میں برکت ہو، ہر محنت رنگ لائے، اور دل پر کوئی بوجھ نہ رہے 🤲🏻\nآپ ہنستے رہیں، چاہے وجہ میں ہی کیوں نہ بنوں۔\n\nاب جائیں، کیک کھائیں 🎂 اور میرا حصہ سنبھال کر رکھیں!\n\nسالگرہ بہت بہت مبارک 🎉"],
  sign: "ڈھیر سارے پیار اور تھوڑی سی ضد کے ساتھ،\n" + CONFIG.from + " 😜💗"
};

/* دعائیں */
const WISHES = [
  "شہزادے، آپ کی مسکراہٹ ہمیشہ سلامت رہے 👑😊",
  "خوشیاں آپ کا پتا پوچھتی ہوئی خود آئیں 🎈",
  "آپ کے دل کا ہر خواب سچ ہو جائے 🌠",
  "صحت، عزت اور سکون ہمیشہ آپ کے ساتھ رہیں 🤲🏻",
  "اور گندی بچی کی ہر ضد آپ مانتے رہیں 😌💗"
];

/* ہماری کہانی: ہر لائن ایک نیا صفحہ بنتی ہے (تصویر / GIF / شعر / TikTok ویڈیو) */
const Y = id => "https://avatars.mds.yandex.net/i?id=" + id + "&n=13";
const PIN = "https://i.pinimg.com/originals/09/36/78/0936780fe907a35e33b382bbd92b5592.gif";
const TEN = "https://media1.tenor.com/m/SOORvQGbZOQAAAAC/dudu-bubu.gif";
const STORY = [
  { img: "images/p01.jpg", text: "سرپرائز! آج کا دن صرف آپ کا ہے" },
  { img: "images/p02.jpg", text: "سالگرہ مبارک، اب دعا مانگ لیں" },
  { img: TEN, text: "یہ آپ کے لیے ایک چھوٹا سا چلتا پھرتا تحفہ" },
  { q: "بس آپ کا ہاتھ ہی ہے\nجسے میں ہمیشہ تھامے رکھنا چاہتی ہوں 🫶🏻", title: "روحِ مَن 🤍" },
  { img: "images/p03.jpg", text: "آپ کو بہت سارا پیار" },
  { img: Y("2a000001a2a77c963da097b70c8f6aeb2640-481173-fast-images"), text: "آپ کے ساتھ ہر لمحہ خاص ہے" },
  { img: "images/p04.jpg", text: "ایک چھوٹا سا میٹھا لمحہ" },
  { img: Y("b07501a0ed7a91e2b7ffacdada6546d1f58761e0-12532418-images-thumbs"), text: "آپ کی مسکراہٹ میری سب سے بڑی خوشی ہے" },
  { img: "images/p05.jpg", text: "آپ کو ایک بڑی سی جادو کی جپھی" },
  { q: "اس نے مجھ سے کہا کہ کبھی جدا تو نہ کرو گے\nمیں نے بھی اس سے کہہ دیا کہ!\nکبھی کوئی اپنے جسم سے روح کو جدا کرتا ہے کیا؟", title: "روحِ مَن 🤍" },
  { img: Y("292d1273548a39d56ff517bf106970e5a2f999db-4234813-images-thumbs"), text: "آپ کے بغیر سب کچھ ادھورا ہے" },
  { img: "images/p06.jpg", text: "پیار بھری شرارتیں" },
  { img: PIN, text: "آج صرف خوشیاں اور ڈھیر سارا پیار" },
  { img: Y("41bcb2fd76b5ecb625f4e027d4a1ee988bb9aff8-17020949-images-thumbs"), text: "آپ جیسا کوئی نہیں" },
  { img: "images/p07.jpg", text: "آپ سے بہت بہت بہت پیار" },
  { img: Y("106d51d25e348f180fa41fe55c3bbfbbb8d0e804-6428252-images-thumbs"), text: "ہمیشہ ایسے ہی ہنستے رہیں" },
  { q: "جاناں تیرے بغیر اس بچے جیسی ہے حالت میری\nجو ساری رات روتا ہے\nاور یہ نہیں بتا سکتا کہ درد کہاں ہے", title: "روحِ مَن 🤍" },
  { img: "images/p08.jpg", text: "ہمیشہ ساتھ رہنا" },
  { img: Y("40a4630879ae5d4774df55ab236f6cda800d463d-5518476-images-thumbs"), text: "آپ میرے دل کے بہت قریب ہیں" },
  { img: "images/p09.jpg", text: "آپ صرف میرے ہیں، گندی بچی کے، کسی اور کے نہیں! 😤" },
  { img: Y("625c856b67871f15884b7fa7bc2ef6d4c5f46988-10350577-images-thumbs"), text: "آپ کی ہر بات مجھے اچھی لگتی ہے" },
  { img: "images/p10.jpg", text: "فاصلے جتنے بھی ہوں، دل جڑے رہتے ہیں" },
  { img: Y("404b683d80ec12c23a03d150489de35589b3ef20-13190116-images-thumbs"), text: "آپ کے لیے ڈھیروں دعائیں" },
  { img: "images/p11.jpg", text: "آپ سے بات کرنا ہمیشہ اچھا لگتا ہے" },
  { img: Y("8d2caab3921eb4c824a812ae14db62041a3d560d-10385082-images-thumbs"), text: "یہ دن بار بار آئے" },
  { img: "images/p12.jpg", text: "آپ کے ساتھ چائے اور کیک کا مزہ ہی الگ ہے" },
  { img: Y("19fee55afa8f642c104719a1c7ce058584a0092e-5904657-images-thumbs"), text: "آپ کے ساتھ ہر پل یادگار ہے" },
  { img: "images/p13.jpg", text: "آپ کے ساتھ ہر سفر خوبصورت ہے" },
  { img: Y("4ace198f0019cc4d78996c742237fdd2f7dc32fe-5105957-images-thumbs"), text: "آپ ہمیشہ خوش رہیں" },
  { img: "images/p14.jpg", text: "غروبِ آفتاب، آئس کریم اور آپ کا ساتھ" },
  { img: Y("70e9f41143581edc10f65af58046d5034f76d163-4829304-images-thumbs"), text: "آپ میری دنیا کا سب سے خوبصورت حصہ ہیں" },
  { q: "میری دعا ہے کہ مولا تمہیں عمروں کے رنگ لگائے\nتمہارے بخت میں تخت ہو\nتمہاری لحد میں نور اترے\nتمہیں آبِ کوثر نصیب ہو", title: "روحِ مَن 🤍" },
  { img: Y("daefdcc98c37c7d0123a32d1086b36aa6a24a3f7-7083215-images-thumbs"), text: "آپ کی ہر خواہش پوری ہو" },
  { img: Y("370640977cfd18d286bf80e92a1a3c4e1aee593b-12498584-images-thumbs"), text: "آپ کے ساتھ دنیا اور حسین لگتی ہے" },
  { img: Y("94c9173b980e9d7f6b2f3686030c7e8448a6e49c-5233610-images-thumbs"), text: "آپ کا ساتھ سب سے بڑا تحفہ ہے" },
  { img: Y("47461ef2a672b251af959553414ee906cfdcdfeb-2834022-images-thumbs"), text: "سالگرہ مبارک، میری جان" }
];

const MONTHS = ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"];
const DAYS = ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"];

const $ = id => document.getElementById(id);
document.title = CONFIG.name + " کے لیے ایک خاص تحفہ";
$("lockTitle").textContent = CONFIG.name + "، آپ کے لیے ایک سرپرائز ہے";
$("hint").textContent = CONFIG.hint;
$("fSign").textContent = CONFIG.from;

/* ====================== کردار (اصل ڈرائنگ؛ آپ اپنی تصاویر بھی لگا سکتی ہیں) ====================== */
function charSVG(i) {
  if (CONFIG.charImages[i]) return `<img src="${CONFIG.charImages[i]}" alt="">`;
  if (i === 0) return `<svg viewBox="0 0 100 130"><ellipse cx="50" cy="104" rx="30" ry="24" fill="#fff1e0" stroke="#e2b793" stroke-width="2.5"/>
    <path d="M22 44 L26 14 L44 30 Z M78 44 L74 14 L56 30 Z" fill="#fff1e0" stroke="#e2b793" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M27 26 L30 20 L38 28Z M73 26 L70 20 L62 28Z" fill="#ffb8cf"/>
    <ellipse cx="50" cy="60" rx="34" ry="30" fill="#fff1e0" stroke="#e2b793" stroke-width="2.5"/>
    <path d="M36 32 L50 2 L64 32Z" fill="#ff6fa3" stroke="#e0467f" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="3" r="5" fill="#ffd36b"/>
    <circle cx="38" cy="60" r="3.6" fill="#4a2a2a"/><circle cx="62" cy="60" r="3.6" fill="#4a2a2a"/>
    <circle cx="30" cy="68" r="5.5" fill="#ffb8c8" opacity=".8"/><circle cx="70" cy="68" r="5.5" fill="#ffb8c8" opacity=".8"/>
    <path d="M46 66 Q50 70 54 66 Q50 74 46 66Z" fill="#e0467f"/><path d="M44 73 Q50 79 56 73" fill="none" stroke="#4a2a2a" stroke-width="2" stroke-linecap="round"/>
    <path d="M16 62 L28 64 M16 70 L28 69 M84 62 L72 64 M84 70 L72 69" stroke="#c9a083" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 100 130"><ellipse cx="50" cy="104" rx="29" ry="24" fill="#e9e0ff" stroke="#a894e6" stroke-width="2.5"/>
    <ellipse cx="34" cy="22" rx="9" ry="24" fill="#e9e0ff" stroke="#a894e6" stroke-width="2.5" transform="rotate(-8 34 22)"/><ellipse cx="66" cy="22" rx="9" ry="24" fill="#e9e0ff" stroke="#a894e6" stroke-width="2.5" transform="rotate(8 66 22)"/>
    <ellipse cx="34" cy="24" rx="4" ry="16" fill="#ffc2d8" transform="rotate(-8 34 24)"/><ellipse cx="66" cy="24" rx="4" ry="16" fill="#ffc2d8" transform="rotate(8 66 24)"/>
    <ellipse cx="50" cy="62" rx="33" ry="29" fill="#e9e0ff" stroke="#a894e6" stroke-width="2.5"/>
    <path d="M38 40 L50 14 L62 40Z" fill="#7ad0ff" stroke="#3aa0d8" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="14" r="5" fill="#ffd36b"/>
    <circle cx="38" cy="62" r="3.6" fill="#3a2a4a"/><circle cx="62" cy="62" r="3.6" fill="#3a2a4a"/>
    <circle cx="30" cy="70" r="5.5" fill="#ffb8c8" opacity=".8"/><circle cx="70" cy="70" r="5.5" fill="#ffb8c8" opacity=".8"/>
    <ellipse cx="50" cy="68" rx="3.4" ry="2.6" fill="#e0467f"/><path d="M44 74 Q50 80 56 74" fill="none" stroke="#3a2a4a" stroke-width="2" stroke-linecap="round"/></svg>`;
}
document.querySelectorAll("[data-char]").forEach(el => el.insertAdjacentHTML("afterbegin", charSVG(+el.dataset.char)));

/* ====================== تالا ====================== */
const lock = $("lock"), pinI = $("pin"), lockMsg = $("lockMsg"), cd = $("cd");
cd.style.direction = "rtl"; cd.style.unicodeBidi = "isolate";   // دن دائیں طرف سے شروع ہوں
let opened = false;

/* سجاوٹ اور بولڈ حروف (آپ کی بھیجی ہوئی لائنوں کی طرح) */
const PRE = "\u{1F338}\u{1B61}\u{1AB3}\u{131AA}", SUF = "\u{33D}\u{1D1BC}\u{1D1AC}\u{1F337}\u{20DF}\u{1F54A}\u{FE0F}";
const B = t => [...t].map(ch => { const c = ch.codePointAt(0);
  return c >= 65 && c <= 90 ? String.fromCodePoint(0x1D400 + c - 65) : c >= 97 && c <= 122 ? String.fromCodePoint(0x1D41A + c - 97) : ch; }).join("");
const deco = t => PRE + t + SUF;
const FINAL_LINES = [
  "آخرررکار وہ دن آ ہی گیا 🥳", "سالگرہ مبارک شہزادے 👑", "سالگرہ مبارک کپ کیک 🧁", "میرے ہنی بنچ 🍯", "میرے ڈارلنگ 💞",
  "بزرگ! ایک سال اور بڑے ہو گئے 👴🏻😂", "بھابھی جی، کیک تیار ہے 🙈🎂", "اللہ آپ کو ہمیشہ خوش رکھے 🤲🏻", "آپ کی مسکراہٹ سلامت رہے 😊",
  "آج کا دن صرف آپ کا ہے ✨", "میرا سکون، میرا سب کچھ 🤍", "آپ کی گندی بچی آ گئی 😜💗"
];

/* ٹیسٹ کے لیے: index.html?test=30  (30 سیکنڈ بعد کھلے)  یا  index.html?final  (آخری لائنیں فوراً) */
const QS = new URLSearchParams(location.search);
const TEST = +QS.get("test") || 0;
const TARGET = TEST ? Date.now() + TEST * 1000 : new Date(CONFIG.birthday + "T00:00:00").getTime();
const WAIT = TEST ? true : CONFIG.waitForBirthday;

function cdLabel(diff) {
  const sec = Math.ceil(diff / 1000), min = Math.ceil(diff / 60000);
  if (diff <= 60000) return deco(sec + " " + B("سیکنڈ باقی جانم"));          // آخری منٹ: سیکنڈ
  if (diff <= 3600000) return deco(min + " " + B("منٹ باقی جانم"));        // آخری گھنٹہ: منٹ (60 سے 1)
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60;
  return deco((d ? d + " " + B("دن") + " " : "") + h + " " + B("گھنٹے") + " " + m + " " + B("منٹ باقی جانم"));
}
let sawCountdown = false, finalShown = false;
function showForm() { $("pinForm").style.display = ""; $("hint").style.display = ""; }
function hideForm() { $("pinForm").style.display = "none"; $("hint").style.display = "none"; }
function playFinal() {
  if (finalShown) return; finalShown = true; hideForm();
  lockMsg.textContent = "";
  let i = 0;
  const next = () => {
    if (i >= FINAL_LINES.length) { lockMsg.textContent = "اب خفیہ کوڈ لکھیں"; showForm(); return; }
    cd.classList.remove("flip"); void cd.offsetWidth; cd.classList.add("flip", "big");
    cd.textContent = deco(B(FINAL_LINES[i++]));
    setTimeout(next, 2600);
  };
  next();
}
function tick() {
  const diff = TARGET - Date.now();
  if (diff <= 0) { if (sawCountdown && !finalShown) playFinal(); return true; }
  sawCountdown = true; cd.textContent = cdLabel(diff);
  return false;
}
if (WAIT && TARGET > Date.now()) { hideForm(); lockMsg.textContent = "سالگرہ کے انتظار میں…"; }
tick(); setInterval(tick, 1000);
if (QS.has("final")) { sawCountdown = true; playFinal(); }
$("pinForm").addEventListener("submit", e => {
  e.preventDefault();
  if (opened) return;
  if (pinI.value.trim().toUpperCase() !== CONFIG.pin.toUpperCase()) {
    lockMsg.textContent = "غلط کوڈ! ایک بار پھر کوشش کریں";
    lock.classList.remove("shake"); void lock.offsetWidth; lock.classList.add("shake"); pinI.value = ""; return;
  }
  if (WAIT && TARGET > Date.now()) { lockMsg.textContent = "ابھی سالگرہ میں وقت ہے، تھوڑا انتظار کریں"; return; }
  unlock();
});
function unlock() {
  opened = true;
  /* آواز بعد میں آخر میں لگائیں گے */
  $("padlock").classList.add("open"); lockMsg.textContent = "";
  setTimeout(() => {
    lock.classList.add("gone");
    document.body.classList.add("opening");          // پردے کھلتے ہیں اور نئی دنیا سامنے آتی ہے
    setTimeout(() => { $("welcome").classList.add("show"); confetti(); }, 1800);
  }, 900);
  setTimeout(() => {
    document.body.classList.remove("locked"); document.body.classList.add("entered");
    $("welcome").classList.remove("show");
    go(0);
  }, 6200);
}

/* ====================== مراحل کا نظام ====================== */
const DARK = [3, 8];
const BASE = 9;                                   // کل بنیادی مراحل (00 سے 08)
const TOTAL = () => BASE - 1 + STORY.length;       // کہانی کے صفحات ملا کر کل صفحات
let pageNo = 0;
function progress(n, sub) {
  pageNo = n <= 6 ? n : n === 7 ? 7 + (sub || 0) : 7 + STORY.length;
  const pct = Math.min(100, pageNo / (TOTAL() - 1) * 100);
  document.querySelector("#bar i").style.setProperty("--p", pct + "%");
  $("cnt").textContent = String(pageNo + 1).padStart(2, "0") + "/" + TOTAL();
}
let cur = -1, timers = [];
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
function go(n) {
  timers.forEach(clearTimeout); timers = [];
  document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
  $("s" + n).classList.add("active");
  document.body.classList.toggle("dk", DARK.includes(n));
  progress(n);
  heartFx.stop(); fw.stop(); balloons.stop();
  cur = n; (ENTER[n] || (() => {}))();
}
document.querySelectorAll(".next:not(.hid)").forEach(b => b.addEventListener("click", () => go(cur + 1)));
["cakeNext", "sceneNext", "heartNext", "letterNext", "wishNext"].forEach(id => $(id).addEventListener("click", () => {
  $("letterFull").classList.remove("on"); go(cur + 1);
}));
const showBtn = (id, ms) => later(() => { $(id).classList.remove("hid"); $(id).classList.add("show"); }, ms);

/* پھول کی پتیاں */
for (let i = 0; i < 14; i++) {
  const p = document.createElement("i"); p.className = "pt";
  p.style.cssText = `left:${Math.random() * 100}%;--dx:${(Math.random() - .5) * 140}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 14}s;transform:scale(${.6 + Math.random() * .8})`;
  $("petals").appendChild(p);
}

/* ---------------- جشن کی دھن (Happy Birthday) اور پھلجھڑیاں ---------------- */
let audio = null, tuneNodes = [], tuneEnd = 0, lastRain = 0;
document.addEventListener("pointerdown", () => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!audio && AC) audio = new AC();
  if (audio && audio.state === "suspended") audio.resume();
});
function stopTune() { tuneNodes.forEach(o => o.stop()); tuneNodes = []; tuneEnd = 0; }
function playTune() {
  if (!audio || Date.now() < tuneEnd) return;
  const G = 392, A = 440, Bn = 494, C = 523, D = 587, E = 659, F = 698, G2 = 784;
  const notes = [[G,.75],[G,.25],[A,1],[G,1],[C,1],[Bn,2],[G,.75],[G,.25],[A,1],[G,1],[D,1],[C,2],
    [G,.75],[G,.25],[G2,1],[E,1],[C,1],[Bn,1],[A,2],[F,.75],[F,.25],[E,1],[C,1],[D,1],[C,2]];
  let t = audio.currentTime + .1;
  const start = t;
  notes.forEach(([f, len]) => {
    const o = audio.createOscillator(), v = audio.createGain(), d = len * .45;
    o.type = "triangle"; o.frequency.value = f;
    v.gain.setValueAtTime(.001, t);
    v.gain.exponentialRampToValueAtTime(.22, t + .03);
    v.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(v); v.connect(audio.destination);
    o.start(t); o.stop(t + d);
    tuneNodes.push(o); t += d;
  });
  tuneEnd = Date.now() + (t - start) * 1000;
}
function emojiRain() {
  if (Date.now() - lastRain < 3000) return;
  lastRain = Date.now();
  const icons = pick(36);
  for (let i = 0; i < 36; i++) {
    const e = document.createElement("span");
    e.textContent = icons[i % icons.length];
    e.style.cssText = `position:fixed;top:-50px;left:${Math.random() * 95}%;font-size:${18 + Math.random() * 22}px;z-index:90;pointer-events:none`;
    document.body.appendChild(e);
    e.animate([{ transform: "translateY(0) rotate(0deg)" }, { transform: `translateY(${innerHeight + 100}px) rotate(360deg)` }],
      { duration: 2500 + Math.random() * 2500, delay: Math.random() * 1500, fill: "forwards" });
    setTimeout(() => e.remove(), 7000);
  }
}

/* ---------------- محبت بھرے ایموجیز ---------------- */
const LOVE = "💋 😘 🥰 😍 🎁 💝 💖 💗 💓 💞 💕 💘 🌹 💐 🌷 🌻 🌸 🌺 🦋 🧸 🍫 🍬 🍭 🧁 🍰 🎂 🍓 🍒 🍯 🎈 🎀 🎊 🎉 ✨ ⭐ 🌙 🌈 👑 💍 💌 🫶🏻 🫂 😜 🤭 🥹 🕊️ 🍦 ☕".split(" ");
const pick = n => [...LOVE].sort(() => Math.random() - .5).slice(0, n);
function burst() {
  pick(28).forEach(ic => {
    const e = document.createElement("span");
    e.textContent = ic;
    e.style.cssText = `position:fixed;left:50%;top:55%;font-size:${20 + Math.random() * 22}px;z-index:90;pointer-events:none`;
    document.body.appendChild(e);
    e.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: 1 },
      { transform: `translate(${(Math.random() - .5) * innerWidth}px,${(Math.random() - .7) * innerHeight}px) scale(1.3) rotate(${(Math.random() - .5) * 180}deg)`, opacity: 0 }],
      { duration: 1800 + Math.random() * 1200, easing: "ease-out", fill: "forwards" });
    setTimeout(() => e.remove(), 3200);
  });
}

/* ---------------- کنفیٹی ---------------- */
const fc = $("fx"), fcx = fc.getContext("2d");
let parts = [], fxOn = false;
function confetti() {
  playTune(); emojiRain();
  fc.width = innerWidth; fc.height = innerHeight;
  const cols = ["#ff7ab8", "#b79cff", "#ffd9a0", "#ffffff", "#e11d48"];
  for (let i = 0; i < 150; i++) parts.push({ x: innerWidth / 2, y: innerHeight * .45, vx: (Math.random() - .5) * 15, vy: -Math.random() * 14 - 3, s: 5 + Math.random() * 6, c: cols[i % 5], r: Math.random() * 6, vr: (Math.random() - .5) * .4 });
  if (!fxOn) { fxOn = true; requestAnimationFrame(fxFrame); }
}
function fxFrame() {
  fcx.clearRect(0, 0, fc.width, fc.height);
  parts.forEach(p => { p.vy += .32; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; fcx.save(); fcx.translate(p.x, p.y); fcx.rotate(p.r); fcx.fillStyle = p.c; fcx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); fcx.restore(); });
  parts = parts.filter(p => p.y < fc.height + 30);
  if (parts.length) requestAnimationFrame(fxFrame); else fxOn = false;
}

/* ====================== 01 : تاریخ ====================== */
function buildCalendar() {
  const d = CONFIG.birthday ? new Date(CONFIG.birthday + "T00:00:00") : new Date();
  const y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
  $("calHead").textContent = MONTHS[m] + " " + y;
  let h = DAYS.map(x => `<b>${x}</b>`).join("");
  const first = new Date(y, m, 1).getDay(), len = new Date(y, m + 1, 0).getDate();
  for (let i = 0; i < first; i++) h += "<span></span>";
  for (let i = 1; i <= len; i++) h += `<span class="${i === day ? "me" : ""}">${i}</span>`;
  $("calGrid").innerHTML = h;
  $("dateBig").textContent = String(day).padStart(2, "0") + " · " + String(m + 1).padStart(2, "0") + " · " + y;
}

/* ====================== 02 : کیک ====================== */
let cakeStep = 0;
const say = (id, txt, ms = 2600) => { const b = $(id); b.textContent = txt; b.classList.add("show"); later(() => b.classList.remove("show"), ms); };
function initCake() {
  cakeStep = 0;
  $("flames").classList.remove("out"); $("knife").className = ""; $("slice").classList.remove("cut");
  $("cakeBtn").style.display = ""; $("cakeBtn").textContent = "شمعیں بجھائیں"; $("cakeNext").classList.add("hid");
  $("cakeTip").textContent = "پہلے دعا مانگیں، پھر شمعیں بجھائیں";
  resetBlow();
  later(() => say("bub0", "شہزادے، پہلے دعا مانگیں! 🤲🏻"), 800);
}
$("cakeBtn").addEventListener("click", () => {
  if (cakeStep === 0) {
    cakeStep = 1; $("flames").classList.add("out");
    $("cakeTip").textContent = "واہ! اب کیک کاٹنے کی باری ہے";
    $("cakeBtn").textContent = "کیک کاٹیں";
    say("bub1", "واہ بزرگ، پھونک میں دم ہے! 😂");
  } else if (cakeStep === 1) {
    cakeStep = 2; $("cakeBtn").style.display = "none";
    $("knife").classList.add("in");
    later(() => { $("slice").classList.add("cut"); $("knife").className = "up"; confetti(); }, 1000);
    later(() => { say("bub0", "سالگرہ مبارک کپ کیک! 🧁", 3200); $("cakeTip").textContent = "پہلا ٹکڑا آپ کا، باقی سارا گندی بچی کا 😜"; }, 1500);
    later(() => say("bub1", "ہنی بنچ، منہ میٹھا کریں! 🍯", 3200), 3200);
    showBtn("cakeNext", 3600);
  }
});

/* ---------- فون پر پھونک مار کر شمعیں بجھانا ---------- */
const blowBtn = document.createElement("button");
blowBtn.type = "button"; blowBtn.className = "btn"; blowBtn.style.cssText = "display:none;margin:8px auto";
$("cakeBtn").before(blowBtn);
const BLOW_IDLE = "🎤 پھونک مار کر بجھائیں";
const BLOW_LEVEL = 0.18;   // پھونک نہ پکڑے تو 0.12 کر دیں، خود بخود بجھ جائے تو 0.25
let mic = null;
function stopMic() {
  if (!mic) return;
  clearInterval(mic.timer); mic.stream.getTracks().forEach(t => t.stop()); mic.ctx.close(); mic = null;
}
function resetBlow() {
  stopMic(); blowBtn.textContent = BLOW_IDLE; blowBtn.disabled = false; blowBtn.style.display = "block";
}
blowBtn.addEventListener("click", async () => {
  if (cakeStep !== 0 || mic) return;
  blowBtn.disabled = true; blowBtn.textContent = "مائیک کی اجازت دیں…";
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  } catch (e) {
    blowBtn.textContent = "مائیک نہیں چلا، نیچے والا بٹن دبائیں 👇";
    return;
  }
  if (cur !== 2 || cakeStep !== 0) { stream.getTracks().forEach(t => t.stop()); return; }
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  const an = ctx.createAnalyser(); an.fftSize = 1024;
  ctx.createMediaStreamSource(stream).connect(an);
  const data = new Uint8Array(an.fftSize);
  let hits = 0;
  blowBtn.textContent = "اب زور سے پھونک ماریں 🌬️";
  mic = { stream, ctx, timer: setInterval(() => {
    if (cur !== 2 || cakeStep !== 0) return stopMic();
    an.getByteTimeDomainData(data);
    let sum = 0;
    for (const v of data) sum += ((v - 128) / 128) ** 2;
    hits = Math.sqrt(sum / data.length) > BLOW_LEVEL ? hits + 1 : 0;
    if (hits >= 4) { stopMic(); $("cakeBtn").click(); }
  }, 60) };
});
$("cakeBtn").addEventListener("click", () => { stopMic(); blowBtn.style.display = "none"; });

/* ====================== 03 : جوڑے کا منظر ====================== */
/* منظر couple.js خود چلاتی ہے */
function initScene() { $("sceneNext").classList.add("hid"); showBtn("sceneNext", 16000); }

/* ====================== 04 : ستاروں کا دل ====================== */
const heartFx = (() => {
  const cv = $("heartCv"), c = cv.getContext("2d");
  let on = false, raf = 0, P = [], w = 0, h = 0, dpr = 1, t0 = 0, cx = 0, cy = 0, tx = 0, ty = 0, drag = false, rot = 0, spin = .7, lastT = 0;
  const COLS = ["#e11d48", "#f43f5e", "#be123c", "#fb7185", "#9f1239", "#ff5c8a"];
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1);
    const r = cv.getBoundingClientRect(); w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr; cx = tx = w / 2; cy = ty = h / 2;
  }
  function make() {
    const n = w < 500 ? 1600 : 2600; P = [];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, inner = Math.random() < .18 ? Math.sqrt(Math.random()) : 1;
      const x = 16 * Math.pow(Math.sin(a), 3) * inner, y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * inner;
      const j = inner === 1 ? (Math.random() - .5) * 1.1 : 0;
      P.push({ x: x + j, y: y + j, z: (Math.random() - .5) * 9 * (1 - Math.abs(x) / 20), sx: (Math.random() - .5) * 60, sy: (Math.random() - .5) * 60, sz: (Math.random() - .5) * 30,
        d: Math.random() * 1.6, r: .7 + Math.random() * 1.7, col: COLS[i % 6], ph: Math.random() * 6.28 });
    }
  }
  function frame(now) {
    if (!on) return;
    const t = (now - t0) / 1000, dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
    const U = Math.min(w / 36, h / 34);
    cx += (tx - cx) * .12; cy += (ty - cy) * .12;
    if (!drag && t > 6) { tx = w / 2; ty = h / 2; }
    rot += dt * (drag ? 2.2 : spin);
    const cs = Math.cos(rot), sn = Math.sin(rot), beat = 1 + .035 * Math.sin(t * 3.2);
    for (const p of P) {
      const k = Math.min(1, Math.max(0, (t - .3 - p.d) / 2.6)), e = 1 - Math.pow(1 - k, 3);
      const x = (p.sx + (p.x - p.sx) * e) * beat, y = (p.sy + (p.y - p.sy) * e) * beat, z = p.sz + (p.z - p.sz) * e;
      const X = x * cs + z * sn, Z = -x * sn + z * cs;
      const s = 60 / (60 + Z * 1.4);
      const px = cx + X * U * s + Math.sin(t * 1.5 + p.ph) * .6, py = cy + (y * U - 1.5 * U) * s + Math.cos(t * 1.3 + p.ph) * .6;
      c.globalAlpha = (.35 + .65 * s * .8) * Math.min(1, k + .25);
      c.fillStyle = p.col; c.beginPath(); c.arc(px, py, p.r * s * (U / 9 + .5), 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  const pos = e => { const r = cv.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
  cv.addEventListener("pointerdown", e => { drag = true; pos(e); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => { if (drag) pos(e); });
  ["pointerup", "pointercancel"].forEach(ev => cv.addEventListener(ev, () => { drag = false; }));
  return {
    start() { size(); make(); on = true; t0 = lastT = performance.now(); rot = 0; raf = requestAnimationFrame(frame); },
    stop() { on = false; cancelAnimationFrame(raf); }
  };
})();

/* ====================== 05 : خط ====================== */
let letterOpened = false;
function initLetter() {
  letterOpened = false;
  $("env").classList.remove("open"); $("letterFull").classList.remove("on");
  $("envTip").style.visibility = "visible";
  $("lGreet").textContent = ""; $("lBody").textContent = ""; $("lSign").textContent = ""; $("letterNext").classList.add("hid");
  lTurn++; if (typeof lNext !== "undefined") lNext.style.display = "none";
}
const lNext = document.createElement("button");
lNext.type = "button"; lNext.className = "btn"; lNext.style.cssText = "display:none;margin:10px auto";
$("lSign").before(lNext);
$("lBody").style.whiteSpace = "pre-line";
let lPage = 0, lTurn = 0;
function writePage() {
  const turn = ++lTurn, text = LETTER.pages[lPage], words = text.split(" "), body = $("lBody");
  let i = 0, done = false;
  lNext.style.display = "none"; $("lSign").textContent = "";
  $("letterFull").scrollTop = 0;
  const finish = () => {
    if (done || turn !== lTurn) return;
    done = true; body.textContent = text;
    if (lPage < LETTER.pages.length - 1) {
      lNext.textContent = "اگلا ورق 📄 (" + (lPage + 1) + "/" + LETTER.pages.length + ")";
      lNext.style.display = "block";
    } else { $("lSign").textContent = LETTER.sign; showBtn("letterNext", 800); confetti(); }
  };
  body.onclick = finish;
  const type = () => {
    if (done || turn !== lTurn) return;
    body.textContent = words.slice(0, ++i).join(" ");
    if (i < words.length) later(type, 80); else finish();
  };
  type();
}
lNext.addEventListener("click", () => { lPage++; writePage(); });
$("env").addEventListener("click", () => {
  if (letterOpened) return; letterOpened = true;
  $("env").classList.add("open"); $("envTip").style.visibility = "hidden";
  later(() => {
    $("letterFull").classList.add("on"); $("lGreet").textContent = LETTER.greet;
    lPage = 0; later(writePage, 700);
  }, 1700);
});

/* ====================== 06 : دعائیں اور غبارے ====================== */
const balloons = (() => {
  let iv = 0;
  const COLS = ["#ff5c8a", "#b79cff", "#ffd36b", "#7ad0ff", "#ff8a5c", "#e11d48"];
  function one() {
    const b = document.createElement("div"), col = COLS[Math.floor(Math.random() * COLS.length)];
    b.className = "bl";
    b.style.cssText = `left:${Math.random() * 90}%;--c:${col};--d:${7 + Math.random() * 5}s;--sw:${(Math.random() - .5) * 90}px;transform:scale(${.8 + Math.random() * .6})`;
    b.addEventListener("pointerdown", e => {
      const r = b.getBoundingClientRect();
      for (let i = 0; i < 7; i++) {
        const s = document.createElement("span"); s.className = "pop"; s.textContent = "❤";
        s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--c:${col};--x:${(Math.random() - .5) * 120}px;--y:${-30 - Math.random() * 90}px`;
        document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
      }
      b.remove();
    });
    document.body.appendChild(b); setTimeout(() => b.remove(), 12500);
  }
  return { start() { one(); iv = setInterval(one, 650); }, stop() { clearInterval(iv); document.querySelectorAll(".bl").forEach(b => b.remove()); } };
})();
function initWishes() {
  const box = $("wishes"); box.innerHTML = "";
  WISHES.forEach((w, i) => { const d = document.createElement("div"); d.className = "wish"; d.textContent = w; box.appendChild(d); later(() => d.classList.add("in"), 700 + i * 900); });
  $("wishNext").classList.add("hid"); showBtn("wishNext", 700 + WISHES.length * 900); balloons.start();
}

/* ====================== 07 : ہماری کہانی ====================== */
let si = 0, storyTurn = 0;

/* ویڈیو پلیئر (اپنی فائلوں کے لیے) */
const vid = document.createElement("video");
vid.controls = true; vid.loop = true; vid.playsInline = true;
vid.style.cssText = "display:none;width:100%;max-height:65vh;border-radius:16px;margin:auto";
$("stImg").after(vid);
$("stNo").dir = "ltr";
const ytBox = document.createElement("iframe");
ytBox.allow = "autoplay; encrypted-media; fullscreen";
ytBox.style.cssText = "display:none;width:100%;max-width:325px;height:578px;border:0;border-radius:16px;margin:auto";
vid.after(ytBox);
const watch = document.createElement("a");
watch.className = "btn";
watch.target = "_blank";
watch.rel = "noopener";
watch.textContent = "▶ ویڈیو دیکھیں";
watch.style.cssText = "display:none;width:fit-content;margin:12px auto;text-decoration:none";
$("stCap").after(watch);
const ex = document.createElement("div");          // نئے صفحوں (وجوہات، خط، کاؤنٹر، ٹائم لائن) کی جگہ
ex.id = "stExtra";
$("stCap").after(ex);
function hideVideo() { watch.style.display = "none"; vid.pause(); vid.style.display = "none"; ytBox.style.display = "none"; ytBox.src = "about:blank"; }
function playVideo(src) {
  vid.src = src;
  vid.style.display = "block";
  vid.muted = false;
  vid.play().catch(() => { vid.muted = true; vid.play().catch(() => {}); });
}

/* تصویر لوڈ نہ ہو تو کیپشن سے ملتی جلتی اینیمیشن */
const scene = document.createElement("div");
scene.className = "scene";
$("stImg").after(scene);
const SCENES = [
  [/سالگرہ|کیک|دعا مانگ/, ["🎂", "🎉", "🎈", "🕯️", "🎁"]],
  [/چائے/, ["☕", "🍰", "🫖", "🍪", "💕"]],
  [/غروب|آئس کریم/, ["🌅", "🍦", "🧡", "🐚", "✨"]],
  [/سفر|فاصلے/, ["✈️", "🗺️", "🧭", "💌", "🌍"]],
  [/دعا/, ["🤲🏻", "🕊️", "🌙", "⭐", "🤍"]],
  [/جپھی|ساتھ|قریب/, ["🫂", "🧸", "💞", "🤍", "🫶🏻"]],
  [/مسکراہٹ|ہنس|شرارت/, ["😊", "😜", "🤭", "🌻", "✨"]],
  [/./, ["💖", "🌸", "🦋", "✨", "🎀"]]
];
function showScene(text) {
  const main = SCENES.find(x => x[0].test(text || ""))[1];
  const icons = [main[0], ...pick(16)];
  scene.innerHTML = `<b>${icons[0]}</b>` + Array.from({ length: 16 }, (_, k) =>
    `<i style="left:${Math.random() * 90}%;animation-duration:${3 + Math.random() * 4}s;animation-delay:${-Math.random() * 6}s">${icons[k % icons.length]}</i>`).join("");
  scene.style.display = "block";
}

function showStory(i) {
  const turn = ++storyTurn;
  const f = $("frame"), im = $("stImg"), miss = $("stMiss"), btn = $("stNext");
  f.classList.add("out");
  btn.disabled = true;
  hideVideo();
  stopTune();
  scene.style.display = "none";

  later(() => {
    const it = STORY[i];
    let done = false;
    const ready = ok => {
      if (done || turn !== storyTurn) return;
      done = true;
      if (!it.q && !it.kind) {
        im.style.display = ok ? "" : "none";
        miss.textContent = "";
        miss.classList.remove("on");
        if (!ok) showScene(it.text);
      }
      f.classList.remove("out");
      const wait = it.kind === "yn" && !it.done;
      btn.disabled = wait;
      btn.style.display = wait ? "none" : "";
    };

    f.classList.toggle("qt", !!it.q && !it.kind);
    f.classList.toggle("k", !!it.kind);
    ex.innerHTML = "";
    miss.classList.remove("on");
    $("stTitle").textContent = (it.q || it.kind) ? (it.title || "") : "ہماری کہانی";
    $("stCap").textContent = it.q || it.text || "";
    $("stNo").textContent = (i + 1) + " / " + STORY.length;
    btn.textContent = i === STORY.length - 1 ? "آخری صفحہ ←" : "آگے ←";
    progress(7, i);

    if (it.video) playVideo(it.video);
    if (it.link) { watch.href = it.link; watch.style.display = "block"; }
    if (it.yt) { ytBox.src = "https://www.youtube.com/embed/" + it.yt + "?autoplay=1&playsinline=1&rel=0"; ytBox.style.display = "block"; }

    if (it.kind) {
      im.style.display = "none";
      RENDER[it.kind](it, ex);
      ready(true);
    } else if (it.q) {
      im.style.display = "none";
      ready(true);
    } else {
      im.style.display = "";
      im.onload = () => ready(true);
      im.onerror = () => ready(false);
      im.src = it.img;
      later(() => ready(im.complete && im.naturalWidth > 0), 10000);
    }

    const next = STORY[i + 1];
    if (next && next.img) new Image().src = next.img;
  }, 450);
}
function initStory() { si = 0; showStory(0); }
$("stNext").addEventListener("click", () => {
  if (si < STORY.length - 1) showStory(++si); else { hideVideo(); go(8); }
});

/* ====================== 08 : اختتام ====================== */
const fw = (() => {
  const cv = $("fw"), c = cv.getContext("2d");
  let on = false, raf = 0, ps = [], nextB = 0, dpr = 1;
  function burst(x, y) {
    const col = `hsl(${320 + Math.random() * 50},100%,${65 + Math.random() * 15}%)`, n = 46;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, v = 1.5 + Math.random() * 3.2; ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, col }); }
  }
  function frame(now) {
    if (!on) return;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    if (now > nextB) { burst(Math.random() * innerWidth, Math.random() * innerHeight * .55 + 40); nextB = now + 600 + Math.random() * 800; }
    ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .035; p.vx *= .985; p.l -= .011; c.globalAlpha = Math.max(0, p.l); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, 2, 0, 6.283); c.fill(); });
    c.globalAlpha = 1; ps = ps.filter(p => p.l > 0);
    raf = requestAnimationFrame(frame);
  }
  return {
    start() { dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ps = []; on = true; nextB = 0; raf = requestAnimationFrame(frame); },
    stop() { on = false; cancelAnimationFrame(raf); }
  };
})();
function initFinale() {
  fw.start(); confetti(); balloons.start();
  const f0 = $("fb0"), f1 = $("fb1"), lines = [["شہزادے، سالگرہ مبارک! 👑", "گندی بچی کی طرف سے ڈھیر سارا پیار 💗"], ["بزرگ، مبارک ہو! 👴🏻🎂", "کیک اکیلے مت کھانا 😤"], ["ہنی بنچ، آپ بہت خاص ہیں 🍯", "ہمیشہ یونہی مسکرائیں 😊"]];
  let k = 0;
  const loop = () => {
    const L = lines[k++ % lines.length];
    f0.textContent = L[0]; f0.classList.add("show"); f1.classList.remove("show");
    later(() => { f0.classList.remove("show"); f1.textContent = L[1]; f1.classList.add("show"); }, 2400);
    later(loop, 5000);
  };
  loop();
}
$("replay").addEventListener("click", () => go(1));

/* ====================== ہر مرحلے کا آغاز ====================== */
const ENTER = {
  0() { later(() => go(1), 3400); },
  1() { buildCalendar(); },
  2() { initCake(); },
  3() { initScene(); },
  4() { $("heartNext").classList.add("hid"); heartFx.start(); showBtn("heartNext", 9000); },
  5() { initLetter(); },
  6() { initWishes(); },
  7() { initStory(); },
  8() { initFinale(); }
};

/* ====================== کہانی: اپنی تصویروں والے صفحے برقرار ہیں، ان کے بیچ نئے صفحے ====================== */

[
  "کچھ لوگ زندگی میں آتے ہیں\nاور زندگی خوبصورت ہو جاتی ہے",
  "آپ کی ہنسی\nمیرے ہر دن کی سب سے پیاری آواز ہے",
  "دعا ہے کہ آپ کی آنکھوں میں\nہمیشہ خوشی چمکتی رہے",
  "آپ پاس ہوں یا دور\nمیری دعاؤں میں ہمیشہ شامل ہیں",
  "آپ صرف ایک نام نہیں\nمیرے دل کا سکون ہیں",
  "جو خواب آپ دیکھیں\nاللہ اسے پورا کرے",
  "ہر مشکل آسان ہو\nہر راستہ آپ کے لیے روشن ہو",
  "آپ کے ساتھ\nعام سا دن بھی خاص لگتا ہے",
  "شکریہ\nمیری زندگی میں ہونے کے لیے",
  "یہ سال آپ کے لیے\nڈھیروں خوشیاں لے کر آئے"
].forEach((q, j) => STORY.splice(Math.min(2 + j * 3, STORY.length), 0, { q, title: "آپ کے لیے 🤍" }));

/* ====================== آپ کی اپنی ویڈیوز ====================== */
const MY_VIDEOS = 0;   // videos فولڈر میں جتنی ویڈیوز ہوں (1.mp4 ، 2.mp4 ...) وہ گنتی لکھیں
for (let n = MY_VIDEOS; n >= 1; n--) {
  const at = Math.round(n * (STORY.length - 1) / (MY_VIDEOS + 1));
  STORY.splice(at, 0, { video: "videos/" + n + ".mp4", q: "ہماری یادیں", title: "ہماری کہانی" });
}

/* ====================== YouTube ویڈیوز ====================== */
const YT_LINKS = [
  // "https://youtube.com/shorts/XXXXXXXXXXX",
];
YT_LINKS.forEach((link, j) => {
  const m = link.match(/(?:youtu\.be\/|shorts\/|[?&]v=)([\w-]{11})/);
  if (m) STORY.splice(Math.min(STORY.length - 1, 3 + j * 4), 0, { yt: m[1], q: "ہماری یادیں", title: "ہماری کہانی" });
});

/* ہر ویڈیو کا کیپشن، لنکس کی ترتیب کے مطابق (یہاں سے بدلیں) */
const TT_CAPTIONS = [
  "ایک پیاری سی یاد 🌸",
  "آپ کے نام 💌",
  "آپ دل کے بہت قریب ہیں 🤍",
  "آپ میرا سکون ہیں 🌙",
  "یہ لمحہ صرف آپ کے لیے ✨",
  "آپ کی مسکراہٹ سلامت رہے 😊",
  "میری ہر دعا میں آپ 🤲🏻",
  "آپ جیسا کوئی نہیں 👑",
  "آپ سے ہی میری خوشی ہے 💗",
  "ہمیشہ ہنستے رہیں 🌷",
  "آپ میری دنیا ہیں 🌍",
  "دل سے دل تک 🫶🏻",
  "کچھ باتیں بس محسوس ہوتی ہیں 🥹",
  "آپ کا ساتھ سب سے پیارا 🫂",
  "اللہ آپ کو خوش رکھے 🤍",
  "آپ بہت خاص ہیں ⭐",
  "یادیں جو دل میں رہتی ہیں 🎀",
  "آپ کے لیے ڈھیر سارا پیار ❤️",
  "ہر دن آپ کے نام 🌼",
  "آپ کی خوشی، میری خوشی 🦋",
  "فاصلے ہوں پر دل پاس رہے 💫",
  "شکریہ میری زندگی میں آنے کے لیے 💐",
  "یہ سال آپ کا ہو 🎉",
  "سالگرہ مبارک، میری جان 🎂",
];
/* ====================== TikTok ویڈیو لنکس (بٹن دبانے پر TikTok کھلے گا) ====================== */
const TT_LINKS = [
  "7225666942516923654", "7242729639540477189", "7250872345924029701", "7258335087224294661",
  "7258656684237688070", "7529912894809640200", "7532512504350510354", "7635295681741065492",
  "7646074910858595604", "7658573760479448341", "7663182781182217492", "7664256324850568469",
  "7667194026990325012", "7675019608440507668", "7676878298135219476", "7678740875173825813",
  "7679311016362020117", "7680002746023513364", "7683037918083976468", "7683441298900126996",
  "7687861378035600660", "7688606638076431637", "7708760991214996756", "7718343119929888021",
];
const ttGap = (STORY.length - 1) / TT_LINKS.length;
for (let j = TT_LINKS.length - 1; j >= 0; j--) {
  STORY.splice(Math.min(STORY.length - 1, Math.round((j + 1) * ttGap)), 0,
    { link: "https://www.tiktok.com/@shakoor_999/video/" + TT_LINKS[j], q: TT_CAPTIONS[j], title: "ہماری کہانی" });
}

/* ====================== نیا حصہ: وجوہات، لفافے، کاؤنٹر، ٹائم لائن، راز، آواز ====================== */

/* آپ کو چاہنے کی 100 وجوہات (ہر وجہ سے پہلے خود "کیونکہ" لگ جاتا ہے) */
const REASONS = [["💘 محبت والی وجہ", "آپ کا نام سنتے ہی دل خوش ہو جاتا ہے 🥰"],
  ["😂 مزے والی وجہ", "آپ کو بزرگ کہنے کا لطف ہی الگ ہے 👴🏻"],
  ["🌹 رومانوی وجہ", "آپ کی مسکراہٹ چاند سے مقابلہ کر سکتی ہے 🌙"],
  ["🤗 خیال والی وجہ", "آپ پوچھتے ہیں کہ کھانا کھایا یا نہیں 🍽️"],
  ["😤 ضد والی وجہ", "میں ضد کروں تو آخر مان جاتے ہیں 😌"],
  ["🤲🏻 دعا", "اللہ آپ کو لمبی، صحت والی زندگی دے 🌿"],
  ["💘 محبت والی وجہ", "آپ میرے دن کا سب سے پیارا حصہ ہیں 🌸"],
  ["😂 مزے والی وجہ", "بھابھی کہوں تو آپ کا منہ دیکھنے والا ہوتا ہے 🙈"],
  ["🌹 رومانوی وجہ", "بارش ہو تو دل چاہتا ہے آپ سے باتیں ہوں 🌧️"],
  ["🤗 خیال والی وجہ", "میری آواز سے پہچان لیتے ہیں کہ کچھ ہوا ہے 🔍"],
  ["😤 ضد والی وجہ", "میرا پھولا ہوا منہ آپ سے برداشت نہیں ہوتا 😗"],
  ["🤲🏻 دعا", "آپ کے رزق اور وقت میں برکت ہو 🌾"],
  ["💘 محبت والی وجہ", "ہزار لوگوں میں بھی مجھے آپ ہی یاد آتے ہیں 💭"],
  ["😂 مزے والی وجہ", "آپ لڑائی میں بھی مجھ سے ہار جاتے ہیں 🏆"],
  ["🌹 رومانوی وجہ", "چائے کی پہلی چسکی جیسا سکون آپ میں ہے ☕"],
  ["🤗 خیال والی وجہ", "روتے ہوئے کو ہنسانا آپ کو آتا ہے 🥹"],
  ["😤 ضد والی وجہ", "میں دس بار پوچھوں تو گیارہویں بار بھی جواب دیتے ہیں 🔁"],
  ["🤲🏻 دعا", "ہر بری نظر آپ سے دور رہے 🧿"],
  ["💘 محبت والی وجہ", "آپ سے بات نہ ہو تو دن ادھورا لگتا ہے 🥺"],
  ["😂 مزے والی وجہ", "میرے بے تکے لطیفے جھیل لیتے ہیں 🤡"],
  ["🌹 رومانوی وجہ", "آپ کا \"کیسی ہو\" پورے دن کی تھکن اتار دیتا ہے 🫧"],
  ["🤗 خیال والی وجہ", "میری لمبی کہانیاں بھی سن لیتے ہیں 👂🏻"],
  ["😤 ضد والی وجہ", "میرے نخرے اٹھانے کی ہمت رکھتے ہیں 🏋🏻"],
  ["🤲🏻 دعا", "آپ کے اپنے ہمیشہ سلامت اور ساتھ رہیں 👨‍👩‍👦"],
  ["💘 محبت والی وجہ", "آپ میری دعاؤں میں پہلے نمبر پر ہیں 🤲🏻"],
  ["😂 مزے والی وجہ", "مجھے تنگ کرنے کے لیے آپ سے اچھا کوئی نہیں 😝"],
  ["🌹 رومانوی وجہ", "ہر خوبصورت غروب آپ کی یاد دلاتا ہے 🌅"],
  ["🤗 خیال والی وجہ", "طبیعت خراب ہو تو فکر مند ہو جاتے ہیں 🌡️"],
  ["😤 ضد والی وجہ", "میں روٹھوں تو منانے آ جاتے ہیں 🌹"],
  ["🤲🏻 دعا", "آپ کا دل کبھی نہ ٹوٹے 🕯️"],
  ["💘 محبت والی وجہ", "آپ کے ساتھ میں جیسی ہوں ویسی رہ سکتی ہوں 🫶🏻"],
  ["😂 مزے والی وجہ", "آپ سنجیدہ ہوں تو مجھے اور ہنسی آتی ہے 🤭"],
  ["🌹 رومانوی وجہ", "آپ کے ساتھ بوڑھے ہونے کی دعا اچھی لگتی ہے 👵🏻👴🏻"],
  ["🤗 خیال والی وجہ", "غلطی پر سمجھاتے ہیں، چھوڑ کر نہیں جاتے 🤝"],
  ["😤 ضد والی وجہ", "میری \"ابھی کے ابھی\" والی فرمائش سن لیتے ہیں ⏰"],
  ["🤲🏻 دعا", "آپ کی محنت کو کامیابی ملے 🏅"],
  ["💘 محبت والی وجہ", "آپ کی خوشی دیکھ کر میرا دل بھر جاتا ہے 💗"],
  ["😂 مزے والی وجہ", "مسٹر ہیکر ہو کر بھی میرا دل ہیک ہونے سے نہ بچا سکے 💻"],
  ["🌹 رومانوی وجہ", "آپ کی آنکھوں میں مجھے اپنا گھر نظر آتا ہے 🏡"],
  ["🤗 خیال والی وجہ", "آپ کے پاس میری باتیں محفوظ رہتی ہیں 🔐"],
  ["😤 ضد والی وجہ", "بحث کے بعد بھی بات بند نہیں رکھتے 📞"],
  ["🤲🏻 دعا", "آپ کو ہر حال میں سکون نصیب ہو 🕌"],
  ["💘 محبت والی وجہ", "شہزادے، دل کی ریاست آپ ہی کے نام ہے 👑"],
  ["😂 مزے والی وجہ", "آپ کا غصہ غبارے جیسا ہے، پھولا اور پھس 🎈"],
  ["🌹 رومانوی وجہ", "میرے خواب آپ کے ذکر سے رنگین ہوتے ہیں 🌈"],
  ["🤗 خیال والی وجہ", "جب ہمت ٹوٹے تو حوصلہ دیتے ہیں 💪🏻"],
  ["😤 ضد والی وجہ", "مجھے گندی بچی ہونے کی پوری آزادی ہے 😜"],
  ["🤲🏻 دعا", "آپ کی ہر جائز خواہش پوری ہو 🌠"],
  ["💘 محبت والی وجہ", "آپ میرا سکون بھی ہیں اور ہلچل بھی 🌊"],
  ["😂 مزے والی وجہ", "آپ کو منانے کے لیے ایک میٹھی بات کافی ہے 🍬"],
  ["🌹 رومانوی وجہ", "آپ کا ہاتھ تھام کر لمبی سیر کا دل کرتا ہے 🚶🏻‍♀️"],
  ["🤗 خیال والی وجہ", "دیر تک جاگوں تو سونے کا کہتے ہیں 🌙"],
  ["😤 ضد والی وجہ", "میری الٹی منطق پر بھی سر ہلا دیتے ہیں 🙃"],
  ["🤲🏻 دعا", "آپ دنیا اور آخرت دونوں میں سرخرو ہوں ✨"],
  ["💘 محبت والی وجہ", "کپ کیک سے زیادہ میٹھا بس آپ کا ہنسنا ہے 🧁"],
  ["😂 مزے والی وجہ", "آپ سوچتے ہیں بحث جیت گئے، کتنے معصوم ہیں 😌"],
  ["🌹 رومانوی وجہ", "تاروں بھری رات میں بھی نظر آپ کو ڈھونڈتی ہے ⭐"],
  ["🤗 خیال والی وجہ", "میری چھوٹی خوشی کو بھی بڑا سمجھتے ہیں 🎈"],
  ["😤 ضد والی وجہ", "میں جو نام رکھوں، جواب دے ہی دیتے ہیں 📛"],
  ["🤲🏻 دعا", "اور اللہ آپ کو گندی بچی برداشت کرنے کا صبر دے 😂🤲🏻"],
  ["💘 محبت والی وجہ", "آپ کا ہونا کسی تحفے سے کم نہیں 🎁"],
  ["😂 مزے والی وجہ", "آپ کے بغیر میں تنگ کسے کروں گی؟ 🤷🏻‍♀️"],
  ["🌹 رومانوی وجہ", "آپ وہ دعا ہیں جو بار بار مانگنے کو دل کرے 🤲🏻"],
  ["🤗 خیال والی وجہ", "مجھے عزت سے بلاتے اور سنتے ہیں 🌷"],
  ["😤 ضد والی وجہ", "میری فرمائشوں کی فہرست دیکھ کر بھاگتے نہیں 📜"],
  ["💘 محبت والی وجہ", "میری ہر اچھی خبر سب سے پہلے آپ کو ڈھونڈتی ہے 📩"],
  ["😂 مزے والی وجہ", "کیک دیکھ کر آپ کی سنجیدگی غائب ہو جاتی ہوگی 🎂"],
  ["🌹 رومانوی وجہ", "آپ کے نام کے ساتھ اپنا نام اچھا لگتا ہے 💍"],
  ["🤗 خیال والی وجہ", "بزرگ والی نصیحتیں کام بھی آ جاتی ہیں 👴🏻"],
  ["😤 ضد والی وجہ", "آپ جانتے ہیں کہ میری ضد میں بھی پیار ہے 💗"],
  ["💘 محبت والی وجہ", "آپ کی آواز میں اپنا پن ملتا ہے 🎧"],
  ["😂 مزے والی وجہ", "آپ میرے ذاتی تفریحی چینل ہیں 📺"],
  ["🌹 رومانوی وجہ", "خوشبو کی طرح آپ کی یاد ساتھ رہتی ہے 🌺"],
  ["🤗 خیال والی وجہ", "میرے خاموش ہونے کو نظر انداز نہیں کرتے 🤍"],
  ["😤 ضد والی وجہ", "آخری بات میری ہو، یہ اصول آپ سیکھ رہے ہیں 🎓"],
  ["💘 محبت والی وجہ", "آپ دور ہوں تو بھی دل آس پاس ہی گھومتا ہے 🧭"],
  ["😂 مزے والی وجہ", "شہزادے ہیں مگر نخرے بادشاہوں والے 🤴🏻"],
  ["🌹 رومانوی وجہ", "آپ سے نکاح سا پکا دل کا رشتہ چاہیے مجھے 🤍"],
  ["🤗 خیال والی وجہ", "مشکل بات کو آسان کر کے بتاتے ہیں 🧩"],
  ["💘 محبت والی وجہ", "آپ میری کہانی کا سب سے پسندیدہ صفحہ ہیں 📖"],
  ["😂 مزے والی وجہ", "آپ کی پرانی باتیں مجھے سب یاد ہیں، ڈریں 📝"],
  ["🌹 رومانوی وجہ", "آپ پاس ہوں تو وقت کو روکنے کا دل کرتا ہے ⏳"],
  ["🤗 خیال والی وجہ", "ناراض ہو کر بھی میرا برا نہیں چاہتے 🕊️"],
  ["💘 محبت والی وجہ", "ہنی بنچ، آپ کے بغیر مزہ آدھا رہ جاتا ہے 🍯"],
  ["😂 مزے والی وجہ", "دماغ کھانا میرا کام ہے، اور آپ کا دماغ مزیدار ہے 🧠"],
  ["🌹 رومانوی وجہ", "میری ہر شاعری آپ تک پہنچنا چاہتی ہے 🖋️"],
  ["🤗 خیال والی وجہ", "میری فضول فکر کو بھی تسلی دیتے ہیں ☕"],
  ["💘 محبت والی وجہ", "آپ کو سوچ کر بے وجہ مسکرا دیتی ہوں ☺️"],
  ["😂 مزے والی وجہ", "آپ \"اچھا ٹھیک ہے\" کہہ دیں تو سمجھو ہتھیار ڈال دیے 🏳️"],
  ["🌹 رومانوی وجہ", "آپ کے لیے دھڑکن ذرا الگ چلتی ہے 💓"],
  ["🤗 خیال والی وجہ", "آپ کے ساتھ مجھے تحفظ کا احساس ہوتا ہے ☂️"],
  ["💘 محبت والی وجہ", "آپ نے دل میں ایسی جگہ لی ہے کہ کرایہ بھی نہیں دیتے 🏠"],
  ["🌹 رومانوی وجہ", "آپ میرے موسم بدل دیتے ہیں 🍂🌸"],
  ["🤗 خیال والی وجہ", "آپ مجھے میرے اچھے پہلو یاد دلاتے ہیں 🪞"],
  ["💘 محبت والی وجہ", "آپ سے محبت کرنا مجھے سب سے آسان لگا 💞"],
  ["🌹 رومانوی وجہ", "ایک زندگی آپ کو تنگ کرنے کے لیے کم ہے 💕"],
  ["🤗 خیال والی وجہ", "میرے امتحان اور کام کی بھی خیر خبر رکھتے ہیں 📚"],
  ["💘 محبت والی وجہ", "ڈارلنگ، آپ بس آپ ہیں، اور یہی سب سے خوبصورت ہے ✨"],
  ["🌹 رومانوی وجہ", "آپ شہزادے ہیں اور یہ کہانی مجھے ختم نہیں کرنی 👑"],
  ["👑 سب سے بڑی وجہ", "کیونکہ آپ، آپ ہیں۔ شہزادے، کپ کیک، بزرگ، سب ایک ہی انسان میں 🤍"]];

/* "جب بھی ضرورت ہو" والے لفافے */
const OPEN_WHEN = [
  ["جب آپ اداس ہوں 🥺", "میرے شہزادے 👑،\nسنا ہے آج آپ کا منہ لٹکا ہوا ہے؟ یہ اجازت کس نے دی؟ 😤\nاچھا، مذاق بعد میں۔ پہلے ایک لمبی سانس لیں اور ایک گلاس پانی پئیں 💧\nجو بات دل پر بوجھ ہے، اسے ابھی حل کرنا ضروری نہیں۔\nرونا آئے تو رو لیں، مضبوط لوگ بھی تھکتے ہیں۔\nکسی اپنے سے بات کر لیں، اکیلے دل میں نہ رکھیں 🤝\nاور اگر میں ساتھ ہوتی تو چپ کر کے پاس بیٹھ جاتی۔\nپانچ منٹ۔ اس سے زیادہ چپ مجھ سے نہیں رہا جاتا 🙈\nپھر کوئی فضول سی بات سناتی، اور آپ کو ہنسنا ہی پڑتا۔\nیہ رہی آپ کی جپھی 🫂 اور ایک ہوائی بوسہ 😘\nیہ دن بھی گزر جائے گا، میری دعا ساتھ ہے 🤲🏻"],
  ["جب آپ کو میری یاد آئے 💭", "کپ کیک 🧁،\nاچھا جی! تو آخر یاد آ ہی گئی میری 😏\nاعتراف کر لیں، میرے بغیر سکون کچھ زیادہ ہی ہو گیا تھا نا؟\nویسے میں بھی کوئی کم نہیں۔\nکوئی مزے کی بات ہو تو سب سے پہلے سوچتی ہوں کہ آپ کو بتاؤں۔\nکچھ اچھا کھاؤں تو خیال آتا ہے، آپ ہوتے تو حصہ مانگتے 🍟\n(اور میں نہیں دیتی، صاف بات ہے 😜)\nآنکھیں بند کریں اور ہماری کوئی پرانی نوک جھونک یاد کریں۔\nہنسی آئی؟ بس، میں پہنچ گئی 🦋\nفاصلہ راستوں کا ہوتا ہے، اپنے پن کا نہیں۔\nیہ لفافہ سنبھال کر رکھیں، اس میں تین بوسے ہیں 💋💋💋"],
  ["جب آپ کو نیند نہ آئے 🌙", "ہنی بنچ 🍯،\nرات کے اس وقت جاگ رہے ہیں؟ بزرگوں کو تو جلدی سو جانا چاہیے 👴🏻\nموبائل کی روشنی کم کریں اور تکیہ سیدھا کریں 🛏️\nاب دن بھر کی فکریں ایک خیالی ڈبے میں رکھیں اور ڈھکن بند کر دیں 📦\nکل کے مسئلے کل دیکھیں گے۔\nآیت الکرسی پڑھیں اور دل اللہ کے سپرد کر دیں 🤲🏻\nپھر بھی نیند نہ آئے تو سنیں، ایک کہانی:\nایک تھی گندی بچی، جو کبھی ہار نہیں مانتی تھی۔\nاور ایک تھا شہزادہ، جو ہمیشہ ہار مان لیتا تھا۔\nدونوں لڑتے رہے، ہنستے رہے… اب آگے آپ خواب میں دیکھیں 😴\nشب بخیر، میٹھے خواب ⭐🧸"],
  ["جب آپ کا ہنسنے کو دل چاہے 😂", "ڈارلنگ 💞،\nگندی بچی کا مزاحیہ خبرنامہ پیش خدمت ہے 📺\nپہلی خبر: ایک صاحب بحث جیتنے کا دعویٰ کرتے پائے گئے۔ تحقیق پر جھوٹا نکلا۔\nدوسری خبر: مسٹر ہیکر آج تک مس ہیکر کا منہ بند کرنے کا پاس ورڈ نہیں ڈھونڈ سکے 💻\nتیسری خبر: ماہرین کے مطابق گندی بچی کی ضد کا کوئی علاج نہیں۔\nچوتھی خبر: بزرگ نے سالگرہ کی موم بتیاں گننے سے انکار کر دیا 🕯️\nموسم کا حال: میرا منہ پھولا ہوا ہے، منانے والے احتیاط کریں 😗\nکھیلوں کی خبر: ناز نخرے کے مقابلے میں میں اول آئی 🏆\nآخر میں اعلان: جو اس خبرنامے پر نہیں ہنسا، اسے مٹھائی کھلانی پڑے گی 🍬\nہنس دیے نا؟ شکریہ، ہمارا کام ہو گیا 🤡"],
  ["جب آپ تھک جائیں 🫂", "پیاری بھابھی جی 🙈،\nمنہ بنانے کی بھی ہمت نہیں؟ پھر تو واقعی تھک گئے ہیں۔\nجوتے اتاریں، ہاتھ منہ دھوئیں اور آرام سے بیٹھ جائیں 🛋️\nایک کپ چائے ہو جائے ☕ میرے حصے کی بھی آپ ہی پی لیں۔\nآپ جو محنت کرتے ہیں، وہ چھوٹی بات نہیں۔\nہر دن جیتنا ضروری نہیں، کبھی بس گزار لینا بھی کافی ہے۔\nخود کو ڈانٹنا بند کریں، یہ کام میرا ہے 😌\nمیں ہوتی تو سر دبا دیتی، اور بدلے میں تین فرمائشیں منواتی 💆🏻\nفی الحال یہ پھول قبول کریں 🌷🌹🌻\nاب آنکھیں بند کریں۔ آرام کرنا بھی ضروری کام ہے۔"],
  ["جب آپ کو لگے کوئی نہیں سمجھتا 🤍", "میرے شہزادے،\nکبھی کبھی لفظ ہوتے ہیں مگر سننے والا نہیں ملتا۔\nاور کبھی سننے والا ہوتا ہے مگر لفظ نہیں ملتے۔\nدونوں صورتوں میں آپ غلط نہیں ہیں 🌿\nمیں شرارتی ضرور ہوں، مگر ہر بات مذاق میں نہیں اڑاتی۔\nجو بھی ہو، آدھا ادھورا ہی سہی، کہہ دیں۔\nمیں بیچ میں نہیں بولوں گی۔ (کوشش پوری کروں گی 🤐)\nفیصلہ سنانے سے پہلے آپ کی طرف کی بات سمجھوں گی۔\nاور اگر نہ سمجھ سکی تو دوبارہ پوچھ لوں گی۔\nآپ کے احساس اہم ہیں، انہیں ہلکا نہ سمجھیں 💎\nیہ چھوٹا سا دل آپ کے لیے 🩷 جب چاہیں رکھ لیں۔"],
  ["جب آپ ناراض ہوں 😤", "عالی جناب شہزادہ صاحب 👑،\nعدالتِ نخرہ میں گندی بچی حاضر ہے ⚖️\nالزام: زیادہ بولنا، زیادہ تنگ کرنا، اور اپنی بات منوانا۔\nملزمہ کا بیان: جی، تینوں کیے ہیں 🙈\nصفائی: یہ سب اسی سے کرتی ہوں جسے اپنا سمجھتی ہوں۔\nلیکن اگر کوئی بات سچ میں دل کو لگی ہے، تو بغیر بہانے کے معاف کیجیے 🥺\nبتائیں کیا برا لگا، میں سنوں گی اور دھیان رکھوں گی۔\nہرجانے میں پیش ہیں: ایک چاکلیٹ 🍫، ایک گلاب 🌹، ایک ٹیڈی 🧸\nاور بے شمار معصوم سی شکلیں 🥹\nآپ چاہیں تو تھوڑی دیر اور ناراض رہ لیں۔\nبس اتنی دیر کہ میں منانے کی تیاری کر لوں 😘"],
  ["جب آپ کامیاب ہوں 🏆", "واہ میرے کپ کیک! 🎉\nڈھول بجاؤ، پٹاخے چلاؤ، میرے والے نے کر دکھایا 🥁🎆\nمجھے پتا تھا۔ اور اب میں سب کو بتاؤں گی کہ مجھے پتا تھا 😌\nان راتوں کو یاد کریں جب لگتا تھا کہ نہیں ہو گا۔\nآپ پھر بھی لگے رہے، اصل جیت وہ ہے 💪🏻\nسب سے پہلے شکرانہ ادا کریں 🤲🏻\nپھر اپنے گھر والوں کو خوشخبری دیں۔\nاور پھر… میری ٹریٹ! 🍕🍰🍦\nٹالنے کی کوشش کی تو یہ خط بطور ثبوت پیش ہو گا 📜\nآپ کے نام ایک تمغہ 🥇 اور ایک تاج 👑\nاوپر جائیں، بہت اوپر۔ میں تالیاں بجاتی رہوں گی 👏🏻"],
  ["جب آپ کو حوصلے کی ضرورت ہو 💪🏻", "میرے ہنی بنچ 🍯،\nراستہ لمبا لگ رہا ہے نا؟\nپورا پہاڑ ایک ساتھ نہ دیکھیں، صرف اگلا قدم دیکھیں ⛰️👣\nآج ایک چھوٹا سا کام مکمل کریں، بس ایک۔\nغلطی ہو گئی تو دنیا ختم نہیں ہوئی، سبق ملا ہے 📘\nدوسروں کی رفتار سے اپنا مقابلہ نہ کریں۔\nہر پھول اپنے موسم میں کھلتا ہے 🌸\nمدد مانگنا ہمت کا کام ہے، جھجکیں نہیں 🤝\nآپ پہلے بھی مشکل وقت سے نکلے ہیں، اب بھی نکلیں گے۔\nاور ہاں، ہار ماننے کی اجازت نہیں۔ ضدی لڑکی کا حکم ہے 😤\nچلیں اٹھیں، میری دعا پیچھے پیچھے آ رہی ہے 🚀✨"],
  ["جب آپ خود کو اکیلا محسوس کریں 🕯️", "شہزادے،\nخالی کمرہ اور بھرا ہوا دل، یہ شام بھاری ہوتی ہے۔\nذرا کھڑکی کھولیں، تازہ ہوا آنے دیں 🪟\nکسی گھر والے یا دوست کو ابھی ایک پیغام بھیجیں۔\nآپ کے لیے لوگ سوچ سے زیادہ موجود ہیں۔\nاور ایک لڑکی ہے جو یہ سب لکھتے ہوئے آپ ہی کو سوچ رہی تھی 💌\nتھوڑی سی چہل قدمی کریں 🚶🏻، یا کچھ اچھا سا کھا لیں۔\nچاند دیکھیں تو سلام کہیے گا 🌙\nاللہ سے باتیں کریں، وہ ہر وقت سنتا ہے۔\nآپ قیمتی ہیں، اس بات پر کوئی بحث نہیں ہو گی۔\nایک موم بتی آپ کے نام روشن ہے 🕯️🤍"],
  ["جب آپ کی سالگرہ آئے 🎂", "بزرگ جی 👴🏻🎉،\nمبارک ہو، آپ سرکاری طور پر اور پرانے ہو گئے ہیں 😂\nآج کے قوانین غور سے پڑھیں:\nایک: آج منہ نہیں لٹکانا 🙂\nدو: کیک اکیلے نہیں کھانا 🎂\nتین: ہر تصویر میں مسکرانا 📸\nچار: اپنے بڑوں سے دعا ضرور لینا 🤲🏻\nپانچ: گندی بچی کا شکریہ ادا کرنا، یہ سب سے ضروری ہے 😌\nآپ کے لیے غبارے 🎈، تحفے 🎁، پھول 💐 اور ڈھیروں بوسے 💋\nاللہ عمر میں برکت دے اور ہر سال پچھلے سے بہتر ہو۔\nسالگرہ بہت مبارک، میرے ڈارلنگ 💝"],
  ["جب آپ یہ سب پڑھ چکے ہوں 🙈", "تو آپ نے سارے لفافے کھول لیے! 👀\nاتنا صبر؟ کہیں طبیعت تو ٹھیک ہے، شہزادے؟ 🌡️\nسچ بتاؤں، یہ لکھتے ہوئے کبھی ہنسی آئی، کبھی آنکھ بھر آئی۔\nمیرے پاس بہت مہنگا تحفہ نہیں، مگر یہ لفظ میرے اپنے دل سے ہیں۔\nان میں میری مستی بھی ہے، ضد بھی، اور فکر بھی۔\nکبھی دل اداس ہو تو واپس آ جائیے گا، یہ سب یہیں ملیں گے 🗝️\nاب آپ کی باری ہے، مجھے بتائیں کون سا لفافہ سب سے اچھا لگا 📮\nجواب نہ دیا تو میں خود ہی پوچھ پوچھ کر تھکا دوں گی 😜\nہمیشہ ہنستے رہیں۔\nآپ کی، صرف آپ کی،\nگندی بچی 💗💋"]
];

/* ہماری کہانی کا سفر (یہاں اپنی مرضی سے تاریخیں اور جملے بدل سکتی ہیں) */
const TIMELINE = [
  { when: "سردیاں 2025", text: "مسٹر ہیکر اور مس ہیکر کی پہلی لڑائی ہوئی، اور یہیں سے ہماری کہانی شروع ہوئی۔" },
  { when: "عید الفطر سے کچھ پہلے", text: "لڑتے جھگڑتے ہم ایک دوسرے کی عادت بنتے گئے۔" },
  { when: "اس کے بعد", text: "ہم لڑتے بھی رہے، مناتے بھی رہے، اور بات ختم ہونے کے بجائے اور گہری ہوتی گئی۔" },
  { when: "ہر نیا دن", text: "ہر دن کے ساتھ آپ میری زندگی کا خاص حصہ بنتے گئے۔" },
  { when: "3 جنوری 2027", text: "آج آپ کی سالگرہ ہے، اور میں اس خوبصورت کہانی کے لیے اللہ کا شکر ادا کرتی ہوں۔" }
];

/* چھپا ہوا راز: آخری صفحے پر دل کو 5 بار ٹیپ کریں */
const SECRET = `واہ! آپ نے میرا چھپا ہوا راز ڈھونڈ لیا 🤍

لڑتے جھگڑتے بھی آپ میرے دل کے سب سے قریب رہے۔
جو بات میں آج تک کھل کر نہ کہہ سکی، وہ یہ ہے:
آپ میرے لیے بہت خاص ہیں، اور ہمیشہ رہیں گے۔

اللہ آپ کو ہمیشہ خوش رکھے، آمین 🤲🏻

آپ کی گندی بچی`;

/* ---------- صفحوں کی ڈرائنگ ---------- */
const ud = n => n.toLocaleString("en-US");
const fmtDate = d => d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
function countUp(el, to) {
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - k, 3);
    el.textContent = ud(Math.round(to * e));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const RENDER = {
  /* وجہ */
  rs(it, ex) {
    ex.innerHTML = `<div class="rsNum">${it.n}<small> / 100</small></div><div class="rsH">${LOVE[(it.n * 7) % LOVE.length]}</div><div class="rsLine"></div><p class="rsTxt"></p>`;
    ex.querySelector(".rsTxt").textContent = it.text;
  },
  /* لفافہ */
  ow(it, ex) {
    ex.innerHTML = `<div class="ow"><div class="owLbl"></div><div class="owEnv"><i class="owBk"></i><i class="owFt"></i><i class="owFlap"></i><b class="owStamp">${["🌹","🦋","🧸","🌙","🍯","🧁"][it.title.length % 6]}</b><b class="owSeal">${["💋","💝","🎀","💞","🌷","👑","💌","🎁"][it.title.length % 8]}</b></div><div class="owTip">کھولنے کے لیے لفافے پر ٹیپ کریں</div><div class="owPaper"></div></div>`;
    const ow = ex.firstChild, paper = ow.querySelector(".owPaper");
    ow.querySelector(".owLbl").textContent = it.title;
    let opened = false;
    ow.querySelector(".owEnv").onclick = () => {
      if (opened) return; opened = true;
      ow.classList.add("flip"); ow.querySelector(".owTip").style.visibility = "hidden";
      setTimeout(() => {
        ow.classList.add("open"); burst();
        it.text.split("\n").forEach((line, k) => {
          const s = document.createElement("span"); s.textContent = line; s.style.animationDelay = (k * .25) + "s"; paper.appendChild(s);
        });
      }, 700);
    };
  },
  /* دوستی کا کاؤنٹر */
  ct(it, ex) {
    const a = new Date(CONFIG.since + "T00:00:00"), b = new Date(CONFIG.birthday + "T00:00:00");
    let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
    if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    const days = Math.round((b - a) / 864e5);
    const box = (v, l, c = "") => `<div class="ctBox ${c}"><b data-v="${v}">0</b><span>${l}</span></div>`;
    ex.innerHTML = `<p class="ctSub">تقریباً ${fmtDate(a)} سے ${fmtDate(b)} تک</p>
      <div class="ctWrap">${box(y, "سال")}${box(m, "مہینے")}${box(d, "دن")}</div>
      <p class="ctSub">یعنی کل</p>
      <div class="ctWrap two">${box(Math.floor(days / 7), "ہفتے")}${box(days, "دن")}${box(days * 24, "گھنٹے")}${box(days * 1440, "منٹ")}${box(days * 86400, "سیکنڈ", "w")}</div>
      <p class="ctSub">اور یہ گنتی ابھی جاری ہے 🤍</p>`;
    ex.querySelectorAll(".ctBox b").forEach((el, k) => setTimeout(() => countUp(el, +el.dataset.v), 250 + k * 180));
  },
  /* ٹائم لائن */
  tl(it, ex) {
    ex.innerHTML = '<div class="tl"></div>';
    TIMELINE.forEach((x, k) => {
      const r = document.createElement("div"); r.className = "tlI"; r.style.animationDelay = (.2 + k * .35) + "s";
      r.innerHTML = "<small></small><p></p>"; r.firstChild.textContent = x.when; r.lastChild.textContent = x.text;
      ex.firstChild.appendChild(r);
    });
  }
};

/* ---------- صفحوں کو کہانی کے بیچ برابر بیچ پھیلانا ---------- */
function weave(list) {
  const L = STORY.length;
  for (let j = list.length - 1; j >= 0; j--) STORY.splice(Math.min(L, Math.round((j + 1) * L / (list.length + 1))), 0, list[j]);
}
weave([{ q: "آپ کو چاہنے کی 100 وجوہات\nایک ایک کر کے آگے آتی رہیں گی…", title: "ایک چھوٹا سا تحفہ 🤍" }]
  .concat(REASONS.map((r, k) => ({ kind: "rs", n: k + 1, title: r[0], text: r[1] }))));
weave([{ q: "جب بھی ضرورت ہو\nان لفافوں میں سے ایک کھول لیں…", title: "کھلنے والے لفافے 💌" }]
  .concat(OPEN_WHEN.map(x => ({ kind: "ow", title: x[0], text: x[1] }))));
STORY.splice(2, 0, { kind: "ct", title: "ہمارا سفر ⏳" });
STORY.splice(6, 0, { kind: "tl", title: "ہماری کہانی کا سفر 🌙" });

/* ---------- انداز (ڈیزائن) ---------- */
(() => {
  const css = document.createElement("style");
  css.textContent = `
  #stExtra{display:none;width:100%}
  .frame.k #stExtra{display:block}
  .frame.k{background:linear-gradient(160deg,#fff,#fff0f5);border:1px solid #f3c3d3;padding:20px 14px 14px}
  .frame.k figcaption{display:none}
  .rsNum{font:700 78px/1.1 "Playfair Display","Poppins",serif;background:linear-gradient(135deg,#ff7ab8,#8a1030);-webkit-background-clip:text;background-clip:text;color:transparent;direction:ltr;animation:rsPop .8s cubic-bezier(.2,1.4,.4,1) both}
  .rsNum small{font-size:20px;opacity:.7}
  .rsH{color:#e0305f;font-size:26px;animation:beat 1.2s infinite}
  .rsLine{width:80px;height:3px;margin:4px auto 10px;background:linear-gradient(90deg,transparent,#e0527c,transparent);animation:rsW 1s .3s both}
  .rsTxt{font-size:clamp(18px,4.8vw,22px);line-height:2.6;color:#5e0b22;padding:0 6px 8px;animation:in .8s .35s both}
  @keyframes rsPop{from{transform:scale(.3) rotate(-12deg);opacity:0}}
  @keyframes rsW{from{transform:scaleX(0)}}
  .ow{text-align:center}
  .owLbl{font-size:clamp(18px,4.8vw,22px);color:var(--wine);line-height:2.3}
  .owEnv{position:relative;width:230px;height:150px;margin:14px auto 6px;cursor:pointer;animation:float 3s ease-in-out infinite;transition:.6s;overflow:visible}
  .owEnv i{position:absolute;display:block}
  .owBk{inset:0;background:#7a0f2e;border-radius:8px;box-shadow:0 14px 30px rgba(94,11,34,.35)}
  .owFt{inset:0;border-radius:8px;background:#a8173f;clip-path:polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)}
  .owFlap{left:0;right:0;top:0;height:84px;background:#b3123d;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .7s}
  .owSeal{position:absolute;left:50%;top:60px;margin-left:-19px;width:38px;height:38px;border-radius:50%;background:#f3d4a8;font-size:19px;line-height:38px;text-align:center;box-shadow:0 3px 8px rgba(0,0,0,.25);transition:opacity .4s}
  .ow.flip .owFlap{transform:rotateX(180deg)}
  .ow.flip .owSeal{opacity:0}
  .ow.open .owEnv{display:none}
  .owTip{font-size:14px;color:#a3687d;line-height:2.2}
  .owPaper{display:none;text-align:right;background:#fffaf5;border:1px solid #f0c9d6;border-radius:16px;padding:12px 16px 8px;margin-top:6px;box-shadow:0 10px 24px rgba(138,16,48,.12)}
  .ow.open .owPaper{display:block;animation:owUp .8s both}
  .owPaper span{display:block;font-size:clamp(16px,4.2vw,19px);line-height:2.5;color:#4a1a2a;animation:in .8s both}
  @keyframes owUp{from{opacity:0;transform:translateY(40px) scale(.9)}}
  .ctWrap{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0 4px}
  .ctWrap.two{grid-template-columns:repeat(2,1fr)}
  .ctBox{background:#fff;border:1px solid #f3c3d3;border-radius:14px;padding:4px 2px 6px;box-shadow:0 6px 16px rgba(138,16,48,.08);animation:in .7s both}
  .ctBox.w{grid-column:1/-1}
  .ctBox b{display:block;font:700 24px/1.5 "Poppins",sans-serif;color:var(--wine);direction:ltr}
  .ctBox span{display:block;font-size:14px;color:#a3687d;line-height:1.7}
  .ctSub{font-size:14px;color:#8f4a62;line-height:2.2}
  .tl{position:relative;padding-right:22px;text-align:right}
  .tl::before{content:"";position:absolute;right:6px;top:8px;bottom:8px;width:2px;background:linear-gradient(#ff7ab8,#8a1030)}
  .tlI{position:relative;margin-bottom:10px;animation:in .7s both}
  .tlI::before{content:"";position:absolute;right:-22px;top:12px;width:12px;height:12px;border-radius:50%;background:#e0305f;box-shadow:0 0 0 4px #fde1ea}
  .tlI small{display:block;color:#e0305f;font-size:14px;line-height:2}
  .tlI p{font-size:clamp(15px,4vw,17px);line-height:2.2;color:#5e0b22}
  .credits{color:#ffd9a0;font-size:15px;line-height:2.2;margin-top:4px;animation:in 1.5s 1.5s both}
  .scene{display:none;position:relative;width:100%;height:300px;overflow:hidden;border-radius:18px;background:radial-gradient(circle,#fff6fa,#ffd3e3 70%,#f7b5cd)}
  .scene b{position:absolute;left:50%;top:50%;font-size:96px;line-height:1;transform:translate(-50%,-50%);animation:scBeat 1.4s ease-in-out infinite}
  .scene i{position:absolute;bottom:-40px;font-style:normal;font-size:26px;animation:scUp linear infinite}
  @keyframes scBeat{50%{transform:translate(-50%,-50%) scale(1.2) rotate(6deg)}}
  @keyframes scUp{to{transform:translateY(-360px) rotate(300deg)}}
  #lBody{background:repeating-linear-gradient(transparent 0 39px,#f3c3d3 39px 40px);line-height:40px;text-align:right}
  #letterFull{overflow-y:auto}
  #s8.active{overflow-y:auto;max-height:100vh}
  .grand{position:relative;z-index:3;width:min(560px,92%);margin:20px auto 40px;padding:24px 18px;text-align:center;background:#fffaf5;border:2px solid #e7b54b;border-radius:28px;color:#5e0b22;box-shadow:0 0 45px rgba(255,122,184,.45)}
  .gCrown{font-size:54px;animation:scUpDown 2s ease-in-out infinite}
  @keyframes scUpDown{50%{transform:translateY(-10px)}}
  .grand h2{font-size:clamp(24px,7vw,34px);line-height:2}
  .gSub{font-size:15px;line-height:2.4;color:#a3687d}
  .gStats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
  .gStats div{background:#fde6ee;border-radius:14px;padding:8px 2px}
  .gStats b{display:block;font-size:24px;direction:ltr}
  .gStats span{font-size:13px}
  .grand section{border-top:1px solid #f0c9d6;padding:10px 0}
  .grand h3{font-size:20px;line-height:2.4}
  .grand section p{white-space:pre-line;font-size:17px;line-height:2.5}
  .grand .credits{color:#a8173f}
  .gReply{width:100%;box-sizing:border-box;padding:12px;border:1px solid #f0c9d6;border-radius:14px;font:inherit;font-size:17px;line-height:2.2;direction:rtl;margin-bottom:8px}
  .owEnv{width:280px;height:182px}
  .owFlap{height:102px}
  .owSeal{top:74px;width:48px;height:48px;margin-left:-24px;line-height:48px;font-size:24px;background:radial-gradient(circle at 35% 30%,#ffe7bd,#c9922f)}
  .owStamp{position:absolute;left:10px;bottom:10px;z-index:1;width:40px;height:46px;line-height:46px;font-size:22px;background:#fffaf0;border:3px dotted #d9a1b3;border-radius:4px;transform:rotate(-8deg)}
  .owLbl{font-size:clamp(20px,5.4vw,26px)}
  .ow.open .owPaper{width:100%;padding:24px 20px 30px;border-radius:6px;border:1px solid #e3c9a8;background:repeating-linear-gradient(transparent 0 43px,#ecd3c4 43px 44px),#fffaf0;box-shadow:0 2px 0 #f3e3d0,0 18px 40px rgba(94,11,34,.22),inset 0 0 40px rgba(201,146,47,.15)}
  .ow.open .owPaper::before{content:"💌 🌹 💋";display:block;text-align:center;font-size:24px;line-height:44px}
  .ow.open .owPaper::after{content:"🎁 💝 😘";display:block;text-align:center;font-size:24px;line-height:44px}
  .ow .owPaper span{font-size:clamp(17px,4.6vw,20px);line-height:44px}
`;
  document.head.appendChild(css);
  document.head.insertAdjacentHTML("beforeend", '<meta name="theme-color" content="#8a1030"><link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎂</text></svg>">');
})();

/* ---------- آخری صفحہ: بڑا اختتام اور چھپا ہوا راز ---------- */
(() => {
  const page = $("s8"), fin = page.querySelector(".finale") || page;
  const days = Math.round((new Date(CONFIG.birthday + "T00:00:00") - new Date(CONFIG.since + "T00:00:00")) / 864e5);
  const card = document.createElement("div");
  card.className = "grand";
  card.innerHTML = `
    <div class="gCrown">👑</div>
    <h2>سالگرہ مبارک، شہزادے</h2>
    <p class="gSub">کپ کیک 🧁 • ہنی بنچ 🍯 • ڈارلنگ 💞 • بزرگ 👴🏻</p>
    <div class="gStats">
      <div><b>${days}</b><span>دن کی کہانی</span></div>
      <div><b>${REASONS.length}</b><span>وجوہات</span></div>
      <div><b>${OPEN_WHEN.length}</b><span>لفافے</span></div>
    </div>
    <section><h3>آخری بات 💌</h3><p>آپ یہاں تک پہنچ گئے، یعنی گندی بچی کی ساری باتیں برداشت کر لیں 😂
اب ایک بات غور سے سنیں۔ یہ سب کسی ایک دن کے لیے نہیں تھا، یہ بتانے کے لیے تھا کہ آپ میرے لیے کتنے خاص ہیں۔
میں ہنستی رہوں گی، ضد کرتی رہوں گی، تنگ بھی کرتی رہوں گی۔ آپ بس مسکراتے رہیے گا 🤍</p></section>
    <section><h3>اس سال کے وعدے 🤝</h3><p>🌷 آپ کی بات سنوں گی (اپنی سنانے کے بعد 😜)
🌷 ناراضی لمبی نہیں ہونے دوں گی
🌷 ہر دعا میں آپ کا نام رکھوں گی
🌷 آپ کو بزرگ کہنا ہرگز نہیں چھوڑوں گی 👴🏻</p></section>
    <section><h3>آپ کے لیے دعا 🤲🏻</h3><p>اللہ آپ کو صحت، عزت، رزق اور سکون دے۔ آپ کے ہر راستے میں آسانی ہو، ہر آنسو خوشی کا ہو، اور یہ دن بار بار آئے۔ آمین 🧿</p></section>
    <button type="button" class="btn">🔐 دل کا چھپا ہوا راز کھولیں</button>
    <section><h3>اب آپ کی باری 📝</h3><textarea class="gReply" rows="4" placeholder="اپنا جواب یہاں لکھیں…"></textarea>
    <button type="button" class="btn gSend">💌 جواب بھیجیں</button><p class="gMsg"></p></section>
    <p class="credits">محبت سے بنایا: ${CONFIG.from} 💗</p>`;
  fin.appendChild(card);
  const reply = card.querySelector(".gReply"), msg = card.querySelector(".gMsg");
  reply.addEventListener("keydown", e => e.stopPropagation());
  card.querySelector(".gSend").addEventListener("click", async () => {
    const text = reply.value.trim();
    if (!text) { msg.textContent = "پہلے کچھ لکھیں 🙈"; return; }
    if (navigator.share) {                       // فون پر: کوئی بھی ایپ چنیں
      try { await navigator.share({ text }); msg.textContent = "شکریہ 💗"; return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(text); msg.textContent = "جواب کاپی ہو گیا، جس ایپ میں چاہیں پیسٹ کر دیں 📋"; }
    catch (e) { msg.textContent = "جواب کو دبا کر کاپی کریں اور بھیج دیں 📋"; }
  });
  card.querySelector("button").addEventListener("click", () => {
    const box = document.createElement("div");
    box.id = "party";
    box.innerHTML = `<div class="pCard go"><p></p><button class="btn">بند کریں</button></div>`;
    box.querySelector("p").textContent = SECRET;
    box.querySelector("button").onclick = () => box.remove();
    document.body.appendChild(box);
    confetti();
  });
})();

/* ---------- آپ کی آواز (voice.mp3 فولڈر میں ہو تو خط کے ساتھ بٹن آئے گا) ---------- */
(() => {
  const vo = new Audio(); let ok = false;
  vo.preload = "auto";
  const lf = $("letterFull"), btn = document.createElement("button");
  btn.className = "btn"; btn.style.display = "none";
  const idle = "🎙 میری آواز سنیں";
  btn.textContent = idle;
  lf.appendChild(btn);
  const sync = () => { btn.style.display = ok && lf.classList.contains("on") ? "inline-block" : "none"; };
  vo.addEventListener("canplaythrough", () => { ok = true; sync(); });
  vo.addEventListener("ended", () => { btn.textContent = idle; });
  vo.src = CONFIG.voice;
  new MutationObserver(() => { sync(); if (!lf.classList.contains("on")) { vo.pause(); btn.textContent = idle; } }).observe(lf, { attributes: true, attributeFilter: ["class"] });
  btn.onclick = () => { if (vo.paused) { vo.play(); btn.textContent = "⏸ روکیں"; } else { vo.pause(); btn.textContent = idle; } };
})();

/* ---------- کہانی میں سوائپ اور کی بورڈ ---------- */
(() => {
  let sx = 0;
  const s7 = $("s7");
  s7.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  s7.addEventListener("touchend", e => { if (Math.abs(e.changedTouches[0].clientX - sx) > 70 && !$("stNext").disabled) $("stNext").click(); }, { passive: true });
  document.addEventListener("keydown", e => { if (cur === 7 && (e.key === "ArrowLeft" || e.key === "ArrowRight") && !$("stNext").disabled) $("stNext").click(); });
})();

/* ====================== سالگرہ کا جشن: کاؤنٹ ڈاؤن ختم ہونے پر ====================== */
const PARTY = ["🎂 سالگرہ مبارک شہزادے 💋💞\n\nآج کا دن میری زندگی کے سب سے حسین دنوں میں سے ہے، کیونکہ آج میری جان اس دنیا میں آئی تھی 👑🌙🫂",
  "میرے کپ کیک 🧁\n\nمیری دھڑکن، میرا سب کچھ 🌷\nمیں اللہ کی شکر گزار ہوں کہ اس نے مجھے آپ سے ملایا۔\nآپ کی یاد آتی ہے 🥺 آپ کو دور سے جپھی 🫂",
  "سکونِ جان 🌙💜\n\nاگر میری ایک دعا قبول ہو… 🥺\nتو آپ کی ہر مسکراہٹ کو اپنا نصیب بنا لوں\nنہ کوئی فکر ہو، نہ کوئی غم پاس آئے\nبس آپ کا ساتھ رہے 💫",
  "شکریہ میرے ڈارلنگ 💞\n\nمیری زندگی میں آنے کے لیے، اور میرے دنوں کو خوبصورت بنانے کے لیے۔\nمیری ہر دعا میں آپ ہیں 🤲🏻",
  "ہنی بنچ 🍯\n\nآپ کی ہر خوشی کا انتظام ہو، جو دل میں ہے وہ ملے 🎂\nہمیشہ خوش رہیں 🌎\nاور بس میرے ہی رہیں، یہ گندی بچی کا حکم ہے 😤🤌🏻",
  "آنکھیں میری ہیں 👀\nمگر نظارہ آپ ہیں\nدل میرا ہے 🫀\nمگر دھڑکن آپ ہیں\nلفظ میرے ہیں ✍️\nمگر مطلب آپ ہیں\nمیں اپنی ہوں\nمگر مان آپ پر ہے 🥹",
  "بزرگ 👴🏻\n\nآپ میری ادھوری کہانی کا سب سے خوبصورت حصہ ہیں 🎀\nوقت چاہے بدل جائے، ہمارا پیار کم نہ ہو 🫶🏻\n(اور آپ کی عمر پر میرے مذاق بھی 😂)",
  "🤲🏻 ایک پیاری دعا\n\nخدا کرے آپ ہمیشہ ہنستے مسکراتے رہیں\nآپ کی زندگی میں غم نہ آئے\nاللہ آپ کو دنیا اور آخرت کی ہر خوشی دے\nاور آپ کا نام ہمیشہ عزت سے لیا جائے 💗",
  "🤲🏻 ایک اور دعا\n\nآپ کی صبح خوشخبری سے شروع ہو\nاور رات شکر پر ختم ہو\nراہوں میں پھول ہوں، کانٹے نہیں\nاللہ ہر بری نظر سے بچائے\nآمین ثم آمین 🧿",
  "💗🎂 ایک بار پھر سالگرہ مبارک 🎂💗\n\nخوش رہیں، آباد رہیں 🌷\nہمیشہ آپ کی، صرف آپ کی 💞\n\nآپ کی گندی بچی 😜"];

(() => {
  const css = document.createElement("style");
  css.textContent = `
  #party{position:fixed;inset:0;z-index:80;display:flex;overflow-y:auto;padding:24px 14px;background:radial-gradient(circle at 50% 30%,#a8173f,#4a0818 65%,#1f030b)}
  .pCard{margin:auto;position:relative;z-index:2;width:min(520px,100%);background:#fffaf5;border:2px solid #e7b54b;border-radius:28px;padding:26px 20px;text-align:center;box-shadow:0 0 50px rgba(255,122,184,.5)}
  .pCard p{white-space:pre-line;unicode-bidi:plaintext;font-size:clamp(16px,4.4vw,20px);line-height:2.4;color:#5e0b22}
  .pCard.go{animation:pIn .9s cubic-bezier(.2,.9,.3,1.2) both}
  @keyframes pIn{from{opacity:0;transform:scale(.7) rotate(-4deg) translateY(40px)}}
  .pHeart{position:fixed;bottom:-40px;pointer-events:none;animation:pUp linear infinite}
  @keyframes pUp{to{transform:translateY(-115vh) rotate(360deg)}}`;
  document.head.appendChild(css);

  const finalLines = playFinal, openSite = unlock;
  let seen = false, running = false;

  function party(done) {
    if (running) return;
    running = true;
    const box = document.createElement("div");
    box.id = "party";
    box.innerHTML = `<div class="pCard"><p></p><button class="btn">آگے ←</button></div>`;
    for (let i = 0; i < 18; i++) {
      const h = document.createElement("span");
      h.className = "pHeart";
      h.textContent = ["💗", "🤍", "🌸", "✨"][i % 4];
      h.style.cssText = `left:${Math.random() * 95}%;font-size:${16 + Math.random() * 22}px;animation-duration:${6 + Math.random() * 7}s;animation-delay:${-Math.random() * 10}s`;
      box.appendChild(h);
    }
    document.body.appendChild(box);
    const card = box.querySelector(".pCard"), text = card.querySelector("p"), btn = card.querySelector("button");
    let i = 0;
    const show = () => {
      text.textContent = PARTY[i];
      card.classList.remove("go"); void card.offsetWidth; card.classList.add("go");
      box.scrollTop = 0;
      if (i === 0 || i === PARTY.length - 1) confetti();
    };
    btn.onclick = () => {
      if (++i < PARTY.length) return show();
      box.remove(); seen = true; running = false; done();
    };
    show();
  }

  playFinal = () => seen ? finalLines() : party(finalLines);
  unlock = () => seen ? openSite() : party(openSite);
})();

/* ====================== 3 جنوری سے پہلے: صرف ایڈوانس مبارک ====================== */
const ADVANCE = "پیشگی سالگرہ مبارک میرے محترم 🫀🎂✨\n\nآخر وہ مہینہ آ ہی گیا جس کا مجھے بے صبری سے انتظار تھا 🫂💋\nمیں خوش نصیب ہوں کہ آپ میری زندگی میں ہیں 🌸\nدنیا کے سب سے اچھے انسان 🌍\nمیری زندگی 🌷\nمیــــــری جـــــــان 💗\nلفظوں میں آپ کو بیان نہیں کر سکتی ✨\nہمیشہ میرے ساتھ رہیں اور خوش رہیں 😽🫶\n\nتمہیں دیکھا تو پتا لگا، ایک انسان بھی پوری دنیا ہو سکتا ہے 🌍❤️\n\nابھی اصل سرپرائز باقی ہے، صبر کریں بزرگ 😜";

(() => {
  const local = ["localhost", "127.0.0.1"].includes(location.hostname) || location.hostname.startsWith("192.168.");
  const preview = local && QS.has("preview");
  const locked = () => WAIT && !preview && Date.now() < TARGET;

  const openNow = unlock;
  unlock = () => {
    if (locked()) { lockMsg.textContent = "3 جنوری رات 12 بجے دروازہ کھلے گا"; return; }
    openNow();
  };
  if (Date.now() >= TARGET) return;

  if (locked()) {
    hideForm();
    lockMsg.textContent = "3 جنوری رات 12 بجے دروازہ کھلے گا";
  }

  let box = null;
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = "ایڈوانس مبارک 💌";
  cd.after(btn);

  btn.onclick = () => {
    box = document.createElement("div");
    box.id = "party";
    box.innerHTML = `<div class="pCard go"><p></p><button class="btn">بند کریں</button></div>`;
    box.querySelector("p").textContent = ADVANCE;
    box.querySelector("button").onclick = () => box.remove();
    document.body.appendChild(box);
    confetti();
  };

  const atMidnight = playFinal;
  playFinal = () => {
    if (box) box.remove();
    btn.remove();
    atMidnight();
  };
})();
/* ====================== ہر بات کا جواب ====================== */
(() => {
  const KEY = "bdayReplies";
  let replies = [];
  try { replies = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(replies)); } catch (e) {} };
  const css = document.createElement("style");
  css.textContent = `
  .rpFab{position:fixed;left:12px;bottom:12px;z-index:85;border:0;border-radius:40px;padding:6px 18px;background:#a8173f;color:#fff;font:inherit;font-size:16px;line-height:2.2;box-shadow:0 8px 20px rgba(94,11,34,.4);cursor:pointer}
  .rpBox{position:fixed;inset:0;z-index:95;display:flex;overflow-y:auto;padding:18px;background:rgba(31,3,11,.75)}
  .rpCard{margin:auto;width:min(460px,100%);background:#fffaf5;border-radius:24px;padding:18px;text-align:center;color:#5e0b22}
  .rpCard textarea{width:100%;box-sizing:border-box;min-height:110px;border:1px solid #f0c9d6;border-radius:14px;padding:10px;font:inherit;font-size:17px;line-height:2.2;direction:rtl}
  .rpCard .rpQ{font-size:14px;color:#a3687d;line-height:2.2;unicode-bidi:plaintext}
  .rpCard .btn{margin:6px 4px}`;
  document.head.appendChild(css);

  /* جس صفحے پر جواب لکھا گیا اس کا نام */
  function where() {
    const party = document.querySelector("#party p");
    let t = party ? party.textContent : "";
    if (!t && cur === 7) { const it = STORY[si]; t = it.kind === "ow" ? it.title : (it.q || it.text || it.title || "کہانی"); }
    if (!t) t = ["خوش آمدید", "تاریخ", "کیک", "ہمارا منظر", "ستاروں کا دل", "خط", "دعائیں", "کہانی", "آخری صفحہ"][cur] || "پہلا صفحہ";
    t = t.replace(/\s+/g, " ").trim();
    return t.length > 60 ? [...t].slice(0, 60).join("") + "…" : t;
  }
  const allText = () => "میرے جواب 💌\n\n" + replies.map((r, i) => (i + 1) + ") 📌 " + r.q + "\n💬 " + r.a).join("\n\n");

  async function send(btn) {
    const text = allText();
    if (navigator.share) {
      try { await navigator.share({ text }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(text); btn.textContent = "کاپی ہو گئے ✅ اب جہاں چاہیں پیسٹ کریں"; }
    catch (e) { window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank"); }
  }

  function open() {
    const q = where();
    const box = document.createElement("div");
    box.className = "rpBox";
    box.innerHTML = `<div class="rpCard"><h3>آپ کا جواب 💬</h3><p class="rpQ"></p><textarea placeholder="جو دل میں آئے لکھیں…"></textarea>
      <button type="button" class="btn rpSave">محفوظ کریں 💾</button>
      <button type="button" class="btn rpSend">سارے جواب بھیجیں 📮</button>
      <button type="button" class="btn rpClose">بند کریں</button></div>`;
    const area = box.querySelector("textarea"), sendBtn = box.querySelector(".rpSend");
    box.querySelector(".rpQ").textContent = "📌 " + q;
    const old = replies.find(r => r.q === q);
    if (old) area.value = old.a;
    const keep = () => {
      const a = area.value.trim(), at = replies.findIndex(r => r.q === q);
      if (a) { if (at < 0) replies.push({ q, a }); else replies[at].a = a; }
      else if (at >= 0) replies.splice(at, 1);
      save(); count();
    };
    area.addEventListener("input", keep);
    area.addEventListener("keydown", e => e.stopPropagation());
    box.querySelector(".rpSave").onclick = () => { keep(); box.remove(); };
    box.querySelector(".rpClose").onclick = () => box.remove();
    sendBtn.onclick = () => { keep(); if (replies.length) send(sendBtn); else sendBtn.textContent = "پہلے کچھ لکھیں 🙂"; };
    document.body.appendChild(box);
  }

  const fab = document.createElement("button");
  fab.type = "button"; fab.className = "rpFab";
  function count() { fab.textContent = "💬 جواب" + (replies.length ? " (" + replies.length + ")" : ""); }
  count();
  fab.onclick = open;
  document.body.appendChild(fab);

  /* آخری صفحے پر بھی سارے جواب بھیجنے کا بٹن */
  const end = document.querySelector("#s8 .grand");
  if (end) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.textContent = "📮 اپنے سارے جواب بھیجیں";
    b.onclick = () => { if (replies.length) send(b); else open(); };
    end.querySelector(".credits").before(b);
  }
})();

/* ====================== مزے والے سوال (نہیں بھاگتا ہے) اور تحفے ====================== */
RENDER.yn = (it, ex) => {
  ex.innerHTML = `<div class="yn"><div class="ynFace">🥺</div><p class="ynQ"></p>
    <div class="ynArea"><button type="button" class="ynYes">جی ہاں 😍</button><button type="button" class="ynNo">نہیں 🙄</button></div><p class="ynMsg"></p></div>`;
  const get = c => ex.querySelector(c);
  const area = get(".ynArea"), yes = get(".ynYes"), no = get(".ynNo"), face = get(".ynFace"), msg = get(".ynMsg");
  get(".ynQ").textContent = it.text;
  const lines = ["ارے ارے! کہاں؟ 😜", "پکڑ کے دکھائیں بزرگ 👴🏻", "یہ آپشن خراب ہے 🤭", "گندی بچی اجازت نہیں دیتی 😤", "تھک گئے؟ ہاں دبا دیں 😌", "آخری موقع… جھوٹ بولا 😂"];
  let n = 0;
  const win = () => {
    it.done = true; face.textContent = "🥳"; msg.textContent = it.win;
    yes.disabled = true; no.style.display = "none";
    const next = $("stNext"); next.disabled = false; next.style.display = "";
    burst();
  };
  const run = e => {
    e.preventDefault();
    if (it.done) return;
    no.style.position = "absolute";
    no.style.left = Math.random() * Math.max(0, area.clientWidth - no.offsetWidth) + "px";
    no.style.top = Math.random() * Math.max(0, area.clientHeight - no.offsetHeight) + "px";
    msg.textContent = lines[n % lines.length];
    face.textContent = ["😳", "😤", "🥹", "😜", "🙈", "😂"][n % 6];
    n++;
    yes.style.transform = `scale(${Math.min(1.6, 1 + n * .1)})`;
  };
  ["pointerenter", "pointerdown", "click"].forEach(ev => no.addEventListener(ev, run));
  yes.addEventListener("click", win);
  if (it.done) win();
};

RENDER.gf = (it, ex) => {
  ex.innerHTML = `<div class="gf"><p class="gfQ"></p><div class="gfRow"></div><div class="gfOut"></div></div>`;
  ex.querySelector(".gfQ").textContent = it.text;
  const row = ex.querySelector(".gfRow"), out = ex.querySelector(".gfOut");
  it.gifts.forEach(([icon, label]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = "🎁";
    b.onclick = () => {
      b.textContent = icon;
      out.textContent = icon + "\n" + label;
      out.classList.remove("pop2"); void out.offsetWidth; out.classList.add("pop2");
      burst();
    };
    row.appendChild(b);
  });
};

(() => {
  const yn = (text, win) => ({ kind: "yn", title: "سچ سچ بتائیں 🤔", text, win });
  const gf = (text, gifts) => ({ kind: "gf", title: "آپ کے لیے تحفہ 🎁", text, gifts });
  const fun = [
    [3, yn("شہزادے، گندی بچی سب سے پیاری ہے نا؟ 🥺", "پتا تھا! سمجھدار شہزادہ 👑😘")],
    [8, gf("ایک ڈبہ چنیں… یا تینوں کھول لیں 😌", [["🌹", "ایک گلاب، صرف آپ کے لیے"], ["🫂", "کوپن: ایک بڑی سی جادو کی جپھی"], ["🍫", "کوپن: ایک چاکلیٹ، آدھی میری 😜"]])],
    [14, yn("میری ہر ضد مانیں گے نا؟ 😤", "اب مکر نہیں سکتے، ثبوت محفوظ ہے 📸😂")],
    [24, yn("مان لیں کہ میرے بغیر دل نہیں لگتا؟ 💭", "آہا! دل کی بات باہر آ گئی 🙈💗")],
    [32, gf("دوسرا تحفہ، ذرا سوچ کر چنیں 🤭", [["💋", "ایک ہوائی بوسہ، ابھی وصول کریں"], ["👑", "آج کے دن آپ بادشاہ ہیں"], ["🎟️", "کوپن: ایک ناراضی معاف"]])],
    [42, yn("بزرگ، مجھے ٹریٹ دیں گے نا؟ 🍕🍦", "واہ! مینو میں خود بتاؤں گی 😋")],
    [60, yn("ہمیشہ ایسے ہی ہنستے رہیں گے نا؟ 😊", "بس یہی تو چاہیے تھا 🤲🏻✨")],
    [90, gf("آدھا سفر ہو گیا، انعام تو بنتا ہے 🏆", [["💐", "پھولوں کا پورا گلدستہ"], ["🧸", "ایک ٹیڈی، ناراضی میں کام آئے گا"], ["💌", "کوپن: ایک اور لمبا خط"]])]
  ];
  fun.forEach(([at, item]) => STORY.splice(Math.min(at, STORY.length - 1), 0, item));
  STORY.splice(STORY.length - 1, 0,
    yn("آخری سوال: سالگرہ کا تحفہ پسند آیا؟ 🎂", "شکریہ! اب جواب میں تعریف بھی لکھیں 💬😌"),
    gf("اور یہ رہے آخری تحفے 🎀", [["💝", "میرا ڈھیر سارا پیار"], ["🤲🏻", "عمر بھر کی دعائیں"], ["😜", "اور ایک گندی بچی، واپسی ممکن نہیں"]]));

  const css = document.createElement("style");
  css.textContent = `
  .yn,.gf{text-align:center;color:#5e0b22}
  .ynFace{font-size:70px;animation:scUpDown 1.6s ease-in-out infinite}
  .ynQ,.gfQ{font-size:clamp(19px,5vw,24px);line-height:2.4}
  .ynArea{position:relative;height:230px;display:flex;justify-content:center;align-items:center;gap:26px}
  .ynArea button{border:0;border-radius:40px;padding:4px 26px;font:inherit;font-size:19px;line-height:2.3;cursor:pointer;white-space:nowrap;touch-action:none;transition:left .25s,top .25s,transform .25s}
  .ynYes{background:linear-gradient(135deg,#e0305f,#8a1030);color:#fff;box-shadow:0 8px 20px rgba(138,16,48,.35)}
  .ynNo{background:#eee;color:#555}
  .ynMsg{min-height:44px;font-size:18px;line-height:2.4;color:#a8173f}
  .gfRow{display:flex;justify-content:center;gap:14px;margin:12px 0}
  .gfRow button{font-size:56px;line-height:1.2;background:none;border:0;cursor:pointer;animation:scUpDown 1.4s ease-in-out infinite}
  .gfOut{white-space:pre-line;min-height:120px;font-size:20px;line-height:2.4}
  .gfOut.pop2{animation:rsPop .7s both}`;
  document.head.appendChild(css);
})();

/* ====================== غلیل، ٹوٹتا دل اور دل والا درخت ====================== */
function showTree(done) {
  if (document.getElementById("tree")) return;
  const box = document.createElement("div");
  box.id = "tree";
  box.style.cssText = "position:fixed;inset:0;z-index:82;background:radial-gradient(circle at 50% 30%,#fffdf6,#ffe6ee 70%,#fbc8d8);touch-action:none;user-select:none";
  box.innerHTML = `<canvas style="width:100%;height:100%;display:block"></canvas>
    <p style="position:absolute;top:12px;left:12px;right:12px;text-align:center;color:#8a1030;font-size:20px;line-height:2.2;pointer-events:none"></p>
    <button type="button" class="btn" style="display:none;position:absolute;right:12px;bottom:12px">آگے ←</button>`;
  document.body.appendChild(box);
  const cv = box.querySelector("canvas"), c = cv.getContext("2d"), tip = box.querySelector("p"), btn = box.querySelector("button");
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr;
  const ground = H * .86, cx = W / 2, cy = H * .44, R = Math.min(W * .36, H * .2);
  const fork = { x: cx, y: H * .74 };
  const COL = ["#e11d48", "#f43f5e", "#fb7185", "#be123c", "#ff8fb1", "#e9b44c"];
  let state = "aim", t0 = 0, pouch = { x: fork.x, y: fork.y + 16 }, drag = false, stone = null, miss = 0, shards = [], raf = 0;
  tip.textContent = "غلیل کو نیچے کھینچیں اور دل پر نشانہ لگائیں 🎯";

  function heart(x, y, s, col, rot = 0) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col;
    c.beginPath(); c.moveTo(0, .9);
    c.bezierCurveTo(-1.5, -.1, -.9, -1.3, 0, -.5);
    c.bezierCurveTo(.9, -1.3, 1.5, -.1, 0, .9);
    c.fill(); c.restore();
  }
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* دل کی شکل کے اندر پھول */
  const leaves = [];
  while (leaves.length < 520) {
    const x = rnd(-1.2, 1.2), y = rnd(-1.1, 1.3);
    if ((x * x + y * y - 1) ** 3 - x * x * y * y * y > 0) continue;
    leaves.push({ x: cx + x * R * 1.05, y: cy - y * R * 1.05, s: rnd(5, 11) * (R / 140 + .3), col: COL[leaves.length % COL.length], rot: rnd(-.6, .6), d: rnd(0, 3.2), ph: rnd(0, 6) });
  }
  /* تنا اور شاخیں */
  const top = { x: cx, y: cy + R * .95 };
  const limbs = [{ a: { x: cx, y: ground }, m: { x: cx - 14, y: (ground + top.y) / 2 }, b: top, w: 16, at: 0, len: 1.4 }];
  [[-.75, -.35], [.75, -.35], [-.4, -.75], [.4, -.75], [0, -.9], [-.85, .1], [.85, .1]].forEach(([dx, dy], i) => {
    const b = { x: cx + dx * R, y: cy + dy * R };
    const m = { x: cx + dx * R * .2, y: cy + dy * R * .3 + R * .25 };
    limbs.push({ a: top, m, b, w: 8, at: 1.2 + i * .12, len: 1.2 });
    limbs.push({ a: m, m: { x: m.x + dx * R * .5, y: m.y - R * .05 }, b: { x: b.x + dx * R * .15, y: b.y + R * .35 }, w: 4, at: 2 + i * .12, len: 1 });
  });
  function limb(l, k) {
    if (k <= 0) return;
    c.strokeStyle = "#7a3b2e"; c.lineCap = "round";
    let px = l.a.x, py = l.a.y;
    for (let i = 1; i <= 20; i++) {
      const u = i / 20 * k, v = 1 - u;
      const x = v * v * l.a.x + 2 * v * u * l.m.x + u * u * l.b.x, y = v * v * l.a.y + 2 * v * u * l.m.y + u * u * l.b.y;
      c.lineWidth = l.w * (1 - u * .65); c.beginPath(); c.moveTo(px, py); c.lineTo(x, y); c.stroke();
      px = x; py = y;
    }
  }
  function sling() {
    c.strokeStyle = "#8a5a2b"; c.lineCap = "round"; c.lineWidth = 14;
    c.beginPath(); c.moveTo(fork.x, ground + 10); c.lineTo(fork.x, fork.y + 45); c.lineTo(fork.x - 42, fork.y); c.moveTo(fork.x, fork.y + 45); c.lineTo(fork.x + 42, fork.y); c.stroke();
    c.strokeStyle = "#c0264f"; c.lineWidth = 4;
    c.beginPath(); c.moveTo(fork.x - 42, fork.y); c.lineTo(pouch.x, pouch.y); c.lineTo(fork.x + 42, fork.y); c.stroke();
    if (!stone) heart(pouch.x, pouch.y, 13, "#8a1030");
  }
  function finish() {
    tip.textContent = "سالگرہ مبارک شہزادے 👑\nہمارے دل کا درخت ہمیشہ ہرا بھرا رہے 🌳💗";
    tip.style.whiteSpace = "pre-line";
    btn.style.display = "block"; confetti();
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const t = (now - t0) / 1000;
    c.fillStyle = "#e9a9bb"; c.fillRect(0, ground, W, H - ground);
    if (state === "aim" || state === "fly") {
      const bob = Math.sin(now / 400) * 5;
      heart(cx, cy + bob, R * .75 * (1 + .04 * Math.sin(now / 200)), "#e11d48");
      sling();
      if (stone) {
        stone.x += stone.vx; stone.y += stone.vy;
        heart(stone.x, stone.y, 13, "#8a1030", now / 90);
        if (Math.hypot(stone.x - cx, stone.y - cy) < R * .7) {
          stone = null; state = "break"; t0 = now; tip.textContent = "ٹھاہ! دل ٹوٹ گیا… مگر رکیں 👀";
          for (let i = 0; i < 90; i++) shards.push({ x: cx + rnd(-R, R) * .7, y: cy + rnd(-R, R) * .6, vx: rnd(-5, 5), vy: rnd(-7, 2), s: rnd(6, 16), col: COL[i % 5], rot: rnd(0, 6) });
        } else if (stone.y < -30 || stone.x < -30 || stone.x > W + 30) {
          stone = null; state = "aim"; miss++;
          tip.textContent = "نشانہ چوک گیا بزرگ 😂 دوبارہ کوشش کریں";
        }
      }
    } else if (state === "break") {
      shards.forEach(p => {
        if (t < 1.6) { p.vy += .3; p.x += p.vx; p.y = Math.min(ground, p.y + p.vy); if (p.y >= ground) { p.vx *= .8; p.vy = 0; } p.rot += .08; }
        else { p.x += (cx - p.x) * .09; p.y += (ground - p.y) * .09; p.s *= .97; }
        heart(p.x, p.y, p.s, p.col, p.rot);
      });
      if (t > 2.6) {
        c.fillStyle = "#6b3a1f"; c.beginPath(); c.ellipse(cx, ground, 11, 15, .5, 0, 6.3); c.fill();
        tip.textContent = "دل بیج بن گیا 🌱";
      }
      if (t > 3.8) { state = "grow"; t0 = now; tip.textContent = "دیکھیں، محبت اگ رہی ہے 🌿"; }
    } else {
      limbs.forEach(l => limb(l, Math.min(1, Math.max(0, (t - l.at) / l.len))));
      leaves.forEach(p => {
        const k = Math.min(1, Math.max(0, (t - 2.6 - p.d) / .7));
        if (k > 0) heart(p.x + Math.sin(now / 700 + p.ph) * 2, p.y, p.s * k * (1 + .25 * Math.sin(k * Math.PI)), p.col, p.rot);
      });
      if (t > 7) for (let i = 0; i < 14; i++) {
        const u = (now / 4000 + i / 14) % 1;
        heart(cx + Math.sin(i * 2.4) * R + Math.sin(now / 600 + i) * 14, cy + u * (ground - cy), 6, COL[i % 5], u * 6);
      }
      if (state === "grow" && t > 6.6) { state = "bloom"; finish(); }
    }
  }
  const at = e => {
    let dx = e.clientX - fork.x, dy = e.clientY - fork.y;
    const d = Math.hypot(dx, dy), m = Math.min(1, 110 / (d || 1));
    pouch = { x: fork.x + dx * m, y: fork.y + Math.max(0, dy * m) };
  };
  cv.addEventListener("pointerdown", e => { if (state !== "aim" || e.clientY < H * .55) return; drag = true; cv.setPointerCapture(e.pointerId); at(e); });
  cv.addEventListener("pointermove", e => { if (drag) at(e); });
  cv.addEventListener("pointercancel", () => { drag = false; pouch = { x: fork.x, y: fork.y + 16 }; });
  cv.addEventListener("pointerup", () => {
    if (!drag) return;
    drag = false;
    let dx = fork.x - pouch.x, dy = fork.y - pouch.y;
    const d = Math.hypot(dx, dy);
    pouch = { x: fork.x, y: fork.y + 16 };
    if (d < 35 || dy > -15) { tip.textContent = "تھوڑا اور نیچے کھینچیں 😌"; return; }
    if (miss >= 2) { dx = cx - fork.x; dy = cy - fork.y; }   // دو بار چوکنے کے بعد مدد
    const n = Math.hypot(dx, dy);
    stone = { x: fork.x, y: fork.y, vx: dx / n * 15, vy: dy / n * 15 };
    state = "fly";
  });
  btn.onclick = () => { cancelAnimationFrame(raf); box.remove(); done(); };
  raf = requestAnimationFrame(frame);
}

/* ستاروں والے دل کے بعد، خط سے پہلے ایک بار */
(() => {
  const plainGo = go;
  let seen = false;
  go = n => {
    if (n === 5 && !seen) { seen = true; heartFx.stop(); return showTree(() => plainGo(5)); }
    plainGo(n);
  };
  const end = document.querySelector("#s8 .grand");
  if (end) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.textContent = "🌳 دل کا درخت دوبارہ اگائیں";
    b.onclick = () => showTree(() => {});
    end.querySelector(".credits").before(b);
  }
})();

/* ====================== بڑا سوال: نہیں بھاگتا ہے، ہاں پر اسکرین سے تحفہ نکلتا ہے ====================== */
function giftOut(message, done) {
  const g = document.createElement("div");
  g.style.cssText = "position:fixed;inset:0;z-index:92;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px;text-align:center;background:rgba(74,8,24,.82);perspective:700px";
  g.innerHTML = `<button type="button" style="font-size:min(46vw,210px);line-height:1.15;background:none;border:0;cursor:pointer;filter:drop-shadow(0 30px 30px rgba(0,0,0,.5))">🎁</button>
    <p style="color:#fff;font-size:21px;line-height:2.4;white-space:pre-line">آپ کے لیے تحفہ آیا ہے… اس پر دبائیں 👆</p>`;
  document.body.appendChild(g);
  const box = g.querySelector("button"), p = g.querySelector("p");
  box.animate([{ transform: "translateZ(-2500px) rotate(-200deg)", opacity: 0 }, { transform: "translateZ(220px) rotate(8deg)", opacity: 1, offset: .75 }, { transform: "translateZ(0) rotate(0)" }],
    { duration: 1400, easing: "ease-out" });
  let open = false;
  box.onclick = () => {
    if (open) { g.remove(); return done && done(); }
    open = true;
    box.textContent = "💝";
    box.animate([{ transform: "scale(.2)" }, { transform: "scale(1.35)" }, { transform: "scale(1)" }], { duration: 700 });
    p.textContent = message + "\n\nآگے جانے کے لیے دل دبائیں 💗";
    burst(); confetti();
  };
}

function showAsk(done) {
  if (document.getElementById("ask")) return;
  const s = document.createElement("div");
  s.id = "ask";
  s.innerHTML = `<div class="askFx"></div><div class="askFace">🥺👉🏻👈🏻</div>
    <h2>کیا آپ ہمیشہ میرے رہیں گے؟</h2>
    <p class="askSub">یہاں صرف ایک ہی سچا جواب ہے… دوسرا والا بہت شرمیلا ہے، ہاتھ ہی نہیں آتا 🙈</p>
    <div class="askBtns"><button type="button" class="askYes">ہاں، ہمیشہ 💍</button><button type="button" class="askNo">نہیں</button></div>
    <p class="askMsg"></p>`;
  document.body.appendChild(s);
  const fx = s.querySelector(".askFx"), yes = s.querySelector(".askYes"), no = s.querySelector(".askNo"), msg = s.querySelector(".askMsg");
  fx.innerHTML = Array.from({ length: 22 }, (_, k) => `<i style="left:${Math.random() * 95}%;animation-duration:${5 + Math.random() * 6}s;animation-delay:${-Math.random() * 10}s">${["💗", "💖", "🌸", "✨", "🦋", "💞"][k % 6]}</i>`).join("");
  const lines = ["یہ آپشن آج بند ہے 💗", "ارے! کہاں بھاگ رہے ہیں؟ 😂", "بزرگ، ہانپ جائیں گے 👴🏻", "گندی بچی نے منع کیا ہے 😤", "شہزادے، ہاں والا بٹن اِدھر ہے 👑", "کوشش اچھی تھی، مگر نہیں 😜"];
  let n = 0;
  const run = e => {
    e.preventDefault();
    const w = no.offsetWidth, h = no.offsetHeight;
    if (no.parentNode !== s) s.appendChild(no);
    no.style.position = "fixed";
    no.style.left = 10 + Math.random() * Math.max(0, innerWidth - w - 20) + "px";
    no.style.top = 10 + Math.random() * Math.max(0, innerHeight - h - 80) + "px";
    msg.textContent = lines[n++ % lines.length];
    yes.style.transform = `scale(${Math.min(1.7, 1 + n * .12)})`;
  };
  ["pointerenter", "pointerdown", "click"].forEach(ev => no.addEventListener(ev, run));
  yes.onclick = () => giftOut("پکا وعدہ ہو گیا 🤝\nاب آپ ہمیشہ کے لیے گندی بچی کے ہیں 😌💗", () => { s.remove(); done(); });
}

(() => {
  const css = document.createElement("style");
  css.textContent = `
  #ask{position:fixed;inset:0;z-index:82;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;text-align:center;overflow:hidden;background:linear-gradient(160deg,#ffe3f1,#f6d4ff 55%,#ffd0de);color:#6d1140}
  #ask>*{position:relative;z-index:1}
  #ask .askFx{position:absolute;inset:0;z-index:0;pointer-events:none}
  .askFx i{position:absolute;bottom:-40px;font-style:normal;font-size:24px;animation:pUp linear infinite}
  .askFace{font-size:58px;animation:scUpDown 1.5s ease-in-out infinite}
  #ask h2{font-size:clamp(26px,8vw,40px);line-height:2.1;background:linear-gradient(90deg,#d61f69,#8b2fc9);-webkit-background-clip:text;background-clip:text;color:transparent}
  .askSub{font-size:17px;line-height:2.4;max-width:420px}
  .askBtns{display:flex;gap:22px;align-items:center;justify-content:center;min-height:130px}
  #ask button{border:0;border-radius:40px;padding:6px 30px;font:inherit;font-size:21px;line-height:2.4;white-space:nowrap;cursor:pointer;touch-action:none;transition:left .22s,top .22s,transform .25s}
  .askYes{background:linear-gradient(135deg,#ff4f9a,#9b3fd6);color:#fff;box-shadow:0 12px 28px rgba(155,63,214,.45)}
  .askNo{background:#fff;color:#6d1140;box-shadow:0 8px 18px rgba(0,0,0,.12);z-index:2}
  .askMsg{min-height:48px;font-size:18px;line-height:2.5}`;
  document.head.appendChild(css);

  /* کہانی کے بعد، آخری صفحے سے پہلے */
  const plainGo = go;
  let asked = false;
  go = n => {
    if (n === 8 && !asked) { asked = true; return showAsk(() => plainGo(8)); }
    plainGo(n);
  };

  /* کہانی کے اندر والے سوال بھی: ہاں پر تحفہ باہر آئے */
  const plainYn = RENDER.yn;
  RENDER.yn = (it, ex) => {
    const already = it.done;
    plainYn(it, ex);
    if (!already) ex.querySelector(".ynYes").addEventListener("click", () => giftOut(it.win));
  };
  const q = (text, win) => ({ kind: "yn", title: "دل کا سوال 💗", text, win });
  [[12, q("آپ ہمیشہ میرے رہیں گے نا؟ 🥺", "سن لیا! اب یہ بات پکی ہے 💍")],
   [50, q("جب میں روٹھوں تو منائیں گے نا؟ 😗", "یہ ہوئی نا بات! منانے میں چاکلیٹ بھی لانا 🍫")],
   [110, q("میرا ساتھ کبھی نہیں چھوڑیں گے نا؟ 🤝", "دل کو سکون مل گیا 🤍")]
  ].forEach(([at, item]) => STORY.splice(Math.min(at, STORY.length - 1), 0, item));
})();

/* ====================== آئس کریم والی اور چائے والا ====================== */
RENDER.ic = (it, ex) => {
  ex.innerHTML = `<div class="ic"><div class="icRow"><div><b class="icA">🍦</b><span>گندی بچی</span></div><em>💞</em><div><b class="icB">☕</b><span>شہزادہ</span></div></div><p class="icTxt"></p><button type="button" class="btn icBtn"></button><p class="icOut"></p></div>`;
  ex.querySelector(".icTxt").textContent = it.text;
  const b = ex.querySelector(".icBtn"), out = ex.querySelector(".icOut");
  b.textContent = it.button;
  let n = 0;
  b.onclick = () => { out.textContent = it.replies[n++ % it.replies.length]; burst(); };
};
(() => {
  const ic = (title, text, button, replies) => ({ kind: "ic", title, text, button, replies });
  [[5, ic("ہماری پسند 🍦☕", "مجھے آئس کریم بہت ہی زیادہ پسند ہے 🍨\nاور آپ کو چائے ☕\nایک ٹھنڈی، ایک گرم… پھر بھی جوڑی کمال ہے 😌", "آئس کریم کھلائیں 🍦",
      ["شکریہ! ایک اور بھی چلے گی 😋", "یہ والی چاکلیٹ تھی؟ واہ 🍫", "اب اسٹرابیری کی باری ہے 🍓", "بس؟ ابھی تو شروع ہوئی ہوں 😜"])],
   [38, ic("چائے کا وقت ☕", "شہزادے کے لیے خاص چائے تیار ہے 🫖\nمگر شرط یہ ہے کہ بدلے میں آئس کریم ملے گی 😤", "چائے پیش کریں ☕",
      ["گرم ہے، آرام سے بزرگ 👴🏻", "اس میں چینی کم ہے؟ میری باتیں میٹھی کافی ہیں 🤭", "چائے ختم، اب میری آئس کریم لائیں 🍦"])],
   [80, ic("آئس کریم والا سمجھوتہ 🤝", "لڑائی ہو جائے تو قانون یہ ہے:\nآپ آئس کریم لائیں گے 🍨\nاور میں آپ کے لیے چائے بناؤں گی ☕\nپھر ناراضی ختم 💗", "منظور ہے ✍🏻",
      ["دستخط ہو گئے، اب مکرنا منع ہے 📜😂", "پہلی آئس کریم آج ہی واجب ہے 🍦"])]
  ].forEach(([at, item]) => STORY.splice(Math.min(at, STORY.length - 1), 0, item));

  WISHES.push("اور ہر چائے کے ساتھ میری ایک آئس کریم پکی ہو ☕🍦");
  LOVE.push("🍨", "🫖", "🍦", "☕");

  const css = document.createElement("style");
  css.textContent = `
  .ic{text-align:center;color:#5e0b22}
  .icRow{display:flex;align-items:center;justify-content:center;gap:18px}
  .icRow b{display:block;font-size:72px;line-height:1.3;animation:scUpDown 1.6s ease-in-out infinite}
  .icRow .icB{animation-delay:.8s}
  .icRow span{font-size:16px;line-height:2.2}
  .icRow em{font-style:normal;font-size:30px;animation:beat 1.2s infinite}
  .icTxt{white-space:pre-line;font-size:clamp(17px,4.6vw,21px);line-height:2.5;margin:8px 0}
  .icOut{min-height:46px;font-size:18px;line-height:2.4;color:#a8173f}`;
  document.head.appendChild(css);
})();
/* ====================== نیا حصہ: پیچھے جانا، وہیں سے شروع ہونا، دل کی باتیں ====================== */

/* ---------- نئے صفحے ---------- */
RENDER.dl = (it, ex) => {
  ex.innerHTML = '<p class="dlTxt"></p>';
  ex.firstChild.textContent = it.text;
};

(() => {
  const page = (title, text) => ({ kind: "dl", title, text });

  const BHAINS = [
    page("بھینس والا قصہ 🐃", "ایک بات تو لکھنی بنتی ہے 😂\n\nعلی مجھ سے باتیں کر رہا تھا،\nمیرے ایک بالکل فضول سے میسج کا\nبڑے آرام سے جواب دے رہا تھا…\n\nاور ادھر اس کی بھینس بھاگ گئی! 🐃💨"),
    page("پانچ منٹ کا کام ⏰", "پھر کیا تھا!\nآگے آگے بھینس، پیچھے پیچھے شہزادہ 🏃🏻\n\nپانچ منٹ کا کام تھا،\nاور پورا ایک گھنٹہ لگ گیا، ہی ہی ہی 🤭\n\nقصور میرے میسج کا تھا یا بھینس کا؟\nمیرا فیصلہ ہے: بھینس کا 😌")
  ];

  const DIL = [
    page("علی… ایک بات سنیں", "آج مذاق نہیں کروں گی۔\nآج ہنس کر بات ٹالوں گی بھی نہیں۔\n\nبس تھوڑی دیر میری بات سن لیں،\nکیونکہ یہ بات\nبہت دنوں سے دل میں پڑی ہے۔"),
    page("آپ نظر انداز کرتے ہیں", "جب آپ مجھے نظر انداز کرتے ہیں نا،\nتو میرا دل کٹتا ہے۔\n\nمیں اوپر سے ہنستی رہتی ہوں،\nکہتی ہوں \"کوئی بات نہیں\"۔\n\nمگر بات ہوتی ہے علی۔\nبہت ہوتی ہے۔"),
    page("انتظار", "میں میسج کر کے فون رکھ دیتی ہوں،\nکہ اب نہیں دیکھوں گی۔\n\nپھر دیکھتی ہوں۔\nپھر دیکھتی ہوں۔\n\nاور جب کچھ نہیں آتا،\nتو خود سے پوچھتی ہوں:\n\"میں نے کیا کر دیا؟\""),
    page("سچ بتا دیں", "اگر آپ مجھے نہیں چاہتے،\nتو بتا دیں۔\n\nاگر کوئی اور مسئلہ ہے،\nکوئی پریشانی ہے،\nتو وہ بھی بتا دیں۔\n\nمجھے اندازے لگانے پر مت چھوڑیں۔\nاندازے بہت تکلیف دیتے ہیں۔"),
    page("چاہے میرے خلاف ہی ہو", "چاہے بات میرے خلاف ہی کیوں نہ ہو،\nکہہ دیں۔\n\nشاید مجھے رونا آئے،\nمگر میں سنوں گی۔\n\nمیں آپ سے لڑنے نہیں بیٹھی۔\nمیں ساتھ دوں گی۔"),
    page("بس اتنا", "مجھے آپ سے زبردستی\nکچھ نہیں چاہیے۔\n\nنہ زبردستی کا جواب،\nنہ ترس والی محبت۔\n\nبس سچ چاہیے۔\n\nکیونکہ آپ میرے لیے\nکوئی عام انسان نہیں ہیں، علی 🤍")
  ];

  STORY.splice(Math.min(20, STORY.length - 1), 0, ...BHAINS);
  STORY.splice(Math.max(0, STORY.length - 3), 0, ...DIL);
})();

/* ---------- پیچھے جانا، جگہ یاد رکھنا، شروع سے ---------- */
(() => {
  const KEY = "bdayPlace";
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}

  const css = document.createElement("style");
  css.textContent = `
  .dlTxt{white-space:pre-line;text-align:center;font-size:clamp(18px,4.8vw,22px);line-height:2.6;color:#5e0b22;padding:4px 6px}
  .nav{position:fixed;right:12px;z-index:78;border:0;border-radius:40px;padding:4px 16px;background:#fffaf5;color:#8a1030;font:inherit;font-size:15px;line-height:2.2;box-shadow:0 6px 16px rgba(94,11,34,.3);cursor:pointer;display:none}
  body:has(#party) .nav,body:has(#tree) .nav,body:has(#ask) .nav{visibility:hidden}`;
  document.head.appendChild(css);

  const make = (label, bottom, action) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "nav"; b.textContent = label;
    b.style.bottom = bottom + "px";
    b.onclick = action;
    document.body.appendChild(b);
    return b;
  };

  const back = make("پیچھے ↩", 12, () => {
    $("letterFull").classList.remove("on");
    if (cur === 7 && si > 0) { hideVideo(); showStory(--si); }
    else if (cur > 1) { hideVideo(); go(cur - 1); }
  });
  const again = make("شروع سے ⟲", 62, () => {
    si = 0; $("letterFull").classList.remove("on"); hideVideo(); go(1);
  });

  /* کہانی میں واپس آنے پر وہی صفحہ کھلے */
  ENTER[7] = () => showStory(si);
  $("replay").addEventListener("click", () => { si = 0; });

  /* جگہ محفوظ کرتے رہنا */
  setInterval(() => {
    const inside = opened && cur >= 1;
    back.style.display = inside && cur > 1 ? "block" : "none";
    again.style.display = inside && cur > 1 ? "block" : "none";
    if (inside) {
      try { localStorage.setItem(KEY, JSON.stringify({ s: cur, i: si })); } catch (e) {}
    }
  }, 300);

  /* دوبارہ کھولنے پر وہیں سے */
  if (saved && saved.s >= 1 && saved.s <= 8 && (!WAIT || Date.now() >= TARGET)) {
    opened = true;
    si = Math.max(0, Math.min(saved.i || 0, STORY.length - 1));
    lock.classList.add("gone");
    document.body.classList.remove("locked");
    document.body.classList.add("opening", "entered");
    setTimeout(() => go(saved.s), 0);
  }
})();

/* ---------- رات 12 بجے: دھن اور علی کے نام ---------- */
(() => {
  if (!WAIT || Date.now() >= TARGET + 864e5) return;
  const NAMES = ["علی", "میرے منّے 🧸", "میرے شہزادے 👑", "میرے کپ کیک 🧁", "ہنی بنچ 🍯", "ڈارلنگ 💞", "بزرگ 👴🏻", "بھابھی جی 🙈"];
  let wake = null;

  const lockScreen = async () => { try { wake = await navigator.wakeLock.request("screen"); } catch (e) {} };
  const ready = document.createElement("div");
  if (Date.now() < TARGET) {
    ready.style.cssText = "position:fixed;inset:0;z-index:98;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;color:#fff;background:rgba(74,8,24,.93)";
    ready.innerHTML = '<div style="font-size:72px">🎵</div><p style="font-size:20px;line-height:2.6">آپ کے لیے ایک سرپرائز ہے<br>آواز کی اجازت دیں، پھر یہ صفحہ کھلا رہنے دیں</p><button type="button" class="btn">اجازت دیں 🤍</button>';
    document.body.appendChild(ready);
    ready.querySelector("button").onclick = () => { ready.remove(); lockScreen(); };
    document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() < TARGET) lockScreen(); });
  }

  function sing() {
    ready.remove();
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;inset:0;z-index:97;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;text-align:center;color:#fff;background:radial-gradient(circle,#a8173f,#1f030b)";
    box.innerHTML = '<div style="font-size:90px">🎂</div><h2 style="font-size:28px;line-height:2.2">آج میرے منّے کی سالگرہ ہے 🎂</h2><p style="font-size:34px;line-height:2.2;min-height:80px;color:#ffd9a0"></p><button type="button" class="btn">🎵 گانا سنیں</button><button type="button" class="btn">آگے ←</button>';
    document.body.appendChild(box);
    const name = box.querySelector("p"), [play, next] = box.querySelectorAll("button");
    let i = 0;
    name.textContent = NAMES[0];
    const turn = setInterval(() => { name.textContent = NAMES[++i % NAMES.length]; }, 1800);
    const start = async () => {
      if (!audio) return;
      await audio.resume();
      stopTune(); playTune();
    };
    play.onclick = start;
    next.onclick = () => { clearInterval(turn); box.remove(); if (wake) wake.release(); };
    confetti();
    if (audio) start();
  }

  const wait = setInterval(() => {
    if (Date.now() >= TARGET) { clearInterval(wait); sing(); }
  }, 500);
})();

/* ---------- پوری ویب سائٹ کا ہلکا میوزک ---------- */
(() => {
  const end = document.querySelector("#s8 .grand h2");
  if (end) end.insertAdjacentHTML("afterend", '<p class="gSub">آج میرے منّے کی سالگرہ ہے 🧸🎂</p>');

  /* فولڈر میں music.mp3 ہو تو وہی چلے گا، ورنہ نرم سی دھن */
  const file = new Audio("music.mp3");
  file.loop = true; file.volume = .25;
  let hasFile = false, muted = false, next = 0, n = 0, gain = null;
  file.addEventListener("canplaythrough", () => { hasFile = true; });
  const NOTES = [262, 330, 392, 523, 220, 262, 330, 440, 175, 220, 262, 349, 196, 247, 294, 392];

  const btn = document.createElement("button");
  btn.type = "button";
  btn.style.cssText = "position:fixed;top:12px;left:12px;z-index:99;border:0;border-radius:50%;width:42px;height:42px;font-size:20px;background:#fffaf5;box-shadow:0 4px 12px rgba(94,11,34,.3);cursor:pointer";
  btn.textContent = "🔊";
  btn.onclick = () => { muted = !muted; btn.textContent = muted ? "🔇" : "🔊"; };
  document.body.appendChild(btn);

  setInterval(() => {
    if (!audio) return;
    const voice = [...$("letterFull").querySelectorAll("button")].some(b => b.textContent.includes("روکیں"));
    const on = !muted && !document.hidden && !voice && !mic && audio.state === "running" && Date.now() >= tuneEnd;
    if (!gain) { gain = audio.createGain(); gain.connect(audio.destination); }
    gain.gain.value = on ? 1 : 0;
    if (!on) { file.pause(); next = 0; return; }
    if (hasFile) { if (file.paused) file.play().catch(() => {}); return; }
    if (next < audio.currentTime) next = audio.currentTime + .05;
    while (next < audio.currentTime + 1.5) {
      const o = audio.createOscillator(), v = audio.createGain();
      o.frequency.value = NOTES[n++ % NOTES.length];
      v.gain.setValueAtTime(.001, next);
      v.gain.exponentialRampToValueAtTime(.06, next + .08);
      v.gain.exponentialRampToValueAtTime(.001, next + 1.4);
      o.connect(v); v.connect(gain);
      o.start(next); o.stop(next + 1.5);
      next += .6;
    }
  }, 250);
})();
