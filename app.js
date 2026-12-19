/**
 * KINGSBRIDGE COLLEGE, PORT HARCOURT
 * Interactive School Management & Learning Platform Prototype
 * Storage Key: kingsbridge_ph_proto_v1
 */
const STORAGE_KEY = 'kingsbridge_ph_proto_v1';
const FEEDBACK_KEY = 'kingsbridge_ph_feedback_v1';

// Utility: Format Nigerian Naira
const formatNGN = (amount) => '₦' + Number(amount || 0).toLocaleString('en-NG');

// Default Seed Data Factory
function createSeedData() {
    return {
        school: {
            name: 'Kingsbridge College',
            location: 'GRA Phase 2, Port Harcourt, Rivers State',
            session: '2026/2027',
            currentTerm: 'First Term',
            termFee: 450000, // ₦450,000 per term example
            motto: 'Excellence, Character & Innovation',
            grading: [
                { grade: 'A', min: 70, max: 100, remark: 'Excellent' },
                { grade: 'B', min: 60, max: 69, remark: 'Very Good' },
                { grade: 'C', min: 50, max: 59, remark: 'Credit' },
                { grade: 'D', min: 45, max: 49, remark: 'Pass' },
                { grade: 'E', min: 40, max: 44, remark: 'Fair' },
                { grade: 'F', min: 0, max: 39, remark: 'Needs Improvement' }
            ],
            useRanking: true
        },
        currentRole: 'login', // login | proprietor | admin | teacher | student | parent
        currentView: 'overview',
        selectedParentChildId: 'STU-001',
        resultsPublished: {
            'First Term': true,
            'Second Term': false,
            'Third Term': false
        },
        classes: [
            { id: 'JSS1A', name: 'JSS1A', level: 'JSS1', arm: 'A', teacherId: 'STF-004', capacity: 28 },
            { id: 'JSS1B', name: 'JSS1B', level: 'JSS1', arm: 'B', teacherId: 'STF-005', capacity: 28 },
            { id: 'JSS2A', name: 'JSS2A', level: 'JSS2', arm: 'A', teacherId: 'STF-003', capacity: 30 },
            { id: 'JSS3A', name: 'JSS3A', level: 'JSS3', arm: 'A', teacherId: 'STF-006', capacity: 26 },
            { id: 'SS1A', name: 'SS1A', level: 'SS1', arm: 'A', teacherId: 'STF-002', capacity: 28 },
            { id: 'SS2A', name: 'SS2A', level: 'SS2', arm: 'A', teacherId: 'STF-001', capacity: 26 },
            { id: 'SS3A', name: 'SS3A', level: 'SS3', arm: 'A', teacherId: 'STF-007', capacity: 24 }
        ],
        subjects: [
            'Mathematics', 'English Language', 'Biology', 'Chemistry', 'Physics',
            'Economics', 'Government', 'Literature in English', 'Geography', 'Computer Studies', 'Further Mathematics'
        ],
        staff: [
            { id: 'STF-001', name: 'Mr. Chinedu Okafor', role: 'Senior Mathematics Teacher', email: 'teacher@demo.com', phone: '0803 555 0142', subjects: ['Mathematics', 'Further Mathematics'], classes: ['SS2A', 'SS3A'], status: 'Active', joined: '2021-09-01' },
            { id: 'STF-002', name: 'Mrs. Amina Bello', role: 'English & Literature Lead', email: 'a.bello@kingsbridge.edu.ng', phone: '0809 441 2289', subjects: ['English Language', 'Literature in English'], classes: ['SS1A', 'SS2A'], status: 'Active', joined: '2020-01-15' },
            { id: 'STF-003', name: 'Dr. Tamuno Briggs', role: 'Head of Sciences', email: 't.briggs@kingsbridge.edu.ng', phone: '0802 334 9011', subjects: ['Physics', 'Chemistry'], classes: ['SS1A', 'SS2A', 'JSS2A'], status: 'Active', joined: '2019-09-01' },
            { id: 'STF-004', name: 'Miss Ngozi Eze', role: 'Biology & Health Science', email: 'n.eze@kingsbridge.edu.ng', phone: '0814 782 1190', subjects: ['Biology'], classes: ['JSS1A', 'SS1A', 'SS2A'], status: 'Active', joined: '2022-04-10' },
            { id: 'STF-005', name: 'Mr. Olusegun Adeyemi', role: 'Computer Studies & ICT', email: 'o.adeyemi@kingsbridge.edu.ng', phone: '0805 667 3412', subjects: ['Computer Studies'], classes: ['JSS1B', 'JSS2A', 'SS1A'], status: 'Active', joined: '2023-09-01' },
            { id: 'STF-006', name: 'Mrs. Patience Wike-George', role: 'Social Sciences', email: 'p.george@kingsbridge.edu.ng', phone: '0803 998 4501', subjects: ['Economics', 'Government', 'Geography'], classes: ['JSS3A', 'SS2A', 'SS3A'], status: 'Active', joined: '2021-01-11' },
            { id: 'STF-007', name: 'Mr. Ibrahim Musa', role: 'Vice Principal (Academics)', email: 'admin@demo.com', phone: '0803 112 7788', subjects: ['Further Mathematics'], classes: ['SS3A'], status: 'Active', joined: '2018-09-01' }
        ],
        students: [
            { id: 'STU-001', admNo: 'KBC/2023/001', name: 'Zainab Danjuma', classId: 'SS2A', gender: 'Female', dob: '2010-05-14', guardian: 'Alhaji Musa Danjuma', guardianPhone: '0803 210 4455', guardianEmail: 'parent@demo.com', address: 'Plot 14, Aba Road, Port Harcourt', status: 'Active', feeExpected: 450000, feePaid: 450000, attendanceRate: 96 },
            { id: 'STU-002', admNo: 'KBC/2023/002', name: 'David Amadi', classId: 'SS2A', gender: 'Male', dob: '2010-08-22', guardian: 'Chief Emmanuel Amadi', guardianPhone: '0802 987 6543', guardianEmail: 'e.amadi@example.com', address: '22 Odili Road, Trans-Amadi, PH', status: 'Active', feeExpected: 450000, feePaid: 300000, attendanceRate: 91 },
            { id: 'STU-003', admNo: 'KBC/2023/003', name: 'Chidinma Nwosu', classId: 'SS2A', gender: 'Female', dob: '2010-11-03', guardian: 'Mrs. Grace Nwosu', guardianPhone: '0809 332 1188', guardianEmail: 'g.nwosu@example.com', address: '8 Woji Estate, Port Harcourt', status: 'Active', feeExpected: 450000, feePaid: 450000, attendanceRate: 98 },
            { id: 'STU-004', admNo: 'KBC/2023/004', name: 'Timi Dakolo-Jr', classId: 'SS2A', gender: 'Male', dob: '2010-02-19', guardian: 'Engr. Sotonye Dakolo', guardianPhone: '0818 554 2201', guardianEmail: 's.dakolo@example.com', address: '5 Forces Avenue, Old GRA, PH', status: 'Active', feeExpected: 450000, feePaid: 150000, attendanceRate: 84 },
            { id: 'STU-005', admNo: 'KBC/2024/015', name: 'Ibrahim Danjuma', classId: 'JSS2A', gender: 'Male', dob: '2013-03-09', guardian: 'Alhaji Musa Danjuma', guardianPhone: '0803 210 4455', guardianEmail: 'parent@demo.com', address: 'Plot 14, Aba Road, Port Harcourt', status: 'Active', feeExpected: 420000, feePaid: 250000, attendanceRate: 94 },
            { id: 'STU-006', admNo: 'KBC/2024/018', name: 'Precious Okocha', classId: 'SS1A', gender: 'Female', dob: '2011-07-28', guardian: 'Dr. Peter Okocha', guardianPhone: '0803 776 9023', guardianEmail: 'p.okocha@example.com', address: '19 Rumuogba Housing Estate, PH', status: 'Active', feeExpected: 450000, feePaid: 450000, attendanceRate: 95 },
            { id: 'STU-007', admNo: 'KBC/2025/004', name: 'Samuel Etuk', classId: 'JSS1A', gender: 'Male', dob: '2014-01-12', guardian: 'Mr. Ubong Etuk', guardianPhone: '0805 443 8810', guardianEmail: 'u.etuk@example.com', address: '3 Stadium Road, Port Harcourt', status: 'Active', feeExpected: 400000, feePaid: 400000, attendanceRate: 92 },
            { id: 'STU-008', admNo: 'KBC/2025/009', name: 'Favour Kalio', classId: 'JSS1B', gender: 'Female', dob: '2014-09-30', guardian: 'Mrs. Belema Kalio', guardianPhone: '0802 119 3344', guardianEmail: 'b.kalio@example.com', address: '11 Ada George Road, PH', status: 'Active', feeExpected: 400000, feePaid: 200000, attendanceRate: 89 },
            { id: 'STU-009', admNo: 'KBC/2022/041', name: 'Kolawole Balogun', classId: 'SS3A', gender: 'Male', dob: '2009-04-17', guardian: 'Mr. Femi Balogun', guardianPhone: '0803 881 2299', guardianEmail: 'f.balogun@example.com', address: '7 Shell Residential Area, PH', status: 'Active', feeExpected: 480000, feePaid: 480000, attendanceRate: 97 },
            { id: 'STU-010', admNo: 'KBC/2023/029', name: 'Amaka Obi', classId: 'JSS3A', gender: 'Female', dob: '2012-10-05', guardian: 'Barr. Chuka Obi', guardianPhone: '0809 662 4400', guardianEmail: 'c.obi@example.com', address: '31 Tombia Street, GRA, PH', status: 'Active', feeExpected: 420000, feePaid: 420000, attendanceRate: 93 }
        ],
        // Scores: keyed by `${term}|${classId}|${subject}|${studentId}`
        scores: {
            'First Term|SS2A|Mathematics|STU-001': { ca: 34, exam: 52, comment: 'Outstanding analytical skills.' },
            'First Term|SS2A|Mathematics|STU-002': { ca: 24, exam: 39, comment: 'Good effort; revise factorisation.' },
            'First Term|SS2A|Mathematics|STU-003': { ca: 30, exam: 48, comment: 'Consistent and diligent.' },
            'First Term|SS2A|Mathematics|STU-004': { ca: 18, exam: 26, comment: 'Needs extra support in algebra.' },
            'First Term|SS2A|English Language|STU-001': { ca: 35, exam: 50, comment: 'Excellent comprehension.' },
            'First Term|SS2A|English Language|STU-002': { ca: 28, exam: 41, comment: 'Good essay structure.' },
            'First Term|SS2A|English Language|STU-003': { ca: 33, exam: 49, comment: 'Articulate speaker.' },
            'First Term|SS2A|English Language|STU-004': { ca: 22, exam: 34, comment: 'Read more literature.' },
            'First Term|SS2A|Physics|STU-001': { ca: 32, exam: 49, comment: 'Strong grasp of mechanics.' },
            'First Term|SS2A|Chemistry|STU-001': { ca: 30, exam: 46, comment: 'Good lab practicals.' },
            'First Term|SS2A|Biology|STU-001': { ca: 36, exam: 51, comment: 'Top of the class.' },
            'First Term|JSS2A|Mathematics|STU-005': { ca: 28, exam: 42, comment: 'Showing steady improvement.' },
            'First Term|JSS2A|English Language|STU-005': { ca: 31, exam: 44, comment: 'Well done.' }
        },
        // Attendance: keyed by `${date}|${classId}|${studentId}`
        attendance: {
            '2026-12-18|SS2A|STU-001': 'Present',
            '2026-12-18|SS2A|STU-002': 'Present',
            '2026-12-18|SS2A|STU-003': 'Late',
            '2026-12-18|SS2A|STU-004': 'Absent'
        },
        assignments: [
            { id: 'ASN-001', classId: 'SS2A', subject: 'Mathematics', teacher: 'Mr. Chinedu Okafor', title: 'Quadratic Equations Problem Set', instructions: 'Solve questions 1 to 10 on factorisation and completing the square. Show all workings clearly.', dueDate: '2026-12-22', status: 'Published', submissions: { 'STU-001': { text: 'Submitted all 10 solutions via PDF workbook.', date: '2026-12-17' } } },
            { id: 'ASN-002', classId: 'SS2A', subject: 'English Language', teacher: 'Mrs. Amina Bello', title: 'Persuasive Essay: Technology in Schools', instructions: 'Write a 450-word persuasive essay on how digital learning supports secondary school students in Nigeria.', dueDate: '2026-12-24', status: 'Published', submissions: {} },
            { id: 'ASN-003', classId: 'JSS2A', subject: 'Physics', teacher: 'Dr. Tamuno Briggs', title: 'Simple Machines Observation', instructions: 'List 5 simple machines found in your home and explain their mechanical advantage.', dueDate: '2026-12-23', status: 'Published', submissions: {} }
        ],
        payments: [
            { id: 'PAY-1001', studentId: 'STU-001', amount: 450000, date: '2026-09-12', method: 'Bank Transfer (Simulated)', ref: 'KBC-TX-88219', status: 'Paid', note: 'First Term Full Tuition' },
            { id: 'PAY-1002', studentId: 'STU-002', amount: 300000, date: '2026-09-18', method: 'Bank Transfer (Simulated)', ref: 'KBC-TX-88402', status: 'Partial', note: 'First Instalment' },
            { id: 'PAY-1003', studentId: 'STU-003', amount: 450000, date: '2026-09-10', method: 'POS / Card (Simulated)', ref: 'KBC-TX-88105', status: 'Paid', note: 'First Term Full Tuition' },
            { id: 'PAY-1004', studentId: 'STU-005', amount: 250000, date: '2026-09-25', method: 'Bank Transfer (Simulated)', ref: 'KBC-TX-88711', status: 'Partial', note: 'Part payment for JSS2A' }
        ],
        announcements: [
            { id: 'ANN-001', title: 'First Term Examination Timetable Released', audience: 'All', date: '2026-12-10', author: 'Vice Principal (Academics)', body: 'The First Term examination timetable is now available. Examinations commence on Monday, January 11, 2027. Students are advised to begin structured revision.' },
            { id: 'ANN-002', title: 'Parents-Teachers Association (PTA) Forum', audience: 'Parents', date: '2026-12-14', author: 'Proprietor Office', body: 'All parents and guardians are warmly invited to the termly PTA meeting in the College Auditorium at 10:00 AM this Saturday to discuss student welfare and digital learning initiatives.' },
            { id: 'ANN-003', title: 'Mid-Term Break & Safety Reminder', audience: 'All', date: '2026-12-16', author: 'Principal', body: 'Please note the school closes for the mid-term break on Friday at 1:30 PM. Ensure all school-issued learning materials are kept safe.' },
            { id: 'ANN-004', title: 'Score Submission Deadline for Teachers', audience: 'Teachers', date: '2026-12-17', author: 'Vice Principal (Academics)', body: 'All Continuous Assessment (CA) and examination scores must be entered into the platform by 5:00 PM this Friday for moderation.' }
        ],
        quizHistory: [
            { id: 'QZ-01', subject: 'Mathematics', topic: 'Quadratic Equations', score: 4, total: 5, date: '2026-12-15' },
            { id: 'QZ-02', subject: 'Biology', topic: 'Cell Structure', score: 5, total: 5, date: '2026-12-12' }
        ]
    };
}

// State Management
let state = loadState();
let activeCharts = [];

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) { console.warn('Could not load state', e); }
    return createSeedData();
}

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { console.warn('Could not save state', e); }
}

function resetDemoData() {
    openConfirmModal(
        'Reset Demo Data?',
        'This will restore all students, scores, payments, assignments, and announcements back to the original Kingsbridge College sample dataset.',
        () => {
            state = createSeedData();
            saveState();
            showToast('Demo data restored to defaults.', 'success');
            renderApp();
        }
    );
}

// Grade Calculator
function calculateGrade(total) {
    const found = state.school.grading.find(g => total >= g.min && total <= g.max);
    return found || { grade: 'F', remark: 'Needs Improvement' };
}

// Toast Helper
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const colors = {
        success: 'bg-emerald-900 text-emerald-50 border-emerald-700',
        error: 'bg-red-900 text-red-50 border-red-700',
        warning: 'bg-amber-900 text-amber-50 border-amber-700',
        info: 'bg-navy-900 text-white border-navy-700'
    };
    const el = document.createElement('div');
    el.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-sm font-medium fade-in ${colors[type] || colors.info}`;
    el.innerHTML = `<span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.3s';
        setTimeout(() => el.remove(), 300);
    }, 3200);
}

// Modal Helpers
function openModal(html, maxWidth = 'max-w-2xl') {
    const root = document.getElementById('modal-root');
    const content = document.getElementById('modal-content');
    content.className = `bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden fade-in`;
    content.innerHTML = html;
    root.classList.remove('hidden');
    root.classList.add('flex');
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeModal() {
    const root = document.getElementById('modal-root');
    root.classList.add('hidden');
    root.classList.remove('flex');
}

function openConfirmModal(title, message, onConfirm) {
    openModal(`
        <div class="p-6">
            <h3 class="text-lg font-bold text-slate-900">${title}</h3>
            <p class="mt-2 text-sm text-slate-600">${message}</p>
            <div class="mt-6 flex justify-end gap-3">
                <button onclick="closeModal()" class="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg">Cancel</button>
                <button id="confirm-action-btn" class="px-4 py-2 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg">Confirm</button>
            </div>
        </div>
    `, 'max-w-md');
    document.getElementById('confirm-action-btn').onclick = () => {
        closeModal();
        onConfirm();
    };
}

// CSV Export Utility
function exportCSV(filename, rows) {
    const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename}`, 'success');
}

// Role Switching
function switchRole(role) {
    state.currentRole = role;
    state.currentView = 'overview';
    saveState();
    renderApp();
    if (role !== 'login') {
        const labels = {
            proprietor: 'Proprietor View',
            admin: 'Administrator View',
            teacher: 'Teacher View (Mr. Chinedu Okafor)',
            student: 'Student Portal (Zainab Danjuma)',
            parent: 'Parent Portal (Alhaji Musa Danjuma)'
        };
        showToast(`Switched to ${labels[role] || role}`, 'info');
    }
}

function navigate(view) {
    state.currentView = view;
    saveState();
    renderApp();
    const sb = document.getElementById('mobile-sidebar');
    if (sb && !sb.classList.contains('-translate-x-full')) {
        sb.classList.add('-translate-x-full');
    }
}

function destroyCharts() {
    activeCharts.forEach(c => { try { c.destroy(); } catch (e) {} });
    activeCharts = [];
}

// Navigation definitions per role
function getNavItems(role) {
    if (role === 'proprietor' || role === 'admin') {
        return [
            { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
            { id: 'students', label: 'Students', icon: 'users' },
            { id: 'staff', label: 'Staff & Teachers', icon: 'briefcase' },
            { id: 'classes', label: 'Classes & Subjects', icon: 'book-open' },
            { id: 'attendance', label: 'Attendance', icon: 'calendar-check' },
            { id: 'exams', label: 'Exams & Results', icon: 'award' },
            { id: 'finance', label: 'Fees & Finance', icon: 'wallet' },
            { id: 'announcements', label: 'Announcements', icon: 'megaphone' },
            { id: 'reports', label: 'Reports & Export', icon: 'bar-chart-3' },
            { id: 'feedback', label: 'Product Discovery', icon: 'message-square-plus' }
        ];
    }
    if (role === 'teacher') {
        return [
            { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
            { id: 'classes', label: 'My Classes', icon: 'users' },
            { id: 'scores', label: 'Score Entry', icon: 'clipboard-edit' },
            { id: 'assignments', label: 'Assignments', icon: 'file-text' },
            { id: 'ai-assistant', label: 'AI Teaching Assistant', icon: 'sparkles' },
            { id: 'insights', label: 'Performance Insights', icon: 'trending-up' },
            { id: 'feedback', label: 'Product Discovery', icon: 'message-square-plus' }
        ];
    }
    if (role === 'student') {
        return [
            { id: 'overview', label: 'Overview', icon: 'home' },
            { id: 'results', label: 'My Results', icon: 'award' },
            { id: 'assignments', label: 'Assignments', icon: 'file-text' },
            { id: 'learning', label: 'Learning & Quiz Centre', icon: 'brain-circuit' },
            { id: 'progress', label: 'Learning Progress', icon: 'trending-up' },
            { id: 'feedback', label: 'Product Discovery', icon: 'message-square-plus' }
        ];
    }
    if (role === 'parent') {
        return [
            { id: 'overview', label: 'Overview', icon: 'home' },
            { id: 'results', label: 'Academic Results', icon: 'award' },
            { id: 'attendance', label: 'Attendance', icon: 'calendar-check' },
            { id: 'fees', label: 'School Fees', icon: 'wallet' },
            { id: 'announcements', label: 'Announcements', icon: 'megaphone' },
            { id: 'feedback', label: 'Product Discovery', icon: 'message-square-plus' }
        ];
    }
    return [];
}

// Main App Renderer
function renderApp() {
    destroyCharts();
    const app = document.getElementById('app');

    if (state.currentRole === 'login') {
        app.innerHTML = renderLoginScreen();
        if (typeof lucide !== 'undefined') lucide.createIcons();
        return;
    }

    const navItems = getNavItems(state.currentRole);
    const roleMeta = {
        proprietor: { title: 'Chief A. Briggs', sub: 'School Proprietor', email: 'proprietor@demo.com', badge: 'bg-amber-100 text-amber-800' },
        admin: { title: 'Mr. Ibrahim Musa', sub: 'VP (Academics) / Admin', email: 'admin@demo.com', badge: 'bg-blue-100 text-blue-800' },
        teacher: { title: 'Mr. Chinedu Okafor', sub: 'Senior Maths Teacher', email: 'teacher@demo.com', badge: 'bg-emerald-100 text-emerald-800' },
        student: { title: 'Zainab Danjuma', sub: 'SS2A Student', email: 'student@demo.com', badge: 'bg-indigo-100 text-indigo-800' },
        parent: { title: 'Alhaji Musa Danjuma', sub: 'Parent (2 Children)', email: 'parent@demo.com', badge: 'bg-purple-100 text-purple-800' }
    }[state.currentRole];

    app.innerHTML = `
        <div class="flex min-h-screen bg-slate-50">
            <!-- Desktop Sidebar -->
            <aside class="hidden lg:flex lg:flex-col lg:w-64 bg-navy-900 text-slate-200 fixed inset-y-0 left-0 z-30 no-print">
                ${renderSidebarContent(navItems, roleMeta)}
            </aside>

            <!-- Mobile Sidebar Drawer -->
            <aside id="mobile-sidebar" class="lg:hidden fixed inset-y-0 left-0 z-50 w-72 bg-navy-900 text-slate-200 transform -translate-x-full transition-transform duration-200 flex flex-col no-print shadow-2xl">
                <div class="flex justify-end p-3 border-b border-navy-800">
                    <button onclick="document.getElementById('mobile-sidebar').classList.add('-translate-x-full')" class="p-2 text-slate-400 hover:text-white rounded-lg">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>
                ${renderSidebarContent(navItems, roleMeta)}
            </aside>

            <!-- Main Content Area -->
            <div class="flex-1 lg:pl-64 flex flex-col min-w-0">
                <!-- Top Navigation Bar -->
                <header class="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4 no-print">
                    <div class="flex items-center gap-3 min-w-0">
                        <button onclick="document.getElementById('mobile-sidebar').classList.remove('-translate-x-full')" class="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                            <i data-lucide="menu" class="w-5 h-5"></i>
                        </button>
                        <div class="truncate">
                            <h1 class="text-sm sm:text-base font-bold text-slate-900 truncate">${navItems.find(n => n.id === state.currentView)?.label || 'Dashboard'}</h1>
                            <p class="text-[11px] text-slate-500 hidden sm:block">${state.school.session} • ${state.school.currentTerm}</p>
                        </div>
                    </div>

                    <!-- Persistent Demo Role Switcher -->
                    <div class="flex items-center gap-2 sm:gap-3">
                        <div class="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
                            <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            DEMO MODE
                        </div>
                        <select onchange="switchRole(this.value)" aria-label="Switch Demo Role" class="text-xs sm:text-sm font-medium bg-slate-50 border border-slate-300 text-slate-800 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-navy-800">
                            <option value="proprietor" ${state.currentRole === 'proprietor' ? 'selected' : ''}>Role: Proprietor</option>
                            <option value="admin" ${state.currentRole === 'admin' ? 'selected' : ''}>Role: Administrator</option>
                            <option value="teacher" ${state.currentRole === 'teacher' ? 'selected' : ''}>Role: Teacher</option>
                            <option value="student" ${state.currentRole === 'student' ? 'selected' : ''}>Role: Student</option>
                            <option value="parent" ${state.currentRole === 'parent' ? 'selected' : ''}>Role: Parent</option>
                        </select>
                        <button onclick="resetDemoData()" title="Reset Demo Data" class="p-2 text-slate-500 hover:text-navy-900 hover:bg-slate-100 rounded-lg border border-slate-200">
                            <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
                        </button>
                        <button onclick="switchRole('login')" title="Back to Demo Login" class="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-navy-900 px-2.5 py-1.5 rounded-lg hover:bg-slate-100">
                            <i data-lucide="log-out" class="w-4 h-4"></i>
                        </button>
                    </div>
                </header>

                <!-- Page Content -->
                <main id="main-content" class="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto fade-in">
                    ${renderCurrentView()}
                </main>
            </div>
        </div>
    `;

    if (typeof lucide !== 'undefined') lucide.createIcons();
    initViewHooks();
}

function renderSidebarContent(navItems, roleMeta) {
    return `
        <div class="p-5 border-b border-navy-800">
            <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-bold text-sm">KC</div>
                <div class="min-w-0">
                    <div class="font-bold text-sm text-white truncate">Kingsbridge College</div>
                    <div class="text-[11px] text-navy-300 truncate">Port Harcourt, Rivers</div>
                </div>
            </div>
        </div>
        <nav class="flex-1 overflow-y-auto sidebar-scroll p-3 space-y-1">
            ${navItems.map(item => {
                const active = state.currentView === item.id;
                return `
                    <button onclick="navigate('${item.id}')" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${active ? 'bg-white/15 text-white shadow-sm' : 'text-navy-200 hover:bg-white/10 hover:text-white'}">
                        <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
                        <span class="truncate">${item.label}</span>
                    </button>
                `;
            }).join('')}
        </nav>
        <div class="p-4 border-t border-navy-800 bg-navy-950/40">
            <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-full bg-navy-700 flex items-center justify-center text-white font-semibold text-xs shrink-0">
                    ${roleMeta.title.split(' ').slice(0,2).map(w => w[0]).join('')}
                </div>
                <div class="min-w-0">
                    <div class="text-xs font-semibold text-white truncate">${roleMeta.title}</div>
                    <div class="text-[11px] text-navy-300 truncate">${roleMeta.sub}</div>
                </div>
            </div>
        </div>
    `;
}

// Login / Demo Role Selector Screen
function renderLoginScreen() {
    const accounts = [
        { role: 'proprietor', title: 'Proprietor', email: 'proprietor@demo.com', desc: 'Institutional oversight, revenue, performance & strategic metrics.', icon: 'building-2', color: 'text-amber-700 bg-amber-50 border-amber-200' },
        { role: 'admin', title: 'Administrator', email: 'admin@demo.com', desc: 'Students, staff, attendance, exam publishing, fees & reports.', icon: 'shield-check', color: 'text-navy-800 bg-navy-50 border-navy-200' },
        { role: 'teacher', title: 'Teacher', email: 'teacher@demo.com', desc: 'Score entry, assignments & simulated AI teaching assistant.', icon: 'graduation-cap', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
        { role: 'student', title: 'Student', email: 'student@demo.com', desc: 'Results, assignments & interactive Mathematics revision quiz.', icon: 'book-open', color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
        { role: 'parent', title: 'Parent / Guardian', email: 'parent@demo.com', desc: 'Multi-child progress, attendance, announcements & fee status.', icon: 'users', color: 'text-purple-700 bg-purple-50 border-purple-200' }
    ];

    return `
        <div class="min-h-screen bg-slate-50 flex flex-col">
            <div class="bg-navy-900 text-white py-3 px-6 text-center text-xs font-medium tracking-wide">
                PRODUCT DISCOVERY PROTOTYPE • SIMULATED DATA & INTEGRATIONS • NO REAL PAYMENTS OR LIVE AI
            </div>
            <div class="flex-1 flex items-center justify-center p-4 sm:p-8">
                <div class="max-w-5xl w-full grid lg:grid-cols-12 gap-8 items-center">
                    <div class="lg:col-span-5 space-y-6">
                        <div class="inline-flex items-center gap-3">
                            <div class="w-12 h-12 rounded-2xl bg-navy-900 text-white flex items-center justify-center font-bold text-lg shadow-lg">KC</div>
                            <div>
                                <div class="text-xl font-extrabold text-slate-900">Kingsbridge College</div>
                                <div class="text-xs font-medium text-slate-500">GRA Phase 2, Port Harcourt, Nigeria</div>
                            </div>
                        </div>
                        <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                            School Management &amp; Learning Platform
                        </h1>
                        <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                            An interactive SaaS prototype designed to help private secondary schools in Nigeria streamline operations, reduce teacher workload, and make student progress transparent to parents.
                        </p>
                        <div class="grid grid-cols-3 gap-3 pt-2">
                            <div class="bg-white p-3 rounded-xl border border-slate-200">
                                <div class="text-lg font-bold text-navy-900">₦500–1k</div>
                                <div class="text-[11px] text-slate-500">Target/student/term</div>
                            </div>
                            <div class="bg-white p-3 rounded-xl border border-slate-200">
                                <div class="text-lg font-bold text-navy-900">4 Roles</div>
                                <div class="text-[11px] text-slate-500">Tailored portals</div>
                            </div>
                            <div class="bg-white p-3 rounded-xl border border-slate-200">
                                <div class="text-lg font-bold text-navy-900">100%</div>
                                <div class="text-[11px] text-slate-500">Browser prototype</div>
                            </div>
                        </div>
                        <p class="text-xs text-slate-500">
                            <strong class="text-slate-700">Privacy Note:</strong> This prototype uses fictional Nigerian school data stored locally in your browser. It is not a production system.
                        </p>
                    </div>

                    <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8">
                        <div class="flex items-center justify-between mb-6">
                            <div>
                                <h2 class="text-lg font-bold text-slate-900">Select a Demo Experience</h2>
                                <p class="text-xs text-slate-500 mt-0.5">No password required. You can switch roles anytime inside the app.</p>
                            </div>
                        </div>
                        <div class="space-y-3">
                            ${accounts.map(a => `
                                <button onclick="switchRole('${a.role}')" class="w-full text-left group p-4 rounded-2xl border border-slate-200 hover:border-navy-800 hover:shadow-md transition flex items-start gap-4 bg-white">
                                    <div class="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${a.color}">
                                        <i data-lucide="${a.icon}" class="w-5 h-5"></i>
                                    </div>
                                    <div class="flex-1 min-w-0">
                                        <div class="flex items-center justify-between gap-2">
                                            <span class="font-bold text-slate-900 group-hover:text-navy-900">${a.title}</span>
                                            <span class="text-[11px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded">${a.email}</span>
                                        </div>
                                        <p class="text-xs text-slate-500 mt-1">${a.desc}</p>
                                    </div>
                                    <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 group-hover:text-navy-900 mt-3 shrink-0"></i>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Route View Dispatcher
function renderCurrentView() {
    const role = state.currentRole;
    const view = state.currentView;

    if (view === 'feedback') return renderFeedbackView();

    if (role === 'proprietor' || role === 'admin') {
        switch (view) {
            case 'overview': return renderAdminOverview();
            case 'students': return renderAdminStudents();
            case 'staff': return renderAdminStaff();
            case 'classes': return renderAdminClasses();
            case 'attendance': return renderAdminAttendance();
            case 'exams': return renderAdminExams();
            case 'finance': return renderAdminFinance();
            case 'announcements': return renderAdminAnnouncements();
            case 'reports': return renderAdminReports();
        }
    }
    if (role === 'teacher') {
        switch (view) {
            case 'overview': return renderTeacherOverview();
            case 'classes': return renderTeacherClasses();
            case 'scores': return renderTeacherScores();
            case 'assignments': return renderTeacherAssignments();
            case 'ai-assistant': return renderTeacherAI();
            case 'insights': return renderTeacherInsights();
        }
    }
    if (role === 'student') {
        switch (view) {
            case 'overview': return renderStudentOverview();
            case 'results': return renderStudentResults();
            case 'assignments': return renderStudentAssignments();
            case 'learning': return renderStudentLearning();
            case 'progress': return renderStudentProgress();
        }
    }
    if (role === 'parent') {
        switch (view) {
            case 'overview': return renderParentOverview();
            case 'results': return renderParentResults();
            case 'attendance': return renderParentAttendance();
            case 'fees': return renderParentFees();
            case 'announcements': return renderParentAnnouncements();
        }
    }
    return `<div class="p-8 bg-white rounded-2xl border border-slate-200 text-center">View not found.</div>`;
}

// ==================== EXPERIENCE A: PROPRIETOR / ADMIN ====================
function renderAdminOverview() {
    const totalStudents = state.students.length;
    const totalStaff = state.staff.length;
    const totalExpected = state.students.reduce((s, x) => s + Number(x.feeExpected || 0), 0);
    const totalCollected = state.students.reduce((s, x) => s + Number(x.feePaid || 0), 0);
    const totalOutstanding = totalExpected - totalCollected;
    const avgAttendance = (state.students.reduce((s, x) => s + Number(x.attendanceRate || 0), 0) / Math.max(1, totalStudents)).toFixed(1);
    const collectionPct = totalExpected ? Math.round((totalCollected / totalExpected) * 100) : 0;

    return `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900">Institutional Overview</h2>
                    <p class="text-sm text-slate-500">Live summary of Kingsbridge College operations for ${state.school.currentTerm}, ${state.school.session}.</p>
                </div>
                <div class="flex gap-2">
                    <button onclick="navigate('students')" class="px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50">+ Add Student</button>
                    <button onclick="navigate('finance')" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg hover:bg-navy-800">Record Payment</button>
                </div>
            </div>

            <!-- KPI Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                ${kpiCard('Total Students', totalStudents, `${state.classes.length} active classes`, 'users', 'text-navy-800 bg-navy-50')}
                ${kpiCard('Teaching Staff', totalStaff, 'All active allocations', 'briefcase', 'text-blue-700 bg-blue-50')}
                ${kpiCard('Attendance Rate', `${avgAttendance}%`, 'Term average across classes', 'calendar-check', 'text-emerald-700 bg-emerald-50')}
                ${kpiCard('Fee Collection', formatNGN(totalCollected), `${collectionPct}% collected • ${formatNGN(totalOutstanding)} due`, 'wallet', 'text-amber-700 bg-amber-50')}
            </div>

            <!-- Charts Row -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div class="mb-4">
                        <h3 class="text-sm font-bold text-slate-900">Enrolment Distribution by Class</h3>
                        <p class="text-xs text-slate-500">Sample student count across JSS &amp; SS arms</p>
                    </div>
                    <div class="h-64"><canvas id="chart-enrolment"></canvas></div>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div class="mb-4">
                        <h3 class="text-sm font-bold text-slate-900">Fee Collection vs Outstanding (₦)</h3>
                        <p class="text-xs text-slate-500">Simulated termly tuition recovery</p>
                    </div>
                    <div class="h-64 flex items-center justify-center"><canvas id="chart-fees"></canvas></div>
                </div>
            </div>

            <!-- SaaS Pricing Hypothesis Simulator (For Proprietor Demos) -->
            <div class="bg-navy-900 text-white p-6 rounded-2xl shadow-md">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <span class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Commercial Discovery Tool</span>
                        <h3 class="text-lg font-bold mt-1">Subscription Value Calculator (Simulated)</h3>
                        <p class="text-xs text-navy-200 mt-1">Adjust school size &amp; termly fee per student to explore the ₦500–₦1,000 hypothesis.</p>
                    </div>
                    <div class="grid grid-cols-3 gap-4 text-center bg-navy-950/60 p-4 rounded-xl border border-navy-800">
                        <div>
                            <label class="text-[10px] text-navy-300 block uppercase">Students</label>
                            <input id="sim-students" type="number" value="350" min="50" max="3000" oninput="updateSaaSCalc()" class="w-20 mt-1 px-2 py-1 text-center text-sm font-bold text-slate-900 rounded-lg bg-white">
                        </div>
                        <div>
                            <label class="text-[10px] text-navy-300 block uppercase">₦ / Term</label>
                            <input id="sim-rate" type="number" value="750" min="200" max="5000" step="50" oninput="updateSaaSCalc()" class="w-20 mt-1 px-2 py-1 text-center text-sm font-bold text-slate-900 rounded-lg bg-white">
                        </div>
                        <div>
                            <label class="text-[10px] text-amber-300 block uppercase">Annual Rev</label>
                            <div id="sim-rev" class="mt-2 text-sm font-extrabold text-amber-300">₦787,500</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Alerts & Recent Activity -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 class="text-sm font-bold text-slate-900 mb-3">Administrative Alerts</h3>
                    <div class="space-y-3">
                        <div class="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
                            <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600 mt-0.5 shrink-0"></i>
                            <div>
                                <div class="text-xs font-bold text-amber-900">${state.students.filter(s => s.feePaid < s.feeExpected).length} students have outstanding tuition balances</div>
                                <div class="text-xs text-amber-800 mt-0.5">Total pending balance: ${formatNGN(totalOutstanding)}. Review in Fees &amp; Finance.</div>
                            </div>
                        </div>
                        <div class="flex items-start gap-3 p-3 rounded-xl bg-blue-50 border border-blue-200">
                            <i data-lucide="info" class="w-4 h-4 text-blue-600 mt-0.5 shrink-0"></i>
                            <div>
                                <div class="text-xs font-bold text-blue-900">First Term Results Status: ${state.resultsPublished['First Term'] ? 'Published' : 'Draft'}</div>
                                <div class="text-xs text-blue-800 mt-0.5">Parents and students ${state.resultsPublished['First Term'] ? 'can currently view' : 'cannot yet view'} their First Term report cards.</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 class="text-sm font-bold text-slate-900 mb-3">Recent Announcements</h3>
                    <div class="space-y-3">
                        ${state.announcements.slice(0, 3).map(a => `
                            <div class="border-l-2 border-navy-800 pl-3 py-0.5">
                                <div class="text-xs font-semibold text-slate-900">${a.title}</div>
                                <div class="text-[11px] text-slate-500">${a.audience} • ${a.date}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function kpiCard(label, value, sub, icon, iconClass) {
    return `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between gap-3">
            <div>
                <p class="text-xs font-medium text-slate-500">${label}</p>
                <p class="text-2xl font-extrabold text-slate-900 mt-1">${value}</p>
                <p class="text-[11px] text-slate-500 mt-1">${sub}</p>
            </div>
            <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconClass}">
                <i data-lucide="${icon}" class="w-5 h-5"></i>
            </div>
        </div>
    `;
}

// Student Management
let studentFilterClass = 'All';
let studentSearchQuery = '';
function renderAdminStudents() {
    const filtered = state.students.filter(s => {
        const matchClass = studentFilterClass === 'All' || s.classId === studentFilterClass;
        const q = studentSearchQuery.toLowerCase();
        const matchQuery = !q || s.name.toLowerCase().includes(q) || s.admNo.toLowerCase().includes(q) || s.guardian.toLowerCase().includes(q);
        return matchClass && matchQuery;
    });

    return `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900">Student Directory</h2>
                    <p class="text-sm text-slate-500">Manage student records, guardians, and class enrolment.</p>
                </div>
                <button onclick="openStudentModal()" class="px-4 py-2.5 text-sm font-semibold bg-navy-900 text-white rounded-xl hover:bg-navy-800 inline-flex items-center gap-2 self-start">
                    <i data-lucide="user-plus" class="w-4 h-4"></i> Add Student
                </button>
            </div>

            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
                <div class="relative flex-1">
                    <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
                    <input type="text" placeholder="Search by name, admission no., or guardian..." value="${studentSearchQuery}" oninput="studentSearchQuery=this.value; renderApp();" class="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-800">
                </div>
                <select onchange="studentFilterClass=this.value; renderApp();" class="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white">
                    <option value="All">All Classes</option>
                    ${state.classes.map(c => `<option value="${c.id}" ${studentFilterClass === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
                </select>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="overflow-x-auto table-scroll">
                    <table class="w-full text-left border-collapse">
                        <thead class="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                            <tr>
                                <th class="px-5 py-3">Student</th>
                                <th class="px-5 py-3">Admission No.</th>
                                <th class="px-5 py-3">Class</th>
                                <th class="px-5 py-3">Guardian</th>
                                <th class="px-5 py-3">Fee Status</th>
                                <th class="px-5 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 text-sm">
                            ${filtered.map(s => {
                                const paid = s.feePaid >= s.feeExpected;
                                return `
                                    <tr class="hover:bg-slate-50/80">
                                        <td class="px-5 py-3.5 font-semibold text-slate-900">${s.name}<div class="text-xs font-normal text-slate-500">${s.gender}</div></td>
                                        <td class="px-5 py-3.5 font-mono text-xs text-slate-600">${s.admNo}</td>
                                        <td class="px-5 py-3.5"><span class="px-2 py-0.5 text-xs font-medium bg-navy-50 text-navy-800 rounded-md">${s.classId}</span></td>
                                        <td class="px-5 py-3.5 text-slate-700">${s.guardian}<div class="text-xs text-slate-500">${s.guardianPhone}</div></td>
                                        <td class="px-5 py-3.5">
                                            <span class="px-2 py-0.5 text-xs font-semibold rounded-full ${paid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                                                ${paid ? 'Paid' : 'Balance: ' + formatNGN(s.feeExpected - s.feePaid)}
                                            </span>
                                        </td>
                                        <td class="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                                            <button onclick="viewStudentProfile('${s.id}')" class="text-xs font-semibold text-navy-800 hover:underline">Profile</button>
                                            <button onclick="openStudentModal('${s.id}')" class="text-xs font-medium text-slate-600 hover:underline">Edit</button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function openStudentModal(editId = null) {
    const s = editId ? state.students.find(x => x.id === editId) : null;
    openModal(`
        <div class="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 class="text-lg font-bold text-slate-900">${s ? 'Edit Student Record' : 'Add New Student'}</h3>
            <button onclick="closeModal()" class="text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form onsubmit="saveStudentForm(event, '${editId || ''}')" class="p-6 space-y-4 overflow-y-auto">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input name="name" required value="${s?.name || ''}" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Admission Number *</label>
                    <input name="admNo" required value="${s?.admNo || 'KBC/2026/' + String(Math.floor(100 + Math.random()*899))}" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Class *</label>
                    <select name="classId" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white">
                        ${state.classes.map(c => `<option value="${c.id}" ${s?.classId === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Gender *</label>
                    <select name="gender" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white">
                        <option value="Female" ${s?.gender === 'Female' ? 'selected' : ''}>Female</option>
                        <option value="Male" ${s?.gender === 'Male' ? 'selected' : ''}>Male</option>
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Guardian Name *</label>
                    <input name="guardian" required value="${s?.guardian || ''}" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Guardian Phone *</label>
                    <input name="guardianPhone" required value="${s?.guardianPhone || ''}" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                </div>
            </div>
            <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Home Address</label>
                <input name="address" value="${s?.address || ''}" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
            </div>
            <div class="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button type="button" onclick="closeModal()" class="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg">Cancel</button>
                <button type="submit" class="px-5 py-2 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg">Save Student</button>
            </div>
        </form>
    `);
}

function saveStudentForm(e, editId) {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (editId) {
        const idx = state.students.findIndex(x => x.id === editId);
        if (idx > -1) {
            state.students[idx] = { ...state.students[idx], name: fd.get('name'), admNo: fd.get('admNo'), classId: fd.get('classId'), gender: fd.get('gender'), guardian: fd.get('guardian'), guardianPhone: fd.get('guardianPhone'), address: fd.get('address') };
        }
        showToast('Student record updated.', 'success');
    } else {
        state.students.unshift({
            id: 'STU-' + Date.now().toString().slice(-4),
            admNo: fd.get('admNo'),
            name: fd.get('name'),
            classId: fd.get('classId'),
            gender: fd.get('gender'),
            guardian: fd.get('guardian'),
            guardianPhone: fd.get('guardianPhone'),
            address: fd.get('address') || 'Port Harcourt, Rivers State',
            status: 'Active',
            feeExpected: 450000,
            feePaid: 0,
            attendanceRate: 100
        });
        showToast('New student added to directory.', 'success');
    }
    saveState();
    closeModal();
    renderApp();
}

function viewStudentProfile(id) {
    const s = state.students.find(x => x.id === id);
    if (!s) return;
    openModal(`
        <div class="p-6 border-b border-slate-100 flex items-center justify-between bg-navy-900 text-white">
            <div>
                <h3 class="text-lg font-bold">${s.name}</h3>
                <p class="text-xs text-navy-200">${s.admNo} • ${s.classId} • ${s.status}</p>
            </div>
            <button onclick="closeModal()" class="text-navy-200 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <div class="p-6 space-y-5 overflow-y-auto">
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="text-[11px] text-slate-500">Attendance</div>
                    <div class="text-lg font-bold text-emerald-700">${s.attendanceRate}%</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="text-[11px] text-slate-500">Fees Paid</div>
                    <div class="text-lg font-bold text-navy-900">${formatNGN(s.feePaid)}</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="text-[11px] text-slate-500">Balance Due</div>
                    <div class="text-lg font-bold text-amber-700">${formatNGN(Math.max(0, s.feeExpected - s.feePaid))}</div>
                </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div><span class="text-xs text-slate-500 block">Guardian</span><span class="font-medium">${s.guardian}</span></div>
                <div><span class="text-xs text-slate-500 block">Guardian Phone</span><span class="font-medium">${s.guardianPhone}</span></div>
                <div class="sm:col-span-2"><span class="text-xs text-slate-500 block">Address</span><span class="font-medium">${s.address}</span></div>
            </div>
            <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button onclick="closeModal(); previewReportCard('${s.id}')" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg hover:bg-navy-800">Preview Report Card</button>
            </div>
        </div>
    `);
}

// Staff Management
function renderAdminStaff() {
    return `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900">Staff &amp; Teachers</h2>
                    <p class="text-sm text-slate-500">Directory of academic staff and subject allocations.</p>
                </div>
                <button onclick="openAddStaffModal()" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-xl hover:bg-navy-800 self-start">+ Add Staff Member</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${state.staff.map(st => `
                    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <div class="flex items-start justify-between gap-2">
                            <div>
                                <h3 class="font-bold text-slate-900 text-sm">${st.name}</h3>
                                <p class="text-xs text-slate-500">${st.role}</p>
                            </div>
                            <span class="px-2 py-0.5 text-[11px] font-semibold bg-emerald-100 text-emerald-800 rounded-full">${st.status}</span>
                        </div>
                        <div class="mt-4 space-y-2 text-xs">
                            <div><span class="text-slate-500">Subjects:</span> <span class="font-medium text-slate-800">${st.subjects.join(', ')}</span></div>
                            <div><span class="text-slate-500">Classes:</span> <span class="font-medium text-slate-800">${st.classes.join(', ')}</span></div>
                            <div><span class="text-slate-500">Phone:</span> <span class="font-mono text-slate-700">${st.phone}</span></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function openAddStaffModal() {
    openModal(`
        <div class="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 class="text-lg font-bold text-slate-900">Add Staff / Teacher</h3>
            <button onclick="closeModal()" class="text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
        </div>
        <form onsubmit="saveNewStaff(event)" class="p-6 space-y-4">
            <div><label class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label><input name="name" required placeholder="e.g. Mrs. Boma Peters" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></div>
            <div><label class="block text-xs font-semibold text-slate-700 mb-1">Role / Title *</label><input name="role" required placeholder="e.g. Chemistry Teacher" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></div>
            <div class="grid grid-cols-2 gap-3">
                <div><label class="block text-xs font-semibold text-slate-700 mb-1">Phone *</label><input name="phone" required placeholder="0803 000 0000" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></div>
                <div><label class="block text-xs font-semibold text-slate-700 mb-1">Subject</label><input name="subject" placeholder="Chemistry" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></div>
            </div>
            <div class="flex justify-end gap-2 pt-3"><button type="button" onclick="closeModal()" class="px-4 py-2 text-sm bg-slate-100 rounded-lg">Cancel</button><button type="submit" class="px-4 py-2 text-sm font-semibold bg-navy-900 text-white rounded-lg">Save Staff</button></div>
        </form>
    `, 'max-w-md');
}
function saveNewStaff(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.staff.unshift({ id: 'STF-' + Date.now().toString().slice(-3), name: fd.get('name'), role: fd.get('role'), email: 'staff@kingsbridge.edu.ng', phone: fd.get('phone'), subjects: [fd.get('subject') || 'General'], classes: ['SS1A'], status: 'Active', joined: new Date().toISOString().slice(0,10) });
    saveState(); closeModal(); showToast('New staff member added!', 'success'); renderApp();
}

// Classes & Subjects
function renderAdminClasses() {
    return `
        <div class="space-y-6">
            <div>
                <h2 class="text-2xl font-bold text-slate-900">Classes &amp; Subject Allocations</h2>
                <p class="text-sm text-slate-500">Secondary school arms across JSS1–SS3.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${state.classes.map(c => {
                    const count = state.students.filter(s => s.classId === c.id).length;
                    const teacher = state.staff.find(st => st.id === c.teacherId);
                    return `
                        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                            <div class="flex items-center justify-between">
                                <span class="text-lg font-extrabold text-navy-900">${c.name}</span>
                                <span class="text-xs font-medium text-slate-500">${count} sample / ${c.capacity} cap</span>
                            </div>
                            <p class="text-xs text-slate-600 mt-2">Class Teacher: <strong>${teacher ? teacher.name : 'Unassigned'}</strong></p>
                            <div class="mt-4 flex justify-end">
                                <button onclick="studentFilterClass='${c.id}'; navigate('students')" class="text-xs font-semibold text-navy-800 hover:underline">View Students →</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

// Attendance Management
let attDate = '2026-12-18';
let attClass = 'SS2A';
function renderAdminAttendance() {
    const list = state.students.filter(s => s.classId === attClass);
    return `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900">Attendance Management</h2>
                    <p class="text-sm text-slate-500">Mark and review daily class attendance.</p>
                </div>
                <div class="flex gap-2">
                    <select onchange="attClass=this.value; renderApp()" class="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white">
                        ${state.classes.map(c => `<option value="${c.id}" ${attClass === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
                    </select>
                    <input type="date" value="${attDate}" onchange="attDate=this.value; renderApp()" class="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white">
                </div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                        <tr><th class="px-5 py-3">Student</th><th class="px-5 py-3">Status (${attDate})</th></tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        ${list.length ? list.map(s => {
                            const key = `${attDate}|${attClass}|${s.id}`;
                            const status = state.attendance[key] || 'Present';
                            return `
                                <tr>
                                    <td class="px-5 py-3 font-medium text-slate-900">${s.name} <span class="text-xs text-slate-400 font-mono ml-2">${s.admNo}</span></td>
                                    <td class="px-5 py-3">
                                        <div class="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                                            ${['Present', 'Late', 'Absent'].map(st => `
                                                <button onclick="setAttendance('${key}', '${st}')" class="px-3 py-1 text-xs font-semibold rounded-md transition ${status === st ? (st === 'Present' ? 'bg-emerald-600 text-white' : st === 'Late' ? 'bg-amber-500 text-white' : 'bg-red-600 text-white') : 'text-slate-600 hover:bg-slate-200'}">${st}</button>
                                            `).join('')}
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('') : `<tr><td colspan="2" class="p-6 text-center text-slate-500">No students in this class sample.</td></tr>`}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}
function setAttendance(key, status) {
    state.attendance[key] = status;
    saveState();
    showToast(`Marked as ${status}`, 'success');
    renderApp();
}

// Exams & Result Management
function renderAdminExams() {
    const isPub = state.resultsPublished['First Term'];
    return `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900">Examinations &amp; Results</h2>
                    <p class="text-sm text-slate-500">Review grades, preview report cards, and publish termly results.</p>
                </div>
                <button onclick="togglePublishResults()" class="px-4 py-2.5 text-sm font-semibold rounded-xl ${isPub ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white">
                    ${isPub ? 'Unpublish First Term Results' : 'Publish First Term Results'}
                </button>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 class="text-sm font-bold text-slate-900 mb-3">Grading Scale (Configurable Policy)</h3>
                <div class="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                    ${state.school.grading.map(g => `
                        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                            <div class="text-lg font-extrabold text-navy-900">${g.grade}</div>
                            <div class="text-[11px] font-mono text-slate-600">${g.min}–${g.max}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <span class="text-xs font-bold uppercase text-slate-600">SS2A Sample Report Cards</span>
                    <span class="text-xs font-semibold ${isPub ? 'text-emerald-700' : 'text-amber-700'}">${isPub ? '● Published to Parents & Students' : '● Draft Mode'}</span>
                </div>
                <div class="divide-y divide-slate-100">
                    ${state.students.filter(s => s.classId === 'SS2A').map(s => `
                        <div class="px-5 py-3.5 flex items-center justify-between">
                            <div>
                                <div class="font-semibold text-sm text-slate-900">${s.name}</div>
                                <div class="text-xs text-slate-500">${s.admNo}</div>
                            </div>
                            <button onclick="previewReportCard('${s.id}')" class="px-3 py-1.5 text-xs font-semibold bg-navy-50 text-navy-800 hover:bg-navy-100 rounded-lg">Preview Report Card</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}
function togglePublishResults() {
    state.resultsPublished['First Term'] = !state.resultsPublished['First Term'];
    saveState();
    showToast(state.resultsPublished['First Term'] ? 'First Term results published to Parents & Students!' : 'Results reverted to draft.', 'success');
    renderApp();
}

function previewReportCard(studentId) {
    const s = state.students.find(x => x.id === studentId);
    if (!s) return;
    const subjects = ['Mathematics', 'English Language', 'Physics', 'Chemistry', 'Biology'];
    const rows = subjects.map(sub => {
        const sc = state.scores[`First Term|${s.classId}|${sub}|${s.id}`] || { ca: 26, exam: 44, comment: 'Good performance.' };
        const total = Number(sc.ca) + Number(sc.exam);
        const g = calculateGrade(total);
        return { sub, ...sc, total, grade: g.grade, remark: g.remark };
    });
    openModal(`
        <div class="p-6 bg-navy-900 text-white flex items-center justify-between no-print">
            <h3 class="font-bold">Report Card Preview — First Term</h3>
            <div class="flex gap-2">
                <button onclick="window.print()" class="px-3 py-1.5 text-xs font-semibold bg-white/15 hover:bg-white/25 rounded-lg">Print</button>
                <button onclick="closeModal()" class="text-white/70 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
        </div>
        <div class="p-6 overflow-y-auto space-y-5">
            <div class="text-center border-b border-slate-200 pb-4">
                <h2 class="text-xl font-extrabold text-navy-900">${state.school.name.toUpperCase()}</h2>
                <p class="text-xs text-slate-500">${state.school.location} • ${state.school.session} • First Term Report Sheet</p>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 p-3 rounded-xl">
                <div><span class="text-slate-500 block">Student</span><strong>${s.name}</strong></div>
                <div><span class="text-slate-500 block">Admission No.</span><strong>${s.admNo}</strong></div>
                <div><span class="text-slate-500 block">Class</span><strong>${s.classId}</strong></div>
                <div><span class="text-slate-500 block">Attendance</span><strong>${s.attendanceRate}%</strong></div>
            </div>
            <table class="w-full text-xs border border-slate-200">
                <thead class="bg-slate-100 text-slate-700">
                    <tr>
                        <th class="p-2.5 text-left border-b">Subject</th>
                        <th class="p-2.5 text-center border-b">CA (40)</th>
                        <th class="p-2.5 text-center border-b">Exam (60)</th>
                        <th class="p-2.5 text-center border-b">Total</th>
                        <th class="p-2.5 text-center border-b">Grade</th>
                        <th class="p-2.5 text-left border-b">Teacher Remark</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                    ${rows.map(r => `
                        <tr>
                            <td class="p-2.5 font-medium">${r.sub}</td>
                            <td class="p-2.5 text-center">${r.ca}</td>
                            <td class="p-2.5 text-center">${r.exam}</td>
                            <td class="p-2.5 text-center font-bold">${r.total}</td>
                            <td class="p-2.5 text-center font-bold text-navy-900">${r.grade}</td>
                            <td class="p-2.5 text-slate-600">${r.comment}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div class="text-xs text-slate-600 bg-navy-50 p-3 rounded-xl">
                <strong>Principal's Remark:</strong> A commendable term's performance. Continue working consistently toward excellence.
            </div>
        </div>
    `, 'max-w-3xl');
}

// Financial Management
function renderAdminFinance() {
    const expected = state.students.reduce((a, s) => a + s.feeExpected, 0);
    const collected = state.students.reduce((a, s) => a + s.feePaid, 0);
    return `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900">Fees &amp; Financial Management</h2>
                    <p class="text-sm text-slate-500">All payments below are <strong>simulated</strong> for demonstration.</p>
                </div>
                <span class="px-3 py-1 text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 rounded-full self-start">No Live Payment Gateway</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                ${kpiCard('Expected Fees', formatNGN(expected), 'Current term', 'wallet', 'text-navy-800 bg-navy-50')}
                ${kpiCard('Amount Collected', formatNGN(collected), `${Math.round(collected/expected*100)}% recovery`, 'check-circle-2', 'text-emerald-700 bg-emerald-50')}
                ${kpiCard('Outstanding Balance', formatNGN(expected - collected), 'Across pending accounts', 'alert-circle', 'text-red-700 bg-red-50')}
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div class="overflow-x-auto table-scroll">
                    <table class="w-full text-left text-sm">
                        <thead class="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                            <tr>
                                <th class="px-5 py-3">Student</th>
                                <th class="px-5 py-3">Expected</th>
                                <th class="px-5 py-3">Paid</th>
                                <th class="px-5 py-3">Balance</th>
                                <th class="px-5 py-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${state.students.map(s => {
                                const bal = Math.max(0, s.feeExpected - s.feePaid);
                                return `
                                    <tr>
                                        <td class="px-5 py-3 font-medium text-slate-900">${s.name} <span class="text-xs text-slate-400 ml-1">(${s.classId})</span></td>
                                        <td class="px-5 py-3">${formatNGN(s.feeExpected)}</td>
                                        <td class="px-5 py-3 text-emerald-700 font-semibold">${formatNGN(s.feePaid)}</td>
                                        <td class="px-5 py-3 ${bal > 0 ? 'text-red-600 font-semibold' : 'text-slate-400'}">${formatNGN(bal)}</td>
                                        <td class="px-5 py-3 text-right">
                                            ${bal > 0 ? `<button onclick="openRecordPaymentModal('${s.id}')" class="px-3 py-1.5 text-xs font-semibold bg-navy-900 text-white rounded-lg hover:bg-navy-800">Record Payment</button>` : `<span class="text-xs font-semibold text-emerald-700">Paid in Full</span>`}
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}
function openRecordPaymentModal(studentId) {
    const s = state.students.find(x => x.id === studentId);
    const bal = Math.max(0, s.feeExpected - s.feePaid);
    openModal(`
        <div class="p-6 border-b border-slate-100">
            <h3 class="text-lg font-bold text-slate-900">Record Simulated Payment</h3>
            <p class="text-xs text-slate-500">${s.name} • Outstanding: ${formatNGN(bal)}</p>
        </div>
        <form onsubmit="submitSimulatedPayment(event, '${s.id}')" class="p-6 space-y-4">
            <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Amount (₦)</label>
                <input name="amount" type="number" min="1000" max="${bal}" value="${bal}" required class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
            </div>
            <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Payment Reference Note</label>
                <input name="note" value="Bank Transfer (Simulated Demo)" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
            </div>
            <div class="flex justify-end gap-2 pt-3">
                <button type="button" onclick="closeModal()" class="px-4 py-2 text-sm text-slate-700 bg-slate-100 rounded-lg">Cancel</button>
                <button type="submit" class="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg">Confirm Simulated Payment</button>
            </div>
        </form>
    `, 'max-w-md');
}
function submitSimulatedPayment(e, studentId) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const amount = Number(fd.get('amount'));
    const s = state.students.find(x => x.id === studentId);
    if (s && amount > 0) {
        s.feePaid = Math.min(s.feeExpected, s.feePaid + amount);
        const payObj = { id: 'PAY-' + Date.now().toString().slice(-4), studentId: s.id, amount, date: new Date().toISOString().slice(0,10), method: 'Simulated Transfer', ref: 'KBC-SIM-' + Math.floor(10000+Math.random()*89999), status: s.feePaid >= s.feeExpected ? 'Paid' : 'Partial', note: fd.get('note') };
        state.payments.unshift(payObj);
        saveState();
        closeModal();
        showToast(`Simulated payment of ${formatNGN(amount)} recorded.`, 'success');
        openReceiptModal(payObj, s);
    }
}
function openReceiptModal(pay, s) {
    openModal(`
        <div class="p-6 bg-emerald-800 text-white flex items-center justify-between no-print">
            <h3 class="font-bold">Simulated Payment Receipt</h3>
            <div class="flex gap-2">
                <button onclick="window.print()" class="px-3 py-1 text-xs font-semibold bg-white/15 rounded-lg">Print</button>
                <button onclick="closeModal(); renderApp();" class="text-white/80 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
        </div>
        <div class="p-6 space-y-4 text-sm">
            <div class="text-center border-b pb-3">
                <div class="font-extrabold text-lg text-navy-900">KINGSBRIDGE COLLEGE</div>
                <div class="text-xs text-slate-500">Official Demo Receipt (Simulated — No Real Transaction)</div>
            </div>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl">
                <div><span class="text-slate-500 block">Receipt Ref</span><strong class="font-mono">${pay.ref}</strong></div>
                <div><span class="text-slate-500 block">Date</span><strong>${pay.date}</strong></div>
                <div><span class="text-slate-500 block">Student</span><strong>${s.name} (${s.classId})</strong></div>
                <div><span class="text-slate-500 block">Status</span><strong class="text-emerald-700">${pay.status}</strong></div>
            </div>
            <div class="text-center py-3 border-y border-dashed border-slate-300">
                <div class="text-xs text-slate-500">Amount Recorded</div>
                <div class="text-3xl font-extrabold text-navy-900">${formatNGN(pay.amount)}</div>
            </div>
            <div class="flex justify-end"><button onclick="closeModal(); renderApp();" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg">Done</button></div>
        </div>
    `, 'max-w-md');
}

// Announcements
function renderAdminAnnouncements() {
    return `
        <div class="space-y-6">
            <div>
                <h2 class="text-2xl font-bold text-slate-900">Announcements &amp; Communication</h2>
                <p class="text-sm text-slate-500">Broadcast notices to targeted school groups.</p>
            </div>
            <form onsubmit="createAnnouncement(event)" class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input name="title" required placeholder="Announcement title..." class="sm:col-span-2 px-3 py-2 text-sm border border-slate-300 rounded-lg">
                    <select name="audience" class="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white">
                        <option value="All">All Users</option>
                        <option value="Parents">Parents Only</option>
                        <option value="Teachers">Teachers Only</option>
                        <option value="Students">Students Only</option>
                    </select>
                </div>
                <textarea name="body" required rows="2" placeholder="Write notice details..." class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></textarea>
                <button type="submit" class="px-4 py-2 text-sm font-semibold bg-navy-900 text-white rounded-lg hover:bg-navy-800">Publish Announcement</button>
            </form>
            <div class="space-y-3">
                ${state.announcements.map(a => `
                    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <div class="flex items-center justify-between gap-2">
                            <h3 class="font-bold text-slate-900">${a.title}</h3>
                            <span class="px-2.5 py-0.5 text-[11px] font-semibold bg-navy-50 text-navy-800 rounded-full">${a.audience}</span>
                        </div>
                        <p class="text-sm text-slate-600 mt-2">${a.body}</p>
                        <div class="text-[11px] text-slate-400 mt-3">${a.author} • ${a.date}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}
function createAnnouncement(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.announcements.unshift({
        id: 'ANN-' + Date.now(),
        title: fd.get('title'),
        audience: fd.get('audience'),
        body: fd.get('body'),
        author: 'Administrator',
        date: new Date().toISOString().slice(0,10)
    });
    saveState();
    showToast('Announcement published!', 'success');
    renderApp();
}

// Reports & Export
function renderAdminReports() {
    return `
        <div class="space-y-6">
            <div>
                <h2 class="text-2xl font-bold text-slate-900">Reports &amp; CSV Export</h2>
                <p class="text-sm text-slate-500">Download structured snapshots for school records.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <h3 class="font-bold text-slate-900">Student Enrolment Report</h3>
                        <p class="text-xs text-slate-500">${state.students.length} records with guardian info</p>
                    </div>
                    <button onclick="exportStudentsCSV()" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg">Export CSV</button>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <h3 class="font-bold text-slate-900">Fee Collection Report</h3>
                        <p class="text-xs text-slate-500">Expected, paid &amp; balance per student</p>
                    </div>
                    <button onclick="exportFeesCSV()" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg">Export CSV</button>
                </div>
            </div>
        </div>
    `;
}
function exportStudentsCSV() {
    const rows = [['AdmNo', 'Name', 'Class', 'Gender', 'Guardian', 'Phone', 'Attendance%']];
    state.students.forEach(s => rows.push([s.admNo, s.name, s.classId, s.gender, s.guardian, s.guardianPhone, s.attendanceRate]));
    exportCSV('kingsbridge_students.csv', rows);
}
function exportFeesCSV() {
    const rows = [['AdmNo', 'Name', 'Class', 'Expected_NGN', 'Paid_NGN', 'Balance_NGN']];
    state.students.forEach(s => rows.push([s.admNo, s.name, s.classId, s.feeExpected, s.feePaid, Math.max(0, s.feeExpected - s.feePaid)]));
    exportCSV('kingsbridge_fees.csv', rows);
}

// ==================== EXPERIENCE B: TEACHER ====================
function renderTeacherOverview() {
    return `
        <div class="space-y-6">
            <div>
                <h2 class="text-2xl font-bold text-slate-900">Welcome, Mr. Chinedu Okafor</h2>
                <p class="text-sm text-slate-500">Senior Mathematics Teacher • Assigned Classes: SS2A, SS3A</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                ${kpiCard('Assigned Classes', '2', 'SS2A & SS3A', 'users', 'text-emerald-700 bg-emerald-50')}
                ${kpiCard('Active Assignments', state.assignments.length, 'Published this term', 'file-text', 'text-navy-800 bg-navy-50')}
                ${kpiCard('AI Teaching Assistant', 'Ready', 'Simulated demo workspace', 'sparkles', 'text-purple-700 bg-purple-50')}
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 class="text-sm font-bold text-slate-900 mb-3">Quick Actions</h3>
                <div class="flex flex-wrap gap-3">
                    <button onclick="navigate('scores')" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg">Enter Exam Scores</button>
                    <button onclick="navigate('ai-assistant')" class="px-4 py-2 text-xs font-semibold bg-purple-700 text-white rounded-lg">Open Simulated AI Assistant</button>
                    <button onclick="navigate('assignments')" class="px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-lg">Manage Assignments</button>
                </div>
            </div>
        </div>
    `;
}

function renderTeacherClasses() {
    const list = state.students.filter(s => s.classId === 'SS2A' || s.classId === 'SS3A');
    return `
        <div class="space-y-4">
            <h2 class="text-2xl font-bold text-slate-900">My Assigned Classes</h2>
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                        <tr><th class="px-5 py-3">Student</th><th class="px-5 py-3">Class</th><th class="px-5 py-3">Attendance</th></tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        ${list.map(s => `<tr><td class="px-5 py-3 font-medium">${s.name}</td><td class="px-5 py-3">${s.classId}</td><td class="px-5 py-3">${s.attendanceRate}%</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

let scoreClass = 'SS2A';
let scoreSubject = 'Mathematics';
function renderTeacherScores() {
    const list = state.students.filter(s => s.classId === scoreClass);
    return `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900">Score Entry</h2>
                    <p class="text-sm text-slate-500">Enter CA (max 40) and Exam (max 60). Totals &amp; grades calculate automatically.</p>
                </div>
                <div class="flex gap-2">
                    <select onchange="scoreClass=this.value; renderApp()" class="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white">
                        <option value="SS2A" ${scoreClass==='SS2A'?'selected':''}>SS2A</option>
                        <option value="SS3A" ${scoreClass==='SS3A'?'selected':''}>SS3A</option>
                    </select>
                    <select onchange="scoreSubject=this.value; renderApp()" class="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white">
                        <option value="Mathematics" ${scoreSubject==='Mathematics'?'selected':''}>Mathematics</option>
                        <option value="Further Mathematics" ${scoreSubject==='Further Mathematics'?'selected':''}>Further Mathematics</option>
                    </select>
                </div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                        <tr>
                            <th class="px-5 py-3">Student</th>
                            <th class="px-5 py-3">CA (40)</th>
                            <th class="px-5 py-3">Exam (60)</th>
                            <th class="px-5 py-3">Total</th>
                            <th class="px-5 py-3">Grade</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        ${list.map(s => {
                            const key = `First Term|${scoreClass}|${scoreSubject}|${s.id}`;
                            const sc = state.scores[key] || { ca: 0, exam: 0 };
                            const total = Number(sc.ca) + Number(sc.exam);
                            const g = calculateGrade(total);
                            return `
                                <tr>
                                    <td class="px-5 py-3 font-medium">${s.name}</td>
                                    <td class="px-5 py-3"><input type="number" min="0" max="40" value="${sc.ca}" onchange="updateScore('${key}', 'ca', this.value)" class="w-20 px-2 py-1 border border-slate-300 rounded-lg"></td>
                                    <td class="px-5 py-3"><input type="number" min="0" max="60" value="${sc.exam}" onchange="updateScore('${key}', 'exam', this.value)" class="w-20 px-2 py-1 border border-slate-300 rounded-lg"></td>
                                    <td class="px-5 py-3 font-bold">${total}</td>
                                    <td class="px-5 py-3"><span class="px-2 py-0.5 text-xs font-bold rounded bg-navy-50 text-navy-900">${g.grade}</span></td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}
function updateScore(key, field, val) {
    const num = Math.max(0, Math.min(field === 'ca' ? 40 : 60, Number(val) || 0));
    if (!state.scores[key]) state.scores[key] = { ca: 0, exam: 0, comment: 'Updated by teacher.' };
    state.scores[key][field] = num;
    saveState();
    showToast('Score saved and grade recalculated.', 'success');
    renderApp();
}

function renderTeacherAssignments() {
    return `
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <h2 class="text-2xl font-bold text-slate-900">Assignments</h2>
                <button onclick="openCreateAssignmentModal()" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-xl">+ Create Assignment</button>
            </div>
            <div class="space-y-3">
                ${state.assignments.map(a => `
                    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <div class="flex items-center justify-between">
                            <h3 class="font-bold text-slate-900">${a.title}</h3>
                            <span class="px-2 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full">${a.status}</span>
                        </div>
                        <p class="text-xs text-slate-500 mt-1">${a.classId} • ${a.subject} • Due: ${a.dueDate} • ${Object.keys(a.submissions||{}).length} submission(s)</p>
                        <p class="text-sm text-slate-700 mt-2">${a.instructions}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}
function openCreateAssignmentModal() {
    openModal(`
        <div class="p-6 border-b border-slate-100"><h3 class="font-bold text-slate-900">Publish New Assignment</h3></div>
        <form onsubmit="saveNewAssignment(event)" class="p-6 space-y-4">
            <input name="title" required placeholder="Assignment title..." class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
            <div class="grid grid-cols-2 gap-3">
                <select name="classId" class="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"><option value="SS2A">SS2A</option><option value="SS3A">SS3A</option><option value="JSS2A">JSS2A</option></select>
                <input name="dueDate" type="date" value="2026-12-29" class="px-3 py-2 text-sm border border-slate-300 rounded-lg">
            </div>
            <textarea name="instructions" required rows="3" placeholder="Instructions for students..." class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></textarea>
            <div class="flex justify-end gap-2"><button type="button" onclick="closeModal()" class="px-4 py-2 text-sm bg-slate-100 rounded-lg">Cancel</button><button type="submit" class="px-4 py-2 text-sm font-semibold bg-navy-900 text-white rounded-lg">Publish</button></div>
        </form>
    `, 'max-w-md');
}
function saveNewAssignment(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.assignments.unshift({ id: 'ASN-' + Date.now().toString().slice(-4), classId: fd.get('classId'), subject: 'Mathematics', teacher: 'Mr. Chinedu Okafor', title: fd.get('title'), instructions: fd.get('instructions'), dueDate: fd.get('dueDate'), status: 'Published', submissions: {} });
    saveState(); closeModal(); showToast('Assignment published!', 'success'); renderApp();
}

// Simulated AI Teaching Assistant
let aiGeneratedText = '';
function renderTeacherAI() {
    return `
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                    <h2 class="text-2xl font-bold text-slate-900">AI Teaching Assistant</h2>
                    <p class="text-sm text-slate-500">Structured academic templates to save teacher prep time.</p>
                </div>
                <span class="px-3 py-1 text-xs font-semibold bg-purple-50 text-purple-800 border border-purple-200 rounded-full self-start">SIMULATED AI DEMO</span>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form onsubmit="generateSimulatedAI(event)" class="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Task</label>
                        <select name="task" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white">
                            <option value="questions">Generate Exam Questions + Marking Guide</option>
                            <option value="assignment">Generate Assignment</option>
                            <option value="notes">Generate Lesson Notes</option>
                            <option value="comments">Generate Student Performance Comments</option>
                        </select>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Class</label>
                            <select name="classId" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white">
                                <option value="SS2A">SS2A</option>
                                <option value="SS3A">SS3A</option>
                                <option value="JSS2A">JSS2A</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
                            <select name="subject" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white">
                                <option value="Mathematics">Mathematics</option>
                                <option value="Physics">Physics</option>
                                <option value="English Language">English Language</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Topic</label>
                        <input name="topic" value="Quadratic Equations" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                    </div>
                    <button type="submit" class="w-full py-2.5 text-sm font-semibold bg-navy-900 text-white rounded-xl hover:bg-navy-800">Generate Content (Simulated)</button>
                </form>
                <div class="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span class="text-xs font-bold uppercase text-slate-500">Generated Output (Editable)</span>
                        <div class="flex gap-2">
                            ${aiGeneratedText ? `<button onclick="copyAIOutput()" class="px-3 py-1.5 text-xs font-semibold bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200">Copy</button>` : ''}
                            ${aiGeneratedText ? `<button onclick="convertAIToAssignment()" class="px-3 py-1.5 text-xs font-semibold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Convert to Assignment</button>` : ''}
                        </div>
                    </div>
                    <textarea id="ai-output-box" rows="12" placeholder="Click 'Generate Content' to see a structured sample output..." class="w-full flex-1 p-3 text-sm font-mono bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-800">${aiGeneratedText}</textarea>
                </div>
            </div>
        </div>
    `;
}
function copyAIOutput() {
    const box = document.getElementById('ai-output-box');
    if (!box) return;
    box.select();
    document.execCommand('copy');
    showToast('Copied generated content to clipboard!', 'success');
}
function generateSimulatedAI(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const task = fd.get('task');
    const topic = fd.get('topic') || 'Quadratic Equations';
    const cls = fd.get('classId');
    const sub = fd.get('subject');
    const templates = {
        questions: `[SIMULATED AI EXAM SET — ${sub.toUpperCase()} / ${cls}]\nTopic: ${topic}\n\n1. Solve by factorisation: x² - 7x + 12 = 0\n   [Marking Guide: (x - 3)(x - 4) = 0 => x = 3 or x = 4 (3 marks)]\n\n2. Solve by completing the square: x² + 6x - 7 = 0\n   [Marking Guide: (x + 3)² = 16 => x = 1 or x = -7 (4 marks)]\n\n3. Word Problem: The product of two consecutive positive integers is 72. Form a quadratic equation and solve it.\n   [Marking Guide: x(x + 1) = 72 => x = 8, integers are 8 and 9 (5 marks)]`,
        notes: `[SIMULATED AI LESSON NOTE — ${sub.toUpperCase()} / ${cls}]\nTopic: ${topic}\nDuration: 40 Minutes\n\nObjectives: By the end of the lesson, students should be able to:\n1. Identify standard form ax² + bx + c = 0.\n2. Solve quadratic equations by factorisation.\n\nKey Steps:\n- Step 1: Multiply 'a' and 'c'.\n- Step 2: Find two factors that sum to 'b'.\n- Step 3: Factor by grouping and apply zero-product law.`,
        assignment: `[SIMULATED AI HOMEWORK — ${sub.toUpperCase()} / ${cls}]\nTopic: ${topic}\nInstructions: Complete in your workbook and show all steps.\n\nQ1. Factorise and solve x² - 9x + 20 = 0.\nQ2. A rectangular plot in Port Harcourt has area 60m² and length 4m more than width. Find its dimensions.`,
        comments: `[SIMULATED AI REPORT COMMENTS — ${cls}]\n- High Performers (70%+): "Demonstrates strong mastery of ${topic} and applies concepts accurately."\n- Developing (50–69%): "Good effort in ${topic}; practise more word problems to boost confidence."\n- Needs Support (<50%): "Requires guided revision on foundational algebra before advancing."`
    };
    aiGeneratedText = templates[task] || templates.questions;
    showToast('Generated simulated template output.', 'success');
    renderApp();
}
function convertAIToAssignment() {
    const text = document.getElementById('ai-output-box')?.value || aiGeneratedText;
    state.assignments.unshift({
        id: 'ASN-' + Date.now().toString().slice(-4),
        classId: 'SS2A',
        subject: 'Mathematics',
        teacher: 'Mr. Chinedu Okafor',
        title: 'AI-Assisted: Quadratic Equations Practice',
        instructions: text.slice(0, 260) + '...',
        dueDate: '2026-12-28',
        status: 'Published',
        submissions: {}
    });
    saveState();
    showToast('Converted and published as a class assignment!', 'success');
    navigate('assignments');
}

function renderTeacherInsights() {
    return `
        <div class="space-y-6">
            <h2 class="text-2xl font-bold text-slate-900">Student Performance Insights</h2>
            <div class="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
                <h3 class="font-bold text-amber-900 text-sm">Illustrative Insight (Demo)</h3>
                <p class="text-sm text-amber-800 mt-1">Several students in SS2A scored below 50% in factorisation-related problems. Consider revisiting factorisation before progressing to the quadratic formula.</p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 class="text-sm font-bold text-slate-900 mb-3">SS2A Subject Average Comparison</h3>
                <div class="h-64"><canvas id="chart-teacher-insights"></canvas></div>
            </div>
        </div>
    `;
}

// ==================== EXPERIENCE C: STUDENT ====================
function renderStudentOverview() {
    const me = state.students[0];
    const myAssignments = state.assignments.filter(a => a.classId === me.classId);
    const isPub = state.resultsPublished['First Term'];
    return `
        <div class="space-y-6">
            <div>
                <h2 class="text-2xl font-bold text-slate-900">Welcome back, ${me.name.split(' ')[0]}!</h2>
                <p class="text-sm text-slate-500">${me.classId} • ${me.admNo} • ${state.school.currentTerm}, ${state.school.session}</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                ${kpiCard('Attendance', `${me.attendanceRate}%`, 'Term summary', 'calendar-check', 'text-emerald-700 bg-emerald-50')}
                ${kpiCard('Assignments', myAssignments.length, 'Active for your class', 'file-text', 'text-navy-800 bg-navy-50')}
                ${kpiCard('First Term Results', isPub ? 'Published' : 'Pending', isPub ? 'Ready to view' : 'Awaiting admin', 'award', isPub ? 'text-emerald-700 bg-emerald-50' : 'text-amber-700 bg-amber-50')}
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 class="text-sm font-bold text-slate-900 mb-3">Quick Actions</h3>
                <div class="flex flex-wrap gap-3">
                    <button onclick="navigate('learning')" class="px-4 py-2 text-xs font-semibold bg-indigo-700 text-white rounded-lg hover:bg-indigo-800">Start Maths Quiz</button>
                    <button onclick="navigate('results')" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg hover:bg-navy-800">View Results</button>
                    <button onclick="navigate('assignments')" class="px-4 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50">My Assignments</button>
                </div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <h3 class="text-sm font-bold text-slate-900 mb-3">Recent Announcements</h3>
                <div class="space-y-3">
                    ${state.announcements.filter(a => a.audience === 'All' || a.audience === 'Students').slice(0, 3).map(a => `
                        <div class="border-l-2 border-indigo-600 pl-3 py-0.5">
                            <div class="text-xs font-semibold text-slate-900">${a.title}</div>
                            <div class="text-[11px] text-slate-500">${a.date} • ${a.author}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}
function renderStudentResults() {
    const me = state.students[0];
    const published = state.resultsPublished['First Term'];
    return `
        <div class="space-y-4">
            <h2 class="text-2xl font-bold text-slate-900">My Academic Results</h2>
            ${published ? `
                <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <h3 class="font-bold text-slate-900">First Term, ${state.school.session}</h3>
                        <p class="text-xs text-slate-500">Published by Administration</p>
                    </div>
                    <button onclick="previewReportCard('${me.id}')" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg">View Report Card</button>
                </div>
            ` : `<div class="bg-amber-50 border border-amber-200 p-5 rounded-2xl text-sm text-amber-800">First Term results have not been published yet.</div>`}
        </div>
    `;
}
function renderStudentAssignments() {
    const me = state.students[0];
    const list = state.assignments.filter(a => a.classId === me.classId);
    return `
        <div class="space-y-4">
            <h2 class="text-2xl font-bold text-slate-900">My Assignments</h2>
            ${list.map(a => `
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 class="font-bold text-slate-900">${a.title}</h3>
                    <p class="text-xs text-slate-500">${a.subject} • Due: ${a.dueDate}</p>
                    <p class="text-sm text-slate-700 mt-2">${a.instructions}</p>
                    <button onclick="showToast('Simulated assignment submission recorded!', 'success')" class="mt-3 px-3 py-1.5 text-xs font-semibold bg-navy-900 text-white rounded-lg">Simulate Submission</button>
                </div>
            `).join('')}
        </div>
    `;
}

// Interactive Mathematics Quiz
let quizIdx = 0;
let quizScore = 0;
let quizFeedback = '';
const quizBank = [
    { q: 'Solve for x: x² - 5x + 6 = 0', opts: ['x = 2 or x = 3', 'x = -2 or x = -3', 'x = 1 or x = 6', 'x = -1 or x = 6'], ans: 0, hint: 'Find two numbers that multiply to +6 and add up to -5.', explain: '(x - 2)(x - 3) = 0, so x = 2 or x = 3.' },
    { q: 'What is the discriminant of 2x² - 4x + 2 = 0?', opts: ['0', '8', '-8', '16'], ans: 0, hint: 'Use b² - 4ac with a=2, b=-4, c=2.', explain: '(-4)² - 4(2)(2) = 16 - 16 = 0 (equal real roots).' },
    { q: 'Factorise completely: x² - 16', opts: ['(x - 4)(x + 4)', '(x - 4)²', '(x - 8)(x + 2)', '(x + 4)²'], ans: 0, hint: 'This is a difference of two squares: a² - b².', explain: 'x² - 16 = x² - 4² = (x - 4)(x + 4).' },
    { q: 'What is the sum of roots for x² - 9x + 14 = 0?', opts: ['9', '-9', '14', '7'], ans: 0, hint: 'Sum of roots = -b/a.', explain: 'Here a = 1, b = -9, so -b/a = 9.' }
];
function renderStudentLearning() {
    const item = quizBank[quizIdx];
    return `
        <div class="space-y-6">
            <h2 class="text-2xl font-bold text-slate-900">Learning &amp; Revision Centre</h2>
            <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-2xl space-y-4">
                <div class="flex items-center justify-between text-xs font-semibold text-indigo-700">
                    <span>MATHEMATICS • QUADRATIC EQUATIONS</span>
                    <span>Question ${quizIdx + 1} of ${quizBank.length}</span>
                </div>
                <h3 class="text-lg font-bold text-slate-900">${item.q}</h3>
                <div class="space-y-2">
                    ${item.opts.map((o, i) => `
                        <button onclick="answerQuiz(${i})" class="w-full text-left px-4 py-3 rounded-xl border border-slate-200 hover:border-indigo-600 hover:bg-indigo-50 text-sm font-medium transition">${o}</button>
                    `).join('')}
                </div>
                <div class="flex gap-2">
                    <button onclick="showToast('Hint: ${item.hint}', 'info')" class="px-3 py-1.5 text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 rounded-lg">Show Hint</button>
                    <button onclick="nextQuiz()" class="px-3 py-1.5 text-xs font-semibold bg-navy-900 text-white rounded-lg">Next Question</button>
                </div>
                ${quizFeedback ? `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">${quizFeedback}</div>` : ''}
            </div>
        </div>
    `;
}
function answerQuiz(choice) {
    const item = quizBank[quizIdx];
    if (choice === item.ans) {
        quizScore++;
        quizFeedback = `<strong class="text-emerald-700">Correct!</strong> ${item.explain}`;
    } else {
        quizFeedback = `<strong class="text-red-700">Not quite.</strong> ${item.explain}`;
    }
    renderApp();
}
function nextQuiz() {
    quizFeedback = '';
    quizIdx = (quizIdx + 1) % quizBank.length;
    renderApp();
}
function renderStudentProgress() {
    return `
        <div class="space-y-4">
            <h2 class="text-2xl font-bold text-slate-900">Learning Progress</h2>
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
                ${state.quizHistory.map(q => `
                    <div class="p-4 flex items-center justify-between text-sm">
                        <div><strong>${q.subject}</strong> — ${q.topic}<div class="text-xs text-slate-500">${q.date}</div></div>
                        <span class="font-bold text-emerald-700">${q.score} / ${q.total}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// ==================== EXPERIENCE D: PARENT ====================
function getParentChild() {
    return state.students.find(s => s.id === state.selectedParentChildId) || state.students[0];
}
function renderParentHeader() {
    const children = state.students.filter(s => s.guardianEmail === 'parent@demo.com');
    const active = getParentChild();
    return `
        <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
                <span class="text-[11px] font-semibold text-slate-500 uppercase">Viewing Child Profile</span>
                <h3 class="font-bold text-slate-900">${active.name} <span class="text-xs font-normal text-slate-500">(${active.classId})</span></h3>
            </div>
            <select onchange="state.selectedParentChildId=this.value; saveState(); renderApp();" class="text-sm font-medium border border-slate-300 rounded-lg px-3 py-2 bg-slate-50">
                ${children.map(c => `<option value="${c.id}" ${c.id === active.id ? 'selected' : ''}>Switch Child: ${c.name} (${c.classId})</option>`).join('')}
            </select>
        </div>
    `;
}
function renderParentOverview() {
    const c = getParentChild();
    const bal = Math.max(0, c.feeExpected - c.feePaid);
    return `
        ${renderParentHeader()}
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            ${kpiCard('Attendance', `${c.attendanceRate}%`, 'Term summary', 'calendar-check', 'text-emerald-700 bg-emerald-50')}
            ${kpiCard('Fee Status', bal === 0 ? 'Paid' : formatNGN(bal) + ' Due', `${formatNGN(c.feePaid)} paid`, 'wallet', bal === 0 ? 'text-emerald-700 bg-emerald-50' : 'text-amber-700 bg-amber-50')}
            ${kpiCard('Term Results', state.resultsPublished['First Term'] ? 'Published' : 'Pending', 'First Term', 'award', 'text-navy-800 bg-navy-50')}
        </div>
    `;
}
function renderParentResults() {
    const c = getParentChild();
    return `${renderParentHeader()}<div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between"><div><h3 class="font-bold">First Term Report Card</h3><p class="text-xs text-slate-500">${c.name}</p></div><button onclick="previewReportCard('${c.id}')" class="px-4 py-2 text-xs font-semibold bg-navy-900 text-white rounded-lg">View Report Card</button></div>`;
}
function renderParentAttendance() {
    const c = getParentChild();
    return `${renderParentHeader()}<div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"><h3 class="font-bold text-slate-900">Attendance Rate: ${c.attendanceRate}%</h3><p class="text-sm text-slate-600 mt-1">Consistent punctuality recorded this term.</p></div>`;
}
function renderParentFees() {
    const c = getParentChild();
    const bal = Math.max(0, c.feeExpected - c.feePaid);
    return `
        ${renderParentHeader()}
        <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
                <div>
                    <h3 class="font-bold text-slate-900">School Fee Account</h3>
                    <p class="text-xs text-slate-500">Expected: ${formatNGN(c.feeExpected)} • Paid: ${formatNGN(c.feePaid)} • Balance: ${formatNGN(bal)}</p>
                </div>
                ${bal > 0 ? `<button onclick="openRecordPaymentModal('${c.id}')" class="px-4 py-2 text-xs font-semibold bg-emerald-600 text-white rounded-lg">Pay Balance (Simulated)</button>` : `<span class="text-xs font-bold text-emerald-700">Paid in Full</span>`}
            </div>
        </div>
    `;
}
function renderParentAnnouncements() {
    return `
        ${renderParentHeader()}
        <div class="space-y-3">
            ${state.announcements.filter(a => a.audience === 'All' || a.audience === 'Parents').map(a => `
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 class="font-bold text-slate-900">${a.title}</h3>
                    <p class="text-sm text-slate-600 mt-1">${a.body}</p>
                    <div class="text-xs text-slate-400 mt-2">${a.date}</div>
                </div>
            `).join('')}
        </div>
    `;
}

// ==================== PRODUCT DISCOVERY / FEEDBACK ====================
function renderFeedbackView() {
    const saved = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
    return `
        <div class="space-y-6 max-w-3xl">
            <div>
                <h2 class="text-2xl font-bold text-slate-900">Feedback / Product Discovery</h2>
                <p class="text-sm text-slate-500">Help us validate what matters most to private secondary schools in Port Harcourt.</p>
            </div>
            <form onsubmit="saveFeedback(event)" class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input name="role" placeholder="Your role (e.g. Proprietor, Principal)" class="px-3 py-2 text-sm border border-slate-300 rounded-lg">
                    <input name="size" placeholder="School size (e.g. 250 students)" class="px-3 py-2 text-sm border border-slate-300 rounded-lg">
                </div>
                <textarea name="useful" rows="2" placeholder="1. Which parts of this platform would be most useful to your school?" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></textarea>
                <textarea name="missing" rows="2" placeholder="2. What is missing or would prevent adoption?" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></textarea>
                <textarea name="willingness" rows="2" placeholder="3. What would make your school willing to pay ₦500–₦1,000/student/term?" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"></textarea>
                <div class="flex items-center justify-between pt-2">
                    <button type="submit" class="px-5 py-2 text-sm font-semibold bg-navy-900 text-white rounded-lg hover:bg-navy-800">Save Feedback Locally</button>
                    ${saved.length ? `<button type="button" onclick="exportFeedbackCSV()" class="text-xs font-semibold text-navy-800 hover:underline">Export ${saved.length} Responses (CSV)</button>` : ''}
                </div>
            </form>
        </div>
    `;
}
function saveFeedback(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const saved = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
    saved.push({ date: new Date().toISOString().slice(0,10), role: fd.get('role'), size: fd.get('size'), useful: fd.get('useful'), missing: fd.get('missing'), willingness: fd.get('willingness') });
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(saved));
    showToast('Feedback saved locally!', 'success');
    renderApp();
}
function exportFeedbackCSV() {
    const saved = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
    const rows = [['Date', 'Role', 'SchoolSize', 'MostUseful', 'MissingOrBlockers', 'WillingnessToPay']];
    saved.forEach(f => rows.push([f.date, f.role, f.size, f.useful, f.missing, f.willingness]));
    exportCSV('kingsbridge_discovery_feedback.csv', rows);
}

function updateSaaSCalc() {
    const st = Number(document.getElementById('sim-students')?.value || 0);
    const rt = Number(document.getElementById('sim-rate')?.value || 0);
    const el = document.getElementById('sim-rev');
    if (el) el.textContent = formatNGN(st * rt * 3); // 3 terms/year
}

// Charts Initializer
function initViewHooks() {
    updateSaaSCalc();
    if (typeof Chart === 'undefined') return;
    const enr = document.getElementById('chart-enrolment');
    if (enr) {
        const counts = state.classes.map(c => state.students.filter(s => s.classId === c.id).length);
        activeCharts.push(new Chart(enr, {
            type: 'bar',
            data: { labels: state.classes.map(c => c.name), datasets: [{ label: 'Students', data: counts, backgroundColor: '#1e3a5f', borderRadius: 6 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
        }));
    }
    const fees = document.getElementById('chart-fees');
    if (fees) {
        const expected = state.students.reduce((a, s) => a + s.feeExpected, 0);
        const collected = state.students.reduce((a, s) => a + s.feePaid, 0);
        activeCharts.push(new Chart(fees, {
            type: 'doughnut',
            data: { labels: ['Collected (₦)', 'Outstanding (₦)'], datasets: [{ data: [collected, Math.max(0, expected - collected)], backgroundColor: ['#059669', '#d97706'], borderWidth: 0 }] },
            options: { responsive: true, maintainAspectRatio: false, cutout: '68%' }
        }));
    }
    const tChart = document.getElementById('chart-teacher-insights');
    if (tChart) {
        activeCharts.push(new Chart(tChart, {
            type: 'bar',
            data: { labels: ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology'], datasets: [{ label: 'Class Avg (%)', data: [64, 71, 69, 66, 78], backgroundColor: '#1e3a5f', borderRadius: 6 }] },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }
        }));
    }
}

window.addEventListener('DOMContentLoaded', renderApp);
