/* R Travel assistant — fixed answers from the R Travel FAQ. Nothing typed is stored or sent. */
(function () {
  var DEST = ['tel-aviv','london','paris','rome','barcelona','miami','cancun','tokyo','dubai','bangkok','athens','new-york','lisbon','amsterdam','hong-kong','macau','istanbul','mecca','antalya','kuala-lumpur','madrid','milan','singapore','seoul','osaka','taipei','kyoto'];
  var title = function (s) { return s.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' '); };
  var concierge = { label: 'Ask the concierge', href: '/concierge' };
  window.R_ASSIST = {
    name: 'R Travel assistant', button: 'Ask R Travel', tagline: 'Flights · jets · hotels · concierge',
    accent: '#0b5cff', ink: '#16181d', focus: '#9a5b00',
    placeholder: 'e.g. Do prices include taxes?',
    hello: 'Hi! I can answer quick questions about booking with R Travel — prices, bookings, private jets, hotels and the concierge.',
    defaultActions: [{ label: 'Search flights', href: '/' }, concierge],
    special: function (q) {
      var n = q.toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ');
      for (var i = 0; i < DEST.length; i++) {
        var name = DEST[i].replace(/-/g, ' ');
        if ((' ' + n + ' ').indexOf(' ' + name + ' ') >= 0)
          return { a: title(DEST[i]) + ' — here’s our guide to the city, and you can search flights there from the home page. Every price includes taxes and our service fee.', actions: [{ label: title(DEST[i]) + ' guide', href: '/destinations/' + DEST[i] }, { label: 'Search flights', href: '/' }] };
      }
      return null;
    },
    topics: [
      { chip: 'Do prices include taxes?', q: 'price full price taxes fees service fee hidden total', keys: ['price', 'taxes', 'tax', 'fee', 'fees', 'hidden', 'total', 'full price'],
        a: 'Yes. Every R Travel price includes airline taxes and the R Travel service fee — what you see in the search results is what you pay. Fares are set by the airline and may change until ticketed.' },
      { chip: 'Is R Travel a real agency?', q: 'real agency legit trust iata accredited airline reference', keys: ['real', 'legit', 'scam', 'trust', 'iata', 'agency', 'accredited'],
        a: 'Yes. R Travel sells tickets from 300+ airlines through an IATA-accredited partner, and every booking carries an airline booking reference you can check with the airline.' },
      { chip: 'Find my booking', q: 'find my booking trip reservation confirmation my trips', keys: ['my booking', 'find', 'reservation', 'confirmation', 'my trips', 'booking id', 'where is my'],
        a: 'Sign in to your R Travel account and open My trips, or use the link on your R Travel confirmation page.', actions: [{ label: 'My trips', href: '/account' }] },
      { chip: 'Book without an account?', q: 'account sign up guest register login', keys: ['account', 'sign up', 'guest', 'register', 'login', 'sign in'],
        a: 'Yes, you can book as a guest. With a free R Travel account, your trips and jet requests are saved under My trips.', actions: [{ label: 'Sign in', href: '/account/login' }, { label: 'Search flights', href: '/' }] },
      { chip: 'Airline changed my flight', q: 'airline changed cancel cancelled delay schedule change refund', keys: ['changed', 'change', 'cancel', 'cancelled', 'delay', 'delayed', 'refund', 'schedule'],
        a: 'Contact the R Travel team with your R Travel booking ID and we’ll go through your options with the airline.', actions: [concierge, { label: 'My trips', href: '/account' }] },
      { chip: 'Private jets', q: 'private jet charter plane aircraft', keys: ['jet', 'private', 'charter', 'aircraft'],
        a: 'Yes. On the private jets page you can see an estimate by aircraft size and request exact quotes from the R Travel team.', actions: [{ label: 'Private jets', href: '/jets' }] },
      { chip: 'Concierge', q: 'concierge tour restaurant reservation tickets transfer vip yacht', keys: ['concierge', 'restaurant', 'tickets', 'transfer', 'chauffeur', 'vip', 'yacht', 'special occasion'],
        a: 'Our concierge arranges private tours, restaurant reservations, tickets, transfers, VIP airport service, yachts and special occasions. Tell us what you want — there’s no charge to ask, and we confirm prices with you before booking anything.', actions: [concierge] },
      { q: 'passport name ticket spelling', keys: ['passport', 'name', 'spelling'], a: 'Airlines require the name on the ticket to match the passport exactly. R Travel checks the format before booking.' },
      { q: 'hotel hotels stay accommodation', keys: ['hotel', 'hotels', 'stay', 'accommodation', 'room'], a: 'You can search hotels on R Travel too.', actions: [{ label: 'Hotels', href: '/hotels' }] },
      { q: 'car rental rent car', keys: ['car', 'rental', 'rent'], a: 'Car rentals are on the cars page.', actions: [{ label: 'Car rentals', href: '/cars' }] },
      { q: 'cruise cruises luxury', keys: ['cruise', 'cruises'], a: 'Luxury cruises are on the cruises page.', actions: [{ label: 'Luxury cruises', href: '/cruises' }] },
      { q: 'tour tours activities local', keys: ['tour', 'tours', 'activities', 'things to do'], a: 'Local tours and activities are on the tours page.', actions: [{ label: 'Tours', href: '/tours' }] },
      { q: 'trip planner itinerary plan', keys: ['planner', 'itinerary', 'plan my trip', 'plan'], a: 'Try the trip planner to put an itinerary together.', actions: [{ label: 'Trip planner', href: '/planner' }] },
      { q: 'contact support help email', keys: ['contact', 'support', 'help', 'email', 'phone'], a: 'Send the R Travel team a message through the concierge page and include your booking ID if you have one.', actions: [concierge] }
    ],
    fallback: { a: 'I don’t have a ready answer for that. The R Travel team can help — send a quick message through the concierge page.', actions: [concierge, { label: 'FAQ', href: '/faq' }] }
  };
})();
/* R Assistant — a fixed-answer site assistant. No AI model, no network calls:
   nothing typed here is stored or sent. Answers come from the site's own FAQ;
   anything it can't match is handed to a person (call / form / email). */
(function () {
  'use strict';
  var C = window.R_ASSIST;
  if (!C || window.__rAssist || document.getElementById('r-assist')) return;
  window.__rAssist = true;
  var accent = C.accent || '#0B7F73', ink = C.ink || '#0F1A2A';

  var css = ''
    + '#r-assist{position:fixed;z-index:2147483000;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:' + ink + ';text-align:left}'
    + '#r-assist *{box-sizing:border-box}#r-assist [hidden]{display:none!important}'
    + '#r-assist .ra-open{position:relative;display:flex;align-items:center;gap:8px;min-height:52px;padding:0 18px 0 14px;border:0;border-radius:28px;background:' + accent + ';color:#fff;font-weight:600;font-size:15px;line-height:1;font-family:inherit;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.22)}'
    + '#r-assist .ra-dot{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.18);font-size:12px;font-weight:800;letter-spacing:.02em}'
    + '#r-assist .ra-dot b{position:relative}#r-assist .ra-dot i{position:absolute;font-style:normal;font-size:9px;transform:translate(10px,-8px)}'
    + '#r-assist .ra-panel{position:absolute;right:0;bottom:64px;width:min(370px,calc(100vw - 32px));max-height:min(600px,calc(100dvh - 110px));display:flex;flex-direction:column;background:#fff;border:1px solid rgba(0,0,0,.1);border-radius:16px;box-shadow:0 16px 48px rgba(0,0,0,.24);overflow:hidden}'
    + '#r-assist .ra-head{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 16px;background:' + ink + ';color:#fff}'
    + '#r-assist .ra-head strong{font-size:16px;flex:1}#r-assist .ra-head small{display:block;font-weight:400;opacity:.8;font-size:12px}'
    + '#r-assist .ra-x{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:22px;cursor:pointer}'
    + '#r-assist .ra-log{flex:1;overflow:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f7f7f5}'
    + '#r-assist .ra-m{max-width:90%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere}'
    + '#r-assist .ra-bot{align-self:flex-start;background:#fff;border:1px solid rgba(0,0,0,.08)}'
    + '#r-assist .ra-me{align-self:flex-end;background:' + accent + ';color:#fff}'
    + '#r-assist .ra-acts,#r-assist .ra-chips{display:flex;flex-wrap:wrap;gap:6px}'
    + '#r-assist .ra-acts a,#r-assist .ra-acts button{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:20px;background:' + accent + ';color:#fff;text-decoration:none;border:0;font-weight:600;font-size:14px;font-family:inherit;cursor:pointer}'
    + '#r-assist .ra-chips button{min-height:38px;padding:0 12px;border:1px solid rgba(0,0,0,.15);border-radius:19px;background:#fff;color:' + ink + ';font-size:14px;font-family:inherit;cursor:pointer}'
    + '#r-assist .ra-form{display:flex;gap:6px;padding:10px;border-top:1px solid rgba(0,0,0,.08);background:#fff}'
    + '#r-assist .ra-form input{flex:1;min-width:0;min-height:44px;padding:0 12px;border:1px solid rgba(0,0,0,.2);border-radius:10px;font-size:16px;font-family:inherit;color:' + ink + '}'
    + '#r-assist .ra-form button{min-height:44px;padding:0 14px;border:0;border-radius:10px;background:' + ink + ';color:#fff;font-weight:600;font-size:14px;font-family:inherit;cursor:pointer}'
    + '#r-assist .ra-note{padding:0 12px 10px;background:#fff;font-size:12px;color:#5a6172}'
    + '#r-assist button:focus-visible,#r-assist a:focus-visible,#r-assist input:focus-visible{outline:3px solid ' + (C.focus || '#F2A900') + ';outline-offset:2px}'
    + '@media (max-width:640px){#r-assist.ra-is-open{inset:0}#r-assist.ra-is-open .ra-open{display:none}#r-assist.ra-is-open .ra-panel{position:fixed;top:0;right:0;bottom:0;left:0;width:100%;max-height:none;height:auto;border-radius:0;border:0}}';

  function el(tag, cls, text, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  var norm = function (s) { return String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\u0590-\u05ff$% ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
  var STOP = { a:1, an:1, the:1, is:1, are:1, do:1, does:1, i:1, you:1, your:1, my:1, me:1, to:1, of:1, for:1, in:1, on:1, it:1, and:1, or:1, can:1, how:1, what:1, who:1, when:1, where:1, should:1, have:1, has:1, with:1, at:1, be:1, there:1, this:1, that:1, any:1, get:1 };

  function score(q, t) {
    var words = norm(q).split(' ').filter(function (w) { return w && !STOP[w]; });
    var best = 0;
    (t.keys || []).forEach(function (k) {
      var kn = norm(k);
      if (!kn) return;
      if (norm(q).indexOf(kn) >= 0) best += kn.indexOf(' ') > 0 ? 4 : 2;
    });
    var hay = norm((t.q || '') + ' ' + (t.keys || []).join(' '));
    words.forEach(function (w) { if (w.length > 2 && hay.indexOf(w) >= 0) best += 1; });
    return best;
  }
  function match(q) {
    var top = null, s = 0;
    C.topics.forEach(function (t) { var v = score(q, t); if (v > s) { s = v; top = t; } });
    return s >= 2 ? top : null;
  }

  var st = el('style'); st.textContent = css; document.head.appendChild(st);
  var root = el('aside', null, null, { id: 'r-assist', 'aria-label': C.name });
  var toggle = el('button', 'ra-open', null, { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'ra-panel' });
  var dot = el('span', 'ra-dot', null, { 'aria-hidden': 'true' }); var b = el('b', null, 'AI'); var star = el('i', null, '✦'); dot.appendChild(b); dot.appendChild(star);
  toggle.appendChild(dot); toggle.appendChild(el('span', null, C.button || 'Ask us'));
  var panel = el('section', 'ra-panel', null, { id: 'ra-panel', role: 'dialog', 'aria-label': C.name }); panel.hidden = true;
  var head = el('div', 'ra-head'); var title = el('strong', null, C.name); title.appendChild(el('small', null, C.tagline || 'Quick answers · no sign-up'));
  var x = el('button', 'ra-x', '×', { type: 'button', 'aria-label': 'Close' }); head.appendChild(title); head.appendChild(x);
  var log = el('div', 'ra-log', null, { 'aria-live': 'polite' });
  var form = el('form', 'ra-form', null, { autocomplete: 'off' });
  var input = el('input', null, null, { type: 'text', maxlength: '160', placeholder: C.placeholder || 'Type a question', 'aria-label': 'Your question', autocomplete: 'off' });
  form.appendChild(input); form.appendChild(el('button', null, 'Send', { type: 'submit' }));
  var note = el('div', 'ra-note', C.note || 'Automatic answers from this site. Please don\u2019t type personal details here.');
  panel.appendChild(head); panel.appendChild(log); panel.appendChild(form); panel.appendChild(note);
  root.appendChild(panel); root.appendChild(toggle);

  function act(a) {
    var n;
    if (a.form) {
      n = el('button', null, a.label, { type: 'button' });
      n.addEventListener('click', function () {
        var f = document.querySelector(a.form);
        if (f) { setOpen(false, true); f.scrollIntoView({ behavior: 'smooth', block: 'start' }); var i = f.querySelector('input,select,textarea'); if (i) setTimeout(function () { i.focus({ preventScroll: true }); }, 500); }
        else location.href = a.href || '/#quote';
      });
    } else {
      n = el('a', null, a.label, { href: a.href });
      if (/^https?:/.test(a.href) && a.href.indexOf(location.host) < 0) { n.target = '_blank'; n.rel = 'noopener'; }
    }
    return n;
  }
  function bot(text, actions) {
    log.appendChild(el('div', 'ra-m ra-bot', text));
    if (actions && actions.length) { var w = el('div', 'ra-acts'); actions.forEach(function (a) { w.appendChild(act(a)); }); log.appendChild(w); }
    log.scrollTop = log.scrollHeight;
  }
  function me(text) { log.appendChild(el('div', 'ra-m ra-me', text)); }
  function chips() {
    var w = el('div', 'ra-chips', null, { 'aria-label': 'Suggested questions' });
    C.topics.filter(function (t) { return t.chip; }).forEach(function (t) {
      var c = el('button', null, t.chip, { type: 'button' });
      c.addEventListener('click', function () { me(t.chip); answer(t); });
      w.appendChild(c);
    });
    log.appendChild(w); log.scrollTop = log.scrollHeight;
  }
  function answer(t) { bot(t.a, t.actions || C.defaultActions); }
  function reply(q) {
    if (C.special) { var s = C.special(q); if (s) return bot(s.a, s.actions); }
    var t = match(q);
    if (t) return answer(t);
    bot(C.fallback.a, C.fallback.actions);
  }

  var started = false;
  function setOpen(open, silent) {
    panel.hidden = !open; root.classList.toggle('ra-is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) root.style.bottom = ''; else place();
    if (open) { if (!started) { started = true; bot(C.hello, null); chips(); } input.focus(); }
    else if (!silent) toggle.focus();
  }
  toggle.addEventListener('click', function () { setOpen(panel.hidden); });
  x.addEventListener('click', function () { setOpen(false); });
  root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { e.preventDefault(); setOpen(false); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); var q = input.value.trim(); if (!q) return; input.value = ''; me(q); reply(q); });

  function place() {
    // keep the button above a site's own sticky bottom bar on phones
    var bar = C.avoid && document.querySelector(C.avoid);
    var h = bar && getComputedStyle(bar).display !== 'none' ? bar.getBoundingClientRect().height : 0;
    root.style.bottom = h ? 'calc(' + Math.ceil(h + 12) + 'px + env(safe-area-inset-bottom))' : '';
  }
  function mount() { document.body.appendChild(root); place(); addEventListener('resize', place); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
