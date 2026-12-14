(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const mail = 'inuse.ph@gmail.com';
  const fb = 'https://facebook.com/104923862279027';

  const menu = $('.menu-toggle');
  const nav = $('#primary-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Lesson progress is saved only in this browser; it is never sent to inUse.
  const progressItems = $$('[data-lesson-complete]');
  const progress = $('#lesson-progress');
  const progressCount = $('#progress-count');
  if (progressItems.length) {
    let completed = new Set();
    try { completed = new Set(JSON.parse(localStorage.getItem('inuse-lessons-v1') || '[]')); } catch (_) { completed = new Set(); }
    const paintProgress = () => {
      for (const button of progressItems) {
        const done = completed.has(button.dataset.lessonComplete);
        button.setAttribute('aria-pressed', String(done));
        button.textContent = done ? 'Practiced ✓' : 'Mark as practiced';
        button.closest('.lesson-card')?.classList.toggle('lesson-done', done);
      }
      if (progress) progress.value = completed.size;
      if (progressCount) progressCount.textContent = `${completed.size} of ${progressItems.length} lessons practiced`;
    };
    progressItems.forEach(button => button.addEventListener('click', () => {
      const id = button.dataset.lessonComplete;
      completed.has(id) ? completed.delete(id) : completed.add(id);
      try { localStorage.setItem('inuse-lessons-v1', JSON.stringify([...completed])); } catch (_) { /* progress stays available for this page view */ }
      paintProgress();
    }));
    paintProgress();
  }

  const downloads = {
    practice: {
      name: 'inUse_Tool_School_Excel_Practice.csv',
      type: 'text/csv;charset=utf-8',
      content: '\ufeffDate,Item,Cost per piece (PHP),Selling price (PHP),Units sold\n2026-01-03,Biscuits,4,6,18\n2026-01-03,Canned drink,15,22,8\n2026-01-04,Instant noodles,12,17,11\n2026-01-04,Coffee sachet,5,8,20\n2026-01-05,Soap,18,25,6\n'
    },
    formulas: {
      name: 'inUse_Excel_Formula_Cheat_Sheet.txt',
      type: 'text/plain;charset=utf-8',
      content: 'INUSE TOOL SCHOOL — EXCEL QUICK FORMULA SHEET\n\n=SUM(B2:B10) — Add the values in a range.\n=AVERAGE(B2:B10) — Find the mean of the values.\n=COUNT(B2:B10) — Count cells containing numbers.\n=COUNTA(A2:A10) — Count non-empty cells.\n=IF(E2>=10,"High","Review") — Show one result for units sold at or above 10, another below.\n=SUMPRODUCT(D2:D6,E2:E6) — Multiply selling price by units sold, then total the rows.\n\nTip: Start a formula with =, check the cell references, then test it on a small sample.\n'
    },
    audit: {
      name: 'inUse_VA_Skills_Audit_Checklist.txt',
      type: 'text/plain;charset=utf-8',
      content: 'INUSE — VA SKILLS SELF-CHECK\n\nMark each skill you can already demonstrate. This is a practice checklist, not a certification.\n\n[ ] Write a clear, friendly client update\n[ ] Organize files with consistent names and folders\n[ ] Use spreadsheet sorting, filters, and basic formulas\n[ ] Follow a checklist and document a repeatable process\n[ ] Create a simple Canva graphic and export the right format\n[ ] Draft a useful AI prompt and verify its output\n[ ] Protect private client information and use secure access\n[ ] Clarify a task, deadline, scope, and revision limit\n[ ] Create one sample that shows your process (use fictional data)\n[ ] Ask for feedback and improve the sample\n\nMy next skill to practice: ______________________________\n'
    },
    starter: {
      name: 'inUse_Freelance_Starter_Checklist.txt',
      type: 'text/plain;charset=utf-8',
      content: 'INUSE — FREELANCING STARTER CHECKLIST\n\n[ ] Pick one service you can practice and explain clearly\n[ ] Create one small sample using fictional or permission-safe data\n[ ] Describe the deliverable, timeline, and what is outside scope\n[ ] Choose a way to track tasks, questions, and due dates\n[ ] Check current listings to learn what clients ask for\n[ ] Write a short, tailored introduction for a potential client\n[ ] Agree on scope, payment terms, and communication before starting\n[ ] Keep client files private and ask permission before sharing work\n[ ] Review the result and note what to improve next time\n\nA checklist is not a promise of work or income.\n'
    }
  };
  function downloadFile(file) {
    const blob = new Blob([file.content], { type: file.type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  $$('[data-download]').forEach(button => button.addEventListener('click', () => {
    const file = downloads[button.dataset.download];
    if (file) downloadFile(file);
  }));
  $$('[data-print-audit]').forEach(button => button.addEventListener('click', () => {
    document.body.classList.add('printing-audit');
    const clear = () => document.body.classList.remove('printing-audit');
    window.addEventListener('afterprint', clear, { once: true });
    window.print();
    setTimeout(clear, 1200);
  }));

  const quiz = $('#nicheQuiz');
  if (quiz) {
    const niches = [
      { id: 'admin', name: 'Admin + spreadsheet VA', skills: ['sheets','organize','research'], interests: ['systems','numbers'], offerId: 'offer-free', offer: 'Tool School Freebies', focus: 'Data cleanup, trackers, simple reports, and routine admin support.' },
      { id: 'content', name: 'Content + social media VA', skills: ['writing','design','video'], interests: ['creative','social'], offerId: 'offer-reels', offer: 'Faceless Reels Starter Guide', focus: 'Content calendars, simple Canva posts, captions, and short-form video support.' },
      { id: 'ai', name: 'AI + research support VA', skills: ['ai','writing','research'], interests: ['tools','automation'], offerId: 'offer-claude', offer: 'Claude Skills for 2D Animation Videos', focus: 'Research summaries, prompt-supported drafts, and repeatable workflows. Review AI outputs before using them.' },
      { id: 'ecommerce', name: 'E-commerce + digital product support VA', skills: ['organize','design','support'], interests: ['business','systems'], offerId: 'offer-launch', offer: 'Pinoy Digital Product Launch Kit', focus: 'Product listing updates, customer follow-ups, and organized digital product operations.' }
    ];
    quiz.addEventListener('submit', event => {
      event.preventDefault();
      const output = $('#niche-result');
      const skills = $$('input[name="skill"]:checked', quiz).map(el => el.value);
      const interests = $$('input[name="interest"]:checked', quiz).map(el => el.value);
      if (!skills.length || !interests.length) {
        output.textContent = 'Pumili ng kahit isang skill at isang interest para makakuha ng useful na starting match.';
        return;
      }
      const values = new FormData(quiz);
      const demand = values.get('demand') || 'unknown';
      const ranked = niches.map(n => ({
        niche: n,
        score: skills.filter(x => n.skills.includes(x)).length * 2 + interests.filter(x => n.interests.includes(x)).length * 2 + (demand === n.id ? 3 : 0)
      })).sort((a,b) => b.score - a.score);
      const match = ranked[0].niche;
      const goalLabel = quiz.elements.goal.selectedOptions[0]?.textContent || 'not selected';
      const timeLabel = quiz.elements.time.selectedOptions[0]?.textContent || 'not selected';
      const timeTip = timeLabel.startsWith('1–5') ? 'Start with one small sample and one narrowly scoped service idea.'
        : timeLabel.startsWith('6–10') ? 'Choose one sample and a weekly practice block before expanding your service scope.'
        : timeLabel.startsWith('11–20') ? 'Test a short practice project and document repeatable steps before defining a package.'
        : 'Set aside time for practice, feedback, and client research; available hours alone do not guarantee work.';
      output.replaceChildren();
      const title = document.createElement('h3');
      title.textContent = `Your starting match: ${match.name}`;
      const focus = document.createElement('p'); focus.textContent = match.focus;
      const target = document.createElement('p');
      target.textContent = `Income goal: ${goalLabel} — target lang ito, hindi forecast. Compare current listing rates and estimate whether ${timeLabel} per week fits your plan; this quiz does not calculate income. ${timeTip}`;
      const market = document.createElement('p');
      market.textContent = demand === 'unknown'
        ? 'Wala kang minarkahang demand signal. Check current client listings, note recurring requests, and verify required skills before setting rates.'
        : 'Self-reported signal mo ito mula sa listings na nakita mo; hindi ito live market research. I-verify ang current requests bago magtakda ng rates.';
      const offer = document.createElement('p');
      const a = document.createElement('a'); a.href = `shop.html#${match.offerId}`; a.className = 'text-link'; a.textContent = `Related inUse resource: ${match.offer}`;
      offer.append(a);
      const caveat = document.createElement('p'); caveat.className = 'form-note';
      caveat.textContent = match.offerId === 'offer-free'
        ? 'Libre ang sample file; additional folder sharing is manual when available. Walang promise ng work o income.'
        : 'Placeholder ang Raket.PH shop link; i-check ang exact product page at terms bago bumili. Walang promise ng work o income.';
      output.append(title, focus, target, market, offer, caveat);
      output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  const calculator = $('#profit-calculator');
  if (calculator) {
    const inputs = $$('input', calculator);
    const result = $('#calc-result');
    const format = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 2 });
    const compute = () => {
      const cost = Number($('#item-cost').value);
      const price = Number($('#item-price').value);
      const qty = Number($('#units-sold').value);
      if ([cost,price,qty].some(n => !Number.isFinite(n) || n < 0)) { result.textContent = 'Maglagay ng zero o positive numbers para makapag-compute.'; return; }
      const revenue = price * qty;
      const gross = (price - cost) * qty;
      result.textContent = `Tantyang benta: ${format.format(revenue)} · Tantyang gross profit: ${format.format(gross)}`;
    };
    inputs.forEach(input => input.addEventListener('input', compute));
    compute();
  }

  const formulaQuiz = $('#formula-quiz');
  if (formulaQuiz) {
    const feedback = $('#formula-feedback');
    $$('[data-formula-answer]', formulaQuiz).forEach(button => button.addEventListener('click', () => {
      const correct = button.dataset.formulaAnswer === 'correct';
      feedback.textContent = correct ? 'Tama! =SUM(B2:B6) adds the five cells.' : 'Try again: use SUM for a total, with the first and last cells in the range.';
      feedback.classList.toggle('notice', correct);
    }));
  }

  const offerGrid = $('#offer-grid');
  if (offerGrid && Array.isArray(window.OFFERS)) {
    const art = {
      claude: '<rect x="26" y="39" width="112" height="98" rx="12" fill="#FDDC64" stroke="#1C1C1C" stroke-width="4"/><rect x="41" y="54" width="82" height="68" rx="6" fill="#FFFFFF" stroke="#5CBF4D" stroke-width="5"/><path d="M70 69l31 19-31 19z" fill="#1C1C1C"/><path d="M176 54h146M176 84h112M176 114h128" stroke="#15583D" stroke-width="13" stroke-linecap="round"/>',
      vault: '<rect x="35" y="35" width="81" height="128" rx="12" fill="#FDDC64" stroke="#1C1C1C" stroke-width="4"/><rect x="112" y="48" width="90" height="110" rx="12" fill="#5CBF4D" stroke="#1C1C1C" stroke-width="4"/><rect x="196" y="60" width="123" height="95" rx="12" fill="#FFFFFF" stroke="#1C1C1C" stroke-width="4"/><circle cx="76" cy="75" r="10" fill="#15583D"/><path d="M57 104h38M139 82h38M217 90h79" stroke="#1C1C1C" stroke-width="9" stroke-linecap="round"/>',
      reels: '<rect x="112" y="18" width="135" height="165" rx="24" fill="#1C1C1C"/><rect x="120" y="29" width="119" height="140" rx="17" fill="#FDDC64"/><rect x="140" y="47" width="80" height="70" rx="10" fill="#FFFFFF"/><path d="M169 65l29 17-29 17z" fill="#5CBF4D"/><path d="M145 133h68" stroke="#15583D" stroke-width="8" stroke-linecap="round"/>',
      launch: '<rect x="27" y="49" width="136" height="111" rx="9" fill="#FDDC64" stroke="#1C1C1C" stroke-width="4"/><path d="M27 81h136M94 50v109" stroke="#1C1C1C" stroke-width="4"/><path d="M174 146l102-94" stroke="#5CBF4D" stroke-width="13" stroke-linecap="round"/><path d="M236 51h41v42" fill="none" stroke="#1C1C1C" stroke-width="7" stroke-linejoin="round"/>',
      designs: '<rect x="24" y="49" width="81" height="104" rx="8" fill="#FDDC64" stroke="#1C1C1C" stroke-width="4"/><rect x="112" y="35" width="91" height="118" rx="8" fill="#5CBF4D" stroke="#1C1C1C" stroke-width="4"/><rect x="210" y="56" width="93" height="97" rx="8" fill="#FFFFFF" stroke="#1C1C1C" stroke-width="4"/><path d="M46 76h38M46 96h38M135 66h45M135 88h45M231 82h49M231 102h49" stroke="#1C1C1C" stroke-width="7" stroke-linecap="round"/>',
      freebies: '<rect x="22" y="41" width="316" height="124" rx="11" fill="#FFFFFF" stroke="#1C1C1C" stroke-width="4"/><path d="M22 75h316" stroke="#5CBF4D" stroke-width="12"/><path d="M91 77v86M174 77v86M258 77v86" stroke="#1C1C1C" stroke-width="3"/><path d="M39 97h35M39 119h40M110 100h51M191 101h52M274 100h42" stroke="#FDDC64" stroke-width="12" stroke-linecap="round"/>'
    };
    const artNames = { claude:'Prompt lesson', vault:'Prompt cards', reels:'Reels guide', launch:'Launch planner', designs:'Design bundle', freebies:'Practice sheet' };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    offerGrid.innerHTML = window.OFFERS.map(item => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" role="img" aria-label="${esc(artNames[item.art] || 'inUse digital resource')}"><rect width="360" height="200" rx="18" fill="#FFF4BE"/>${art[item.art] || art.freebies}<circle cx="324" cy="35" r="10" fill="#5CBF4D"/><path d="M318 35l5 5 9-11" fill="none" stroke="#1C1C1C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      const image = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
      const price = item.kind === 'free' ? 'Free' : (item.price === null ? 'Price varies by bundle' : `₱${Number(item.price).toLocaleString('en-PH')}`);
      const isFree = item.kind === 'free';
      const link = isFree ? 'learn.html#practice-files' : item.url;
      const button = isFree ? 'Open free practice' : 'Buy on Raket.PH*';
      const licence = item.license ? `<p class="offer-license">${esc(item.license)}</p>` : '';
      return `<article class="offer-card card" id="offer-${esc(item.id)}"><img class="offer-art" src="${image}" alt="${esc(artNames[item.art] || 'inUse digital resource')}"><span class="offer-kind">${isFree ? 'FREE TOOL SCHOOL' : 'DIGITAL PRODUCT · PHP'}</span><h3>${esc(item.name)}</h3><div class="offer-price">${price}</div><p>${esc(item.description)}</p>${licence}<a class="btn ${isFree ? 'btn-outline' : 'btn-yellow'}" href="${esc(link)}" ${isFree ? '' : 'target="_blank" rel="noopener"'}>${button}</a></article>`;
    }).join('');
  }

  $$('[data-newsletter]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const email = new FormData(form).get('email')?.toString().trim() || '';
    const note = $('[data-newsletter-note]', form);
    if (!/^\S+@\S+\.\S+$/.test(email)) { note.textContent = 'Check your email address, then try again.'; return; }
    note.textContent = 'Email draft ready. Review and send it to ask whether the code is currently available; nothing is saved on this site.';
    const subject = 'Question: current 10% welcome code + optional Tool School updates';
    const body = `Hi inUse,\n\nCould you let me know whether a 10% first-bundle code is currently available and share its terms? I would also like optional Tool School updates sent to ${email}.\n\nI understand this is a manual email request, not an automatic signup.`;
    window.location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }));
})();
