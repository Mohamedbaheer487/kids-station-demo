/* Kids Station (New Cairo + Nasr City) - demo content. English opens first.
   Photos: Kids Station's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'ks', lang: 'en',
 name: { ar: 'كيدز ستيشن', en: 'Kids Station' }, sub: { ar: 'ملاهي أطفال مغطاة · التجمع ومدينة نصر', en: 'Indoor playground · New Cairo & Nasr City' },
 title: { ar: 'كيدز ستيشن | ملاهي أطفال مغطاة في التجمع ومدينة نصر', en: 'Kids Station | Indoor playground in New Cairo & Nasr City' },
 phone: '01000455777', phoneShow: '010 0045 5777', wa: '201000455777',
 soc: [['Facebook', 'https://www.facebook.com/KidsStationArea/'], ['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Kids+Station+New+Cairo']],
 rating: '4.6', ratingTxt: { ar: 'قرابة 3,000 تقييم على جوجل في الفرعين', en: 'About 3,000 Google reviews across 2 branches' },
 stats: [{ v: '4.6', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '2', ar: 'فرعين', en: 'branches' }, { v: '~3,000', ar: 'تقييم', en: 'reviews' }, { v: '7/7', ar: 'كل يوم', en: 'every day' }],
 marquee: { ar: ['حمام كور', 'جيم الغابة', 'حديقة الديناصورات', 'جدار الدبابيس', 'أعياد ميلاد', 'كافيه للأهالي', 'التجمع', 'مدينة نصر'], en: ['Ball pit', 'Jungle gym', 'Dino garden', 'Pin wall', 'Birthday parties', 'Parents\' café', 'New Cairo', 'Nasr City'] },
 hero: { mode: 'cine', wide: 'pit-w', v: ['pit', 'climb', 'party'] },
 cats: [{ id: 'play', ar: 'اللعب', en: 'Play' }, { id: 'party', ar: 'الحفلات', en: 'Parties' }],
 services: [
  { id: 'play', cat: 'play', v: 'play', ar: 'تذكرة لعب', en: 'Play pass', dAr: 'حمام كور وزحاليق وتسلق وألعاب لكل الأعمار، والأهالي في الكافيه.', dEn: 'Ball pit, slides, climbing and toys for every age, while parents relax in the café.', meta: [{ ar: 'كل يوم', en: 'Daily' }], incAr: ['كل المناطق', 'إسورة دخول', 'مشرفين'], incEn: ['All zones', 'Entry wristband', 'Supervisors'] },
  { id: 'toddler', cat: 'play', v: 'blocks', ar: 'ركن الصغيرين', en: 'Toddler corner', dAr: 'مكان أهدى وألعاب آمنة للأطفال الصغيرين.', dEn: 'A calmer area with safe toys for little ones.', meta: [{ ar: 'أقل من 3 سنين', en: 'Under 3' }], incAr: ['ألعاب آمنة', 'أرضية طرية', 'مع الأهل'], incEn: ['Safe toys', 'Soft floor', 'With a parent'] },
  { id: 'party', cat: 'party', v: 'party', ar: 'عيد ميلاد', en: 'Birthday party', dAr: 'مكان محجوز ومنظم، تورتة وكابتن حفلات، وانت عليك بس الصور.', dEn: 'A reserved, organised space, cake and a party host. You just take the photos.', meta: [{ ar: 'بالحجز', en: 'By booking' }], incAr: ['منطقة خاصة', 'مضيف حفلات', 'تنظيف بعد الحفلة'], incEn: ['Private area', 'Party host', 'Clean-up after'] },
  { id: 'school', cat: 'party', v: 'celebrate', ar: 'رحلات مدارس وحضانات', en: 'School & nursery trips', dAr: 'زيارات جماعية بمواعيد خاصة وإشراف كامل.', dEn: 'Group visits with dedicated times and full supervision.', meta: [{ ar: 'مجموعات', en: 'Groups' }], incAr: ['ميعاد خاص', 'إشراف', 'سناكس'], incEn: ['Dedicated slot', 'Supervision', 'Snacks'] }
 ],
 works: [
  { v: 'pit', ar: 'حمام الكور', en: 'Ball pit', sAr: 'آلاف الكور', sEn: 'Thousands of balls' },
  { v: 'slide', ar: 'الزحليقة', en: 'The slide', sAr: 'بالإضاءة', sEn: 'Lit up' },
  { v: 'climb', ar: 'التسلق', en: 'Climbing', sAr: 'شبك وحبال', sEn: 'Nets & ropes' },
  { v: 'cake', ar: 'التورتة', en: 'The cake', sAr: 'لحظة الشمع', sEn: 'Candle moment' },
  { v: 'blocks', ar: 'الألعاب', en: 'Toys', sAr: 'تعلم ولعب', sEn: 'Learn & play' },
  { v: 'celebrate', ar: 'الاحتفال', en: 'Celebrate', sAr: 'مع الأصحاب', sEn: 'With friends' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'حمام الكور', en: 'Ball pit' }, { img: 'media/g4.jpg', ar: 'حديقة الديناصورات', en: 'Dino garden' }, { img: 'media/g2.jpg', ar: 'جيم الغابة', en: 'Jungle gym' }, { img: 'media/g3.jpg', ar: 'جدار الدبابيس', en: 'Pin wall' }, { img: 'media/g6.jpg' }, { img: 'media/g5.jpg', ar: 'المدينة الصغيرة', en: 'Little town' }, { img: 'media/g9.jpg' }, { img: 'media/g8.jpg' }],
 why: [
  { ar: 'مكان نضيف ومتجهز', en: 'Clean and well equipped', dAr: 'الأهالي بيقولوا: مكان نضيف جدًا وألعاب كويسة للأطفال.', dEn: 'Parents say: a really clean place with good facilities for kids.' },
  { ar: 'الأهالي يرتاحوا', en: 'Parents relax too', dAr: 'كافيه وواي فاي، تشتغل أو تقعد وولادك بيلعبوا قدامك.', dEn: 'A café and Wi-Fi: work or relax while the kids play in view.' },
  { ar: 'فرعين قريبين منك', en: 'Two branches near you', dAr: 'التجمع الخامس ومدينة نصر.', dEn: 'New Cairo and Nasr City.' },
  { ar: 'حفلات من غير تعب', en: 'Stress-free parties', dAr: 'إحنا ننظم، وانت تستمتع.', dEn: 'We organise, you enjoy.' }
 ],
 reviews: [
  { n: 'Hanan', native: true, en: 'One of the best places for kids to play while parents work. Huge thanks to Ayman for consistently top-tier customer service.', ar: 'من أحسن الأماكن للأطفال يلعبوا والأهالي يشتغلوا. شكر كبير لأيمن على خدمة العملاء الممتازة دايمًا.' },
  { n: 'Moataz Abdel-Rahman', native: true, en: 'Really nice and clean place with good facilities for kids.', ar: 'مكان حلو ونضيف جدًا وفيه إمكانيات كويسة للأطفال.' }
 ],
 visit: { addr: { ar: 'فرع التجمع: شارع التسعين الشمالي، التجمع الخامس · فرع مدينة نصر: 66 شارع يوسف عباس', en: 'New Cairo: North 90th St, Fifth Settlement · Nasr City: 66 Youssef Abbas St' }, hours: { ar: 'كل يوم 10 الصبح – 10 بالليل (الخميس والجمعة لحد 11)', en: 'Daily 10 AM – 10 PM (Thu & Fri until 11 PM)' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0283693,31.4867715', q: '30.0283693,31.4867715' },
 form: {
  svcLabel: { ar: 'محتاج إيه؟', en: 'What would you like?' },
  fields: [
   { k: 'branch', type: 'select', ar: 'الفرع', en: 'Branch', opts: [{ v: 'nc', ar: 'التجمع الخامس', en: 'New Cairo' }, { v: 'ns', ar: 'مدينة نصر', en: 'Nasr City' }] },
   { k: 'date', type: 'date', def: 1, ar: 'اليوم', en: 'Day' },
   { k: 'kids', type: 'number', min: 1, def: 2, ar: 'عدد الأطفال', en: 'Children' }
  ]
 },
 T: {
  ar: {
   slogan: 'ملاهي أطفال مغطاة في التجمع ومدينة نصر', navFeat: 'خطط الحفلة', navBook: 'احجز',
   heroKick: 'ملاهي أطفال · التجمع ومدينة نصر', heroTitle: 'هما يلعبوا، <em>وانت ترتاح.</em>', heroSub: 'حمام كور وجيم غابة وحديقة ديناصورات وكافيه للأهالي، في فرعين. خطط عيد الميلاد في دقيقة واحجز.',
   heroCta: 'خطط عيد الميلاد', heroCta2: 'البرامج',
   svKick: 'البرامج', svTitle: 'يوم لعب، <em>أو حفلة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'جوه كيدز ستيشن', wkTitle: 'ضحك، <em>وحركة، ولعب.</em>',
   glKick: 'المكان', glTitle: 'صور حقيقية <em>من كيدز ستيشن.</em>',
   whyKick: 'ليه كيدز ستيشن', whyTitle: 'قرابة <em>3,000 تقييم.</em>',
   rvKick: 'آراء الأهالي', rvTitle: 'من <em>الأهالي.</em>',
   bkKick: 'احجز', bkTitle: 'يوم لعب، <em>أو حفلة.</em>', bkSub: 'ابعت الطلب ونأكدلك على واتساب.',
   st1: 'اختار الفرع والميعاد', st2: 'نأكدلك على واتساب', st3: 'يلا نلعب',
   fNotesPh: 'سن الأطفال أو أي ملاحظة',
   viKick: 'الفروع', viTitle: 'التجمع <em>ومدينة نصر.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة كيدز ستيشن على خرائط جوجل (محسّنة)، والفيديوهات وصور الإضافات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Indoor playground in New Cairo & Nasr City', navFeat: 'Plan a party', navBook: 'Book',
   heroKick: 'Indoor playground · New Cairo & Nasr City', heroTitle: 'They play. <em>You relax.</em>', heroSub: 'A ball pit, jungle gym, dino garden and a parents\' café, in two branches. Plan a birthday party in a minute and book it.',
   heroCta: 'Plan a birthday', heroCta2: 'Programs',
   svKick: 'Programs', svTitle: 'A play day, <em>or a party.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'Inside Kids Station', wkTitle: 'Laughs, <em>moves and play.</em>',
   glKick: 'The place', glTitle: 'Real photos <em>from Kids Station.</em>',
   whyKick: 'Why Kids Station', whyTitle: 'About <em>3,000 reviews.</em>',
   rvKick: 'Reviews', rvTitle: 'From <em>parents.</em>',
   bkKick: 'Book', bkTitle: 'A play day, <em>or a party.</em>', bkSub: 'Send your request and we confirm on WhatsApp.',
   st1: 'Pick branch and day', st2: 'We confirm on WhatsApp', st3: 'Let\'s play',
   fNotesPh: 'Children\'s ages or any note',
   viKick: 'Branches', viTitle: 'New Cairo <em>& Nasr City.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Kids Station\'s Google Maps page (enhanced). Videos and add-on images are free Pexels stock clips for display only. Reviews are from Google.'
  }
 },
 crm: {
  prefix: 'KS', start: 1200, money: true,
  item: { ar: 'حجز', en: 'booking' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'dep', ar: 'عربون', en: 'Deposit paid' }, { id: 'ready', ar: 'جاهز', en: 'Ready' }, { id: 'done', ar: 'خلص', en: 'Done' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'اتلغى', en: 'Cancelled' },
  kpi: ['new', 'dep', 'ready'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'أطفال الأسبوع ده' : 'Kids this week', I.filter(j => j.date >= DB.off(0) && j.date <= DB.off(7) && j.status !== 'cancel').reduce((a, j) => a + (+j.kids || 0), 0)]],
  sources: ['website', 'facebook', 'instagram', 'whatsapp', 'google', 'walkin', 'repeat'],
  fields: [
   { k: 'branch', type: 'select', ar: 'الفرع', en: 'Branch', card: true, opts: [{ v: 'nc', ar: 'التجمع', en: 'New Cairo' }, { v: 'ns', ar: 'مدينة نصر', en: 'Nasr City' }] },
   { k: 'kids', type: 'number', ar: 'الأطفال', en: 'Children', card: true },
   { k: 'zone', type: 'select', ar: 'المنطقة', en: 'Zone', opts: [{ v: 'pit', ar: 'حمام الكور', en: 'Ball pit' }, { v: 'jungle', ar: 'جيم الغابة', en: 'Jungle gym' }, { v: 'dino', ar: 'الديناصورات', en: 'Dino garden' }, { v: 'town', ar: 'المدينة الصغيرة', en: 'Little town' }] },
   { k: 'slot', type: 'select', ar: 'الفترة', en: 'Slot', opts: [{ v: 'am', ar: '11 – 1', en: '11 – 1' }, { v: 'pm', ar: '3 – 5', en: '3 – 5' }, { v: 'ev', ar: '6 – 8', en: '6 – 8' }] },
   { k: 'child', grp: 'cust', ar: 'اسم الطفل وعيد ميلاده', en: 'Child\'s name & birthday' }
  ],
  blank: { branch: 'nc', kids: 10, zone: 'pit', slot: 'pm', source: 'facebook' },
  custCol: 'child',
  line: (j, h) => h.fv(j, 'branch') + ' · ' + (j.kids || 0) + (h.lang === 'ar' ? ' طفل' : ' kids'),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد', en: 'Confirm', text: `أهلًا ${j.name}، حجزكم في كيدز ستيشن ${h.fv(j, 'branch')} ${h.fmtD(j.date)} ${j.slot ? 'فترة ' + h.fv(j, 'slot') : ''} لـ ${j.kids || ''} طفل. مستنيينكم!` },
   { ar: 'تذكير', en: 'Reminder', text: `أهلًا ${j.name}، بكرة الحفلة! ياريت توصلوا قبل الميعاد بربع ساعة. هاتوا شرابات للأطفال.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hello ${j.name}, your Kids Station booking at ${h.fv(j, 'branch')} is ${h.fmtD(j.date)} ${j.slot ? '(' + h.fv(j, 'slot') + ')' : ''} for ${j.kids || ''} children. See you!` },
   { ar: 'تذكير', en: 'Reminder', text: `Hello ${j.name}, the party is tomorrow! Please arrive 15 minutes early, and bring socks for the kids.` }
  ],
  follow: { days: 330, ar: 'عيد الميلاد الجاي', en: 'Next birthday', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, a birthday is coming up again soon! Shall we keep the same date at Kids Station?` : `أهلًا ${j.name}، عيد الميلاد قرب تاني! نحجزلكم نفس الميعاد في كيدز ستيشن؟` },
  print: { ar: 'تفاصيل الحفلة', en: 'Party sheet' },
  T: {
   ar: { newItem: '+ حجز جديد', v_board: 'الحجوزات', s_board: 'من الطلب ليوم الحفلة', v_agenda: 'جدول الفروع', s_agenda: 'الحفلات بالفترة', v_cust: 'الأهالي', bySvc: 'الأكثر طلبًا', d_info: 'الحجز' },
   en: { newItem: '+ New booking', v_board: 'Bookings', s_board: 'From request to party day', v_agenda: 'Branch plan', s_agenda: 'Parties by slot', v_cust: 'Parents', bySvc: 'Most requested', d_info: 'Booking' }
  },
  seed: [
   { name: 'Marwa Fathy', phone: '01011223344', services: ['party'], d: 2, time: '15:00', status: 'dep', branch: 'nc', kids: 18, zone: 'dino', slot: 'pm', source: 'facebook', total: 9500, paid: 3000, child: 'Yassin, 5' },
   { name: 'Ahmed Zaki', phone: '01122334455', services: ['party'], d: 5, time: '18:00', status: 'new', branch: 'ns', kids: 25, zone: 'pit', slot: 'ev', source: 'website', child: 'Malak, 7' },
   { name: 'Green Hills Nursery', phone: '01233445566', services: ['school'], d: 3, time: '11:00', status: 'dep', branch: 'nc', kids: 30, slot: 'am', source: 'whatsapp', total: 7500, paid: 2500 },
   { name: 'Nesrine Adly', phone: '01544556677', services: ['play'], d: 0, status: 'done', branch: 'nc', kids: 2, source: 'walkin', total: 500, paid: 500 },
   { name: 'Hany Lotfy', phone: '01066778899', services: ['party'], d: 1, time: '15:00', status: 'ready', branch: 'ns', kids: 14, zone: 'jungle', slot: 'pm', source: 'instagram', total: 8000, paid: 8000, child: 'Omar, 6' },
   { name: 'Reem Saad', phone: '01277889900', services: ['toddler'], d: 0, status: 'new', branch: 'nc', kids: 1, source: 'google' },
   { name: 'Mohamed Atef', phone: '01188990011', services: ['party'], d: -340, status: 'done', branch: 'nc', kids: 20, zone: 'pit', source: 'facebook', total: 8500, paid: 8500, child: 'Jana, 4' },
   { name: 'Sally Nabil', phone: '01099001122', services: ['party'], d: -2, status: 'cancel', branch: 'ns', kids: 12, source: 'website' }
  ]
 }
};
