/** Kingsbridge add-on features: tour, notifications, assignment loop, Study Hub, PQ Bank. Loads after app.js. */
(function () {
  const ext = () => (state.ext = state.ext || { notifs: [], chat: [], plan: null, ticks: {}, pq: {} });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const me = () => state.students[0];

  // ---- Notifications: every toast also lands in the bell ----
  const _toast = showToast;
  showToast = function (msg, type) {
    _toast(msg, type);
    if (type === 'success' || type === 'info') { ext().notifs.unshift({ msg, at: new Date().toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' }), read: false }); ext().notifs.length = Math.min(ext().notifs.length, 25); saveState(); paintDock(); }
  };

  // ---- Demo tour ----
  const TOUR = [
    { role: 'parent', view: 'fees', t: 'Parent checks the fee balance for Zainab.' },
    { role: 'admin', view: 'finance', t: 'Admin sees fees and collection status live.' },
    { role: 'teacher', view: 'pqbank', t: 'Teacher builds a class test from tagged WASSCE/JAMB past questions.' },
    { role: 'student', view: 'assignments', t: 'Student submits the assignment with a written answer.' },
    { role: 'teacher', view: 'assignments', t: 'Teacher grades the submission and leaves feedback.' },
    { role: 'student', view: 'studyhub', t: 'At home, the student gets an AI tutor, a study plan and JAMB practice.' },
    { role: 'proprietor', view: 'overview', t: 'Proprietor sees everything roll up in one dashboard.' }
  ];
  let tourI = -1;
  window.tourGo = function (d) {
    tourI += d;
    if (tourI < 0 || tourI >= TOUR.length) { tourI = -1; paintDock(); return; }
    const s = TOUR[tourI];
    state.currentRole = s.role; state.currentView = s.view; saveState(); renderApp(); paintDock();
  };

  // ---- Dock (tour, bell, reset) ----
  let dock;
  function paintDock() {
    if (!dock) { dock = document.createElement('div'); dock.className = 'fixed bottom-4 left-4 z-[90] no-print'; document.body.appendChild(dock); }
    const unread = ext().notifs.filter(n => !n.read).length;
    const step = TOUR[tourI];
    dock.innerHTML = step
      ? `<div class="bg-navy-900 text-white rounded-2xl shadow-xl p-4 w-72 text-sm"><p class="text-navy-300 text-xs mb-1">Step ${tourI + 1} of ${TOUR.length}</p><p class="font-medium">${step.t}</p><div class="flex gap-2 mt-3"><button onclick="tourGo(-1)" class="px-3 py-1.5 text-xs rounded-lg bg-white/10">Back</button><button onclick="tourGo(1)" class="px-3 py-1.5 text-xs rounded-lg bg-white text-navy-900 font-semibold">${tourI === TOUR.length - 1 ? 'Finish' : 'Next'}</button><button onclick="tourGo(99)" class="ml-auto text-xs text-navy-300">Exit</button></div></div>`
      : `<div class="flex gap-2 items-center bg-white border border-slate-200 shadow-lg rounded-full px-2 py-1.5 text-xs"><span class="px-2 font-semibold text-slate-500">Demo</span><button onclick="tourGo(1)" class="px-3 py-1.5 rounded-full bg-navy-900 text-white font-semibold">Start tour</button><button onclick="openBell()" class="relative px-3 py-1.5 rounded-full bg-slate-100 font-medium">Alerts${unread ? `<span class="ml-1 bg-rose-600 text-white rounded-full px-1.5">${unread}</span>` : ''}</button><button onclick="resetDemoData()" class="px-3 py-1.5 rounded-full text-slate-500">Reset</button></div>`;
  }
  window.paintDock = paintDock;
  window.openBell = function () {
    const n = ext().notifs; n.forEach(x => x.read = true); saveState(); paintDock();
    openModal(`<div class="p-6"><div class="flex justify-between mb-3"><h3 class="font-bold text-lg">Notifications</h3><button onclick="closeModal()" class="text-slate-400">Close</button></div>${n.length ? n.map(x => `<div class="py-2 border-b border-slate-100 text-sm"><span class="text-slate-400 text-xs mr-2">${x.at}</span>${esc(x.msg)}</div>`).join('') : '<p class="text-sm text-slate-500">Nothing yet. Actions across roles (grading, payments, publishing) will appear here.</p>'}</div>`, 'max-w-md');
  };

  // ---- Assignment loop: student submits, teacher grades ----
  renderStudentAssignments = function () {
    const s = me(), list = state.assignments.filter(a => a.classId === s.classId);
    return `<div class="space-y-4"><h2 class="text-2xl font-bold">My Assignments</h2>${list.map(a => {
      const sub = (a.submissions || {})[s.id];
      const badge = sub ? (sub.grade != null ? `<span class="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Graded ${sub.grade}/100</span>` : '<span class="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">Submitted</span>') : '<span class="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">Pending</span>';
      return `<div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"><div class="flex justify-between"><h3 class="font-bold">${esc(a.title)}</h3>${badge}</div><p class="text-xs text-slate-500">${esc(a.subject)} • Due: ${esc(a.dueDate)}</p><p class="text-sm text-slate-700 mt-2">${esc(a.instructions)}</p>${sub ? `<div class="mt-3 text-sm bg-slate-50 rounded-xl p-3"><p class="text-xs text-slate-500 mb-1">Your answer</p>${esc(sub.text)}${sub.feedback ? `<p class="mt-2 text-emerald-800"><b>Teacher feedback:</b> ${esc(sub.feedback)}</p>` : ''}</div>` : `<textarea id="ans-${a.id}" rows="3" placeholder="Type your answer…" class="mt-3 w-full border border-slate-200 rounded-xl p-3 text-sm"></textarea><button onclick="submitAns('${a.id}')" class="mt-2 px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg">Submit answer</button>`}</div>`;
    }).join('') || '<p class="text-sm text-slate-500">No assignments for your class yet.</p>'}</div>`;
  };
  window.submitAns = id => {
    const a = state.assignments.find(x => x.id === id), t = document.getElementById('ans-' + id).value.trim();
    if (!t) return showToast('Write an answer before submitting.', 'error');
    (a.submissions = a.submissions || {})[me().id] = { text: t, grade: null, feedback: '' };
    saveState(); showToast(`${me().name} submitted "${a.title}".`, 'success'); renderApp();
  };
  const _tA = renderTeacherAssignments;
  renderTeacherAssignments = function () {
    const rows = [];
    state.assignments.forEach(a => Object.entries(a.submissions || {}).forEach(([sid, sub]) => { if (sub && sub.text !== undefined) rows.push({ a, sid, sub }); }));
    const panel = `<div class="mt-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"><h3 class="font-bold mb-3">Submissions to grade</h3>${rows.map(({ a, sid, sub }) => `<div class="py-3 border-t border-slate-100"><p class="text-sm font-semibold">${esc((state.students.find(s => s.id === sid) || {}).name || sid)} <span class="font-normal text-slate-500">on ${esc(a.title)}</span></p><p class="text-sm text-slate-700 my-1">${esc(sub.text)}</p><div class="flex gap-2 mt-2"><input id="g-${a.id}-${sid}" type="number" min="0" max="100" value="${sub.grade ?? ''}" placeholder="Score" class="w-20 border rounded-lg px-2 py-1 text-sm"><input id="f-${a.id}-${sid}" value="${esc(sub.feedback || '')}" placeholder="Feedback" class="flex-1 border rounded-lg px-2 py-1 text-sm"><button onclick="gradeSub('${a.id}','${sid}')" class="px-3 py-1 text-xs font-semibold bg-navy-900 text-white rounded-lg">Save</button></div></div>`).join('') || '<p class="text-sm text-slate-500">No submissions yet. Switch to the student view to submit one.</p>'}</div>`;
    return _tA() + panel;
  };
  window.gradeSub = (aid, sid) => {
    const a = state.assignments.find(x => x.id === aid), g = Number(document.getElementById(`g-${aid}-${sid}`).value);
    if (isNaN(g) || g < 0 || g > 100) return showToast('Score must be between 0 and 100.', 'error');
    Object.assign(a.submissions[sid], { grade: g, feedback: document.getElementById(`f-${aid}-${sid}`).value });
    saveState(); showToast(`Graded "${a.title}": ${g}/100.`, 'success'); renderApp();
  };

  // ---- PQ bank (teacher) ----
  const PQ = [
    { id: 1, body: 'WASSCE', yr: 2022, sub: 'Mathematics', topic: 'Quadratic equations', lvl: 'Medium', q: 'Solve x² − 7x + 12 = 0.', a: 'B', o: ['x = 2 or 6', 'x = 3 or 4', 'x = −3 or −4', 'x = 1 or 12'], why: '(x−3)(x−4)=0, so x = 3 or 4.' },
    { id: 2, body: 'JAMB', yr: 2021, sub: 'Mathematics', topic: 'Indices', lvl: 'Easy', q: 'Simplify 2³ × 2⁴.', a: 'C', o: ['2¹²', '4⁷', '2⁷', '2¹'], why: 'Add powers when multiplying like bases: 2^(3+4)=2⁷.' },
    { id: 3, body: 'JAMB', yr: 2023, sub: 'Biology', topic: 'Photosynthesis', lvl: 'Easy', q: 'The pigment that traps light for photosynthesis is…', a: 'A', o: ['Chlorophyll', 'Haemoglobin', 'Melanin', 'Keratin'], why: 'Chlorophyll absorbs light in chloroplasts.' },
    { id: 4, body: 'WASSCE', yr: 2020, sub: 'Biology', topic: 'Ecology', lvl: 'Medium', q: 'Which is a producer in a food chain?', a: 'D', o: ['Goat', 'Hawk', 'Mushroom', 'Grass'], why: 'Producers make their own food; grass photosynthesises.' },
    { id: 5, body: 'NECO', yr: 2022, sub: 'English Language', topic: 'Lexis', lvl: 'Medium', q: 'Choose the word nearest in meaning to "benevolent".', a: 'B', o: ['Cruel', 'Kind', 'Lazy', 'Proud'], why: 'Benevolent means well-meaning and kind.' },
    { id: 6, body: 'JAMB', yr: 2022, sub: 'Physics', topic: 'Motion', lvl: 'Hard', q: 'A car accelerates from rest at 2 m/s². Distance in 5 s?', a: 'C', o: ['10 m', '20 m', '25 m', '50 m'], why: 's = ½at² = ½×2×25 = 25 m.' }
  ];
  const pqf = { body: 'All', sub: 'All' };
  const sel = (id, opts, v) => `<select onchange="pqf.${id}=this.value;renderApp()" class="border rounded-lg px-2 py-1 text-sm">${opts.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
  window.pqf = pqf;
  function renderPQBank() {
    const list = PQ.filter(p => (pqf.body === 'All' || p.body === pqf.body) && (pqf.sub === 'All' || p.sub === pqf.sub));
    const tally = {}; PQ.forEach(p => tally[p.topic] = (tally[p.topic] || 0) + 1);
    return `<div class="space-y-4"><h2 class="text-2xl font-bold">Past Questions Bank</h2><div class="flex gap-2 flex-wrap">${sel('body', ['All', 'WASSCE', 'NECO', 'JAMB'], pqf.body)}${sel('sub', ['All', ...new Set(PQ.map(p => p.sub))], pqf.sub)}<button onclick="buildTest()" class="ml-auto px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-xl">Build test from ticked</button></div>${list.map(p => `<label class="flex gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm"><input type="checkbox" class="pqpick mt-1" value="${p.id}"><div><p class="text-xs text-slate-500">${p.body} ${p.yr} • ${p.sub} • ${p.topic} • ${p.lvl}</p><p class="text-sm font-medium mt-1">${esc(p.q)}</p><p class="text-xs text-emerald-800 mt-1">Worked solution: ${esc(p.why)}</p></div></label>`).join('')}<div class="bg-white p-4 rounded-2xl border border-slate-200 text-sm"><b>Topic frequency:</b> ${Object.entries(tally).map(([t, n]) => `${t} (${n})`).join(', ')}</div></div>`;
  }
  window.buildTest = () => {
    const ids = [...document.querySelectorAll('.pqpick:checked')].map(x => +x.value), qs = PQ.filter(p => ids.includes(p.id));
    if (!qs.length) return showToast('Tick at least one question.', 'error');
    state.assignments.push({ id: 'ASG-' + Date.now(), title: `Class test (${qs.length} past questions)`, classId: me().classId, subject: qs[0].sub, dueDate: 'Next Friday', instructions: qs.map((p, i) => `${i + 1}. ${p.q}`).join('  '), status: 'Published', submissions: {} });
    saveState(); showToast('Test created and assigned to the class.', 'success');
  };

  window.PQ_DATA = PQ;
  // ---- Study Hub (student): tutor, plan, PQ practice ----
  const REPLY = [[/quadratic|factor/i, 'Find two numbers that multiply to c and add to b, then split the middle term. Try x² − 5x + 6: the numbers are −2 and −3. Now you try x² − 7x + 12: what two numbers do you get?'], [/photosyn/i, 'Plants use light, water and CO₂ to make glucose and oxygen, inside chloroplasts. Can you say which part of the cell traps the light?'], [/index|indices/i, 'Same base, multiplying: add the powers. Dividing: subtract. Try 5⁶ ÷ 5² and tell me what you get.']];
  window.askTutor = e => {
    e.preventDefault(); const v = e.target.q.value.trim(); if (!v) return;
    const r = (REPLY.find(x => x[0].test(v)) || [0, 'Good question. Break it into steps: what is given, what is asked, and which formula links them? Tell me your first step and I will check it.'])[1];
    ext().chat.push({ r: 'you', t: v }, { r: 'tutor', t: r }); saveState(); renderApp();
  };
  window.makePlan = e => {
    e.preventDefault(); const f = new FormData(e.target), h = +f.get('hrs') || 1, weak = ['Quadratic equations', 'Photosynthesis', 'Indices', 'Motion'];
    ext().plan = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => `${d}: ${weak[i % 4]}, ${h} hr`); ext().ticks = {}; saveState(); showToast('Study plan created.', 'success');
  };
  window.tick = i => { ext().ticks[i] = !ext().ticks[i]; saveState(); renderApp(); };
  window.answerPQ = (id, k) => { ext().pq[id] = k; saveState(); renderApp(); };
  function renderStudyHub() {
    const x = ext(), done = Object.values(x.ticks).filter(Boolean).length;
    return `<div class="space-y-6"><h2 class="text-2xl font-bold">Study Hub</h2>
    <div class="bg-white p-5 rounded-2xl border border-slate-200"><h3 class="font-bold mb-2">AI study tutor</h3><div class="space-y-2 mb-3 max-h-60 overflow-auto">${x.chat.map(m => `<p class="text-sm ${m.r === 'you' ? 'text-right' : 'bg-slate-50 rounded-xl p-2'}">${esc(m.t)}</p>`).join('') || '<p class="text-sm text-slate-500">Ask about quadratics, photosynthesis or indices.</p>'}</div><form onsubmit="askTutor(event)" class="flex gap-2"><input name="q" class="flex-1 border rounded-xl px-3 py-2 text-sm" placeholder="Ask a question…"><button class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-xl">Ask</button></form></div>
    <div class="bg-white p-5 rounded-2xl border border-slate-200"><h3 class="font-bold mb-2">My study plan</h3><form onsubmit="makePlan(event)" class="flex gap-2 mb-3"><input name="hrs" type="number" min="1" max="6" placeholder="Hours per day" class="border rounded-xl px-3 py-2 text-sm"><button class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-xl">Generate plan</button></form>${x.plan ? `<p class="text-xs text-slate-500 mb-1">${done}/${x.plan.length} done</p>${x.plan.map((p, i) => `<label class="flex gap-2 text-sm py-1"><input type="checkbox" ${x.ticks[i] ? 'checked' : ''} onchange="tick(${i})">${esc(p)}</label>`).join('')}` : '<p class="text-sm text-slate-500">Enter your daily hours and get a weekly plan built from your weak topics.</p>'}</div>
    <div class="bg-white p-5 rounded-2xl border border-slate-200"><h3 class="font-bold mb-2">JAMB / WASSCE practice</h3>${PQ.map(p => { const k = x.pq[p.id]; return `<div class="py-3 border-t border-slate-100"><p class="text-xs text-slate-500">${p.body} ${p.yr} • ${p.topic}</p><p class="text-sm font-medium my-1">${esc(p.q)}</p><div class="flex gap-2 flex-wrap">${p.o.map((o, i) => { const L = 'ABCD'[i]; return `<button ${k ? 'disabled' : ''} onclick="answerPQ(${p.id},'${L}')" class="px-3 py-1 text-xs rounded-lg border ${k ? (L === p.a ? 'bg-emerald-100 border-emerald-400' : L === k ? 'bg-rose-100 border-rose-400' : 'opacity-60') : 'hover:bg-slate-50'}">${L}. ${esc(o)}</button>`; }).join('')}</div>${k ? `<p class="text-xs mt-2 ${k === p.a ? 'text-emerald-800' : 'text-rose-700'}">${k === p.a ? 'Correct.' : 'Not quite.'} ${esc(p.why)}</p>` : ''}</div>`; }).join('')}</div></div>`;
  }

  // ---- Wire new views into nav and router ----
  const _nav = getNavItems;
  getNavItems = function (role) {
    const n = _nav(role), fb = n.findIndex(i => i.id === 'feedback');
    const add = role === 'teacher' ? { id: 'pqbank', label: 'Past Questions Bank', icon: 'library' } : role === 'student' ? { id: 'studyhub', label: 'Study Hub', icon: 'graduation-cap' } : null;
    if (add) n.splice(fb < 0 ? n.length : fb, 0, add);
    return n;
  };
  const _view = renderCurrentView;
  renderCurrentView = function () {
    if (state.currentRole === 'teacher' && state.currentView === 'pqbank') return renderPQBank();
    if (state.currentRole === 'student' && state.currentView === 'studyhub') return renderStudyHub();
    return _view();
  };
  window.addEventListener('DOMContentLoaded', paintDock);
})();

/** Pass 2: payment processing, proprietor attention panel, teacher AI Studio, student revision tools, parent home-study view. */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ext = () => state.ext;
  const btn = 'px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-xl';
  const box = 'bg-white p-5 rounded-2xl border border-slate-200 shadow-sm';

  // 3: payment shows a processing step before the receipt
  const _pay = submitSimulatedPayment;
  submitSimulatedPayment = function (e, id) {
    e.preventDefault(); const form = e.target;
    openModal('<div class="p-10 text-center"><p class="font-semibold">Processing payment…</p><p class="text-xs text-slate-500 mt-1">Confirming with bank</p></div>', 'max-w-sm');
    setTimeout(() => _pay({ preventDefault() {}, target: form }, id), 1400);
  };

  // 4: proprietor/admin attention panel and collection by class (recomputed from live state)
  const _ao = renderAdminOverview;
  renderAdminOverview = function () {
    const owing = state.students.filter(s => s.feeExpected - s.feePaid > 0).sort((a, b) => (b.feeExpected - b.feePaid) - (a.feeExpected - a.feePaid));
    const low = state.students.filter(s => s.attendanceRate < 92);
    const byClass = state.classes.map(c => { const l = state.students.filter(s => s.classId === c.id), e = l.reduce((a, s) => a + s.feeExpected, 0), p = l.reduce((a, s) => a + s.feePaid, 0); return { n: c.name, pct: e ? Math.round(p / e * 100) : 0 }; });
    return _ao() + `<div class="grid md:grid-cols-2 gap-4 mt-6"><div class="${box}"><h3 class="font-bold mb-2">Needs attention</h3>${owing.slice(0, 4).map(s => `<p class="text-sm py-1 border-b border-slate-100">${esc(s.name)} owes ${formatNGN(s.feeExpected - s.feePaid)}</p>`).join('')}${low.map(s => `<p class="text-sm py-1 border-b border-slate-100">${esc(s.name)}: attendance ${s.attendanceRate}%</p>`).join('') || ''}<button onclick="remindAll()" class="${btn} mt-3">Send fee reminders</button></div><div class="${box}"><h3 class="font-bold mb-2">Fee collection by class</h3>${byClass.map(c => `<div class="mb-2"><div class="flex justify-between text-xs"><span>${esc(c.n)}</span><span>${c.pct}%</span></div><div class="h-2 bg-slate-100 rounded"><div class="h-2 bg-emerald-600 rounded" style="width:${c.pct}%"></div></div></div>`).join('')}</div></div>`;
  };
  window.remindAll = () => {
    const l = state.students.filter(s => s.feeExpected > s.feePaid);
    openModal(`<div class="p-6"><h3 class="font-bold mb-2">WhatsApp reminder preview</h3><div class="bg-emerald-50 rounded-xl p-3 text-sm mb-3">Dear ${esc(l[0] ? l[0].guardian : 'Parent')}, a balance of ${l[0] ? formatNGN(l[0].feeExpected - l[0].feePaid) : '₦0'} is outstanding for ${esc(l[0] ? l[0].name : 'your ward')}. Pay securely in the Kingsbridge portal. Thank you.</div><button class="${btn}" onclick="closeModal();showToast('Reminders queued for ${l.length} parent(s).','success')">Send to ${l.length} parent(s)</button></div>`, 'max-w-md');
  };

  // 14-15, 17-18, 20, 22: Teacher AI Studio (simulated generation)
  const st = { tab: 'lesson', out: '' };
  const TABS = { lesson: 'Lesson planner', formats: 'Teaching formats', solver: 'PQ solver', tiers: 'Tiered assignment', weak: 'Weak topics', comment: 'Report comment' };
  window.studioTab = t => { st.tab = t; st.out = ''; renderApp(); };
  window.studioRun = e => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)), t = (f.topic || '').trim() || 'the topic';
    if (st.tab === 'lesson') st.out = `<b>${esc(t)}: 40-minute lesson (${esc(f.cls)})</b><br>Objective: students can explain and apply ${esc(t)} in WASSCE/JAMB-style questions.<br>0-5 min: recall quiz. 5-15 min: worked example on the board. 15-30 min: paired practice with 3 past questions. 30-40 min: exit ticket and summary.<br>Syllabus link: ${esc(f.subj)} core objectives; coverage updated.`;
    if (st.tab === 'formats') st.out = ['Lecture notes: 5 key points on ' + t, 'Socratic: "What happens if…?" ×4 questions', 'Group activity: teams solve one problem and present', 'Demo script: a 3-step practical with local materials', 'Story: explain ' + t + ' using a Port Harcourt market scenario', 'Flipped class: 10-minute pre-reading plus 3 questions'].map(x => `<p class="py-1 border-b border-slate-100">${esc(x)}</p>`).join('');
    if (st.tab === 'solver') { const p = PQ_DATA.find(x => x.id == f.pq); st.out = `<b>${esc(p.q)}</b><br>Answer: ${p.a} (${esc(p.o['ABCD'.indexOf(p.a)])})<br>Steps: ${esc(p.why)}<br>Common mistake: skipping the check step and guessing from the options.<br>Marking points: method (1), correct working (1), final answer (1).`; }
    if (st.tab === 'tiers') st.out = `<b>${esc(t)}</b><br>Support: 3 guided questions with the first step given.<br>Core: 5 standard past-question style items.<br>Stretch: 2 multi-step problems plus one explain-your-reasoning question.<br>Marking scheme attached. Tiers auto-assigned from each student's last scores.`;
    if (st.tab === 'comment') { const s = state.students.find(x => x.id === f.stu), tone = f.tone; st.out = `${esc(s.name)} ${s.attendanceRate >= 95 ? 'has shown excellent commitment and punctuality' : 'would benefit from more consistent attendance'}. ${tone === 'Firm' ? 'Greater effort is expected next term.' : 'Keep up the steady progress and keep revising weak topics.'}`; }
    renderApp();
  };
  function renderStudio() {
    const sel = (n, a) => `<select name="${n}" class="border rounded-lg px-2 py-2 text-sm">${a.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select>`;
    const inp = '<input name="topic" placeholder="Topic e.g. Quadratic equations" class="border rounded-lg px-3 py-2 text-sm flex-1">';
    const fields = { lesson: inp + sel('cls', state.classes.map(c => [c.name, c.name])) + sel('subj', [['Mathematics', 'Mathematics'], ['English', 'English'], ['Biology', 'Biology']]), formats: inp, tiers: inp, solver: sel('pq', PQ_DATA.map(p => [p.id, p.sub + ': ' + p.q.slice(0, 40)])), comment: sel('stu', state.students.map(s => [s.id, s.name])) + sel('tone', [['Warm', 'Warm'], ['Firm', 'Firm']]) }[st.tab];
    const weak = [['Quadratic equations', '58% of SS2A missed', 'Reteach with factorisation drills'], ['Motion', '49% missed', 'Add graph-reading practice'], ['Photosynthesis', '31% missed', 'One revision quiz']];
    return `<div class="space-y-4"><h2 class="text-2xl font-bold">AI Studio</h2><div class="flex gap-2 flex-wrap">${Object.entries(TABS).map(([k, l]) => `<button onclick="studioTab('${k}')" class="px-3 py-1.5 text-xs rounded-full ${st.tab === k ? 'bg-navy-900 text-white' : 'bg-slate-100'}">${l}</button>`).join('')}</div>${st.tab === 'weak' ? `<div class="${box}">${weak.map(w => `<p class="text-sm py-2 border-b border-slate-100"><b>${w[0]}</b>: ${w[1]}. ${w[2]}</p>`).join('')}</div>` : `<form onsubmit="studioRun(event)" class="flex gap-2 flex-wrap">${fields}<button class="${btn}">Generate</button></form>`}${st.out ? `<div class="${box} text-sm leading-relaxed">${st.out}</div>` : ''}</div>`;
  }

  // 29-31, 36: student exam mode, flashcards, explain differently, points
  const _sh = window.setMode;
  window.setMode = m => { ext().mode = m; saveState(); renderApp(); };
  window.explainAgain = i => { const m = ext().chat[i - 1]; ext().chat.splice(i + 1, 0, { r: 'tutor', t: 'Simpler: think of it as steps you repeat. ' + m.t.split('.')[0] + '. Mnemonic: Read, Plan, Solve, Check.' }); saveState(); renderApp(); };
  function studentExtras() {
    const x = ext(), mode = x.mode || 'JAMB', wrong = PQ_DATA.filter(p => x.pq[p.id] && x.pq[p.id] !== p.a), pts = PQ_DATA.filter(p => x.pq[p.id] === p.a).length * 10 + Object.values(x.ticks || {}).filter(Boolean).length * 5;
    return `<div class="${box} mt-6"><div class="flex justify-between"><h3 class="font-bold">Exam mode</h3><span class="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">${pts} points${pts >= 30 ? ' • Topic Starter badge' : ''}</span></div><div class="flex gap-2 my-2">${['WASSCE', 'NECO', 'JAMB'].map(m => `<button onclick="setMode('${m}')" class="px-3 py-1 text-xs rounded-full ${mode === m ? 'bg-navy-900 text-white' : 'bg-slate-100'}">${m}</button>`).join('')}</div><p class="text-xs text-slate-500 mb-3">${mode === 'JAMB' ? '4 subjects, 40 questions each, 2 hours, CBT' : mode === 'WASSCE' ? '9 subjects, objective plus theory, paper-based' : 'Similar to WASSCE with NECO-style questions'}</p><h4 class="font-semibold text-sm mb-1">Revision cards from your mistakes</h4>${wrong.map(p => `<details class="border rounded-lg p-2 mb-1 text-sm"><summary>${esc(p.topic)}: ${esc(p.q)}</summary><p class="mt-1 text-emerald-800">${esc(p.why)}</p></details>`).join('') || '<p class="text-xs text-slate-500">Get a practice question wrong and a revision card appears here.</p>'}</div>`;
  }

  // 35: parent sees home study
  const _po = renderParentOverview;
  renderParentOverview = function () {
    const x = ext(), done = Object.values(x.ticks || {}).filter(Boolean).length, ans = Object.keys(x.pq || {}).length;
    return _po() + `<div class="${box} mt-6"><h3 class="font-bold mb-1">Home study this week</h3><p class="text-sm text-slate-600">${done} study session(s) completed, ${ans} practice question(s) attempted.${ans ? '' : ' No practice yet.'}</p></div>`;
  };

  // wiring
  const _n = getNavItems;
  getNavItems = function (r) { const n = _n(r); if (r === 'teacher') n.splice(n.findIndex(i => i.id === 'feedback'), 0, { id: 'aistudio', label: 'AI Studio', icon: 'wand-sparkles' }); return n; };
  const _v = renderCurrentView;
  renderCurrentView = function () {
    if (state.currentRole === 'teacher' && state.currentView === 'aistudio') return renderStudio();
    const h = _v();
    return state.currentRole === 'student' && state.currentView === 'studyhub' ? h + studentExtras() : h;
  };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
})();