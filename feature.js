/* Kids Station - birthday planner. Real photos of their own zones (ball pit, dino garden, jungle gym, little town); pick a zone, branch,
   number of kids, slot and add-ons, see a clean party card, and send the request. No prices. */
window.FEATURE = (() => {
 const Z = [
  { id: 'pit', img: 'media/g0.jpg', ar: 'حمام الكور', en: 'Ball pit', dAr: 'آلاف الكور الملونة وزحليقة', dEn: 'Thousands of balls and a slide' },
  { id: 'dino', img: 'media/g4.jpg', ar: 'حديقة الديناصورات', en: 'Dino garden', dAr: 'ديناصورات بالحجم وخضرة', dEn: 'Life-size dinos and greenery' },
  { id: 'jungle', img: 'media/g2.jpg', ar: 'جيم الغابة', en: 'Jungle gym', dAr: 'تسلق وشبك وحبال', dEn: 'Climbing, nets and ropes' },
  { id: 'town', img: 'media/g5.jpg', ar: 'المدينة الصغيرة', en: 'Little town', dAr: 'بيوت ومحلات بحجمهم', dEn: 'Kid-size houses and shops' }
 ];
 const X = [
  { id: 'cake', v: 'cake', ar: 'تورتة', en: 'Cake' },
  { id: 'host', v: 'party', ar: 'كابتن حفلات', en: 'Party host' },
  { id: 'deco', v: 'celebrate', ar: 'ديكور وبالونات', en: 'Decor & balloons' },
  { id: 'meal', v: 'balls', ar: 'وجبات أطفال', en: 'Kids\' meals' }
 ];
 const S = [{ id: 'am', t: '11:00', l: '11 – 1' }, { id: 'pm', t: '15:00', l: '3 – 5' }, { id: 'ev', t: '18:00', l: '6 – 8' }];
 const st = { zone: 'pit', branch: 'nc', kids: 15, slot: 'pm', x: new Set(['cake', 'host']) };
 const L = {
  ar: { kick: 'عيد ميلاد', title: 'اختار المكان، <em>وإحنا نعمل الباقي.</em>', sub: 'دي أماكن حقيقية جوه كيدز ستيشن. اختار المنطقة والفرع وعدد الأطفال، ونبعتلك التفاصيل على واتساب.', zone: 'المنطقة', branch: 'الفرع', nc: 'التجمع الخامس', ns: 'مدينة نصر', kids: 'عدد الأطفال', slot: 'الفترة', extra: 'إضافات', day: 'اليوم', child: 'اسم البطل/البطلة', age: 'هيكمل كام سنة؟', name: 'اسمك', phone: 'واتساب', book: 'ابعت طلب الحفلة', need: 'اكتب اسمك ورقمك', ok: 'وصلنا الطلب! رقم الحجز', wa: 'كمّل على واتساب', card: 'حفلة', kidsW: 'طفل', soon: 'نأكد المكان والتفاصيل على واتساب.' },
  en: { kick: 'Birthday party', title: 'Pick the spot, <em>we do the rest.</em>', sub: 'These are real zones inside Kids Station. Choose the zone, branch and number of kids, and we send you the details on WhatsApp.', zone: 'Zone', branch: 'Branch', nc: 'New Cairo', ns: 'Nasr City', kids: 'Children', slot: 'Time slot', extra: 'Add-ons', day: 'Day', child: 'Birthday child\'s name', age: 'Turning…', name: 'Your name', phone: 'WhatsApp', book: 'Send party request', need: 'Add your name and number', ok: 'Request received! Ref.', wa: 'Continue on WhatsApp', card: 'party', kidsW: 'kids', soon: 'We confirm the space and details on WhatsApp.' }
 };
 function card(ctx) {
  const l = L[ctx.lang], z = Z.find(q => q.id === st.zone), s = S.find(q => q.id === st.slot), nm = ctx.$('#kpChild').value.trim(), ag = ctx.$('#kpAge').value;
  ctx.$('#kpCard').innerHTML = `<img src="${z.img}" alt=""><div class="kp-cc"><small>${l.card}</small><b>${nm ? ctx.esc(nm) + (ag ? ' · ' + ag : '') : ctx.nm(z)}</b>
   <span>${ctx.nm(z)} · ${l[st.branch]}</span><span>${st.kids} ${l.kidsW} · ${s.l}</span><span class="kp-xs">${[...st.x].map(i => ctx.nm(X.find(q => q.id === i))).join(' · ')}</span></div>`;
  ctx.$$('[data-z]').forEach(b => b.classList.toggle('on', b.dataset.z === st.zone));
  ctx.$$('[data-x]').forEach(b => b.classList.toggle('on', st.x.has(b.dataset.x)));
  ctx.$$('[data-s]').forEach(b => b.classList.toggle('on', b.dataset.s === st.slot));
  ctx.$$('[data-b]').forEach(b => b.classList.toggle('on', b.dataset.b === st.branch));
  ctx.$('#kpK').textContent = st.kids;
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat kp-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="kp"><div class="kp-main"><p class="kp-l">${l.zone}</p><div class="kp-z">${Z.map(z => `<button type="button" data-z="${z.id}"><img src="${z.img}" alt="" loading="lazy"><span><b>${ctx.nm(z)}</b><small>${ctx.lang === 'ar' ? z.dAr : z.dEn}</small></span></button>`).join('')}</div>
    <div class="kp-row"><div><p class="kp-l">${l.branch}</p><div class="kp-seg">${['nc', 'ns'].map(b => `<button type="button" data-b="${b}">${l[b]}</button>`).join('')}</div></div>
     <div><p class="kp-l">${l.kids}</p><div class="kp-n"><button type="button" id="kpM">−</button><b id="kpK"></b><button type="button" id="kpP">+</button></div></div>
     <div><p class="kp-l">${l.slot}</p><div class="kp-seg">${S.map(s => `<button type="button" data-s="${s.id}" dir="ltr">${s.l}</button>`).join('')}</div></div></div>
    <p class="kp-l">${l.extra}</p><div class="kp-x">${X.map(x => `<button type="button" data-x="${x.id}"><img src="media/v/${x.v}.jpg" alt="" loading="lazy"><span>${ctx.nm(x)}</span></button>`).join('')}</div></div>
   <div class="kp-side"><div class="kp-card" id="kpCard"></div>
    <div class="kp-2"><label><span>${l.child}</span><input id="kpChild"></label><label><span>${l.age}</span><input id="kpAge" type="number" min="1" max="14" inputmode="numeric"></label></div>
    <div class="kp-2"><label><span>${l.day}</span><input id="kpDay" type="date" value="${ctx.DB.off(7)}" min="${ctx.DB.off(1)}"></label><label><span>${l.name}</span><input id="kpName" autocomplete="name"></label></div>
    <label><span>${l.phone}</span><input id="kpPhone" dir="ltr" inputmode="tel"></label>
    <button type="button" class="btn pri wide" id="kpBook">${l.book}</button><p class="err" id="kpErr" hidden>${l.need}</p><p class="mut kp-soon">${l.soon}</p><div class="kp-ok" id="kpOk" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; card(ctx);
   ctx.$$('[data-z]').forEach(b => b.onclick = () => { st.zone = b.dataset.z; card(ctx); });
   ctx.$$('[data-b]').forEach(b => b.onclick = () => { st.branch = b.dataset.b; card(ctx); });
   ctx.$$('[data-s]').forEach(b => b.onclick = () => { st.slot = b.dataset.s; card(ctx); });
   ctx.$$('[data-x]').forEach(b => b.onclick = () => { const i = b.dataset.x; st.x.has(i) ? st.x.delete(i) : st.x.add(i); card(ctx); });
   $('#kpM').onclick = () => { st.kids = Math.max(5, st.kids - 1); card(ctx); };
   $('#kpP').onclick = () => { st.kids = Math.min(60, st.kids + 1); card(ctx); };
   $('#kpChild').oninput = $('#kpAge').oninput = () => card(ctx);
   $('#kpBook').onclick = () => {
    const l = L[ctx.lang], n = $('#kpName').value.trim(), ph = $('#kpPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#kpErr').hidden = false; return; }
    $('#kpErr').hidden = true;
    const s = S.find(q => q.id === st.slot), z = Z.find(q => q.id === st.zone), ch = $('#kpChild').value.trim(), ag = $('#kpAge').value;
    const xs = [...st.x].map(i => X.find(q => q.id === i).en);
    const it = ctx.DB.add({ name: n, phone: ph, services: ['party'], date: $('#kpDay').value || ctx.DB.off(7), time: s.t, branch: st.branch, kids: st.kids, zone: st.zone, slot: st.slot, child: ch ? ch + (ag ? ', ' + ag : '') : '', status: 'new', source: 'website', notes: xs.length ? 'Add-ons: ' + xs.join(', ') : '' });
    $('#kpOk').hidden = false; $('#kpOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Kids Station party ${it.id}: ${z.en}, ${L.en[st.branch]}, ${st.kids} kids, ${s.l}, ${it.date}${ch ? ', for ' + ch + (ag ? ' (' + ag + ')' : '') : ''}${xs.length ? '. Add-ons: ' + xs.join(', ') : ''}. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
