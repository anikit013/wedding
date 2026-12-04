'use strict';

const translations = {
  ne: {
    title: 'शुभ विवाह — अश्विनी संग सृजना',
    description: 'अश्विनी र सृजनाको शुभ विवाहको निमन्त्रणा।',
    languageControl: 'भाषा छनोट', appearanceControl: 'रङ्गरूप छनोट', lightMode: 'उज्यालो अवस्था', darkMode: 'अँध्यारो अवस्था',
    skip: 'मुख्य सामग्रीमा जानुहोस्', brandName: 'शुभ विवाह',
    navHome: 'गृहपृष्ठ', navEvents: 'कार्यक्रम', navFamilies: 'परिवार',
    previewNotice: 'पूर्वावलोकन मात्र — परिवारबाट विवरण पुष्टि भएपछि मात्र साझा गर्नुहोस्',
    invocation: '॥ श्री गणेशाय नमः ॥', heroEyebrow: 'मंगलमय अवसरमा हार्दिक निमन्त्रणा',
    heroTitle: 'शुभ विवाह', heroSubtitle: 'स्नेह, आशीर्वाद र शुभकामनासहित', groomRole: 'वर', brideRole: 'वधू',
    nameNote: 'नाम मूल निमन्त्रणापत्रमा छापिएअनुसार राखिएका छन्। अंग्रेजी हिज्जे परिवारबाट पुष्टि हुन बाँकी छ।',
    weddingDateLabel: 'विवाहको मिति', weddingDateLarge: '९ डिसेम्बर २०२६',
    weddingBsDate: '२०८३ मंसिर २३ गते · बुधवार', coupleJoin: 'संग',
    heroInvite: 'यस शुभ अवसरमा यहाँहरूको गरिमामय उपस्थितिका लागि सादर निमन्त्रणा गर्दछौँ।',
    draftWording: 'निमन्त्रणाको प्रस्तावित शब्दावली — परिवारको स्वीकृति आवश्यक',
    introText: 'दुई परिवारको स्नेह र आशीर्वादसँगै, नयाँ जीवनयात्राको शुभारम्भमा सहभागी भइदिनुहुन हार्दिक अनुरोध।',
    eventsEyebrow: 'शुभ अवसरहरू', eventsTitle: 'विवाहका कार्यक्रम',
    eventsIntro: 'हामीसँगै यी विशेष दिनहरूमा सहभागी भईदिनुहोस्। प्रत्येक कार्यक्रमको विवरण छुट्टाछुट्टै प्रस्तुत गरिएको छ।',
    timezoneNote: 'समय क्षेत्र Asia/Kathmandu (नेपाल समय) अस्थायी रूपमा राखिएको छ — परिवारबाट पुष्टि हुन बाँकी।',
    familiesEyebrow: 'परिवारको आशीर्वाद', familiesTitle: 'दुवै परिवार',
    familiesIntro: 'मूल निमन्त्रणापत्रमा उल्लेख गरिएका अभिभावकहरूको नाम।',
    groomFamilyLabel: 'वर पक्षका अभिभावक', brideFamilyLabel: 'वधू पक्षका अभिभावक',
    and: 'तथा', sourceNamesNote: 'नाम मूल निमन्त्रणापत्रअनुसार। सम्बन्धसूचक शब्द र अंग्रेजी हिज्जे पुष्टि गर्न बाँकी।',
    blessingEyebrow: 'मंगलकामना', blessingTitle: 'तपाईंहरूको उपस्थितिले हाम्रो खुसी पूर्ण हुनेछ।',
    blessingText: 'माया, आशीर्वाद र शुभेच्छाका साथ — अश्विनी र सृजना तथा दुवै परिवार।',
    footerTitle: 'अश्विनी संग सृजना', footerSubtitle: 'शुभ विवाह · ९ डिसेम्बर २०२६',
    footerNote: 'यो वेबसाइट प्रारम्भिक पूर्वावलोकन हो। परिवारबाट सबै विवरण पुष्टि भएपछि मात्र सार्वजनिक रूपमा साझा गर्नुहोस्।',
    dateLabel: 'मिति', timeLabel: 'समय', venueLabel: 'स्थान',
    missingTime: 'समय परिवारबाट पुष्टि हुन बाँकी', missingVenue: 'कार्यक्रमस्थल परिवारबाट पुष्टि हुन बाँकी',
    missingMap: 'नक्साको सही लिङ्क पुष्टि हुन बाँकी', mapNotAdded: 'दिशानिर्देशको नक्सा लिङ्क थपिएको छैन',
    needsConfirmation: 'पुष्टि आवश्यक', detailsPending: 'विवरण पुष्टि हुन बाँकी',
    timeZoneShort: 'समय क्षेत्र: Asia/Kathmandu (पुष्टि बाँकी)',
    event1Title: 'श्री सत्यनारायण पूजन एवं हल्दी-मेहंदी', event1Bs: '२०८३ मंसिर २१ गते · सोमवार',
    event1Gregorian: '७ डिसेम्बर २०२६ · सोमवार', event1Time: 'समय छापिएको छैन।',
    event1Venue: 'कार्यक्रमस्थल छापिएको छैन।', event1Note: 'समय र स्थान परिवारबाट पुष्टि भएपछि मात्र थपिनेछ।',
    event2Title: 'शुभ विवाह', event2Bs: '२०८३ मंसिर २३ गते · बुधवार',
    event2Gregorian: '९ डिसेम्बर २०२६ · बुधवार', event2Time: 'छापिएको टिप्पणीअनुसार: साँझ ७:०० बजे प्रस्थान।',
    event2Venue: 'विवाह समारोहको स्थान छापिएको छैन।',
    event2Note: 'मूल कार्डमा “जयन्ती प्रस्थान शाम ७ बजे” छ। “जयन्ती” शब्द जन्ती हो कि होइन परिवारबाट पुष्टि गर्नुपर्नेछ। यो विवाह समारोह सुरु हुने समय भनेर उल्लेख गरिएको छैन।',
    event3Title: 'बहुभोज', event3Bs: '२०८३ मंसिर २७ गते · रविवार',
    event3Gregorian: '१३ डिसेम्बर २०२६ · रविवार', event3Time: 'साँझ ५:०० बजेदेखि',
    event3Venue: 'पाल पार्टी प्यालेस, भटबरी चौक, विराटनगर',
    event3Note: 'स्थलको आधिकारिक हिज्जे, पूरा ठेगाना र सही नक्सा पिन परिवारबाट पुष्टि गर्न बाँकी।',
    event3Description: 'परम्परागत विवाहपछिको बहुभोज',
    directionsLabel: 'नक्सा', monthDec: 'डिसेम्बर',
    wd0: 'रविवार', wd1: 'सोमवार', wd2: 'मंगलवार', wd3: 'बुधवार', wd4: 'गुरुवार', wd5: 'शुक्रवार', wd6: 'शनिवार',
    draftStatus: 'पूर्वावलोकन — सार्वजनिक गर्न तयार छैन',
    familyApproval: 'परिवारको स्वीकृति आवश्यक',
  },
  en: {
    title: 'Wedding Invitation — अश्विनी संग सृजना',
    description: 'Wedding invitation for the couple named in the original Devanagari invitation.',
    languageControl: 'Choose language', appearanceControl: 'Choose appearance', lightMode: 'Light mode', darkMode: 'Dark mode',
    skip: 'Skip to main content', brandName: 'Wedding Invitation',
    navHome: 'Home', navEvents: 'Celebrations', navFamilies: 'Families',
    previewNotice: 'Preview only — share after the family has confirmed all details',
    invocation: '॥ श्री गणेशाय नमः ॥', heroEyebrow: 'A heartfelt invitation to a joyful occasion',
    heroTitle: 'Wedding Invitation', heroSubtitle: 'With love, blessings and warm wishes', groomRole: 'Groom', brideRole: 'Bride',
    nameNote: 'Names are shown in the original Devanagari spelling from the printed invitation. Roman spellings need family confirmation.',
    weddingDateLabel: 'Wedding date', weddingDateLarge: '9 December 2026',
    weddingBsDate: 'Bikram Sambat: 2083 Mangsir 23 · Wednesday', coupleJoin: 'and',
    heroInvite: 'We warmly invite you to be with us and bless this joyful occasion.',
    draftWording: 'Suggested invitation wording — family approval required',
    introText: 'With the love and blessings of both families, we would be honoured to have you join us as we celebrate this new beginning.',
    eventsEyebrow: 'The joyful occasions', eventsTitle: 'Wedding Celebrations',
    eventsIntro: 'Please join us for these special occasions. Each function is listed separately with only the details printed or confirmed so far.',
    timezoneNote: 'Time zone is provisionally set to Asia/Kathmandu (Nepal Time) and still needs family confirmation.',
    familiesEyebrow: 'With family blessings', familiesTitle: 'The Families',
    familiesIntro: 'Parents’ names as printed on the original invitation.',
    groomFamilyLabel: 'Groom’s parents', brideFamilyLabel: 'Bride’s parents',
    and: 'and', sourceNamesNote: 'Names are reproduced from the printed invitation. Relationship wording and Roman spellings still need confirmation.',
    blessingEyebrow: 'With warm wishes', blessingTitle: 'Your presence will make our celebration complete.',
    blessingText: 'With love, blessings and best wishes from both families.',
    footerTitle: 'अश्विनी संग सृजना', footerSubtitle: 'Wedding · 9 December 2026',
    footerNote: 'This is an initial website preview. Please share publicly only after the family has verified and approved every detail.',
    dateLabel: 'Date', timeLabel: 'Time', venueLabel: 'Venue',
    missingTime: 'Time to be confirmed by the family', missingVenue: 'Venue to be confirmed by the family',
    missingMap: 'Exact map link still needs confirmation', mapNotAdded: 'A directions link has not been added',
    needsConfirmation: 'Needs confirmation', detailsPending: 'Details pending confirmation',
    timeZoneShort: 'Time zone: Asia/Kathmandu (provisional)',
    event1Title: 'Shri Satyanarayan Puja and Haldi–Mehndi', event1Bs: 'Bikram Sambat: 2083 Mangsir 21 · Monday',
    event1Gregorian: '7 December 2026 · Monday', event1Time: 'No time is printed on the invitation.',
    event1Venue: 'No venue is printed on the invitation.', event1Note: 'Time and venue will be added only after the family confirms them.',
    event2Title: 'Wedding Ceremony', event2Bs: 'Bikram Sambat: 2083 Mangsir 23 · Wednesday',
    event2Gregorian: '9 December 2026 · Wednesday', event2Time: 'Printed note: procession departure at 7:00 PM.',
    event2Venue: 'The wedding ceremony venue is not printed on the invitation.',
    event2Note: 'The original card reads “जयन्ती प्रस्थान शाम ७ बजे”. The family must confirm whether “जयन्ती” was intended to be “जन्ती” (Janti). This is not stated as the ceremony start time.',
    event3Title: 'Bahu Bhoj', event3Bs: 'Bikram Sambat: 2083 Mangsir 27 · Sunday',
    event3Gregorian: '13 December 2026 · Sunday', event3Time: 'From 5:00 PM',
    event3Venue: 'Pal Party Palace, Bhatbari Chowk, Biratnagar, Nepal',
    event3Note: 'Official venue spelling, full address and exact map pin still need family confirmation.',
    event3Description: 'Traditional post-wedding feast',
    directionsLabel: 'Directions', monthDec: 'December',
    wd0: 'Sunday', wd1: 'Monday', wd2: 'Tuesday', wd3: 'Wednesday', wd4: 'Thursday', wd5: 'Friday', wd6: 'Saturday',
    draftStatus: 'Preview — not ready to share',
    familyApproval: 'Family approval required',
  }
};

// Each event keeps its own date, time, venue and note. `pending` marks details the
// invitation does not print, so the page can show them as "to be confirmed".
const events = [
  { id: 1, title: 'event1Title', bs: 'event1Bs', time: 'event1Time', venue: 'event1Venue', note: 'event1Note', dateISO: '2026-12-07', pending: { time: true, venue: true } },
  { id: 2, title: 'event2Title', bs: 'event2Bs', time: 'event2Time', venue: 'event2Venue', note: 'event2Note', dateISO: '2026-12-09', pending: { time: false, venue: true } },
  { id: 3, title: 'event3Title', bs: 'event3Bs', time: 'event3Time', venue: 'event3Venue', note: 'event3Note', dateISO: '2026-12-13', pending: { time: false, venue: false }, description: 'event3Description' }
];

const safeStorage = {
  get(key) { try { return window.localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { window.localStorage.setItem(key, value); } catch { /* Storage is optional. */ } }
};

const validLanguage = (value) => value === 'en' || value === 'ne';
const validTheme = (value) => value === 'dark' || value === 'light';
const systemPrefersDark = () => {
  try { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches; }
  catch { return false; }
};

let currentLanguage = validLanguage(safeStorage.get('wedding-language')) ? safeStorage.get('wedding-language') : 'ne';
const storedTheme = safeStorage.get('wedding-theme');
let currentTheme = validTheme(storedTheme) ? storedTheme : (systemPrefersDark() ? 'dark' : 'light');

function text(key) {
  const value = translations[currentLanguage][key];
  return typeof value === 'string' ? value : `[${key}]`;
}

function renderStaticCopy() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dataset.language = currentLanguage;
  document.title = text('title');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', text('description'));

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    element.textContent = text(key);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const key = element.getAttribute('data-i18n-aria');
    element.setAttribute('aria-label', text(key));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    const key = element.getAttribute('data-i18n-title');
    element.setAttribute('title', text(key));
  });

  document.querySelectorAll('[data-lang-choice]').forEach((button) => {
    const active = button.dataset.langChoice === currentLanguage;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderEvents();
}

const ICONS = {
  time: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  venue: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  route: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>'
};

const toDevanagari = (value) => String(value).replace(/\d/g, (digit) => '०१२३४५६७८९'[digit]);
const localDigits = (value) => (currentLanguage === 'ne' ? toDevanagari(value) : String(value));

function makeDetail(kind, label, value, pending) {
  return `<div class="event-detail${pending ? ' is-pending' : ''}"><dt><span class="detail-icon">${ICONS[kind]}</span><span>${label}</span></dt><dd>${value}</dd></div>`;
}

function renderEvents() {
  const host = document.getElementById('event-list');
  if (!host) return;
  host.innerHTML = events.map((event) => {
    const [year, month, day] = event.dateISO.split('-').map(Number);
    const weekday = text('wd' + new Date(Date.UTC(year, month - 1, day)).getUTCDay());
    const description = event.description ? `<p class="event-description">${text(event.description)}</p>` : '';
    const note = event.id === 2
      ? `<strong>${text('familyApproval')}:</strong> ${text(event.note)}`
      : text(event.note);
    return `
      <li class="tl-item">
        <time class="tl-date" datetime="${event.dateISO}">
          <span class="tl-day">${localDigits(day)}</span>
          <span class="tl-month">${text('monthDec')} ${localDigits(year)}</span>
          <span class="tl-weekday">${weekday}</span>
        </time>
        <article class="event-card" aria-labelledby="event-title-${event.id}">
          <h3 id="event-title-${event.id}">${text(event.title)}</h3>
          <p class="event-bs">${text(event.bs)}</p>
          ${description}
          <dl class="event-details">
            ${makeDetail('time', text('timeLabel'), text(event.time), event.pending.time)}
            ${makeDetail('venue', text('venueLabel'), text(event.venue), event.pending.venue)}
            ${makeDetail('route', text('directionsLabel'), text('mapNotAdded'), true)}
          </dl>
          <div class="event-note">
            <span class="status-chip">${text('needsConfirmation')}</span>
            <p>${note}</p>
          </div>
        </article>
      </li>`;
  }).join('');
}

function applyTheme() {
  document.documentElement.dataset.theme = currentTheme;
  document.querySelectorAll('[data-theme-choice]').forEach((button) => {
    const active = button.dataset.themeChoice === currentTheme;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', currentTheme === 'dark' ? '#12161b' : '#e9eff3');
}

function announce(message) {
  const node = document.getElementById('settings-announcer');
  if (node) node.textContent = message;
}

document.querySelectorAll('[data-lang-choice]').forEach((button) => {
  button.addEventListener('click', () => {
    const next = button.dataset.langChoice;
    if (!validLanguage(next) || next === currentLanguage) return;
    currentLanguage = next;
    safeStorage.set('wedding-language', currentLanguage);
    renderStaticCopy();
    announce(currentLanguage === 'ne' ? 'भाषा नेपालीमा परिवर्तन भयो।' : 'Language changed to English.');
  });
});

document.querySelectorAll('[data-theme-choice]').forEach((button) => {
  button.addEventListener('click', () => {
    const next = button.dataset.themeChoice;
    if (!validTheme(next) || next === currentTheme) return;
    currentTheme = next;
    safeStorage.set('wedding-theme', currentTheme);
    applyTheme();
    announce(currentTheme === 'dark' ? 'Dark mode enabled.' : 'Light mode enabled.');
  });
});

renderStaticCopy();
applyTheme();

// Development sanity check: ensure every translated key exists in both languages.
const translationKeys = Object.keys(translations.ne).sort();
const missingTranslations = translationKeys.filter((key) => !(key in translations.en) || typeof translations.en[key] !== 'string');
if (missingTranslations.length) {
  console.error('Missing English translation keys:', missingTranslations);
} else {
  document.documentElement.dataset.translations = 'complete';
}
