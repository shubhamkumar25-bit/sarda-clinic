import { DEFAULTS } from './defaults.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// Hindi index.html mein hai. Yahan [English, Marathi].
const TR = {
  book: ['Book appointment', 'अपॉइंटमेंट घ्या'], navJoints: ['Joint pain', 'सांधेदुखी'], navCare: ['Treatments', 'उपचार'], navDoc: ['Doctors', 'डॉक्टर'], navContact: ['Contact', 'संपर्क'],
  h1: ['From joint pain to general OPD, in one clinic', 'सांधेदुखीपासून सामान्य OPD पर्यंत, एकाच क्लिनिकमध्ये'],
  lead: ['An Ayurvedic doctor and a homoeopathic doctor under one roof. OPD runs every morning and evening session.', 'आयुर्वेदिक आणि होमिओपॅथिक, दोन्ही डॉक्टर इथेच भेटतात. सकाळी आणि संध्याकाळी, दोन्ही वेळा OPD सुरू असते.'],
  opdTime: ['OPD timings', 'OPD ची वेळ'], morning: ['Morning', 'सकाळी'], evening: ['Evening', 'संध्याकाळी'],
  jT: ['Where does it hurt? Tap the body', 'कुठे दुखते? शरीरावर दाखवा'], jP: ['Pick a spot to see what to note before you come, and book with that complaint filled in.', 'जागा निवडा. येण्यापूर्वी काय लक्षात ठेवायचे ते पहा आणि त्याच तक्रारीसह अपॉइंटमेंट घ्या.'],
  cT: ['What you can come here for', 'इथे कशासाठी येऊ शकता'], c1: ['Joint pain', 'सांधेदुखी'], c1p: ['Knee, back, neck, shoulder and heel pain. After an examination the doctor explains treatment, exercise and what to avoid.', 'गुडघा, कंबर, मान, खांदा आणि टाचेचे दुखणे. तपासणीनंतर डॉक्टर उपचार, व्यायाम आणि पथ्य समजावून सांगतात.'],
  c2: ['Ayurvedic treatment', 'आयुर्वेदिक उपचार'], c2p: ['Consultation, medicine and daily-routine advice from a BAMS doctor.', 'BAMS डॉक्टरांकडून सल्ला, औषध आणि दिनचर्येचे मार्गदर्शन.'], c3: ['Homoeopathy', 'होमिओपॅथी'], c3p: ['Consultation with a full case history by a BHMS doctor.', 'BHMS डॉक्टरांकडून संपूर्ण केस हिस्ट्रीसह सल्ला.'], c4: ['General OPD', 'सामान्य OPD'], c4p: ['Fever, cold and cough, stomach trouble and other everyday illness.', 'ताप, सर्दी-खोकला, पोटाचे त्रास आणि रोजचे इतर आजार.'],
  emerg: ['Chest pain, trouble breathing, fainting or a serious injury cannot wait: call 108.', 'छातीत दुखणे, श्वास घेण्यास त्रास, बेशुद्धी किंवा मोठी दुखापत असेल तर थांबू नका: 108 वर कॉल करा.'],
  dT: ['Your doctors', 'तुमचे डॉक्टर'], vT: ['What happens at the clinic', 'क्लिनिकमध्ये काय होते'], v1: ['Token', 'टोकन'], v1p: ['Your name is noted when you arrive and you get a number.', 'पोहोचताच नाव नोंदवले जाते आणि नंबर मिळतो.'], v2: ['Examination', 'तपासणी'], v2p: ['The doctor listens to the problem and checks old reports.', 'डॉक्टर त्रास ऐकतात आणि जुने रिपोर्ट पाहतात.'], v3: ['Prescription and receipt', 'प्रिस्क्रिप्शन आणि पावती'], v3p: ['A printed prescription and receipt in Hindi, Marathi or English.', 'छापील प्रिस्क्रिप्शन आणि पावती, हिंदी, मराठी किंवा इंग्रजीत.'], v4: ['Next time', 'पुढच्या वेळी'], v4p: ['Your record is kept, so you need not explain everything again.', 'तुमचा रेकॉर्ड जपला जातो, सगळे पुन्हा सांगावे लागत नाही.'],
  gT: ['Photos of the clinic', 'क्लिनिकचे फोटो'], bT: ['Book an appointment', 'अपॉइंटमेंट घ्या'], bP: ['Fill in the form and the clinic will call to confirm the time. You can also walk in during OPD hours.', 'फॉर्म भरा, क्लिनिकमधून फोन करून वेळ निश्चित केली जाईल. अपॉइंटमेंटशिवायही OPD च्या वेळेत येऊ शकता.'],
  bring: ['Bring along', 'सोबत आणा'], br1: ['Old prescriptions, reports and X-rays', 'जुने प्रिस्क्रिप्शन, रिपोर्ट आणि X-ray'], br2: ['Medicines you are taking now', 'सध्या सुरू असलेली औषधे'], br3: ['The name of any medicine you are allergic to', 'एखाद्या औषधाची ॲलर्जी असल्यास त्याचे नाव'],
  fName: ['Patient name', 'रुग्णाचे नाव'], fMob: ['Mobile number', 'मोबाइल नंबर'], fDoc: ['Doctor', 'डॉक्टर'], fDate: ['Date', 'तारीख'], fSes: ['Time', 'वेळ'], fProb: ['Problem', 'त्रास'], consent: ['Your details are used only for this appointment and your treatment.', 'तुमची माहिती फक्त अपॉइंटमेंट आणि उपचारासाठी वापरली जाईल.'],
  qT: ['Common questions', 'नेहमीचे प्रश्न'], q1: ['Can I come without an appointment?', 'अपॉइंटमेंटशिवाय येऊ शकतो का?'], a1: ['Yes, walk in during OPD hours. An appointment lets the clinic know in advance.', 'हो, OPD च्या वेळेत थेट येऊ शकता. अपॉइंटमेंटमुळे क्लिनिकला आधीच कळते.'], q2: ['Which doctor should I see?', 'कोणत्या डॉक्टरांना दाखवावे?'], a2: ['Dr. Prashant for Ayurvedic treatment, Dr. Rani for homoeopathy. If unsure, choose "Any" in the form.', 'आयुर्वेदिक उपचारासाठी डॉ. प्रशांत आणि होमिओपॅथीसाठी डॉ. राणी. नक्की नसेल तर फॉर्ममध्ये "कोणतेही" निवडा.'],
  q3: ['Should I stop my current medicines first?', 'सुरू असलेली औषधे बंद करून यावे का?'], a3: ['No. Do not stop diabetes, BP or any other medicine on your own. Bring them and ask the doctor.', 'नाही. शुगर, BP किंवा कोणतेही सुरू औषध स्वतःहून बंद करू नका. औषधे सोबत आणा आणि डॉक्टरांना विचारा.'],
  call: ['Call', 'फोन करा'], login: ['Doctor login', 'डॉक्टर लॉगिन']
};
const HI = {}; $$('[data-i]').forEach(e => HI[e.dataset.i] ??= e.textContent);
const X = { // [Hindi, English, Marathi]
  any: ['कोई भी', 'Any', 'कोणतेही'], open: ['अभी खुला है, {t} तक', 'Open now, until {t}', 'आता सुरू आहे, {t} पर्यंत'], shut: ['अभी बंद है, {t} बजे खुलेगा', 'Closed now, opens at {t}', 'आता बंद आहे, {t} वाजता उघडेल'],
  shutDay: ['अभी बंद है, अगली OPD {d} को {t} बजे', 'Closed now, next OPD {d} at {t}', 'आता बंद आहे, पुढची OPD {d} {t} वाजता'],
  noAddr: ['पता जल्द यहाँ आएगा। रास्ता पूछने के लिए फ़ोन करें।', 'The address will be added here soon. Please call for directions.', 'पत्ता लवकरच इथे येईल. रस्ता विचारण्यासाठी फोन करा.'], map: ['Google Maps पर देखें', 'See on Google Maps', 'Google Maps वर पहा'], reg: ['रजि. नं.', 'Reg. no.', 'नोंदणी क्र.'],
  need: ['नाम, 10 अंकों का मोबाइल नंबर और तारीख़ भरें।', 'Enter the name, a 10-digit mobile number and a date.', 'नाव, 10 अंकी मोबाइल नंबर आणि तारीख भरा.'], ok: ['आपका अनुरोध मिल गया, नंबर {r}। समय पक्का करने के लिए क्लिनिक से फ़ोन आएगा।', 'Request received, number {r}. The clinic will call to confirm the time.', 'तुमची विनंती मिळाली, क्रमांक {r}. वेळ निश्चित करण्यासाठी क्लिनिकमधून फोन येईल.'],
  fail: ['बस एक क़दम बाक़ी है:', 'One step left:', 'फक्त एक पायरी बाकी आहे:'], viaWa: ['WhatsApp पर भेजकर अपॉइंटमेंट माँगें', 'Send on WhatsApp to request the appointment', 'WhatsApp वर पाठवून अपॉइंटमेंट मागा'], bookThis: ['इसके लिए अपॉइंटमेंट लें', 'Book for this', 'यासाठी अपॉइंटमेंट घ्या'], pain: ['दर्द', 'pain', 'दुखणे']
};
// [id, naam(3), jaankari(3), dots]
const J = [
  ['neck', ['गर्दन', 'Neck', 'मान'], ['दर्द हाथ तक जाता है या चक्कर आते हैं, यह नोट करें। हाथ में कमज़ोरी या सुन्नपन हो तो जल्दी दिखाएँ।', 'Note whether the pain runs into the arm or you feel dizzy. Come early if a hand is weak or numb.', 'दुखणे हातापर्यंत जाते का किंवा चक्कर येते का ते लक्षात ठेवा. हातात अशक्तपणा किंवा बधिरपणा असेल तर लवकर दाखवा.'], [[130, 94]]],
  ['shoulder', ['कंधा', 'Shoulder', 'खांदा'], ['हाथ ऊपर या पीछे कितना जाता है और रात में दर्द बढ़ता है या नहीं, यह देखें।', 'Check how far the arm goes up and behind you, and whether nights are worse.', 'हात वर किंवा मागे किती जातो आणि रात्री दुखणे वाढते का ते पहा.'], [[80, 122], [180, 122]]],
  ['back', ['कमर', 'Lower back', 'कंबर'], ['दर्द पैर में उतरता है या नहीं, यह नोट करें। पेशाब रुकना या पैर सुन्न होना आपात स्थिति है, तुरंत अस्पताल जाएँ।', 'Note whether it travels down the leg. Trouble passing urine or a numb leg is an emergency: go to a hospital at once.', 'दुखणे पायात उतरते का ते लक्षात ठेवा. लघवी अडकणे किंवा पाय बधिर होणे ही आणीबाणी आहे, लगेच रुग्णालयात जा.'], [[130, 222]]],
  ['hand', ['हाथ की उँगलियाँ', 'Fingers', 'हाताची बोटे'], ['सुबह की अकड़न कितनी देर रहती है और किन जोड़ों में सूजन है, यह लिखकर लाएँ।', 'Write down how long morning stiffness lasts and which joints swell.', 'सकाळचा ताठरपणा किती वेळ राहतो आणि कोणत्या सांध्यांना सूज आहे ते लिहून आणा.'], [[53, 252], [207, 252]]],
  ['knee', ['घुटना', 'Knee', 'गुडघा'], ['सीढ़ी चढ़ने या नीचे बैठने में तकलीफ़ कब से है, यह बताएँ। पुराना X-ray हो तो साथ लाएँ।', 'Tell us how long stairs or sitting on the floor have been hard. Bring an old X-ray if you have one.', 'जिना चढताना किंवा खाली बसताना कधीपासून त्रास होतो ते सांगा. जुना X-ray असेल तर सोबत आणा.'], [[106, 372], [154, 372]]],
  ['heel', ['एड़ी', 'Heel', 'टाच'], ['सुबह का पहला क़दम सबसे ज़्यादा दुखता है या नहीं, यह देखें। रोज़ की चप्पल पहनकर आएँ।', 'Notice whether the first step of the morning hurts most. Wear your everyday footwear.', 'सकाळचे पहिले पाऊल सर्वात जास्त दुखते का ते पहा. रोजची चप्पल घालून या.'], [[100, 490], [160, 490]]]
];
const LANGS = ['hi', 'en', 'mr'];
let lang = 'hi', S = DEFAULTS, joint = 'knee', live = false;
try { const l = localStorage.getItem('lang'); if (LANGS.includes(l)) lang = l; } catch {}
const pick3 = a => a[LANGS.indexOf(lang)], x = k => pick3(X[k]), i = k => lang === 'hi' ? HI[k] : TR[k][lang === 'en' ? 0 : 1], c = o => o?.[lang] || o?.hi || o?.en || o?.mr || '';
const t12 = t => { const [h, m] = t.split(':'); return `${h % 12 || 12}:${m}`; };
const ist = () => new Date(Date.now() + 5.5 * 36e5); // UTC getters = IST
const dayStr = d => d.toISOString().slice(0, 10);
const waLink = text => `https://wa.me/91${encodeURIComponent(S.whatsapp)}?text=${encodeURIComponent(text)}`;

const avatar = f => f
  ? '<svg viewBox="0 0 170 190" aria-hidden="true"><path d="M44 96c-8-60 14-78 42-78s50 20 40 82c-4 22 6 34 2 50H42c-6-20 4-34 2-54Z" fill="#221511"/><path d="M20 190c0-38 26-52 65-52s65 14 65 52Z" fill="#fff"/><path d="M68 138h34l-17 34Z" fill="#f6b92b"/><rect x="74" y="112" width="22" height="30" fill="#a5673f"/><ellipse cx="85" cy="84" rx="31" ry="37" fill="#b87850"/><path d="M54 82c2-30 18-38 31-38s30 8 31 38c-10-8-20-18-26-28-8 14-22 22-36 28Z" fill="#221511"/><circle cx="85" cy="70" r="3" fill="#c63a2c"/><path d="M71 85h8M92 85h8" stroke="#221511" stroke-width="3.4" stroke-linecap="round"/><path d="M76 102c6 5 12 5 18 0" stroke="#7a2119" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 144c0 22 8 30 20 32M110 144c0 14-4 24-10 28" stroke="#083f47" stroke-width="4" fill="none"/></svg>'
  : '<svg viewBox="0 0 170 190" aria-hidden="true"><path d="M20 190c0-38 26-52 65-52s65 14 65 52Z" fill="#fff"/><path d="M66 138h38l-19 40Z" fill="#8cc9cf"/><rect x="73" y="110" width="24" height="32" fill="#945a36"/><ellipse cx="85" cy="82" rx="32" ry="38" fill="#a5673f"/><path d="M50 80c-4-38 14-52 38-52s36 18 32 52c-6-6-8-14-9-20-16 4-36 2-50-2-4 6-6 14-11 22Z" fill="#1f1713"/><path d="M72 84h6M93 84h6" stroke="#1f1713" stroke-width="4" stroke-linecap="round"/><path d="M75 101c7 5 13 5 20 0" stroke="#5b2a18" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 144c0 22 8 30 20 32M112 144c0 14-4 24-10 28" stroke="#083f47" stroke-width="4" fill="none"/></svg>';

function status() {
  const n = ist(), now = n.toISOString().slice(11, 16), h = S.hours, off = d => S.closedDays.includes(d.getUTCDay()), el = $('#status');
  let msg, on = false;
  const slots = [[h.mStart, h.mEnd], [h.eStart, h.eEnd]];
  const cur = !off(n) && slots.find(([a, b]) => now >= a && now < b), next = !off(n) && slots.find(([a]) => now < a);
  if (cur) { on = true; msg = x('open').replace('{t}', t12(cur[1])); }
  else if (next) msg = x('shut').replace('{t}', t12(next[0]));
  else { const d = new Date(n); let k = 0; do { d.setUTCDate(d.getUTCDate() + 1); } while (off(d) && ++k < 7);
    msg = x('shutDay').replace('{d}', d.toLocaleDateString(lang + '-IN', { weekday: 'long', timeZone: 'UTC' })).replace('{t}', t12(h.mStart)); }
  el.textContent = msg; el.classList.toggle('on', on);
}
function drawJoint() {
  const j = J.find(v => v[0] === joint);
  $('#chips').innerHTML = J.map(v => `<button type="button" data-j="${v[0]}" aria-pressed="${v[0] === joint}">${pick3(v[1])}</button>`).join('');
  $('#dots').innerHTML = J.map(v => `<g data-j="${v[0]}" class="${v[0] === joint ? 'sel' : ''}">${v[3].map(([a, b]) => `<circle class="d" cx="${a}" cy="${b}" r="9"/><circle class="hit" cx="${a}" cy="${b}" r="24"/>`).join('')}</g>`).join('');
  $('#jInfo').innerHTML = `<h3>${pick3(j[1])}</h3><p>${pick3(j[2])}</p><a class="btn" href="#book" id="jBook">${x('bookThis')}</a>`;
}
function draw() {
  document.documentElement.lang = lang;
  $$('[data-i]').forEach(e => { e.textContent = i(e.dataset.i); });
  $$('[data-c]').forEach(e => { e.textContent = c(S[e.dataset.c]); });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  document.title = c(S.name);
  const h = S.hours, m = `${t12(h.mStart)} – ${t12(h.mEnd)}`, e = `${t12(h.eStart)} – ${t12(h.eEnd)}`;
  $('#hM').textContent = m; $('#hE').textContent = e; $('#hoursF').textContent = `${i('morning')} ${m}, ${i('evening')} ${e}`;
  const nt = c(S.notice); $('#notice').hidden = !nt; $('#notice').textContent = nt;
  $$('[data-tel]').forEach(a => { a.href = 'tel:+91' + S.doctors[0].mobile; if (!a.dataset.i) a.textContent = S.doctors[0].mobile; });
  $('#docs').innerHTML = S.doctors.map((d, n) => `<article class="doc"><div class="pic">${d.photo && live ? `<img src="/api/image/${esc(d.photo)}" alt="${esc(c(d.name))}">` : avatar(n === 1)}</div><div><h3>${esc(c(d.name))}</h3><p class="deg">${esc(d.degree)}</p>${d.reg ? `<p>${x('reg')} ${esc(d.reg)}</p>` : ''}<p>${i(n ? 'c3' : 'c2')}</p><a href="tel:+91${esc(d.mobile)}">${esc(d.mobile)}</a></div></article>`).join('');
  $('#phones').innerHTML = S.doctors.map(d => `<p>${esc(c(d.name))}<br><a href="tel:+91${esc(d.mobile)}">${esc(d.mobile)}</a></p>`).join('');
  const ad = c(S.address), map = S.mapUrl || (ad && 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c(S.name) + ' ' + ad));
  $('#addr').innerHTML = ad ? `${esc(ad)}<br><a href="${esc(map)}" target="_blank" rel="noopener">${x('map')}</a>` : x('noAddr');
  $('#reg').textContent = S.regNo ? `${x('reg')} ${S.regNo}` : '';
  $('#wa').href = waLink(''); $('#wa').textContent = 'WhatsApp ' + S.whatsapp;
  const sel = $('#f-doctor'), keep = sel.value;
  sel.innerHTML = `<option value="">${x('any')}</option>` + S.doctors.map(d => `<option value="${esc(d.id)}">${esc(c(d.name))}</option>`).join(''); sel.value = keep;
  const g = S.gallery || []; $('#gallery').hidden = !g.length;
  $('#pics').innerHTML = g.map(p => `<figure><img loading="lazy" src="/api/image/${esc(p.id)}" alt="${esc(p.caption)}"><figcaption>${esc(p.caption)}</figcaption></figure>`).join('');
  drawJoint(); status();
}

document.addEventListener('click', e => {
  const l = e.target.closest('[data-lang]'), j = e.target.closest('[data-j]');
  if (l) { lang = l.dataset.lang; try { localStorage.setItem('lang', lang); } catch {} draw(); }
  if (j) { joint = j.dataset.j; drawJoint(); $(`#chips [data-j=${joint}]`).focus({ preventScroll: true }); }
  if (e.target.id === 'jBook') $('#f-problem').value = `${pick3(J.find(v => v[0] === joint)[1])} ${x('pain')}`;
});
const F = $('#form'), msg = $('#msg');
const today = dayStr(ist()); F.date.min = today; F.date.max = dayStr(new Date(ist().getTime() + 60 * 864e5)); const first = () => { const now = ist().toISOString().slice(11, 16); F.date.value = now >= S.hours.eEnd ? dayStr(new Date(ist().getTime() + 864e5)) : today; F.session.value = now < S.hours.mEnd || now >= S.hours.eEnd ? 'morning' : 'evening'; }; first();
F.addEventListener('submit', async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(F)); d.mobile = d.mobile.replace(/\D/g, '');
  const bad = { name: d.name.trim().length < 2, mobile: !/^[6-9]\d{9}$/.test(d.mobile), date: !d.date };
  for (const k in bad) F[k].setAttribute('aria-invalid', bad[k]);
  const wrong = Object.keys(bad).find(k => bad[k]);
  if (wrong) { msg.className = 'full err'; msg.textContent = x('need'); return F[wrong].focus(); }
  const btn = F.querySelector('button'); btn.disabled = true;
  try {
    throw 0; // bina server wali website: seedha WhatsApp
    const r = await fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
    const out = await r.json();
    if (!r.ok) { if (r.status === 400 || r.status === 429) { msg.className = 'full err'; msg.textContent = out.error; return; } throw 0; }
    msg.className = 'full'; msg.textContent = x('ok').replace('{r}', out.ref); F.reset(); first();
  } catch {
    const doc = S.doctors.find(v => v.id === d.doctor);
    const text = [i('book'), `${i('fName')}: ${d.name}`, `${i('fMob')}: ${d.mobile}`, `${i('fDoc')}: ${doc ? c(doc.name) : x('any')}`, `${i('fDate')}: ${d.date}, ${i(d.session)}`, d.problem && `${i('fProb')}: ${d.problem}`].filter(Boolean).join('\n');
    msg.className = 'full'; msg.innerHTML = `${x('fail')} <a href="${esc(waLink(text))}" target="_blank" rel="noopener">${x('viaWa')}</a>`;
  } finally { btn.disabled = false; }
});
draw(); setInterval(status, 30000);
