// ===== UNIVERSITY DATA =====
const BUILT_IN_UNIVERSITIES = [
  {
    id: 'oxford', name: 'University of Oxford', city: 'Oxford', course: 'English',
    entry: 'AAA', entryScore: 15, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 94.3, type: 'Collegiate', costOfLiving: 'High',
    description: 'Tutorial-based teaching in one of the world\'s foremost English faculties. Covers Old English through to modern literature with exceptional library access.'
  },
  {
    id: 'cambridge', name: 'University of Cambridge', city: 'Cambridge', course: 'English',
    entry: 'A*AA', entryScore: 16, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 95.2, type: 'Collegiate', costOfLiving: 'High',
    description: 'Supervision-based teaching with the Tripos structure. Strong emphasis on close reading across all periods, from Anglo-Saxon to contemporary.'
  },
  {
    id: 'st-andrews', name: 'University of St Andrews', city: 'St Andrews', course: 'English',
    entry: 'AAA', entryScore: 15, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 93.4, type: 'City', costOfLiving: 'Medium',
    description: 'Intimate department with strong medieval and Renaissance focus. Scottish 4-year degree allows greater depth and breadth of study.'
  },
  {
    id: 'edinburgh', name: 'University of Edinburgh', city: 'Edinburgh', course: 'English',
    entry: 'AAA', entryScore: 15, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 80.0, type: 'City', costOfLiving: 'High',
    description: 'Broad curriculum spanning Scottish, English, and world literatures. Based in one of Europe\'s most culturally vibrant cities.'
  },
  {
    id: 'glasgow', name: 'University of Glasgow', city: 'Glasgow', course: 'English',
    entry: 'ABB-BBB', entryScore: 12, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 85.0, type: 'City', costOfLiving: 'Medium',
    description: 'Strong in Scottish literature and creative writing. Flexible 4-year Scottish degree with good breadth of modules from medieval to modern.'
  },
  {
    id: 'aberdeen', name: 'University of Aberdeen', city: 'Aberdeen', course: 'English',
    entry: 'BBC', entryScore: 11, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 89.0, type: 'City', costOfLiving: 'Low',
    description: 'Flexible course with creative writing options and excellent staff-student ratio. Scottish 4-year degree in a historic setting.'
  },
  {
    id: 'manchester', name: 'University of Manchester', city: 'Manchester', course: 'English',
    entry: 'AAB', entryScore: 14, russellGroup: true, ucasCode: 'Q320',
    satisfaction: 82.0, type: 'City', costOfLiving: 'Medium',
    description: 'Large department with particular strengths in contemporary writing, cultural theory, and American literature. Vibrant arts scene in the city.'
  },
  {
    id: 'birmingham', name: 'University of Birmingham', city: 'Birmingham', course: 'English',
    entry: 'AAB', entryScore: 14, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 81.0, type: 'City', costOfLiving: 'Medium',
    description: 'Renowned for Shakespeare studies through its connection to the Shakespeare Institute. Strong in critical theory and medieval literature.'
  },
  {
    id: 'liverpool', name: 'University of Liverpool', city: 'Liverpool', course: 'English',
    entry: 'ABB', entryScore: 13, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 83.0, type: 'City', costOfLiving: 'Low',
    description: 'Strong creative writing strand alongside literature. Good links to Liverpool\'s rich literary heritage and cultural scene.'
  },
  {
    id: 'leeds', name: 'University of Leeds', city: 'Leeds', course: 'English',
    entry: 'AAB', entryScore: 14, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 84.0, type: 'City', costOfLiving: 'Low',
    description: 'One of the UK\'s largest English departments. Strengths in medieval studies, creative writing, and world literatures with extensive module choice.'
  },
  {
    id: 'sheffield', name: 'University of Sheffield', city: 'Sheffield', course: 'English',
    entry: 'ABB', entryScore: 13, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 81.0, type: 'City', costOfLiving: 'Low',
    description: 'Strong in contemporary literature and creative writing. Home to a renowned poetry centre and excellent student community.'
  },
  {
    id: 'bristol', name: 'University of Bristol', city: 'Bristol', course: 'English',
    entry: 'AAA', entryScore: 15, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 81.0, type: 'City', costOfLiving: 'High',
    description: 'Traditional literary focus with thorough period-based study from medieval to modern. Strong research culture feeds into undergraduate teaching.'
  },
  {
    id: 'durham', name: 'Durham University', city: 'Durham', course: 'English',
    entry: 'A*AA', entryScore: 16, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 87.9, type: 'Collegiate', costOfLiving: 'Medium',
    description: 'Collegiate system with strong tutorial support. Broad coverage from Old English to contemporary, with a vibrant student literary culture.'
  },
  {
    id: 'york', name: 'University of York', city: 'York', course: 'English',
    entry: 'AAA-AAB', entryScore: 14, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 85.0, type: 'Campus', costOfLiving: 'Medium',
    description: 'Strong interdisciplinary focus with particular strengths in Renaissance and 18th-century literature. Beautiful campus setting near a historic city.'
  },
  {
    id: 'warwick', name: 'University of Warwick', city: 'Coventry', course: 'English',
    entry: 'AAA', entryScore: 15, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 88.5, type: 'Campus', costOfLiving: 'Low',
    description: 'Innovative curriculum blending literature with creative writing and cultural studies. Writing programme has produced notable contemporary authors.'
  },
  {
    id: 'lancaster', name: 'Lancaster University', city: 'Lancaster', course: 'English',
    entry: 'AAB', entryScore: 14, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 94.0, type: 'Campus', costOfLiving: 'Medium',
    description: 'Consistently high student satisfaction. Strong creative writing and linguistics alongside literature. Collegiate campus system with good community feel.'
  },
  {
    id: 'sussex', name: 'University of Sussex', city: 'Brighton', course: 'English',
    entry: 'AAA-AAB', entryScore: 14, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 84.0, type: 'Campus', costOfLiving: 'High',
    description: 'Known for critical theory emphasis and interdisciplinary approach. Campus near vibrant Brighton with a strong tradition of experimental teaching.'
  },
  {
    id: 'kent', name: 'University of Kent', city: 'Canterbury', course: 'English',
    entry: 'BBB', entryScore: 12, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 90.0, type: 'Campus', costOfLiving: 'Medium',
    description: 'Strong in contemporary literature, postcolonial studies, and creative writing. Offers a unique option to study at its Paris campus.'
  },
  {
    id: 'essex', name: 'University of Essex', city: 'Colchester', course: 'English',
    entry: 'BBB', entryScore: 12, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 82.0, type: 'Campus', costOfLiving: 'Medium',
    description: 'Strong in literature and creative writing with connections to art and human rights. Compact, diverse campus community.'
  },
  {
    id: 'east-anglia', name: 'University of East Anglia', city: 'Norwich', course: 'English',
    entry: 'ABB', entryScore: 13, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 82.0, type: 'Campus', costOfLiving: 'Medium',
    description: 'World-famous creative writing MA programme creates a strong literary culture that feeds into undergraduate life. Contemporary focus with excellent teaching.'
  },
  {
    id: 'leicester', name: 'University of Leicester', city: 'Leicester', course: 'English',
    entry: 'BBB', entryScore: 12, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 93.0, type: 'City', costOfLiving: 'Low',
    description: 'Victorian literature specialism alongside flexible module choice. Good heritage focus with strong student satisfaction scores.'
  },
  {
    id: 'reading', name: 'University of Reading', city: 'Reading', course: 'English',
    entry: 'BBB', entryScore: 12, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 81.0, type: 'Campus', costOfLiving: 'High',
    description: 'Unique strengths in book history, typography, and creative writing. Access to the university\'s special collections and archives.'
  },
  {
    id: 'hull', name: 'University of Hull', city: 'Hull', course: 'English',
    entry: 'BBB-BBC', entryScore: 11, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 85.0, type: 'City', costOfLiving: 'Low',
    description: 'Philip Larkin connection gives a strong poetry heritage. Focus on modern poetry and creative writing with very affordable city living.'
  },
  {
    id: 'exeter', name: 'University of Exeter', city: 'Exeter', course: 'English',
    entry: 'AAA-AAB', entryScore: 14, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 88.0, type: 'Campus', costOfLiving: 'High',
    description: 'Growing department with strengths in creative writing and coverage from medieval to modern. Beautiful campus in a cathedral city.'
  },
  {
    id: 'surrey', name: 'University of Surrey', city: 'Guildford', course: 'English',
    entry: 'BBB', entryScore: 12, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 84.0, type: 'Campus', costOfLiving: 'High',
    description: 'English and creative writing programme. Professional placement year option.',
    warning: 'May not offer single honours English \u2014 verify on UCAS.'
  },
  {
    id: 'bath', name: 'University of Bath', city: 'Bath', course: 'English',
    entry: 'AAA', entryScore: 15, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 79.5, type: 'Campus', costOfLiving: 'High',
    description: 'Primarily a STEM and business-focused university.',
    warning: 'May not offer single honours English \u2014 verify on UCAS.'
  },
  {
    id: 'dundee', name: 'University of Dundee', city: 'Dundee', course: 'English',
    entry: 'BBB', entryScore: 12, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 94.0, type: 'City', costOfLiving: 'Low',
    description: 'Small, supportive department with creative writing focus. Scottish 4-year degree in an increasingly vibrant city. Very high satisfaction.'
  },
  {
    id: 'stirling', name: 'University of Stirling', city: 'Stirling', course: 'English',
    entry: 'BBB', entryScore: 12, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 94.0, type: 'Campus', costOfLiving: 'Low',
    description: 'Literature with creative writing on a stunning lochside campus. Strong Scottish literature focus with flexible 4-year degree structure.'
  },
  {
    id: 'swansea', name: 'Swansea University', city: 'Swansea', course: 'English',
    entry: 'ABB-BBC', entryScore: 11, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 88.0, type: 'Campus', costOfLiving: 'Low',
    description: 'Dylan Thomas connection brings a strong Welsh literary heritage. Creative writing and Welsh literature studies in a seaside campus setting.'
  },
  {
    id: 'bangor', name: 'Bangor University', city: 'Bangor', course: 'English',
    entry: 'BBB-CCC', entryScore: 9, russellGroup: false, ucasCode: '8H25',
    satisfaction: 92.0, type: 'City', costOfLiving: 'Low',
    description: 'Creative writing with Celtic literature connections in a bilingual department. Stunning Snowdonia location and very affordable student living.'
  },
  {
    id: 'keele', name: 'Keele University', city: 'Keele', course: 'English',
    entry: 'CCC', entryScore: 9, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 83.0, type: 'Campus', costOfLiving: 'Medium',
    description: 'Broad-based approach with a tradition of dual honours. Small, supportive department on a self-contained campus with strong community.'
  },
  {
    id: 'queens-belfast', name: "Queen's University Belfast", city: 'Belfast', course: 'English',
    entry: 'ABB', entryScore: 13, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 81.0, type: 'City', costOfLiving: 'Low',
    description: 'Strong Irish literature focus with the Seamus Heaney Centre. Very affordable city with a thriving cultural and literary scene.'
  },
  {
    id: 'nottingham', name: 'University of Nottingham', city: 'Nottingham', course: 'English',
    entry: 'AAB', entryScore: 14, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 85.0, type: 'Campus', costOfLiving: 'Medium',
    description: 'Strong across all periods with particular strengths in Renaissance and contemporary literature. D.H. Lawrence connection. Large department with wide module choice.'
  },
  {
    id: 'newcastle', name: 'Newcastle University', city: 'Newcastle', course: 'English',
    entry: 'AAB', entryScore: 14, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 86.0, type: 'City', costOfLiving: 'Low',
    description: 'Excellent creative writing and film alongside literature. Friendly, affordable city with a strong student culture and arts scene.'
  },
  {
    id: 'cardiff', name: 'Cardiff University', city: 'Cardiff', course: 'English',
    entry: 'ABB', entryScore: 13, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 84.0, type: 'City', costOfLiving: 'Low',
    description: 'Strong in critical and cultural theory alongside period-based study. Vibrant capital city with affordable living and a growing literary scene.'
  },
  {
    id: 'kcl', name: "King's College London", city: 'London', course: 'English',
    entry: 'AAA', entryScore: 15, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 80.0, type: 'City', costOfLiving: 'High',
    description: 'One of the UK\'s top English departments. Strengths in medieval, Renaissance, and modern literature. Central London campus with unrivalled access to libraries, theatres, and cultural life.'
  },
  {
    id: 'rhul', name: 'Royal Holloway, University of London', city: 'Egham', course: 'English',
    entry: 'ABB', entryScore: 13, russellGroup: false, ucasCode: 'Q300',
    satisfaction: 86.0, type: 'Campus', costOfLiving: 'High',
    description: 'Beautiful campus near London with strengths in Victorian literature, creative writing, and Shakespeare. Intimate department with a strong literary community.'
  },
  {
    id: 'ucl', name: 'University College London (UCL)', city: 'London', course: 'English',
    entry: 'AAA', entryScore: 15, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 82.0, type: 'City', costOfLiving: 'High',
    description: 'Prestigious department with world-leading research in all periods. Central London location with exceptional library and archive access.'
  },
  {
    id: 'qmul', name: 'Queen Mary University of London', city: 'London', course: 'English',
    entry: 'ABB', entryScore: 13, russellGroup: true, ucasCode: 'Q300',
    satisfaction: 83.0, type: 'Campus', costOfLiving: 'High',
    description: 'Strong in contemporary, postcolonial, and Renaissance literature. Self-contained campus in East London with a close-knit community feel for a London university.'
  }
];

// UCAS tariff: A*=56, A=48, B=40, C=32, D=24, E=16
const SCENARIOS = {
  best:       { label: 'Best Case \u2014 AAA',  grades: 'AAA', tariff: 144, score: 15 },
  highlikely: { label: 'High Likely \u2014 AAB', grades: 'AAB', tariff: 136, score: 14 },
  lowlikely:  { label: 'Low Likely \u2014 ABB',  grades: 'ABB', tariff: 128, score: 13 },
  safety:     { label: 'Safety \u2014 BBC',      grades: 'BBC', tariff: 112, score: 11 }
};

const SCORECARD_CRITERIA = [
  { id: 'course', label: 'Course content & modules' },
  { id: 'teaching', label: 'Teaching quality / satisfaction' },
  { id: 'city', label: 'City & social life' },
  { id: 'accommodation', label: 'Accommodation quality' },
  { id: 'travel', label: 'Travel distance from home' },
  { id: 'employment', label: 'Graduate employment' },
  { id: 'vibe', label: 'Overall gut feeling / vibe' }
];

const UCAS_DATES = [
  { date: '2026-05-13', title: 'UCAS search tool opens', desc: 'Start browsing courses on the UCAS website.', fixed: true },
  { date: '2026-06-01', title: 'Open days season begins', desc: 'Most universities hold open days June\u2013October.', fixed: true },
  { date: '2026-09-01', title: 'UCAS applications open', desc: 'You can start submitting your application.', fixed: true },
  { date: '2026-10-15', title: 'Oxbridge & medicine deadline', desc: 'Deadline for Oxford, Cambridge, medicine, dentistry, and veterinary courses.', fixed: true },
  { date: '2027-01-29', title: 'UCAS equal consideration deadline', desc: 'Apply by this date for equal consideration from all universities.', fixed: true },
  { date: '2027-02-23', title: 'UCAS Extra opens', desc: 'If you have no offers, you can add more choices one at a time.', fixed: true },
  { date: '2027-05-08', title: 'Deadline to reply to offers', desc: 'Accept your firm and insurance choices by this date.', fixed: true },
  { date: '2027-07-04', title: 'Clearing opens', desc: 'Clearing opens for courses with available places.', fixed: true },
  { date: '2027-08-14', title: 'A-level results day', desc: 'Results published. Confirm your place or enter Clearing.', fixed: true }
];

// ===== GRADE PARSER =====
function parseGradeScore(gradeStr) {
  if (!gradeStr) return 0;
  // Handle ranges like "AAB-ABB" — use lower bound
  const parts = gradeStr.split('-');
  const grades = parts[parts.length - 1].trim().toUpperCase();
  const vals = { 'A': 5, 'B': 4, 'C': 3, 'D': 2, 'E': 1 };
  let score = 0;
  let i = 0;
  while (i < grades.length) {
    if (grades[i] === 'A' && grades[i + 1] === '*') {
      score += 6;
      i += 2;
    } else {
      score += vals[grades[i]] || 0;
      i++;
    }
  }
  return score;
}

// ===== STATE MANAGEMENT =====
const STORAGE_KEY = 'uniChooser';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch { return {}; }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();
if (!state.uniData) state.uniData = {};
if (!state.milestones) state.milestones = [];
if (!state.customEntries) state.customEntries = [];
if (!state.calMonth) state.calMonth = new Date().getMonth();
if (!state.calYear) state.calYear = new Date().getFullYear();

function getUniState(id) {
  if (!state.uniData[id]) {
    state.uniData[id] = { status: null, notes: '', openDay: { date: '', status: 'none', notes: '' }, scores: {} };
  }
  return state.uniData[id];
}

// Combine built-in data with user-added custom entries
function getAllEntries() {
  return [...BUILT_IN_UNIVERSITIES, ...state.customEntries];
}

// Get unique course names for filter
function getAllCourses() {
  const courses = new Set(getAllEntries().map(u => u.course));
  return [...courses].sort();
}

// Build UCAS search URL
function ucasSearchURL(uni) {
  const q = encodeURIComponent(uni.course + ' ' + uni.name);
  return 'https://digital.ucas.com/coursedisplay/results/courses?searchTerm=' + q;
}

// ===== NAVIGATION =====
document.querySelectorAll('[data-section]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(link.dataset.section);
  });
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});

function navigateTo(section) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(section).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navLink = document.querySelector(`.nav-links [data-section="${section}"]`);
  if (navLink) navLink.classList.add('active');
  document.getElementById('nav-links').classList.remove('open');
  window.scrollTo(0, 0);

  if (section === 'dashboard') renderDashboard();
  if (section === 'explorer') renderExplorer();
  if (section === 'grades') renderGrades();
  if (section === 'opendays') renderOpenDays();
  if (section === 'scorecard') renderScorecard();
  if (section === 'timeline') renderTimeline();
}

// ===== GRADE HELPERS =====
function getGradeCategory(uniScore, studentScore) {
  if (studentScore > uniScore) return 'safety';
  if (studentScore === uniScore) return 'match';
  return 'reach';
}

function getCostBadgeClass(cost) {
  return cost === 'Low' ? 'badge-cost-low' : cost === 'Medium' ? 'badge-cost-medium' : 'badge-cost-high';
}

// ===== RENDER: UNI CARD =====
function renderUniCard(uni, options = {}) {
  const us = getUniState(uni.id);
  const gradeClass = options.gradeCategory ? `grade-${options.gradeCategory}` : '';
  const isCustom = !BUILT_IN_UNIVERSITIES.find(u => u.id === uni.id);

  let warningHTML = '';
  if (uni.warning) {
    warningHTML = `<div style="margin-top:8px"><span class="badge badge-warning">${uni.warning}</span></div>`;
  }

  let gradeBadge = '';
  if (options.gradeCategory) {
    const labels = { reach: 'Reach', match: 'Match', safety: 'Safety' };
    gradeBadge = `<span class="badge badge-${options.gradeCategory}">${labels[options.gradeCategory]}</span>`;
  }

  const courseBadge = uni.course !== 'English'
    ? `<span class="badge badge-course">${uni.course}</span>`
    : '';

  const deleteBtn = isCustom
    ? `<button class="status-btn" style="margin-left:auto;color:var(--reach)" onclick="event.stopPropagation(); deleteCustomEntry('${uni.id}')">Delete</button>`
    : '';

  return `
    <div class="uni-card ${gradeClass}" data-uni-id="${uni.id}">
      <div class="uni-card-header">
        <div>
          <h3>${uni.name}</h3>
          <span class="city">${uni.city}${uni.course !== 'English' ? ' \u2022 ' + uni.course : ''}</span>
        </div>
      </div>
      <div class="uni-badges">
        <span class="badge badge-entry">${uni.entry}</span>
        ${courseBadge}
        ${uni.russellGroup ? '<span class="badge badge-russell">Russell Group</span>' : ''}
        ${uni.satisfaction ? `<span class="badge badge-satisfaction">${uni.satisfaction}% satisfied</span>` : ''}
        <span class="badge badge-type">${uni.type}</span>
        <span class="badge ${getCostBadgeClass(uni.costOfLiving)}">${uni.costOfLiving} cost</span>
        ${gradeBadge}
      </div>
      <p class="description">${uni.description || ''}</p>
      ${warningHTML}
      <div class="card-footer">
        <span class="ucas-code">UCAS: ${uni.ucasCode || '\u2014'}</span>
        <a class="ucas-link" href="${ucasSearchURL(uni)}" target="_blank" rel="noopener">View on UCAS &rarr;</a>
      </div>
      <div class="uni-card-actions">
        <button class="status-btn ${us.status === 'interested' ? 'active-interested' : ''}"
          onclick="event.stopPropagation(); setStatus('${uni.id}','interested')">Interested</button>
        <button class="status-btn ${us.status === 'shortlisted' ? 'active-shortlisted' : ''}"
          onclick="event.stopPropagation(); setStatus('${uni.id}','shortlisted')">Shortlist</button>
        <button class="status-btn ${us.status === 'rejected' ? 'active-rejected' : ''}"
          onclick="event.stopPropagation(); setStatus('${uni.id}','rejected')">Reject</button>
        ${deleteBtn}
      </div>
    </div>
  `;
}

function setStatus(id, status) {
  const us = getUniState(id);
  us.status = us.status === status ? null : status;
  saveState();
  const currentPage = document.querySelector('.page.active').id;
  if (currentPage === 'explorer') renderExplorer();
  if (currentPage === 'grades') renderGrades();
  if (currentPage === 'dashboard') renderDashboard();
}

// ===== CUSTOM ENTRIES =====
function showAddCourseForm() {
  showModal(`
    <h2>Add a Course</h2>
    <p style="color:var(--text-light);margin-bottom:16px;font-size:0.9rem">Add any university + course combination \u2014 English with Creative Writing, Anthropology, Childcare, anything you like.</p>
    <div class="form-group">
      <label>University name *</label>
      <input type="text" id="ce-uni" placeholder="e.g. Norland College">
    </div>
    <div class="form-group">
      <label>Course name *</label>
      <input type="text" id="ce-course" placeholder="e.g. Early Years Development">
    </div>
    <div class="form-group">
      <label>City / location *</label>
      <input type="text" id="ce-city" placeholder="e.g. Bath">
    </div>
    <div class="form-group">
      <label>Entry requirements (A-levels) *</label>
      <input type="text" id="ce-entry" placeholder="e.g. ABB or BBB-BCC">
    </div>
    <div class="form-group">
      <label>UCAS code</label>
      <input type="text" id="ce-ucas" placeholder="e.g. L600">
    </div>
    <div class="form-row">
      <div class="form-group" style="flex:1">
        <label>Russell Group</label>
        <select id="ce-russell">
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </div>
      <div class="form-group" style="flex:1">
        <label>Campus / City</label>
        <select id="ce-type">
          <option value="Campus">Campus</option>
          <option value="City">City</option>
          <option value="Collegiate">Collegiate</option>
        </select>
      </div>
      <div class="form-group" style="flex:1">
        <label>Cost of living</label>
        <select id="ce-cost">
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
          <option value="High">High</option>
        </select>
      </div>
    </div>
    <div class="form-group">
      <label>Student satisfaction (%)</label>
      <input type="number" id="ce-satisfaction" placeholder="e.g. 85" min="0" max="100">
    </div>
    <div class="form-group">
      <label>Description / notes</label>
      <textarea id="ce-desc" placeholder="What makes this course interesting?"></textarea>
    </div>
    <div class="form-actions">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveCustomEntry()">Add Course</button>
    </div>
  `);
}

function saveCustomEntry() {
  const name = document.getElementById('ce-uni').value.trim();
  const course = document.getElementById('ce-course').value.trim();
  const city = document.getElementById('ce-city').value.trim();
  const entry = document.getElementById('ce-entry').value.trim().toUpperCase();

  if (!name || !course || !city || !entry) {
    alert('Please fill in the fields marked with *');
    return;
  }

  const id = (name + '-' + course).toLowerCase().replace(/[^a-z0-9]+/g, '-');

  // Check for duplicates
  if (getAllEntries().find(u => u.id === id)) {
    alert('This university + course combination already exists.');
    return;
  }

  const newEntry = {
    id: id,
    name: name,
    course: course,
    city: city,
    entry: entry,
    entryScore: parseGradeScore(entry),
    ucasCode: document.getElementById('ce-ucas').value.trim() || '',
    russellGroup: document.getElementById('ce-russell').value === 'yes',
    type: document.getElementById('ce-type').value,
    costOfLiving: document.getElementById('ce-cost').value,
    satisfaction: parseFloat(document.getElementById('ce-satisfaction').value) || null,
    description: document.getElementById('ce-desc').value.trim()
  };

  state.customEntries.push(newEntry);
  saveState();
  closeModal();
  renderExplorer();
  updateCourseFilter();
}

function deleteCustomEntry(id) {
  if (!confirm('Remove this course from your list?')) return;
  state.customEntries = state.customEntries.filter(e => e.id !== id);
  delete state.uniData[id];
  saveState();
  const currentPage = document.querySelector('.page.active').id;
  if (currentPage === 'explorer') renderExplorer();
  if (currentPage === 'grades') renderGrades();
  if (currentPage === 'dashboard') renderDashboard();
  updateCourseFilter();
}

function updateCourseFilter() {
  const select = document.getElementById('filter-course');
  const current = select.value;
  const courses = getAllCourses();
  select.innerHTML = '<option value="all">All courses</option>' +
    courses.map(c => `<option value="${c}" ${c === current ? 'selected' : ''}>${c}</option>`).join('');
}

// ===== RENDER: EXPLORER =====
function renderExplorer() {
  const search = document.getElementById('filter-search').value.toLowerCase();
  const russell = document.getElementById('filter-russell').value;
  const type = document.getElementById('filter-type').value;
  const cost = document.getElementById('filter-cost').value;
  const sort = document.getElementById('filter-sort').value;
  const statusFilter = document.getElementById('filter-status').value;
  const courseFilter = document.getElementById('filter-course').value;

  let unis = getAllEntries().filter(u => {
    if (search && !u.name.toLowerCase().includes(search) && !u.city.toLowerCase().includes(search) && !u.course.toLowerCase().includes(search)) return false;
    if (russell !== 'all' && ((russell === 'yes') !== u.russellGroup)) return false;
    if (type !== 'all' && u.type !== type) return false;
    if (cost !== 'all' && u.costOfLiving !== cost) return false;
    if (courseFilter !== 'all' && u.course !== courseFilter) return false;
    if (statusFilter !== 'all') {
      const us = getUniState(u.id);
      if (statusFilter === 'none' && us.status) return false;
      if (statusFilter !== 'none' && us.status !== statusFilter) return false;
    }
    return true;
  });

  const costOrder = { Low: 1, Medium: 2, High: 3 };
  unis.sort((a, b) => {
    switch (sort) {
      case 'name': return a.name.localeCompare(b.name);
      case 'entry-asc': return a.entryScore - b.entryScore;
      case 'entry-desc': return b.entryScore - a.entryScore;
      case 'satisfaction': return (b.satisfaction || 0) - (a.satisfaction || 0);
      case 'cost': return costOrder[a.costOfLiving] - costOrder[b.costOfLiving];
      default: return 0;
    }
  });

  document.getElementById('results-count').textContent = `${unis.length} course${unis.length === 1 ? '' : 's'} found`;
  document.getElementById('explorer-list').innerHTML = unis.map(u => renderUniCard(u)).join('');
}

// Explorer filter listeners
['filter-search', 'filter-russell', 'filter-type', 'filter-cost', 'filter-sort', 'filter-status', 'filter-course'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener(id === 'filter-search' ? 'input' : 'change', renderExplorer);
});

// ===== RENDER: GRADE MATCHER =====
let currentScenario = 'best';

document.querySelectorAll('.grade-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.grade-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentScenario = tab.dataset.scenario;
    renderGrades();
  });
});

function renderGrades() {
  const scenario = SCENARIOS[currentScenario];
  const groups = { safety: [], match: [], reach: [] };

  getAllEntries().forEach(u => {
    const cat = getGradeCategory(u.entryScore, scenario.score);
    groups[cat].push(u);
  });

  // Sort each group by entry score
  groups.safety.sort((a, b) => b.entryScore - a.entryScore);
  groups.match.sort((a, b) => a.name.localeCompare(b.name));
  groups.reach.sort((a, b) => a.entryScore - b.entryScore);

  let html = '';

  if (groups.safety.length > 0) {
    html += `<div class="grade-section">
      <div class="grade-section-header safety-header">
        <span class="grade-section-dot safety"></span>
        <h2>Safety \u2014 your grades exceed requirements</h2>
        <span class="grade-section-count">${groups.safety.length}</span>
      </div>
      <div class="uni-grid">
        ${groups.safety.map(u => renderUniCard(u, { gradeCategory: 'safety' })).join('')}
      </div>
    </div>`;
  }

  if (groups.match.length > 0) {
    html += `<div class="grade-section">
      <div class="grade-section-header match-header">
        <span class="grade-section-dot match"></span>
        <h2>Match \u2014 your grades meet requirements</h2>
        <span class="grade-section-count">${groups.match.length}</span>
      </div>
      <div class="uni-grid">
        ${groups.match.map(u => renderUniCard(u, { gradeCategory: 'match' })).join('')}
      </div>
    </div>`;
  }

  if (groups.reach.length > 0) {
    html += `<div class="grade-section">
      <div class="grade-section-header reach-header">
        <span class="grade-section-dot reach"></span>
        <h2>Reach \u2014 requirements above your grades</h2>
        <span class="grade-section-count">${groups.reach.length}</span>
      </div>
      <div class="uni-grid">
        ${groups.reach.map(u => renderUniCard(u, { gradeCategory: 'reach' })).join('')}
      </div>
    </div>`;
  }

  document.getElementById('grade-list').innerHTML = html;
}

// ===== RENDER: OPEN DAYS =====
document.querySelectorAll('.view-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.openday-view').forEach(v => v.classList.remove('active'));
    document.getElementById(`openday-${tab.dataset.view}-view`).classList.add('active');
    if (tab.dataset.view === 'calendar') renderCalendar();
  });
});

function renderOpenDays() {
  const list = document.getElementById('openday-list');
  const entries = getAllEntries();
  const items = entries.map(uni => {
    const us = getUniState(uni.id);
    const od = us.openDay;
    return `
      <div class="openday-item">
        <div class="uni-info">
          <h4>${uni.name}</h4>
          <span class="city">${uni.city}${uni.course !== 'English' ? ' \u2022 ' + uni.course : ''}</span>
        </div>
        <div class="date-info">
          ${od.date ? `<strong>${formatDate(od.date)}</strong>` : '<span style="color:var(--text-lighter)">No date set</span>'}
        </div>
        <div class="openday-actions">
          <button class="od-status-btn ${od.status === 'want' ? 'active-want' : ''}"
            onclick="setOpenDayStatus('${uni.id}','want')">Want to visit</button>
          <button class="od-status-btn ${od.status === 'booked' ? 'active-booked' : ''}"
            onclick="setOpenDayStatus('${uni.id}','booked')">Booked</button>
          <button class="od-status-btn ${od.status === 'visited' ? 'active-visited' : ''}"
            onclick="setOpenDayStatus('${uni.id}','visited')">Visited</button>
          <button class="btn btn-secondary" style="padding:5px 10px;font-size:0.78rem"
            onclick="editOpenDay('${uni.id}')">Edit</button>
        </div>
      </div>
    `;
  });
  list.innerHTML = items.join('');
  renderCalendar();
}

function setOpenDayStatus(id, status) {
  const us = getUniState(id);
  us.openDay.status = us.openDay.status === status ? 'none' : status;
  saveState();
  renderOpenDays();
}

function editOpenDay(id) {
  const uni = getAllEntries().find(u => u.id === id);
  const us = getUniState(id);
  const od = us.openDay;

  showModal(`
    <h2>Open Day \u2014 ${uni.name}</h2>
    <div class="form-group">
      <label>Date</label>
      <input type="date" id="od-date" value="${od.date || ''}">
    </div>
    <div class="form-group">
      <label>Notes</label>
      <textarea id="od-notes" placeholder="Notes from your visit...">${od.notes || ''}</textarea>
    </div>
    <div class="form-actions">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveOpenDay('${id}')">Save</button>
    </div>
  `);
}

function saveOpenDay(id) {
  const us = getUniState(id);
  us.openDay.date = document.getElementById('od-date').value;
  us.openDay.notes = document.getElementById('od-notes').value;
  saveState();
  closeModal();
  renderOpenDays();
}

// Calendar
function renderCalendar() {
  const year = state.calYear;
  const month = state.calMonth;
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  document.getElementById('cal-month-label').textContent = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  let startDay = firstDay.getDay() || 7;
  const daysInMonth = lastDay.getDate();

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;

  const openDays = {};
  getAllEntries().forEach(uni => {
    const od = getUniState(uni.id).openDay;
    if (od.date) {
      const d = new Date(od.date);
      if (d.getMonth() === month && d.getFullYear() === year) {
        const day = d.getDate();
        if (!openDays[day]) openDays[day] = [];
        openDays[day].push({ uni, status: od.status });
      }
    }
  });

  const headers = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
    .map(d => `<div class="cal-header">${d}</div>`).join('');

  let days = '';
  for (let i = 1; i < startDay; i++) {
    days += '<div class="cal-day other-month"></div>';
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const isToday = dateStr === todayStr;
    let events = '';
    if (openDays[d]) {
      events = openDays[d].map(e =>
        `<div class="cal-event ${e.status}">${e.uni.name.replace('University of ','').replace('University','').trim()}</div>`
      ).join('');
    }
    days += `<div class="cal-day ${isToday ? 'today' : ''}"><div class="day-number">${d}</div>${events}</div>`;
  }

  document.getElementById('cal-grid').innerHTML = headers + days;
}

document.getElementById('cal-prev').addEventListener('click', () => {
  state.calMonth--;
  if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
  saveState();
  renderCalendar();
});

document.getElementById('cal-next').addEventListener('click', () => {
  state.calMonth++;
  if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
  saveState();
  renderCalendar();
});

// ===== RENDER: SCORECARD =====
function renderScorecard() {
  const shortlisted = getAllEntries().filter(u => getUniState(u.id).status === 'shortlisted');

  if (shortlisted.length === 0) {
    document.getElementById('scorecard-empty').classList.remove('hidden');
    document.getElementById('scorecard-table-wrap').classList.add('hidden');
    return;
  }

  document.getElementById('scorecard-empty').classList.add('hidden');
  document.getElementById('scorecard-table-wrap').classList.remove('hidden');

  const shortName = u => {
    let s = u.name.replace('University of ', '').replace('University', '').trim();
    if (u.course !== 'English') s += ` (${u.course})`;
    return s;
  };

  let headerRow = '<tr><th>Criteria</th>' + shortlisted.map(u =>
    `<th>${shortName(u)}</th>`
  ).join('') + '</tr>';

  let rows = SCORECARD_CRITERIA.map(c => {
    let cells = shortlisted.map(u => {
      const score = getUniState(u.id).scores[c.id] || 0;
      return `<td>${renderStars(u.id, c.id, score)}</td>`;
    }).join('');
    return `<tr><td>${c.label}</td>${cells}</tr>`;
  }).join('');

  let totalCells = shortlisted.map(u => {
    const us = getUniState(u.id);
    const total = SCORECARD_CRITERIA.reduce((sum, c) => sum + (us.scores[c.id] || 0), 0);
    const max = SCORECARD_CRITERIA.length * 5;
    return `<td>${total} / ${max}</td>`;
  }).join('');

  const totalRow = `<tr class="total-row"><td>Total</td>${totalCells}</tr>`;

  document.getElementById('scorecard-table').innerHTML =
    `<table>${headerRow}${rows}${totalRow}</table>`;
}

function renderStars(uniId, criteriaId, current) {
  let html = '<div class="star-rating">';
  for (let i = 1; i <= 5; i++) {
    html += `<button class="star ${i <= current ? 'filled' : ''}"
      onclick="event.stopPropagation(); setScore('${uniId}','${criteriaId}',${i})">&#9733;</button>`;
  }
  html += '</div>';
  return html;
}

function setScore(uniId, criteriaId, score) {
  const us = getUniState(uniId);
  us.scores[criteriaId] = us.scores[criteriaId] === score ? 0 : score;
  saveState();
  renderScorecard();
}

// ===== RENDER: TIMELINE =====
function renderTimeline() {
  const allEvents = [
    ...UCAS_DATES.map(d => ({ ...d, custom: false })),
    ...state.milestones.map(m => ({ ...m, custom: true }))
  ].sort((a, b) => a.date.localeCompare(b.date));

  const today = new Date().toISOString().split('T')[0];

  document.getElementById('timeline-list').innerHTML = allEvents.map((ev) => {
    const isPast = ev.date < today;
    const classes = [isPast ? 'past' : 'future'];
    if (ev.custom) classes.push('custom');

    let actions = '';
    if (ev.custom) {
      const idx = state.milestones.findIndex(m => m.date === ev.date && m.title === ev.title);
      actions = `<div class="tl-actions">
        <button onclick="editMilestone(${idx})">Edit</button>
        <button onclick="deleteMilestone(${idx})">Delete</button>
      </div>`;
    }

    return `
      <div class="timeline-item ${classes.join(' ')}">
        <span class="tl-date">${formatDate(ev.date)}</span>
        <div class="tl-title">${ev.title}</div>
        <div class="tl-desc">${ev.desc || ''}</div>
        ${actions}
      </div>
    `;
  }).join('');
}

document.getElementById('add-milestone-btn').addEventListener('click', () => {
  showModal(`
    <h2>Add Milestone</h2>
    <div class="form-group">
      <label>Date</label>
      <input type="date" id="ms-date">
    </div>
    <div class="form-group">
      <label>Title</label>
      <input type="text" id="ms-title" placeholder="e.g. Visit Durham">
    </div>
    <div class="form-group">
      <label>Description (optional)</label>
      <textarea id="ms-desc" placeholder="Any details..."></textarea>
    </div>
    <div class="form-actions">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveMilestone()">Add</button>
    </div>
  `);
});

function saveMilestone(index) {
  const date = document.getElementById('ms-date').value;
  const title = document.getElementById('ms-title').value;
  const desc = document.getElementById('ms-desc').value;
  if (!date || !title) return;

  if (index !== undefined) {
    state.milestones[index] = { date, title, desc };
  } else {
    state.milestones.push({ date, title, desc });
  }
  saveState();
  closeModal();
  renderTimeline();
}

function editMilestone(index) {
  const m = state.milestones[index];
  if (!m) return;
  showModal(`
    <h2>Edit Milestone</h2>
    <div class="form-group">
      <label>Date</label>
      <input type="date" id="ms-date" value="${m.date}">
    </div>
    <div class="form-group">
      <label>Title</label>
      <input type="text" id="ms-title" value="${m.title}">
    </div>
    <div class="form-group">
      <label>Description</label>
      <textarea id="ms-desc">${m.desc || ''}</textarea>
    </div>
    <div class="form-actions">
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveMilestone(${index})">Save</button>
    </div>
  `);
}

function deleteMilestone(index) {
  state.milestones.splice(index, 1);
  saveState();
  renderTimeline();
}

// ===== RENDER: DASHBOARD =====
function renderDashboard() {
  const entries = getAllEntries();
  const shortlisted = entries.filter(u => getUniState(u.id).status === 'shortlisted');
  const interested = entries.filter(u => getUniState(u.id).status === 'interested');
  const openDayCount = entries.filter(u => {
    const od = getUniState(u.id).openDay;
    return od.status === 'booked' || od.status === 'want';
  }).length;
  const bestMatches = entries.filter(u => u.entryScore <= SCENARIOS.best.score).length;

  document.getElementById('dash-shortlist-count').textContent = shortlisted.length;
  document.getElementById('dash-interested-count').textContent = interested.length;
  document.getElementById('dash-opendays-count').textContent = openDayCount;
  document.getElementById('dash-match-count').textContent = bestMatches;

  const slList = document.getElementById('dash-shortlist-list');
  if (shortlisted.length === 0) {
    slList.innerHTML = '<p class="empty-state">No universities shortlisted yet. Head to the <a href="#" data-section="explorer">Explorer</a> to start browsing.</p>';
  } else {
    slList.innerHTML = shortlisted.map(u => `
      <div class="dash-uni-item">
        <div>
          <span class="uni-name">${u.name}</span>
          <span class="uni-meta"> \u2014 ${u.city} \u00b7 ${u.course} \u00b7 ${u.entry}</span>
        </div>
        <span class="badge badge-${getGradeCategory(u.entryScore, SCENARIOS.best.score)}">${getGradeCategory(u.entryScore, SCENARIOS.best.score)}</span>
      </div>
    `).join('');
  }

  const nextSteps = document.getElementById('dash-next-steps');
  const today = new Date().toISOString().split('T')[0];
  const upcoming = [
    ...UCAS_DATES.filter(d => d.date >= today),
    ...state.milestones.filter(m => m.date >= today)
  ].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);

  if (upcoming.length === 0) {
    nextSteps.innerHTML = '<p class="empty-state">Add milestones in the <a href="#" data-section="timeline">Timeline</a> section.</p>';
  } else {
    nextSteps.innerHTML = upcoming.map(ev => `
      <div class="dash-uni-item">
        <div>
          <span class="uni-name">${ev.title}</span>
          <span class="uni-meta"> \u2014 ${formatDate(ev.date)}</span>
        </div>
      </div>
    `).join('');
  }

  // Re-attach section links
  document.querySelectorAll('#dash-shortlist-list [data-section], #dash-next-steps [data-section]').forEach(link => {
    link.addEventListener('click', e => { e.preventDefault(); navigateTo(link.dataset.section); });
  });
}

// ===== MODAL =====
function showModal(html) {
  document.getElementById('modal-content').innerHTML = html;
  document.getElementById('modal-overlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
});

// ===== HELPERS =====
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ===== INIT =====
updateCourseFilter();
renderDashboard();
