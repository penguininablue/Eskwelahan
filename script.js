/* ESKWELAHAN – Part 1 (Auth, Student & Teacher core). Vanilla JS + localStorage. */
const KEY = 'eskwelahan_db', SESSION = 'eskwelahan_session', REMEMBER = 'eskwelahan_remember';
const REQUIRED_HOURS = 80;      // default required immersion hours (editable per student in DB)
const BREAK_HOURS = 1;          // lunch break deducted when worked span is 5 hours or more
const TEACHER_CODE = 'TEACHER2026'; // demo only: needed to register as teacher

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const today = () => new Date().toISOString().slice(0, 10);
const nowTime = () => new Date().toTimeString().slice(0, 5);
const SCHOOLS = ['Notre Dame Village National High School', 'Cotabato City National High School - Main Campus', 'J. Marquez National High School', 'Cotabato City National High School - Rojas Site', 'Cotabato City Institute 古島中華中學', 'Camp Siongco National High School', 'Coland Senior High School'];
const STRANDS = ['ASSH (Arts, Social Sciences, and Humanities)', 'STEM (Science, Technology, Engineering, and Mathematics)', 'BE (Business and Entrepreneurship)', 'TechPro (Technical-Professional)'];
const short = x => (x || '').split(' ')[0];
let mapSel = null;
const isGmail = g => /^[a-z0-9._%+-]+@gmail\.com$/i.test(g);
const P = {
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M22 6l-10 7L2 6"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  chart: '<path d="M18 20V10M12 20V4M6 20v-6"/>',
  award: '<circle cx="12" cy="8" r="7"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
  cap: '<path d="M2 10l10-6 10 6-10 6z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  school: '<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6M12 10v2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  id: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M13 10h5M13 14h5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  menu: '<path d="M3 12h18M3 6h18M3 18h18"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg>`;
const fullName = u => [u.first, u.middle, u.surname].filter(Boolean).join(' ');

let db, me = null, page = 'dashboard', editLogId = null, loginRole = 'student', signupRole = 'student';

/* ---------- Data layer ---------- */
function calcHours(tin, tout) {
  const [h1, m1] = tin.split(':').map(Number), [h2, m2] = tout.split(':').map(Number);
  let h = ((h2 * 60 + m2) - (h1 * 60 + m1)) / 60;
  if (h <= 0) return 0;                 // invalid or negative hours are never counted
  if (h >= 5) h -= BREAK_HOURS;
  return Math.round(h * 100) / 100;
}
function seed() {
  const M = (f, t, x, mn, r) => ({ id: uid(), from: f, to: t, text: x, time: new Date(Date.now() - mn * 60000).toISOString(), read: !!r });
  const U = (id, f, m, s, role, pw, x = {}) => ({ id, first: f, middle: m, surname: s, role, password: pw, school: SCHOOLS[0], company: '', status: 'Not Started', requiredHours: REQUIRED_HOURS, gmail: `demo${id}@gmail.com`, ...x });
  const att = (sid, d, st) => ({ id: uid(), studentId: sid, date: d, timeIn: '08:00', timeOut: '17:00', hours: calcHours('08:00', '17:00'), status: st });
  return {
    users: [
      U('1000001', 'Maria', 'Santos', 'Reyes', 'teacher', 'teacher123'),
      U('9000001', 'Rosario', 'Lim', 'Mendoza', 'admin', 'admin123'),
      U('2024001', 'Juan', 'Dela', 'Cruz', 'student', 'student123', { company: 'Cotabato City Hall', status: 'Ongoing', strand: STRANDS[1] }),
      U('2024002', 'Ana', '', 'Lopez', 'student', 'student123', { company: 'Cotabato Regional and Medical Center', status: 'Ongoing', strand: STRANDS[0] }),
      U('2024003', 'Pedro', 'M', 'Garcia', 'student', 'student123', { strand: STRANDS[2] })
    ],
    attendance: [
      att('2024001', '2026-11-16', 'Verified'), att('2024001', '2026-11-17', 'Verified'), att('2024001', '2026-11-18', 'Verified'),
      att('2024001', '2026-11-19', 'Pending'), att('2024001', '2026-11-20', 'Pending'),
      att('2024002', '2026-11-16', 'Verified'), att('2024002', '2026-11-17', 'Pending')
    ],
    logbooks: [
      { id: uid(), studentId: '2024001', date: '2026-11-17', activities: 'Filed and encoded barangay records.', skills: 'Data entry, filing', challenges: 'Slow computer.', status: 'Approved', remarks: 'Good job.' },
      { id: uid(), studentId: '2024001', date: '2026-11-18', activities: 'Assisted in front desk.', skills: 'Customer service', challenges: 'Heavy foot traffic.', status: 'Pending', remarks: '' },
      { id: uid(), studentId: '2024002', date: '2026-11-17', activities: 'Helped in patient intake.', skills: 'Recording vital signs', challenges: '', status: 'Revision Required', remarks: 'Please add more details on challenges.' }
    ],
    companies: ['Cotabato City Hall', 'Cotabato Regional and Medical Center', 'DepEd Division of Cotabato City', 'Cotabato City Public Market'], addresses: {},
    messages: [M('1000001', '2024001', 'Good morning, Juan! Please remember to submit your logbook before 5 PM today.', 90), M('2024001', '1000001', "Good morning, Ma'am. Noted, I will submit it later.", 60, true)],
    safety: []
  };
}
function load() { try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; } if (!db) { db = seed(); save(); }
  db.addresses = db.addresses || {}; db.messages = db.messages || []; db.safety = db.safety || [];
  if (!db.users.some(u => u.role === 'admin')) db.users.push(seed().users.find(u => u.role === 'admin'));
  db.users.forEach(u => { if (!u.gmail) u.gmail = `demo${u.id}@gmail.com`; });
  db.users.filter(u => u.role === 'student').forEach(u => syncStatus(u.id)); }
function save() { localStorage.setItem(KEY, JSON.stringify(db)); }
const getUser = id => db.users.find(u => u.id === id);
function stats(sid) {
  const u = getUser(sid), req = u.requiredHours || REQUIRED_HOURS;
  const done = Math.round(db.attendance.filter(a => a.studentId === sid && a.status !== 'Rejected').reduce((t, a) => t + a.hours, 0) * 100) / 100;
  return { req, done, left: Math.max(0, req - done), pct: Math.min(100, Math.round(done / req * 100)) };
}
function syncStatus(sid) {
  const u = getUser(sid); if (!u) return;
  const st = stats(sid), has = db.attendance.some(a => a.studentId === sid);
  if (st.left === 0 && st.done > 0) u.status = 'Completed';
  else if (has && u.status === 'Not Started') u.status = 'Ongoing';
  save();
}
function toast(msg, err) { const t = $('#toast'); t.textContent = msg; t.className = 'show' + (err ? ' err' : ''); setTimeout(() => t.className = '', 2800); }
const badge = s => `<span class="badge ${s.split(' ')[0]}">${esc(s)}</span>`;

/* ---------- Auth ---------- */
function showTab(login) { $('#loginForm').hidden = !login; $('#signupForm').hidden = login; }
function doLogin(e) {
  e.preventDefault();
  $('#loginError').className = 'error';
  const id = $('#lId').value.trim(), pw = $('#lPw').value;
  const sch = $('#lSchool').value;
  if (!sch) return $('#loginError').textContent = 'Please select your school.';
  if (!id || !pw) return $('#loginError').textContent = 'Please enter your School ID Number and password.';
  const u = db.users.find(x => x.id === id || (x.gmail && x.gmail.toLowerCase() === id.toLowerCase()));
  if (!u || u.password !== pw) return $('#loginError').textContent = 'Incorrect School ID Number or password.';
  if (u.role !== loginRole) return $('#loginError').textContent = `This is a ${u.role} account. Please select the ${u.role[0].toUpperCase() + u.role.slice(1)} tab.`;
  if (u.school && u.school !== sch) return $('#loginError').textContent = 'This account is registered under a different school. Please select your correct school.';
  if (!u.school) { u.school = sch; save(); }
  $('#loginError').textContent = '';
  if ($('#remember').checked) localStorage.setItem(REMEMBER, u.id); else localStorage.removeItem(REMEMBER);
  localStorage.setItem(SESSION, u.id);
  toast('Login successful. Welcome, ' + u.first + '!');
  startApp(u);
}
function doSignup(e) {
  e.preventDefault();
  const err = m => $('#signupError').textContent = m;
  const role = signupRole;
  const first = $('#sFirst').value.trim(), middle = $('#sMiddle').value.trim(), surname = $('#sSurname').value.trim();
  const id = $('#sId').value.trim(), pw = $('#sPw').value, pw2 = $('#sPw2').value, gm = $('#sGmail').value.trim().toLowerCase();
  if (!$('#sSchool').value) return err('Please select your school.');
  if (role === 'student' && !$('#sStrand').value) return err('Please select your SHS strand.');
  if (!first || !surname || !id || !pw || !pw2) return err('Please fill in all required (*) fields.');
  if (!/^\d{7,12}$/.test(id)) return err('School ID Number must be numbers only and at least 7 digits.');
  if (getUser(id)) return err('This School ID Number is already registered.');
  if (!isGmail(gm)) return err('Please enter a valid Gmail address (example: name@gmail.com).');
  if (db.users.some(x => x.gmail === gm)) return err('This Gmail address is already registered.');
  if (pw.length < 6) return err('Password must be at least 6 characters.');
  if (pw !== pw2) return err('Passwords do not match.');
  if (role === 'teacher' && $('#sCode').value.trim() !== TEACHER_CODE) return err('Invalid Teacher Access Code.');
  db.users.push({ id, first, middle, surname, role, password: pw, school: $('#sSchool').value, gmail: gm, strand: role === 'student' ? $('#sStrand').value : '', company: '', status: 'Not Started', requiredHours: REQUIRED_HOURS });
  save(); err('');
  e.target.reset(); $('#codeBox').hidden = true; showTab(true);
  $('#lId').value = id; $('#loginError').className = 'error ok'; $('#loginError').textContent = 'Account created. You can now log in.'; toast('Account created! You may now log in as ' + fullName({ first, middle, surname }) + '.');
}
function startApp(u) {
  me = u; page = 'dashboard';
  if (u.role === 'student' && u.share) startLive();
  $('#auth').hidden = true; $('#app').hidden = false;
  $('#userInfo').textContent = `${fullName(u)} (${u.role})`;
  go('dashboard');
}
function logout() {
  if (!confirm('Are you sure you want to log out?')) return;
  localStorage.removeItem(SESSION); stopLive(); me = null;
  $('#app').hidden = true; $('#auth').hidden = false; $('#lPw').value = '';
}

/* ---------- Routing (students can never open teacher pages) ---------- */
const PAGES = {
  student: { dashboard: ['Dashboard', vStuDash], attendance: ['My Attendance', vStuAtt], logbook: ['Digital Logbook', vStuLog], msg: ['Messages', vMsg], map: ['Safety & Location', vMap], profile: ['My Profile', vProfile] },
  teacher: { dashboard: ['Dashboard', vTchDash], students: ['Student Management', vTchStu], attendance: ['Attendance Monitoring', vTchAtt], logbook: ['Logbook Monitoring', vTchLog], msg: ['Messages', vMsg], map: ['Tracking & Map', vMap], profile: ['Profile & Settings', vProfile] },
  admin: { dashboard: ['Dashboard', vAdmDash], people: ['Teachers & Students', vAdmPeople], map: ['Location Map', vMap], profile: ['Profile & Settings', vProfile] }
};
const ICON = { dashboard: 'home', attendance: 'calendar', logbook: 'book', profile: 'user', students: 'users', map: 'pin', people: 'users', msg: 'chat' };
function go(p) {
  const set = PAGES[me.role];
  if (!set[p]) { toast('Access denied.', true); p = 'dashboard'; }
  page = p;
  $('#pageTitle').textContent = set[p][0];
  $('#view').innerHTML = set[p][1]();
  if (me.role !== 'student') $('#view').insertAdjacentHTML('afterbegin', sosBanner());
  const un = unreadMsgs();
  $('#nav').innerHTML = Object.entries(set).map(([k, v]) => `<button class="${k === p ? 'active' : ''}" onclick="go('${k}')">${ic(ICON[k])}<span>${v[0]}</span>${k === 'msg' && un ? `<em class="nav-badge">${un}</em>` : ''}</button>`).join('');
  $('#sidebar').classList.remove('open');
  if (p === 'students') filterStudents();
  const cb = $('#chatBody'); if (cb) cb.scrollTop = cb.scrollHeight;
  $('#notePanel').hidden = true; refreshBell(); countUp();
}
const table = (heads, rows, empty) => rows.length
  ? `<div class="table-wrap"><table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`
  : `<p class="empty">${empty}</p>`;

/* ---------- STUDENT VIEWS ---------- */
function vStuDash() {
  const s = stats(me.id), logs = db.logbooks.filter(l => l.studentId === me.id);
  const notes = [];
  logs.filter(l => l.status === 'Revision Required').forEach(l => notes.push(`Logbook for ${l.date} was returned: ${esc(l.remarks)}`));
  if (!logs.some(l => l.date === today())) notes.push('You have no logbook entry for today yet.');
  if (!me.company) notes.push('You are not yet assigned to a company. Please contact your teacher.');
  if (s.left > 0) notes.push(`Incomplete requirement: ${s.left} immersion hours remaining.`);
  const att = db.attendance.filter(a => a.studentId === me.id);
  const late = att.filter(a => a.timeIn > '08:15').length, ver = att.filter(a => a.status === 'Verified').length, vp = att.length ? Math.round(ver / att.length * 100) : 0;
  const acts = [...att.map(a => [a.date, 'Attendance recorded']), ...logs.map(l => [l.date, 'Logbook ' + l.status.toLowerCase()])].sort((x, y) => y[0].localeCompare(x[0])).slice(0, 4);
  return `<div class="banner"><div><h2>Welcome back, ${esc(me.first)}!</h2><p>Senior High School Student${me.strand ? ' · ' + esc(short(me.strand)) : ''}</p><p>${esc(me.school || '')}</p><p>Company: <b>${esc(me.company || 'Not assigned yet')}</b> · Status: ${badge(me.status)}</p></div><div class="idchip">School ID<b>${esc(me.id)}</b></div></div>
  ${safetyCard()}
  <div class="grid g3">
    <div class="card stat"><div class="ico">${ic('clock')}</div><b>${s.done}</b><span>Completed Hours</span></div>
    <div class="card stat"><div class="ico">${ic('target')}</div><b>${s.req}</b><span>Required Hours</span></div>
    <div class="card stat"><div class="ico">${ic('calendar')}</div><b>${s.left}</b><span>Remaining Hours</span></div></div>
  <div class="card"><h3>Your Immersion Progress</h3><br><div class="progress"><div style="width:${s.pct}%">${s.pct}%</div></div></div>
  <div class="grid g2"><div class="card"><h3>Attendance Summary</h3><div class="row" style="margin-top:12px"><div class="donut" style="--p:${vp}"><span>${vp}%<small>Verified</small></span></div>
    <ul class="legend"><li><i class="dot"></i>On time <b>${att.length - late}</b></li><li><i class="dot b"></i>Late <b>${late}</b></li><li><i class="dot c"></i>Pending <b>${att.length - ver}</b></li></ul></div></div>
  <div class="card"><h3>Recent Activity</h3>${acts.map(x => `<p class="act">${x[0]} – ${x[1]}</p>`).join('') || '<p class="empty">No activity yet.</p>'}</div></div>
  <div class="card"><h3>Notifications</h3>${notes.length ? notes.map(n => `<div class="notice">${n}</div>`).join('') : '<p class="empty">No new notifications.</p>'}</div>
  <div class="card"><h3>Recent Logbook Submissions</h3>${table(['Date', 'Activities', 'Status'], logs.slice(-5).reverse().map(l => `<tr><td>${l.date}</td><td>${esc(l.activities)}</td><td>${badge(l.status)}</td></tr>`), 'No submissions yet.')}</div>`;
}
function vStuAtt() {
  const t = db.attendance.find(a => a.studentId === me.id && a.date === today());
  const inDone = !!t, outDone = !!(t && t.timeOut);
  const rows = db.attendance.filter(a => a.studentId === me.id).sort((a, b) => b.date.localeCompare(a.date))
    .map(a => `<tr><td>${a.date}</td><td>${a.timeIn}</td><td>${a.timeOut || '—'}</td><td>${a.hours}</td><td>${badge(a.status)}</td><td>${a.lat ? `<a href="#" onclick="mapSel='pt:${a.id}';go('map');return false">View on map</a>` : '—'}</td></tr>`);
  return `<div class="grid g2">
    <button class="timebtn ${inDone ? 'done' : ''}" onclick="timeIn()" ${inDone ? 'disabled' : ''}><span>Time In</span><b>${t ? t.timeIn : 'Tap to time in'}</b></button>
    <button class="timebtn ${outDone ? 'done' : ''}" onclick="timeOut()" ${(!inDone || outDone) ? 'disabled' : ''}><span>Time Out</span><b>${outDone ? t.timeOut : (inDone ? 'Tap to time out' : 'Time in first')}</b></button></div>
  <div class="card"><h3>Today: ${today()}</h3><p style="color:#555">${outDone ? `Done for today: ${t.hours} hours counted.` : 'Allow location access when asked so your teacher can see where you timed in.'} A ${BREAK_HOURS}-hour break is deducted when you work 5 hours or more.</p></div>
  <div class="card"><h3>Attendance History</h3>${table(['Date', 'Time In', 'Time Out', 'Hours', 'Status', 'Location'], rows, 'No attendance records yet.')}</div>`;
}
function timeIn() {
  if (db.attendance.some(a => a.studentId === me.id && a.date === today())) return toast('You already have a record for today.', true);
  const rec = { id: uid(), studentId: me.id, date: today(), timeIn: nowTime(), timeOut: '', hours: 0, status: 'Pending' };
  const done = () => { db.attendance.push(rec); syncStatus(me.id); toast('Time-in recorded' + (rec.lat ? ' with your location.' : '.')); go('attendance'); };
  if (!navigator.geolocation) return done();
  navigator.geolocation.getCurrentPosition(p => { rec.lat = +p.coords.latitude.toFixed(5); rec.lng = +p.coords.longitude.toFixed(5); done(); }, () => done(), { timeout: 6000 });
}
function timeOut() {
  const a = db.attendance.find(x => x.studentId === me.id && x.date === today());
  if (!a || a.timeOut) return toast('No open time-in found.', true);
  const out = nowTime();
  if (calcHours(a.timeIn, out) <= 0 && out <= a.timeIn) return toast('Time-out must be later than time-in.', true);
  a.timeOut = out; a.hours = calcHours(a.timeIn, out);
  syncStatus(me.id); toast('Time-out recorded. Hours: ' + a.hours); go('attendance');
}
function vStuLog() {
  const e = db.logbooks.find(l => l.id === editLogId) || { date: today(), activities: '', skills: '', challenges: '' };
  const rows = db.logbooks.filter(l => l.studentId === me.id).sort((a, b) => b.date.localeCompare(a.date)).map(l => `<tr>
    <td>${l.date}</td><td>${esc(l.activities)}</td><td>${esc(l.skills)}</td><td>${badge(l.status)}</td><td>${esc(l.remarks)}</td>
    <td class="row">${l.status !== 'Approved' ? `<button class="btn small red" onclick="delLog('${l.id}')">Delete</button>` : ''}${l.status === 'Revision Required' ? `<button class="btn small" onclick="editLog('${l.id}')">Edit</button>` : ''}</td></tr>`);
  return `<div class="card"><h3>${editLogId ? 'Edit Returned Entry' : 'New Daily Logbook Entry'}</h3>
    <label for="lgDate">Date</label><input id="lgDate" type="date" value="${e.date}" ${editLogId ? 'disabled' : ''}>
    <label for="lgAct">Activities Performed *</label><textarea id="lgAct" rows="3">${esc(e.activities)}</textarea>
    <label for="lgSkill">Skills Learned *</label><textarea id="lgSkill" rows="2">${esc(e.skills)}</textarea>
    <label for="lgChal">Challenges Encountered</label><textarea id="lgChal" rows="2">${esc(e.challenges)}</textarea>
    <p class="error" id="lgErr"></p>
    <div class="row"><button class="btn" onclick="submitLog()">${editLogId ? 'Resubmit' : 'Submit Logbook'}</button>${editLogId ? '<button class="btn outline" onclick="editLog(null)">Cancel</button>' : ''}</div></div>
  <div class="card"><h3>My Logbook Entries</h3>${table(['Date', 'Activities', 'Skills', 'Status', 'Teacher Remarks', ''], rows, 'No logbook entries yet.')}</div>`;
}
function editLog(id) { editLogId = id; go('logbook'); }
function submitLog() {
  const date = $('#lgDate').value, act = $('#lgAct').value.trim(), skill = $('#lgSkill').value.trim(), chal = $('#lgChal').value.trim();
  if (!date || !act || !skill) return $('#lgErr').textContent = 'Date, activities, and skills learned are required.';
  if (editLogId) {
    Object.assign(db.logbooks.find(l => l.id === editLogId), { activities: act, skills: skill, challenges: chal, status: 'Pending' });
    editLogId = null;
  } else {
    if (db.logbooks.some(l => l.studentId === me.id && l.date === date)) return $('#lgErr').textContent = 'You already have an entry for this date.';
    db.logbooks.push({ id: uid(), studentId: me.id, date, activities: act, skills: skill, challenges: chal, status: 'Pending', remarks: '' });
  }
  save(); toast('Logbook submitted.'); go('logbook');
}

/* ---------- SHARED: PROFILE ---------- */
function vProfile() {
  return `<div class="card"><h3>My Profile</h3>
    <p>School ID: <b>${esc(me.id)}</b> &nbsp;|&nbsp; Role: <b>${me.role}</b></p><p>School: <b>${esc(me.school || '—')}</b></p>
    <label for="pF">First Name</label><input id="pF" value="${esc(me.first)}">
    <label for="pM">Middle Name</label><input id="pM" value="${esc(me.middle)}">
    <label for="pS">Surname</label><input id="pS" value="${esc(me.surname)}">
    <label for="pG">Gmail</label><input id="pG" type="email" value="${esc(me.gmail || '')}">
    ${me.role === 'student' ? `<label for="pSt">SHS Strand</label><select id="pSt">${STRANDS.map(x => `<option ${x === me.strand ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>` : ''}
    <p class="error" id="pErr"></p><button class="btn" onclick="saveProfile()">Save Profile</button></div>
  <div class="card"><h3>Change Password</h3>
    <label for="cpOld">Current Password</label><input id="cpOld" type="password">
    <label for="cpNew">New Password (min 6 characters)</label><input id="cpNew" type="password">
    <p class="error" id="cpErr"></p><button class="btn" onclick="changePw()">Change Password</button></div>`;
}
function saveProfile() {
  const f = $('#pF').value.trim(), s = $('#pS').value.trim();
  if (!f || !s) return $('#pErr').textContent = 'First name and surname are required.';
  const g = $('#pG').value.trim().toLowerCase();
  if (!isGmail(g)) return $('#pErr').textContent = 'Please enter a valid Gmail address.';
  if (db.users.some(x => x.id !== me.id && x.gmail === g)) return $('#pErr').textContent = 'That Gmail address is already used by another account.';
  Object.assign(me, { first: f, middle: $('#pM').value.trim(), surname: s, gmail: g });
  if ($('#pSt')) me.strand = $('#pSt').value;
  $('#pErr').textContent = '';
  save(); $('#userInfo').textContent = `${fullName(me)} (${me.role})`; toast('Profile updated.');
}
function changePw() {
  if ($('#cpOld').value !== me.password) return $('#cpErr').textContent = 'Current password is incorrect.';
  if ($('#cpNew').value.length < 6) return $('#cpErr').textContent = 'New password must be at least 6 characters.';
  me.password = $('#cpNew').value; save(); toast('Password changed.'); go('profile');
}

/* ---------- TEACHER VIEWS ---------- */
const students = () => db.users.filter(u => u.role === 'student' && (!u.school || u.school === me.school));
const mine = id => students().some(x => x.id === id);
function vTchDash() {
  const st = students(), prog = st.map(s => ({ s, p: stats(s.id) }));
  const rows = prog.map(({ s, p }) => `<tr><td>${esc(fullName(s))}</td><td>${esc(s.company || '—')}</td><td>${p.done}/${p.req}</td>
    <td><div class="progress"><div style="width:${p.pct}%">${p.pct}%</div></div></td></tr>`);
  return `<div class="banner"><div><h2>Welcome, ${esc(me.first)}!</h2><p>Work Immersion Coordinator</p><p>${esc(me.school || '')}</p></div><div class="idchip">School ID<b>${esc(me.id)}</b></div></div>
  <div class="grid">
    <div class="card stat"><b>${st.length}</b><span>Registered Students</span></div>
    <div class="card stat"><b>${st.filter(s => s.status === 'Ongoing').length}</b><span>Currently in Immersion</span></div>
    <div class="card stat"><b>${prog.filter(x => x.p.left === 0).length}</b><span>Completed Required Hours</span></div>
    <div class="card stat"><b>${prog.filter(x => x.p.left > 0).length}</b><span>Incomplete Hours</span></div>
    <div class="card stat"><b>${db.logbooks.filter(l => l.status === 'Pending' && mine(l.studentId)).length}</b><span>Pending Logbooks</span></div>
    <div class="card stat"><b>${db.attendance.filter(a => a.status === 'Pending' && mine(a.studentId)).length}</b><span>Attendance to Verify</span></div></div>
  <div class="card"><h3>Student Progress</h3>${table(['Student', 'Company', 'Hours', 'Progress'], rows, 'No students registered yet.')}</div>`;
}
function vTchStu() {
  return `<div class="card"><div class="row"><div style="flex:2;min-width:220px"><label for="stQ">Search by name or School ID</label><input id="stQ" oninput="filterStudents()" placeholder="Type to search..."></div>
  <div style="flex:1;min-width:200px"><label for="stSt">SHS Strand</label><select id="stSt" onchange="filterStudents()"><option value="">All strands</option>${STRANDS.map(x => `<option>${esc(x)}</option>`).join('')}</select></div></div><br><div id="stuTable"></div></div>`;
}
function filterStudents() {
  const q = ($('#stQ')?.value || '').toLowerCase(), st = $('#stSt')?.value || '';
  const rows = students().filter(s => (fullName(s) + s.id).toLowerCase().includes(q) && (!st || s.strand === st)).map(s => `<tr>
    <td>${esc(s.id)}</td><td>${esc(fullName(s))}</td><td>${esc(short(s.strand) || '—')}</td>
    <td><select onchange="assignCompany('${s.id}',this.value)"><option value="">— Unassigned —</option>${db.companies.map(c => `<option ${c === s.company ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></td>
    <td><select onchange="setStatus('${s.id}',this.value)">${['Not Started', 'Ongoing', 'Completed'].map(o => `<option ${o === s.status ? 'selected' : ''}>${o}</option>`).join('')}</select></td>
    <td>${stats(s.id).done}/${stats(s.id).req} hrs</td></tr>`);
  $('#stuTable').innerHTML = table(['School ID', 'Name', 'Strand', 'Company', 'Status', 'Hours'], rows, 'No students match your search.');
}
function assignCompany(id, c) { getUser(id).company = c; save(); toast('Company assigned.'); }
function setStatus(id, s) { getUser(id).status = s; save(); toast('Status updated.'); }
function vTchAtt() {
  const rows = db.attendance.filter(a => mine(a.studentId)).sort((a, b) => b.date.localeCompare(a.date)).map(a => `<tr>
    <td>${a.date}</td><td>${esc(fullName(getUser(a.studentId) || {}))}</td><td>${a.timeIn}</td><td>${a.timeOut || '<i>missing</i>'}</td><td>${a.hours}</td><td>${badge(a.status)}</td>
    <td class="row"><button class="btn small green" onclick="setAtt('${a.id}','Verified')">Verify</button><button class="btn small red" onclick="setAtt('${a.id}','Rejected')">Reject</button></td></tr>`);
  return `<div class="card"><h3>Attendance Records</h3>${table(['Date', 'Student', 'In', 'Out', 'Hours', 'Status', 'Action'], rows, 'No attendance records yet.')}</div>`;
}
function setAtt(id, s) { db.attendance.find(a => a.id === id).status = s; save(); toast('Attendance ' + s.toLowerCase() + '.'); go('attendance'); }
function vTchLog() {
  const rows = db.logbooks.filter(l => mine(l.studentId)).sort((a, b) => b.date.localeCompare(a.date)).map(l => `<tr>
    <td>${l.date}</td><td>${esc(fullName(getUser(l.studentId) || {}))}</td>
    <td><b>Activities:</b> ${esc(l.activities)}<br><b>Skills:</b> ${esc(l.skills)}<br><b>Challenges:</b> ${esc(l.challenges || '—')}</td>
    <td>${badge(l.status)}</td>
    <td><input id="rm_${l.id}" value="${esc(l.remarks)}" placeholder="Remarks"><div class="row" style="margin-top:6px">
      <button class="btn small green" onclick="reviewLog('${l.id}','Approved')">Approve</button>
      <button class="btn small red" onclick="reviewLog('${l.id}','Revision Required')">Return</button><button class="btn small outline" onclick="delLog('${l.id}')">Delete</button></div></td></tr>`);
  return `<div class="card"><h3>Submitted Logbooks</h3>${table(['Date', 'Student', 'Entry', 'Status', 'Feedback'], rows, 'No logbook submissions yet.')}</div>`;
}
function reviewLog(id, status) {
  const l = db.logbooks.find(x => x.id === id), r = $('#rm_' + id).value.trim();
  if (status === 'Revision Required' && !r) return toast('Please add remarks before returning an entry.', true);
  l.status = status; l.remarks = r; save(); toast('Logbook ' + status.toLowerCase() + '.'); go('logbook');
}

/* ---------- Startup ---------- */
document.addEventListener('DOMContentLoaded', () => {
  load();
  document.querySelectorAll('[data-ic]').forEach(e => e.outerHTML = ic(e.dataset.ic));
  $('#sStrand').innerHTML = '<option value="">Select your SHS strand</option>' + STRANDS.map(x => `<option>${esc(x)}</option>`).join('');
  ['#lSchool', '#sSchool'].forEach(i => $(i).innerHTML = '<option value="">Select your school</option>' + SCHOOLS.map(x => `<option>${esc(x)}</option>`).join(''));
  $('#toSignup').onclick = () => showTab(false);
  $('#toLogin').onclick = e => { e.preventDefault(); showTab(true); };
  $('#forgot').onclick = e => { e.preventDefault(); toast('Please contact your IT Coordinator to reset your password.'); };
  document.querySelectorAll('.role-tabs button').forEach(b => b.onclick = () => {
    const g = b.parentElement; g.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
    if (g.dataset.for === 'login') loginRole = b.dataset.role; else { signupRole = b.dataset.role; $('#codeBox').hidden = signupRole !== 'teacher'; $('#strandBox').hidden = signupRole !== 'student'; }
  });
  $('#loginForm').onsubmit = doLogin; $('#signupForm').onsubmit = doSignup;
  $('#logoutBtn').onclick = logout;
  $('#sId').oninput = e => e.target.value = e.target.value.replace(/\D/g, '');
  let useMail = false;
  $('#lId').oninput = e => { if (!useMail) e.target.value = e.target.value.replace(/\D/g, ''); };
  $('#idMode').onclick = e => {
    e.preventDefault(); useMail = !useMail; const i = $('#lId');
    i.inputMode = useMail ? 'email' : 'numeric'; i.placeholder = useMail ? 'Gmail Address' : 'School ID Number';
    i.setAttribute('aria-label', i.placeholder); i.value = ''; i.focus();
    e.target.textContent = useMail ? 'Use School ID instead' : 'Use Gmail instead';
  };
  window.addEventListener('storage', e => {
    if (e.key !== KEY || !me || !e.newValue) return;
    db = JSON.parse(e.newValue); me = getUser(me.id); if (!me) return;
    const a = document.activeElement;
    if (a && ['INPUT', 'TEXTAREA', 'SELECT'].includes(a.tagName) && a.value) return refreshBell();
    go(page);
  });
  $('#bellBtn').onclick = toggleNotes;
  document.addEventListener('click', e => { if (!e.target.closest('.bellwrap')) $('#notePanel').hidden = true; });
  $('#menuBtn').onclick = () => $('#sidebar').classList.toggle('open');
  document.querySelectorAll('[data-toggle]').forEach(b => b.onclick = () => {
    const i = document.getElementById(b.dataset.toggle), show = i.type === 'password';
    i.type = show ? 'text' : 'password'; b.innerHTML = ic(show ? 'eyeoff' : 'eye');
  });
  $('#resetDemo').onclick = e => { e.preventDefault(); if (confirm('Erase all saved data and restore the demo data?')) { localStorage.removeItem(KEY); localStorage.removeItem(SESSION); location.reload(); } };
  $('#lId').value = localStorage.getItem(REMEMBER) || ''; $('#remember').checked = !!localStorage.getItem(REMEMBER);
  const s = getUser(localStorage.getItem(SESSION)); if (s) startApp(s);
});

/* ---------- LOCATION MAP (Google Maps embed, no API key needed) ---------- */
const mapQuery = name => db.addresses[name] || name + ', Cotabato City, Philippines';
function vMap() {
  const o = [];
  if (me.school) o.push(['school', 'School: ' + me.school, me.school + ', Philippines']);
  (me.role !== 'student' ? db.companies : (me.company ? [me.company] : [])).forEach(c => o.push(['co:' + c, 'Company: ' + c, mapQuery(c)]));
  db.attendance.filter(a => a.lat && (me.role !== 'student' ? mine(a.studentId) : a.studentId === me.id))
    .forEach(a => o.push(['pt:' + a.id, `Time-in location: ${fullName(getUser(a.studentId) || {})} (${a.date} ${a.timeIn})`, a.lat + ',' + a.lng]));
  if (me.role !== 'student') students().filter(x => x.live).forEach(x => o.push(['stu:' + x.id, `Live: ${fullName(x)} (last seen ${ago(x.live.at)})`, x.live.lat + ',' + x.live.lng]));
  if (me.role === 'student' && me.live) o.push(['stu:' + me.id, `My last shared location (${ago(me.live.at)})`, me.live.lat + ',' + me.live.lng]);
  if (mapSel && mapSel.startsWith('live:')) o.push([mapSel, 'My current location', mapSel.slice(5)]);
  const cur = o.find(x => x[0] === mapSel) || o[0];
  const add = me.role !== 'student' ? `<div class="card"><h3>Add a Partner Company</h3><div class="row">
    <div style="flex:1;min-width:200px"><label for="coName">Company name</label><input id="coName"></div>
    <div style="flex:2;min-width:240px"><label for="coAddr">Address (used to find it on the map)</label><input id="coAddr" placeholder="Street, Barangay, City"></div></div>
    <p class="error" id="coErr"></p><button class="btn" onclick="addCompany()">Save Company</button></div>` : '';
  return `${me.role === 'student' ? safetyCard() + shareCard() : trackBoard()}<div class="card"><div class="row"><select id="mapSel" style="flex:1;min-width:240px" onchange="mapSel=this.value;go('map')">${o.map(x => `<option value="${esc(x[0])}" ${x === cur ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</select>
    <button class="btn" onclick="myLocation()">Show my current location</button></div></div>
  <div class="card map-card">${cur ? `<iframe src="https://www.google.com/maps?q=${encodeURIComponent(cur[2])}&output=embed" loading="lazy" title="Map"></iframe>
    <p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cur[2])}" target="_blank" rel="noopener">Open in Google Maps</a> (needs internet)</p>` : '<p class="empty">No locations to show yet.</p>'}</div>${add}`;
}
function myLocation() {
  if (!navigator.geolocation) return toast('Your browser does not support location.', true);
  navigator.geolocation.getCurrentPosition(p => { mapSel = 'live:' + p.coords.latitude.toFixed(5) + ',' + p.coords.longitude.toFixed(5); go('map'); },
    () => toast('Could not get your location. Please allow location access.', true), { timeout: 8000 });
}
function addCompany() {
  const n = $('#coName').value.trim(), a = $('#coAddr').value.trim();
  if (!n) return $('#coErr').textContent = 'Please enter the company name.';
  if (db.companies.includes(n)) return $('#coErr').textContent = 'That company already exists.';
  db.companies.push(n); db.addresses[n] = a || n; save(); toast('Company saved.'); mapSel = 'co:' + n; go('map');
}

/* ---------- ADMIN (School Head) ---------- */
const teachers = () => db.users.filter(u => u.role === 'teacher' && (!u.school || u.school === me.school));
function vAdmDash() {
  const st = students(), pr = st.map(x => ({ s: x, p: stats(x.id) }));
  const avg = pr.length ? Math.round(pr.reduce((t, x) => t + x.p.pct, 0) / pr.length) : 0;
  const bars = STRANDS.map(x => {
    const g = pr.filter(y => y.s.strand === x), a = g.length ? Math.round(g.reduce((t, y) => t + y.p.pct, 0) / g.length) : 0;
    return `<div class="bar-row"><span>${esc(short(x))} <small>(${g.length} students)</small></span><div class="progress"><div style="width:${a}%">${a}%</div></div></div>`;
  }).join('');
  return `<div class="banner"><div><h2>Welcome, ${esc(me.first)}!</h2><p>School Head</p><p>${esc(me.school || '')}</p></div><div class="idchip">School ID<b>${esc(me.id)}</b></div></div>
  <div class="grid">
    <div class="card stat"><div class="ico">${ic('users')}</div><b>${teachers().length}</b><span>Teachers</span></div>
    <div class="card stat"><div class="ico">${ic('cap')}</div><b>${st.length}</b><span>Students</span></div>
    <div class="card stat"><div class="ico">${ic('clock')}</div><b>${st.filter(x => x.status === 'Ongoing').length}</b><span>In Immersion</span></div>
    <div class="card stat"><div class="ico">${ic('award')}</div><b>${pr.filter(x => x.p.left === 0 && x.p.done > 0).length}</b><span>Completed</span></div>
    <div class="card stat"><div class="ico">${ic('chart')}</div><b>${avg}</b><span>Average Progress (%)</span></div>
    <div class="card stat"><div class="ico">${ic('book')}</div><b>${db.logbooks.filter(l => l.status === 'Pending' && mine(l.studentId)).length}</b><span>Pending Logbook Reviews</span></div></div>
  <div class="card"><h3>Progress by SHS Strand</h3><br>${bars}</div>`;
}
function vAdmPeople() {
  const t = teachers().map(u => `<tr><td>${esc(u.id)}</td><td>${esc(fullName(u))}</td><td>${esc(u.gmail || '—')}</td></tr>`);
  const r = students().map(u => { const p = stats(u.id); return `<tr><td>${esc(u.id)}</td><td>${esc(fullName(u))}</td><td>${esc(short(u.strand) || '—')}</td><td>${esc(u.company || '—')}</td><td>${badge(u.status)}</td><td>${p.done}/${p.req} (${p.pct}%)</td></tr>`; });
  return `<div class="card"><h3>Teachers</h3>${table(['School ID', 'Name', 'Gmail'], t, 'No teachers registered for this school yet.')}</div>
  <div class="card"><h3>Students</h3>${table(['School ID', 'Name', 'Strand', 'Company', 'Status', 'Hours'], r, 'No students registered for this school yet.')}</div>`;
}

/* ---------- NOTIFICATIONS (bell) ---------- */
function notesFor(u) {
  const n = [], sos = [], by = {};
  db.messages.filter(m => m.to === u.id && !m.read).forEach(m => by[m.from] = (by[m.from] || 0) + 1);
  Object.entries(by).forEach(([f, c]) => n.push({ key: 'msg:' + f + ':' + c, text: `${c} new message${c > 1 ? 's' : ''} from ${fullName(getUser(f) || {})}`, sub: '', page: 'msg', chat: f }));
  if (u.role === 'student') {
    const logs = db.logbooks.filter(l => l.studentId === u.id), att = db.attendance.filter(a => a.studentId === u.id), st = stats(u.id);
    logs.filter(l => l.status === 'Revision Required').forEach(l => n.push({ key: 'rev:' + l.id, text: `Logbook for ${l.date} was returned`, sub: l.remarks, page: 'logbook' }));
    logs.filter(l => l.status === 'Approved').slice(-3).forEach(l => n.push({ key: 'apr:' + l.id, text: `Logbook for ${l.date} was approved`, sub: l.remarks, page: 'logbook' }));
    att.filter(a => a.status === 'Rejected').forEach(a => n.push({ key: 'rej:' + a.id, text: `Attendance on ${a.date} was rejected`, sub: 'Please talk to your teacher.', page: 'attendance' }));
    att.filter(a => a.status === 'Verified').slice(-2).forEach(a => n.push({ key: 'ver:' + a.id, text: `Attendance on ${a.date} was verified`, sub: a.hours + ' hours counted', page: 'attendance' }));
    const sf = lastSafety(u.id);
    if (sf && sf.status === 'danger' && sf.ack) n.push({ key: 'ack:' + sf.id, text: 'Your danger alert was marked as handled', sub: 'Stay safe.', page: 'map' });
    if (!logs.some(l => l.date === today())) n.push({ key: 'nolog:' + today(), text: 'No logbook entry for today yet', sub: 'Write what you did today.', page: 'logbook' });
    if (!u.company) n.push({ key: 'noco', text: 'No company assigned yet', sub: 'Your teacher will assign one.', page: 'profile' });
    if (st.left > 0) n.push({ key: 'left:' + st.left, text: `${st.left} immersion hours remaining`, sub: `${st.pct}% complete`, page: 'dashboard' });
  } else {
    const sts = students(), pl = db.logbooks.filter(l => l.status === 'Pending' && mine(l.studentId)).length, pa = db.attendance.filter(a => a.status === 'Pending' && mine(a.studentId)).length, nc = sts.filter(x => !x.company).length;
    const home = u.role === 'teacher';
    db.safety.filter(e => e.status === 'danger' && !e.ack && mine(e.studentId)).forEach(e => sos.push({ key: 'sos:' + e.id, text: `DANGER ALERT: ${fullName(getUser(e.studentId))} needs help`, sub: 'Reported ' + ago(e.at), page: 'map', map: 'stu:' + e.studentId, danger: true }));
    if (pl) n.push({ key: 'plog:' + pl, text: `${pl} logbook${pl > 1 ? 's' : ''} waiting for review`, sub: '', page: home ? 'logbook' : 'dashboard' });
    if (pa) n.push({ key: 'patt:' + pa, text: `${pa} attendance record${pa > 1 ? 's' : ''} to verify`, sub: '', page: home ? 'attendance' : 'people' });
    if (nc) n.push({ key: 'noco:' + nc, text: `${nc} student${nc > 1 ? 's' : ''} without a company`, sub: '', page: home ? 'students' : 'people' });
    if (!home) n.push({ key: 'done:' + sts.filter(x => stats(x.id).left === 0 && stats(x.id).done > 0).length, text: `${sts.filter(x => stats(x.id).left === 0 && stats(x.id).done > 0).length} student(s) completed their hours`, sub: '', page: 'people' });
  }
  return [...sos, ...n];
}
function refreshBell() {
  const c = notesFor(me).filter(x => !(me.seen || []).includes(x.key)).length, b = $('#bellCount');
  b.textContent = c > 9 ? '9+' : c; b.hidden = !c;
}
function renderNotes() {
  const list = notesFor(me), seen = me.seen || [];
  $('#notePanel').innerHTML = `<div class="np-head"><b>Notifications</b><button class="linkbtn" onclick="markAllRead()">Mark all as read</button></div>` +
    (list.length ? list.map((x, i) => `<button class="np-item ${seen.includes(x.key) ? '' : 'unread'} ${x.danger ? 'danger' : ''}" onclick="openNote(${i})"><span class="np-dot"></span><span>${esc(x.text)}<small>${esc(x.sub || '')}</small></span></button>`).join('') : '<p class="empty">You are all caught up.</p>');
}
function toggleNotes() { const p = $('#notePanel'); if (!p.hidden) { p.hidden = true; return; } renderNotes(); p.hidden = false; }
function markAllRead() { me.seen = notesFor(me).map(x => x.key); save(); renderNotes(); refreshBell(); }
function openNote(i) { const x = notesFor(me)[i]; if (!x) return;
  if (x.chat) chatWith = x.chat; if (x.map) mapSel = x.map; me.seen = [...new Set([...(me.seen || []), x.key])]; save(); go(x.page); }

/* ---------- Count-up animation for stat numbers ---------- */
function countUp() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('#view .stat b').forEach(el => {
    const txt = el.textContent.trim(); if (!/^\d+(\.\d+)?$/.test(txt)) return;
    const t = parseFloat(txt), dec = (txt.split('.')[1] || '').length, t0 = performance.now();
    const step = now => { const p = Math.min(1, (now - t0) / 800); el.textContent = (t * (1 - Math.pow(1 - p, 3))).toFixed(dec); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ---------- HELPERS ---------- */
const ago = iso => { const m = Math.round((Date.now() - new Date(iso)) / 60000); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' hr ago' : Math.round(m / 1440) + ' day(s) ago'; };
const fmtTime = iso => new Date(iso).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
const lastSafety = sid => db.safety.filter(e => e.studentId === sid).slice(-1)[0];
const unreadMsgs = () => db.messages.filter(m => m.to === me.id && !m.read).length;

/* ---------- IN-SYSTEM MESSAGES ---------- */
let chatWith = null;
const contactsFor = () => me.role === 'student' ? db.users.filter(u => u.role === 'teacher' && (!u.school || u.school === me.school)) : students();
const thread = id => db.messages.filter(m => (m.from === me.id && m.to === id) || (m.from === id && m.to === me.id)).sort((a, b) => a.time.localeCompare(b.time));
function vMsg() {
  const cs = contactsFor();
  if (!cs.some(c => c.id === chatWith)) chatWith = cs[0] ? cs[0].id : null;
  if (!chatWith) return '<div class="card"><p class="empty">There is no one to message yet.</p></div>';
  const peer = getUser(chatWith), t = thread(chatWith);
  if (t.some(m => m.to === me.id && !m.read)) { t.forEach(m => { if (m.to === me.id) m.read = true; }); save(); }
  const side = cs.map(c => {
    const th = thread(c.id), last = th[th.length - 1], un = th.filter(m => m.to === me.id && !m.read).length;
    return `<button class="chat-contact ${c.id === chatWith ? 'active' : ''}" onclick="chatWith='${c.id}';go('msg')"><span class="avatar">${esc((c.first[0] || '') + (c.surname[0] || ''))}</span><span class="cc-text"><b>${esc(fullName(c))}</b><small>${last ? esc(last.text) : 'No messages yet'}</small></span>${un ? `<span class="cc-un">${un}</span>` : ''}</button>`;
  }).join('');
  const body = t.length ? t.map(m => `<div class="bubble ${m.from === me.id ? 'mine' : 'theirs'}">${esc(m.text)}<button class="msg-del" onclick="delMsg('${m.id}')" title="Delete message" aria-label="Delete message">${ic('trash')}</button><small>${fmtTime(m.time)}</small></div>`).join('') : '<p class="empty">No messages yet. Say hello!</p>';
  return `<div class="chat"><div class="chat-side">${side}</div><div class="chat-main">
    <div class="chat-head"><span class="avatar">${esc((peer.first[0] || '') + (peer.surname[0] || ''))}</span><div><b>${esc(fullName(peer))}</b><br><small>${me.role === 'student' ? 'Teacher' : 'Student'} · messages stay inside ESKWELAHAN</small></div></div>
    <div id="chatBody">${body}</div>
    <div class="chat-input"><input id="msgText" maxlength="500" placeholder="Type a message..." autocomplete="off" onkeydown="if(event.key==='Enter')sendMsg()"><button class="btn" onclick="sendMsg()">Send</button></div></div></div>`;
}
function sendMsg() {
  const t = $('#msgText').value.trim(); if (!t || !chatWith) return;
  db.messages.push({ id: uid(), from: me.id, to: chatWith, text: t, time: new Date().toISOString(), read: false });
  save(); go('msg'); const i = $('#msgText'); if (i) i.focus();
}
function delMsg(id) {
  const m = db.messages.find(x => x.id === id); if (!m || (m.from !== me.id && m.to !== me.id)) return;
  if (!confirm('Delete this message?')) return;
  db.messages = db.messages.filter(x => x.id !== id); save(); toast('Message deleted.'); go('msg');
}

/* ---------- LOGBOOK DELETE ---------- */
function delLog(id) {
  const l = db.logbooks.find(x => x.id === id); if (!l) return;
  const ok = me.role === 'teacher' ? mine(l.studentId) : (l.studentId === me.id && l.status !== 'Approved');
  if (!ok) return toast('You cannot delete this entry.', true);
  if (!confirm('Delete this logbook entry? This cannot be undone.')) return;
  db.logbooks = db.logbooks.filter(x => x.id !== id); if (editLogId === id) editLogId = null;
  save(); toast('Logbook entry deleted.'); go('logbook');
}

/* ---------- SAFETY CHECK (green = safe, red = not safe) ---------- */
function safetyCard() {
  const ev = lastSafety(me.id);
  const st = !ev ? 'No safety report yet.' : ev.status === 'safe' ? 'You reported: SAFE' : ev.ack ? 'Your danger alert was handled by your teacher.' : 'Danger alert sent. Your teacher has been notified.';
  return `<div class="card safety ${ev ? ev.status : ''}"><div><h3>Safety Check</h3><p class="sub2">${st}${ev ? ' · ' + ago(ev.at) : ''}</p></div>
    <div class="safe-btns"><button class="sbtn safe" onclick="reportSafety('safe')">${ic('check')}<span>I'm Safe</span></button>
    <button class="sbtn danger" onclick="reportSafety('danger')">${ic('alert')}<span>I'm Not Safe</span></button></div></div>`;
}
function reportSafety(status) {
  if (status === 'danger' && !confirm('Send a DANGER alert to your teacher and school head now?')) return;
  const ev = { id: uid(), studentId: me.id, status, at: new Date().toISOString(), ack: status === 'safe' };
  const done = () => {
    if (ev.lat) me.live = { lat: ev.lat, lng: ev.lng, at: ev.at };
    db.safety.push(ev); save();
    toast(status === 'safe' ? 'Safe status sent. Stay safe!' : 'Danger alert sent to your teacher.', status === 'danger'); go(page);
  };
  if (!navigator.geolocation) return done();
  navigator.geolocation.getCurrentPosition(p => { ev.lat = +p.coords.latitude.toFixed(5); ev.lng = +p.coords.longitude.toFixed(5); done(); }, () => done(), { timeout: 6000, enableHighAccuracy: true });
}
function sosBanner() {
  return db.safety.filter(e => e.status === 'danger' && !e.ack && mine(e.studentId)).map(e => {
    const x = getUser(e.studentId);
    return `<div class="sos-bar"><span class="sos-ic">${ic('alert')}</span><div><b>DANGER ALERT: ${esc(fullName(x))}</b><br><small>Reported ${ago(e.at)}${x.live ? ' · location available' : ''}</small></div><div class="row">
      ${x.live ? `<button class="btn small" onclick="mapSel='stu:${x.id}';go('map')">Track</button>` : ''}${me.role === 'teacher' ? `<button class="btn small" onclick="chatWith='${x.id}';go('msg')">Message</button>` : ''}
      <button class="btn small green" onclick="ackSos('${e.id}')">Mark as handled</button></div></div>`;
  }).join('');
}
function ackSos(id) { const e = db.safety.find(x => x.id === id); if (!e) return; e.ack = true; e.ackBy = me.id; save(); toast('Alert marked as handled.'); go(page); }

/* ---------- LIVE LOCATION ---------- */
let watchId = null, lastPush = 0;
function startLive() {
  if (watchId !== null || !navigator.geolocation) return;
  watchId = navigator.geolocation.watchPosition(p => {
    const n = Date.now(); if (n - lastPush < 15000) return; lastPush = n;
    me.live = { lat: +p.coords.latitude.toFixed(5), lng: +p.coords.longitude.toFixed(5), at: new Date().toISOString() }; save();
  }, () => toast('Location is blocked. Please allow location access.', true), { enableHighAccuracy: true, maximumAge: 10000 });
}
function stopLive() { if (watchId !== null && navigator.geolocation) navigator.geolocation.clearWatch(watchId); watchId = null; lastPush = 0; }
function toggleShare() {
  if (!navigator.geolocation) return toast('Your browser does not support location.', true);
  me.share = !me.share; save();
  if (me.share) startLive(); else stopLive();
  toast(me.share ? 'Live location sharing is ON.' : 'Live location sharing stopped.'); go('map');
}
function shareCard() {
  return `<div class="card"><div class="row"><div style="flex:1;min-width:240px"><h3>Share My Live Location</h3><p style="margin:6px 0 0;color:#555">${me.share ? 'Sharing is ON. Your teacher can see where you are while ESKWELAHAN stays open.' : 'Turn this on so your teacher can see where you are during immersion.'}${me.live ? ' Last update: ' + ago(me.live.at) + '.' : ''}</p></div>
    <button class="btn ${me.share ? 'green' : ''}" onclick="toggleShare()">${me.share ? 'Sharing ON (tap to stop)' : 'Start sharing'}</button></div></div>`;
}
function trackBoard() {
  const rows = students().map(x => {
    const ev = lastSafety(x.id), tag = ev ? (ev.status === 'safe' ? 'Safe' : 'Danger') : 'No report';
    return `<tr><td>${esc(fullName(x))}</td><td>${badge(tag)}${ev ? ` <small>${ago(ev.at)}</small>` : ''}</td><td>${x.share ? 'Sharing' : 'Off'}</td><td>${x.live ? ago(x.live.at) : '—'}</td>
      <td class="row">${x.live ? `<button class="btn small" onclick="mapSel='stu:${x.id}';go('map')">Track</button>` : ''}${me.role === 'teacher' ? `<button class="btn small outline" onclick="chatWith='${x.id}';go('msg')">Message</button>` : ''}</td></tr>`;
  });
  return `<div class="card"><h3>Student Safety &amp; Live Tracking</h3>${table(['Student', 'Safety', 'Location sharing', 'Last seen', 'Action'], rows, 'No students yet.')}</div>`;
}