// Enquiry popup, shared by every page. Any element with [data-enquire]
// (project "Enquire Now" / "Register Interest" links, the floating
// enquiry tab) opens it; the href stays as a no-JS fallback. On a valid
// submit the visitor lands on thank-you.html.
//
// Also home to window.vpSubmitLead, which this popup and the contact
// form (js/scriptv.js) both use to post a lead, with the visitor's UTM
// tags, to api/enquiry.php.
(() => {
  const scriptEl = document.currentScript;
  const base = scriptEl ? scriptEl.getAttribute('src').replace(/js\/enquiry\.js(\?.*)?$/, '') : '';

  // ---- UTM tags ----
  // Campaign links land on one page with ?utm_source=... but the visitor
  // may enquire a few pages later. The tags are therefore kept in
  // localStorage for 30 days, and a newer campaign link replaces them.
  const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  const UTM_STORE = 'vp_utm';
  const UTM_MAX_AGE = 30 * 24 * 60 * 60 * 1000;

  const utms = (() => {
    const params = new URLSearchParams(location.search);
    const fromUrl = {};
    UTM_KEYS.forEach((k) => {
      const v = (params.get(k) || '').trim();
      if (v) fromUrl[k] = v.slice(0, 200);
    });
    try {
      if (Object.keys(fromUrl).length) {
        localStorage.setItem(UTM_STORE, JSON.stringify({ at: Date.now(), utms: fromUrl }));
        return fromUrl;
      }
      const saved = JSON.parse(localStorage.getItem(UTM_STORE));
      if (saved && Date.now() - saved.at < UTM_MAX_AGE) return saved.utms;
    } catch (_) { /* storage blocked: only this page's URL counts */ }
    return fromUrl;
  })();

  // Resolves once the server has stored the lead. Otherwise it rejects
  // with a message that can be shown to the visitor.
  const LEAD_ERROR = 'Something went wrong. Please try again or call us directly.';

  window.vpSubmitLead = async (lead) => {
    const res = await fetch(base + 'api/enquiry.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, page: location.pathname, ...utms })
    }).catch(() => null);
    const data = res ? await res.json().catch(() => null) : null;
    if (!res || !res.ok || !data || !data.ok) throw new Error((data && data.error) || LEAD_ERROR);
  };

  // ---- Contact consent ----
  // Every lead form carries this required checkbox (the visitor's
  // permission to be called / messaged even on DND), linking to the
  // privacy policy. The popup below builds it from here; the contact
  // forms in index.html and contact.html carry the same markup -- keep
  // the wording in step if it ever changes.
  window.vpConsentField = (id) => `
    <label class="form-consent" for="${id}">
      <input type="checkbox" id="${id}" name="consent" class="form-consent-input" value="yes" checked required>
      <span class="form-consent-text">I authorise Vara Prasad Constructions &amp; its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call. This will override DND/NDNC. <a href="${base}privacy-policy.html" target="_blank" rel="noopener">Privacy Policy</a></span>
    </label>`;

  const wrap = document.createElement('div');
  wrap.className = 'enq-modal';
  wrap.id = 'enquiryModal';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.setAttribute('data-lenis-prevent', '');
  wrap.innerHTML = `
  <div class="enq-backdrop" data-enq-close></div>
  <div class="enq-dialog" role="dialog" aria-modal="true" aria-labelledby="enqTitle">
    <button type="button" class="enq-close" aria-label="Close" data-enq-close>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
    <span class="enq-eyebrow">Enquire Now</span>
    <h2 class="enq-title" id="enqTitle">Let&rsquo;s start the conversation</h2>
    <form class="enq-form" id="enquiryForm" novalidate>
      <div class="enq-field">
        <input type="text" id="enqName" name="name" class="enq-input" autocomplete="name" maxlength="60" placeholder="Full Name" aria-label="Full Name">
        <small class="enq-error" aria-live="polite"></small>
      </div>
      <div class="enq-field">
        <input type="tel" id="enqPhone" name="phone" class="enq-input" autocomplete="tel-national" inputmode="numeric" pattern="[0-9]{10}" placeholder="Mobile Number" aria-label="10-digit mobile number">
        <small class="enq-error" aria-live="polite"></small>
      </div>
      <div class="enq-field">
        <input type="email" id="enqEmail" name="email" class="enq-input" autocomplete="email" inputmode="email" maxlength="100" placeholder="Email" aria-label="Email">
        <small class="enq-error" aria-live="polite"></small>
      </div>
      <div class="enq-field enq-field-consent">
        ${window.vpConsentField('enqConsent')}
        <small class="enq-error" aria-live="polite"></small>
      </div>
      <input type="text" name="website" class="enq-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit" class="enq-submit"><span>Submit Enquiry</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>
      <p class="enq-form-error" aria-live="polite"></p>
    </form>
  </div>`;
  document.body.appendChild(wrap);

  const form = wrap.querySelector('#enquiryForm');
  // Same order as on screen, so a failed submit focuses the topmost error.
  const fields = {
    name: form.elements.name,
    phone: form.elements.phone,
    email: form.elements.email
  };
  const rules = {
    name: (v) => !v ? 'Please enter your name.'
      : (v.length < 2 || !/^[\p{L}][\p{L}\s.'-]*$/u.test(v)) ? 'Enter a valid name (letters only).' : '',
    email: (v) => !v ? 'Please enter your email.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid email address.' : '',
    phone: (v) => !v ? 'Please enter your mobile number.'
      : /^[6-9]\d{9}$/.test(v) ? '' : 'Enter a valid 10-digit mobile number.'
  };

  // Mobile number: digits only, 10 max. A pasted / autofilled "+91 98765
  // 43210" or "098765 43210" is cleaned to its 10 digits rather than
  // being cut off part-way (which a maxlength attribute would do).
  form.elements.phone.addEventListener('input', (e) => {
    const el = e.target;
    let d = el.value.replace(/\D/g, '');
    if (d.length > 10) d = d.replace(/^(91|0)/, '');
    d = d.slice(0, 10);
    if (el.value !== d) el.value = d;
  });

  function check(key) {
    const input = fields[key];
    const field = input.closest('.enq-field');
    const msg = rules[key](input.value.trim());
    field.classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    field.querySelector('.enq-error').textContent = msg;
    return !msg;
  }

  Object.keys(fields).forEach((k) => {
    fields[k].addEventListener('blur', () => check(k));
    fields[k].addEventListener('input', () => {
      if (fields[k].closest('.enq-field').classList.contains('has-error')) check(k);
    });
  });

  const consent = form.elements.consent;
  function checkConsent() {
    const field = consent.closest('.enq-field');
    const msg = consent.checked ? '' : 'Please tick the box to allow us to contact you.';
    field.classList.toggle('has-error', !!msg);
    consent.setAttribute('aria-invalid', msg ? 'true' : 'false');
    field.querySelector('.enq-error').textContent = msg;
    return !msg;
  }
  consent.addEventListener('change', checkConsent);

  let lastFocus = null;
  let project = '';

  function open(trigger) {
    lastFocus = document.activeElement;
    // Opened from a project card: record which project the lead is for.
    const card = trigger && trigger.closest('.project-card');
    const title = card && card.querySelector('.project-card-title');
    project = title ? title.textContent.trim() : '';
    wrap.classList.add('is-open');
    wrap.setAttribute('aria-hidden', 'false');
    document.body.classList.add('enq-open');
    if (window.vpLenis) window.vpLenis.stop();
    setTimeout(() => fields.name.focus(), 120);
  }

  function close() {
    wrap.classList.remove('is-open');
    wrap.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('enq-open');
    if (window.vpLenis) window.vpLenis.start();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-enquire]');
    if (t) { e.preventDefault(); open(t); return; }
    if (e.target.closest('[data-enq-close]')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!wrap.classList.contains('is-open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      const f = Array.from(wrap.querySelectorAll('button, input:not(.enq-hp), a[href]')).filter((el) => el.offsetParent !== null);
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const keys = Object.keys(fields);
    const results = keys.map(check);
    if (results.includes(false)) { fields[keys[results.indexOf(false)]].focus(); return; }
    if (!checkConsent()) { consent.focus(); return; }
    if (form.elements.website.value) return; // honeypot: silently drop bots

    const btn = form.querySelector('.enq-submit');
    const err = form.querySelector('.enq-form-error');
    const label = btn.querySelector('span');
    err.textContent = '';
    btn.disabled = true;
    label.textContent = 'Sending...';

    try {
      await window.vpSubmitLead({
        form: 'enquiry',
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        project,
        consent: true
      });
      window.location.href = base + 'thank-you.html';
    } catch (error) {
      btn.disabled = false;
      label.textContent = 'Submit Enquiry';
      err.textContent = error.message;
    }
  });
})();
