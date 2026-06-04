/**
 * ApproveX - College Approval System JS Controller
 * Premium upgraded features: interactive calendar, notif center, mock doc viewer, settings binder, and CSV exports.
 */

// --- INITIAL STATE & MOCK DATA ---
const INITIAL_REQUESTS = [
  {
    id: "REQ-1001",
    category: "leave",
    title: "On-Duty for National Hackathon Participation",
    date: "2026-06-01",
    requester: "Siddharth Sharma",
    roll: "CS-2023-42",
    dept: "Computer Science",
    status: "approved",
    reason: "Selected to represent the college at the national level Smart India Hackathon final round in Mumbai.",
    advisor: "Dr. Anand",
    hod: "Dr. Radhakrishnan",
    feedback: "Fully approved. Good luck representing the college!",
    details: {
      "Activity Type": "On Duty (OD)",
      "Start Date": "2026-06-06",
      "End Date": "2026-06-08",
      "Total Class Hours Missed": "24 Hours",
      "Advisor assigned": "Dr. Anand"
    },
    file: "hackathon_invite_letter.pdf",
    history: [
      { title: "Submitted", desc: "Siddharth Sharma submitted request", time: "2026-06-01 09:30 AM", status: "completed" },
      { title: "Advisor Review", desc: "Dr. Anand approved and forwarded to HoD", time: "2026-06-01 02:15 PM", status: "completed" },
      { title: "HoD Final Approval", desc: "Dr. Radhakrishnan granted final sign-off", time: "2026-06-02 11:00 AM", status: "completed" }
    ],
    chat: [
      { sender: "faculty", text: "Please attach the official selection email snapshot.", time: "2026-06-01 11:15 AM" },
      { sender: "student", text: "I have uploaded the invitation PDF as the supporting document. Please review.", time: "2026-06-01 01:45 PM" }
    ]
  },
  {
    id: "REQ-1002",
    category: "event",
    title: "AI Club Seminar Hall Booking & AV Equipment Request",
    date: "2026-06-03",
    requester: "Siddharth Sharma",
    roll: "CS-2023-42",
    dept: "Computer Science",
    status: "under-review",
    reason: "Conducting a hands-on workshop on Large Language Models and Agentic AI for third-year students.",
    advisor: "Dr. Anand",
    hod: "Dr. Radhakrishnan",
    feedback: "",
    details: {
      "Event Name": "Agentic AI Workshop",
      "Host Club": "AI & Robotics Club",
      "Venue": "Seminar Hall Alpha (Main)",
      "Estimated Attendance": "120 Students",
      "Required Budget": "$150 (Refreshments)",
      "Start Date": "2026-06-12",
      "End Date": "2026-06-12"
    },
    file: "workshop_agenda.pdf",
    history: [
      { title: "Submitted", desc: "Siddharth Sharma submitted request", time: "2026-06-03 10:00 AM", status: "completed" },
      { title: "Advisor Review", desc: "Dr. Anand reviewed and forwarded to HoD", time: "2026-06-03 04:30 PM", status: "completed" },
      { title: "HoD Final Approval", desc: "Awaiting final decision from HoD Dr. Radhakrishnan", time: "Pending", status: "active" }
    ],
    chat: [
      { sender: "faculty", text: "Have you confirmed the availability of Seminar Hall Alpha with the admin desk?", time: "2026-06-03 02:00 PM" },
      { sender: "student", text: "Yes, professor. The slot from 2 PM to 5 PM is vacant on Friday.", time: "2026-06-03 03:15 PM" }
    ]
  },
  {
    id: "REQ-1003",
    category: "lab",
    title: "Out-of-Hours Access to Advanced Robotics Lab",
    date: "2026-06-04",
    requester: "Neha Gupta",
    roll: "EC-2024-18",
    dept: "Electronics & Comm.",
    status: "pending",
    reason: "Need access to the soldering station and 3D printing equipment for the upcoming drone chassis fabrication.",
    advisor: "Dr. Anand",
    hod: "Dr. Radhakrishnan",
    feedback: "",
    details: {
      "Facility Requested": "Advanced Robotics Lab (Room 304)",
      "Access Date": "2026-06-05",
      "Access Time": "06:00 PM - 09:00 PM",
      "Duration": "3 Hours",
      "Lab Supervisor": "Prof. Mehra",
      "Start Date": "2026-06-05",
      "End Date": "2026-06-05"
    },
    file: "project_schematics.png",
    history: [
      { title: "Submitted", desc: "Neha Gupta submitted request", time: "2026-06-04 08:30 AM", status: "completed" },
      { title: "Advisor Review", desc: "Awaiting review from Advisor Dr. Anand", time: "Pending", status: "active" },
      { title: "HoD Final Approval", desc: "Awaiting final decision from HoD", time: "Pending", status: "pending" }
    ],
    chat: []
  },
  {
    id: "REQ-1004",
    category: "cert",
    title: "Application for Bonafide Certificate (Education Loan)",
    date: "2026-06-04",
    requester: "Rohan Varma",
    roll: "ME-2023-88",
    dept: "Mechanical Eng.",
    status: "pending",
    reason: "Applying for state education loan renewal. Bank requires a fresh bonafide certificate confirming current year enrollment.",
    advisor: "Prof. Mehra",
    hod: "Dr. Radhakrishnan",
    feedback: "",
    details: {
      "Document Type": "Bonafide Certificate",
      "Copies Needed": "2 Official Copies",
      "Urgent Processing": "Yes (Required by bank before Friday)",
      "Purpose": "SBI Student Loan Renewal",
      "Start Date": "2026-06-18",
      "End Date": "2026-06-18"
    },
    file: "",
    history: [
      { title: "Submitted", desc: "Rohan Varma submitted request", time: "2026-06-04 11:20 AM", status: "completed" },
      { title: "Advisor Review", desc: "Awaiting review from Advisor Prof. Mehra", time: "Pending", status: "active" },
      { title: "HoD Final Approval", desc: "Awaiting final decision from HoD", time: "Pending", status: "pending" }
    ],
    chat: []
  }
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, text: "Your request REQ-1001 for National Hackathon OD has been fully approved.", time: "2026-06-02 11:05 AM", unread: true },
  { id: 2, text: "Advisor Dr. Anand forwarded your workshop venue request REQ-1002 to HoD.", time: "2026-06-03 04:31 PM", unread: true },
  { id: 3, text: "Welcome to ApproveX. Start submitting leave & activity forms.", time: "2026-06-01 09:00 AM", unread: false }
];

// --- APP STATE ENGINE ---
class ApproveXApp {
  constructor() {
    this.requests = JSON.parse(localStorage.getItem('approvex_requests')) || INITIAL_REQUESTS;
    this.notifications = JSON.parse(localStorage.getItem('approvex_notifications')) || INITIAL_NOTIFICATIONS;
    this.currentRole = localStorage.getItem('approvex_role') || 'student';
    this.currentTheme = localStorage.getItem('approvex_theme') || 'dark';
    
    // Student settings customizability
    this.studentSettings = JSON.parse(localStorage.getItem('approvex_student_settings')) || {
      name: "Siddharth Sharma",
      roll: "CS-2023-42",
      dept: "Computer Science",
      advisor: "Dr. Anand"
    };

    this.currentView = 'dashboard';
    this.activeRequestDetail = null;

    // Calendar state
    this.calendarDate = new Date(2026, 5, 4); // June 4, 2026 default
    this.calendarSelectedDate = new Date(2026, 5, 4);

    // Filters
    this.filters = {
      dashSearch: "",
      dashCat: "all",
      archiveSearch: "",
      archiveCat: "all",
      archiveStatus: "all"
    };
  }

  saveToLocalStorage() {
    localStorage.setItem('approvex_requests', JSON.stringify(this.requests));
    localStorage.setItem('approvex_notifications', JSON.stringify(this.notifications));
    localStorage.setItem('approvex_role', this.currentRole);
    localStorage.setItem('approvex_theme', this.currentTheme);
    localStorage.setItem('approvex_student_settings', JSON.stringify(this.studentSettings));
  }

  getCurrentUser() {
    if (this.currentRole === 'student') {
      return { name: this.studentSettings.name, role: "Student", avatar: "S" };
    } else if (this.currentRole === 'advisor') {
      return { name: "Dr. Anand", role: "Faculty Advisor", avatar: "A" };
    } else {
      return { name: "Dr. Radhakrishnan", role: "Head of Dept.", avatar: "H" };
    }
  }

  addRequest(newReq) {
    this.requests.unshift(newReq);
    this.addNotification(`New request ${newReq.id} submitted for approval: ${newReq.title}`);
    this.saveToLocalStorage();
  }

  updateRequest(updatedReq) {
    const idx = this.requests.findIndex(r => r.id === updatedReq.id);
    if (idx !== -1) {
      this.requests[idx] = updatedReq;
      this.saveToLocalStorage();
    }
  }

  addNotification(text) {
    const now = new Date();
    const timeStr = now.toLocaleDateString() + " " + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    this.notifications.unshift({
      id: Date.now(),
      text: text,
      time: timeStr,
      unread: true
    });
    this.saveToLocalStorage();
  }

  getFilteredRequests(view = 'dashboard') {
    return this.requests.filter(r => {
      // Role scoping: students only see their own requests (based on current student settings name)
      if (this.currentRole === 'student' && r.requester !== this.studentSettings.name) {
        return false;
      }
      
      const categoryFilter = view === 'dashboard' ? this.filters.dashCat : this.filters.archiveCat;
      const searchFilter = view === 'dashboard' ? this.filters.dashSearch : this.filters.archiveSearch;
      
      if (categoryFilter !== 'all' && r.category !== categoryFilter) {
        return false;
      }

      if (view === 'archive' && this.filters.archiveStatus !== 'all' && r.status !== this.filters.archiveStatus) {
        return false;
      }

      if (searchFilter) {
        const s = searchFilter.toLowerCase();
        return r.title.toLowerCase().includes(s) || r.id.toLowerCase().includes(s) || r.requester.toLowerCase().includes(s);
      }
      return true;
    });
  }

  getPendingApprovals() {
    if (this.currentRole === 'student') return [];
    if (this.currentRole === 'advisor') {
      return this.requests.filter(r => r.status === 'pending' && r.advisor === 'Dr. Anand');
    }
    if (this.currentRole === 'hod') {
      return this.requests.filter(r => r.status === 'under-review');
    }
    return [];
  }
}

const App = new ApproveXApp();

// --- DOM ELEMENTS CACHE ---
const DOM = {
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  themeIcon: document.getElementById('theme-icon'),
  roleSelector: document.getElementById('role-selector'),
  widgetAvatar: document.getElementById('widget-avatar'),
  widgetUsername: document.getElementById('widget-username'),
  widgetRole: document.getElementById('widget-role'),
  
  // Notification bell elements
  notifBellBtn: document.getElementById('notif-bell-btn'),
  notifBadgeCount: document.getElementById('notif-badge-count'),
  notifDropdown: document.getElementById('notif-dropdown'),
  btnMarkNotifRead: document.getElementById('btn-mark-notif-read'),
  notifDropdownList: document.getElementById('notif-dropdown-list'),

  // Page headings
  pageDisplayTitle: document.getElementById('page-display-title'),
  pageDisplaySubtitle: document.getElementById('page-display-subtitle'),
  
  // Navigation elements
  navItems: document.querySelectorAll('.nav-menu .nav-item'),
  navBtnNewReq: document.getElementById('nav-btn-new-req'),
  
  // Dashboard view
  viewDashboard: document.getElementById('view-dashboard'),
  dashboardMetricsGrid: document.getElementById('dashboard-metrics-grid'),
  btnCreateRequestDash: document.getElementById('btn-create-request-dash'),
  dashboardSearch: document.getElementById('dashboard-search'),
  dashboardFilterCategory: document.getElementById('dashboard-filter-category'),
  dashboardRequestsList: document.getElementById('dashboard-requests-list'),
  sidePanelTitle: document.getElementById('side-panel-title'),
  sidePanelDesc: document.getElementById('side-panel-desc'),
  sidePanelQueueList: document.getElementById('side-panel-queue-list'),
  
  // Archive view
  viewAllRequests: document.getElementById('view-all-requests'),
  btnCreateRequestActivity: document.getElementById('btn-create-request-activity'),
  archiveSearch: document.getElementById('archive-search'),
  archiveFilterCategory: document.getElementById('archive-filter-category'),
  archiveFilterStatus: document.getElementById('archive-filter-status'),
  archiveRequestsList: document.getElementById('archive-requests-list'),
  btnExportArchive: document.getElementById('btn-export-archive'),

  // Calendar View Elements
  viewCalendar: document.getElementById('view-calendar'),
  calendarMonthYearLabel: document.getElementById('calendar-month-year-label'),
  calendarGridContainer: document.getElementById('calendar-grid-container'),
  calendarSelectedDateLabel: document.getElementById('calendar-selected-date-label'),
  calendarAgendaList: document.getElementById('calendar-agenda-list'),
  btnPrevMonth: document.getElementById('btn-prev-month'),
  btnNextMonth: document.getElementById('btn-next-month'),

  // Analytics view
  viewAnalytics: document.getElementById('view-analytics'),
  analyticsMetricsGrid: document.getElementById('analytics-metrics-grid'),
  trendChartContainer: document.getElementById('trend-chart-container'),
  trendTooltip: document.getElementById('trend-tooltip'),
  distChartContainer: document.getElementById('distribution-chart-container'),
  distTooltip: document.getElementById('dist-tooltip'),
  distChartLegend: document.getElementById('dist-chart-legend'),
  btnExportAnalytics: document.getElementById('btn-export-analytics'),

  // Settings Panel
  viewSettings: document.getElementById('view-settings'),
  settingsForm: document.getElementById('settings-form'),
  settingsStudentName: document.getElementById('settings-student-name'),
  settingsStudentRoll: document.getElementById('settings-student-roll'),
  settingsStudentDept: document.getElementById('settings-student-dept'),
  settingsStudentAdvisor: document.getElementById('settings-student-advisor'),
  settingsFacultyAuto: document.getElementById('settings-faculty-auto'),
  settingsSysPersistence: document.getElementById('settings-sys-persistence'),
  settingsSysNotifs: document.getElementById('settings-sys-notifs'),

  // Request creation modal wizard
  newRequestModal: document.getElementById('new-request-modal'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  btnCancelModal: document.getElementById('btn-cancel-modal'),
  btnSubmitRequest: document.getElementById('btn-submit-request'),
  newRequestForm: document.getElementById('new-request-form'),
  dynamicFormFields: document.getElementById('dynamic-form-fields'),
  catPickerCards: document.querySelectorAll('.cat-picker-card'),
  formReason: document.getElementById('form-reason'),
  fileDropzone: document.getElementById('file-dropzone-uploader'),
  formFileHidden: document.getElementById('form-file-hidden'),
  uploadedFileIndicator: document.getElementById('uploaded-file-indicator'),
  uploadedFilename: document.getElementById('uploaded-filename'),

  // Detail Drawer elements
  detailsDrawerOverlay: document.getElementById('details-drawer-overlay'),
  detailsDrawer: document.getElementById('details-drawer'),
  btnCloseDrawer: document.getElementById('btn-close-drawer'),
  drawerReqId: document.getElementById('drawer-req-id'),
  drawerTitle: document.getElementById('drawer-title'),
  drawerInfoGrid: document.getElementById('drawer-info-grid'),
  drawerTimeline: document.getElementById('drawer-timeline'),
  drawerChatMessages: document.getElementById('drawer-chat-messages'),
  drawerChatInput: document.getElementById('drawer-chat-input'),
  btnSendChat: document.getElementById('btn-send-chat'),
  drawerActionsPanel: document.getElementById('drawer-actions-panel'),
  drawerActionFeedback: document.getElementById('drawer-action-feedback'),
  btnDrawerApprove: document.getElementById('btn-drawer-approve'),
  btnDrawerReject: document.getElementById('btn-drawer-reject'),
  drawerDocViewerContainer: document.getElementById('drawer-document-viewer-container'),
  drawerDocViewer: document.getElementById('drawer-document-viewer'),

  // Toast & scroll wraps
  toastContainer: document.getElementById('toast-container'),
  mainContentScroll: document.getElementById('main-content-scroll')
};

// --- INITIALIZE UI & VIEW ENGINE ---

function initApp() {
  // Theme Sync
  document.documentElement.setAttribute('data-theme', App.currentTheme);
  updateThemeIcon();

  // Role selector setup
  DOM.roleSelector.value = App.currentRole;
  updateUserWidget();

  // Form profile configuration binders
  DOM.settingsStudentName.value = App.studentSettings.name;
  DOM.settingsStudentRoll.value = App.studentSettings.roll;
  DOM.settingsStudentDept.value = App.studentSettings.dept;
  DOM.settingsStudentAdvisor.value = App.studentSettings.advisor;

  // Swapping setup
  switchView('dashboard');
  
  // Notification UI load
  renderNotificationsList();

  // Add Event Listeners
  setupEventListeners();
}

// Sidebar swapping logic
function switchView(viewName) {
  App.currentView = viewName;
  
  DOM.navItems.forEach(item => {
    if (item.getAttribute('data-view') === viewName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Toggle View Panels
  const views = [DOM.viewDashboard, DOM.viewAllRequests, DOM.viewCalendar, DOM.viewAnalytics, DOM.viewSettings];
  views.forEach(v => v.classList.remove('active-view'));

  if (viewName === 'dashboard') {
    DOM.viewDashboard.classList.add('active-view');
    DOM.pageDisplayTitle.textContent = "Workspace Dashboard";
    DOM.pageDisplaySubtitle.textContent = `Quick overview of day-to-day approvals for ${App.getCurrentUser().name}`;
    renderDashboard();
  } else if (viewName === 'all-requests') {
    DOM.viewAllRequests.classList.add('active-view');
    DOM.pageDisplayTitle.textContent = "My Activity & Archives";
    DOM.pageDisplaySubtitle.textContent = "Track your complete history of college activities and permissions";
    renderArchive();
  } else if (viewName === 'calendar') {
    DOM.viewCalendar.classList.add('active-view');
    DOM.pageDisplayTitle.textContent = "College Schedule & Booking Calendar";
    DOM.pageDisplaySubtitle.textContent = "Visual calendar of leaves, event bookings, and facility access lists";
    renderCalendar();
  } else if (viewName === 'analytics') {
    DOM.viewAnalytics.classList.add('active-view');
    DOM.pageDisplayTitle.textContent = "College Workflow Analytics";
    DOM.pageDisplaySubtitle.textContent = "Detailed breakdown of response times, event volumes, and leave metrics";
    renderAnalyticsView();
  } else if (viewName === 'settings') {
    DOM.viewSettings.classList.add('active-view');
    DOM.pageDisplayTitle.textContent = "Configurations & Profiles";
    DOM.pageDisplaySubtitle.textContent = "Customize the student information, advisor routes, and system properties";
  }

  DOM.mainContentScroll.scrollTop = 0;
}

// User Profile widgets in sidebar
function updateUserWidget() {
  const user = App.getCurrentUser();
  DOM.widgetAvatar.textContent = user.avatar;
  DOM.widgetUsername.textContent = user.name;
  DOM.widgetRole.textContent = user.role;

  const avatarColors = {
    student: "var(--primary)",
    advisor: "var(--warning)",
    hod: "var(--success)"
  };
  DOM.widgetAvatar.style.background = avatarColors[App.currentRole];
}

// --- NOTIFICATIONS SYSTEM ---

function renderNotificationsList() {
  const unreadCount = App.notifications.filter(n => n.unread).length;
  
  if (unreadCount > 0) {
    DOM.notifBadgeCount.textContent = unreadCount;
    DOM.notifBadgeCount.style.display = 'flex';
  } else {
    DOM.notifBadgeCount.style.display = 'none';
  }

  if (App.notifications.length === 0) {
    DOM.notifDropdownList.innerHTML = `
      <div style="padding:24px; text-align:center; color:var(--text-muted); font-size:0.8rem;">
        <i class="fa-solid fa-bell-slash" style="font-size:1.5rem; margin-bottom:8px; display:block;"></i>
        No notifications
      </div>
    `;
    return;
  }

  const catIcons = {
    leave: "fa-calendar-minus",
    event: "fa-landmark",
    lab: "fa-flask",
    cert: "fa-file-invoice"
  };

  DOM.notifDropdownList.innerHTML = App.notifications.map(n => {
    return `
      <div class="notif-item ${n.unread ? 'unread' : ''}" data-id="${n.id}">
        <div class="notif-item-icon" style="background:var(--bg-card); color:var(--primary);">
          <i class="fa-solid fa-bell"></i>
        </div>
        <div class="notif-item-content">
          <span class="notif-item-text">${n.text}</span>
          <span class="notif-item-time">${n.time}</span>
        </div>
      </div>
    `;
  }).join('');

  DOM.notifDropdownList.querySelectorAll('.notif-item').forEach(item => {
    item.addEventListener('click', () => {
      const notifId = parseInt(item.getAttribute('data-id'));
      const notif = App.notifications.find(n => n.id === notifId);
      if (notif) {
        notif.unread = false;
        App.saveToLocalStorage();
        renderNotificationsList();
        
        // Extract REQ-xxxx ID if found in text to open drawer
        const match = notif.text.match(/REQ-\d+/);
        if (match) {
          openRequestDetails(match[0]);
          DOM.notifDropdown.classList.remove('open');
        }
      }
    });
  });
}

function markAllNotificationsRead() {
  App.notifications.forEach(n => n.unread = false);
  App.saveToLocalStorage();
  renderNotificationsList();
  showToast("All notifications marked as read.", "info");
}

// --- RENDER DASHBOARD & ARCHIVE ---

function renderDashboard() {
  renderKPIs(DOM.dashboardMetricsGrid);
  renderRequestsList(DOM.dashboardRequestsList, 'dashboard');
  renderSideQueue();
}

function renderArchive() {
  renderRequestsList(DOM.archiveRequestsList, 'archive');
}

function renderAnalyticsView() {
  renderKPIs(DOM.analyticsMetricsGrid, true);
  drawAnalyticsCharts();
}

// Render KPI Summary blocks
function renderKPIs(targetElement, isFullPage = false) {
  const reqs = App.requests;
  let stats = {};

  if (App.currentRole === 'student') {
    const studentReqs = reqs.filter(r => r.requester === App.studentSettings.name);
    stats = {
      total: studentReqs.length,
      approved: studentReqs.filter(r => r.status === 'approved').length,
      pending: studentReqs.filter(r => r.status === 'pending' || r.status === 'under-review').length,
      rejected: studentReqs.filter(r => r.status === 'rejected').length
    };

    targetElement.innerHTML = `
      <div class="metric-card violet">
        <div class="metric-header">
          <span class="metric-title">Total Submissions</span>
          <div class="metric-icon"><i class="fa-solid fa-folder-open"></i></div>
        </div>
        <div class="metric-value">${stats.total}</div>
        <div class="metric-footer"><span class="metric-trend up"><i class="fa-solid fa-arrow-trend-up"></i> Lifetime</span> active count</div>
      </div>
      <div class="metric-card emerald">
        <div class="metric-header">
          <span class="metric-title">Approved Permissions</span>
          <div class="metric-icon"><i class="fa-solid fa-circle-check"></i></div>
        </div>
        <div class="metric-value">${stats.approved}</div>
        <div class="metric-footer"><span class="metric-trend up">${stats.total ? Math.round((stats.approved / stats.total) * 100) : 0}%</span> Success Rate</div>
      </div>
      <div class="metric-card amber">
        <div class="metric-header">
          <span class="metric-title">Pending Route</span>
          <div class="metric-icon"><i class="fa-solid fa-hourglass-half"></i></div>
        </div>
        <div class="metric-value">${stats.pending}</div>
        <div class="metric-footer">Awaiting review chain</div>
      </div>
      <div class="metric-card sky">
        <div class="metric-header">
          <span class="metric-title">Rejected Claims</span>
          <div class="metric-icon"><i class="fa-solid fa-circle-xmark"></i></div>
        </div>
        <div class="metric-value">${stats.rejected}</div>
        <div class="metric-footer">Requires editing or re-upload</div>
      </div>
    `;
  } else {
    // Reviewer analytics
    const pendingCount = App.getPendingApprovals().length;
    const totalDeptCount = reqs.length;
    const approvedDeptCount = reqs.filter(r => r.status === 'approved').length;
    const activeLabsCount = reqs.filter(r => r.category === 'lab' && r.status === 'approved').length;

    targetElement.innerHTML = `
      <div class="metric-card violet">
        <div class="metric-header">
          <span class="metric-title">My Queue Actions</span>
          <div class="metric-icon"><i class="fa-solid fa-bell"></i></div>
        </div>
        <div class="metric-value">${pendingCount}</div>
        <div class="metric-footer"><span class="metric-trend down"><i class="fa-solid fa-exclamation-circle"></i> High Priority</span> requires action</div>
      </div>
      <div class="metric-card emerald">
        <div class="metric-header">
          <span class="metric-title">Approved College Activities</span>
          <div class="metric-icon"><i class="fa-solid fa-calendar-check"></i></div>
        </div>
        <div class="metric-value">${approvedDeptCount}</div>
        <div class="metric-footer"><span class="metric-trend up">${totalDeptCount ? Math.round((approvedDeptCount / totalDeptCount) * 100) : 0}%</span> total college approvals</div>
      </div>
      <div class="metric-card amber">
        <div class="metric-header">
          <span class="metric-title">Total Logs Database</span>
          <div class="metric-icon"><i class="fa-solid fa-database"></i></div>
        </div>
        <div class="metric-value">${totalDeptCount}</div>
        <div class="metric-footer">Awaiting / Completed workflows</div>
      </div>
      <div class="metric-card sky">
        <div class="metric-header">
          <span class="metric-title">Approved Lab Access</span>
          <div class="metric-icon"><i class="fa-solid fa-flask"></i></div>
        </div>
        <div class="metric-value">${activeLabsCount}</div>
        <div class="metric-footer">Allocated lab bookings</div>
      </div>
    `;
  }
}

// Request table rendering
function renderRequestsList(targetElement, viewMode) {
  const filtered = App.getFilteredRequests(viewMode);
  
  if (filtered.length === 0) {
    targetElement.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-folder-open"></i>
        <div class="empty-state-title">No Requests Found</div>
        <p>No activity permission requests match filters.</p>
      </div>
    `;
    return;
  }

  const catStyles = {
    leave: { icon: "fa-calendar-minus", class: "cat-leave" },
    event: { icon: "fa-landmark", class: "cat-event" },
    lab: { icon: "fa-flask", class: "cat-lab" },
    cert: { icon: "fa-file-invoice", class: "cat-cert" }
  };

  targetElement.innerHTML = filtered.map(r => {
    const style = catStyles[r.category] || { icon: "fa-file", class: "cat-leave" };
    
    let statusText = r.status.replace('-', ' ');
    if (r.status === 'pending') statusText = 'Pending Advisor';
    if (r.status === 'under-review') statusText = 'Pending HoD';

    return `
      <div class="request-row-card" data-id="${r.id}">
        <div class="req-left">
          <div class="req-icon-container ${style.class}">
            <i class="fa-solid ${style.icon}"></i>
          </div>
          <div class="req-meta">
            <h4 class="req-title">${r.title}</h4>
            <div class="req-details-row">
              <span><i class="fa-solid fa-user"></i> ${r.requester} (${r.dept})</span>
              <span><i class="fa-solid fa-hashtag"></i> ${r.id}</span>
              <span><i class="fa-solid fa-calendar"></i> ${r.date}</span>
            </div>
          </div>
        </div>
        
        <div class="req-right">
          <span class="badge ${r.status}">${statusText}</span>
          <i class="fa-solid fa-chevron-right req-arrow"></i>
        </div>
      </div>
    `;
  }).join('');

  targetElement.querySelectorAll('.request-row-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      openRequestDetails(id);
    });
  });
}

function renderSideQueue() {
  const pending = App.getPendingApprovals();
  
  if (App.currentRole === 'student') {
    DOM.sidePanelTitle.innerHTML = `<i class="fa-solid fa-circle-info" style="color: var(--primary);"></i>Student Guidelines`;
    DOM.sidePanelDesc.textContent = "Important info about submission deadlines";
    
    DOM.sidePanelQueueList.innerHTML = `
      <div class="board-section" style="padding: 16px; border-radius: var(--border-radius-md); font-size: 0.8rem; line-height: 1.5; display: flex; flex-direction: column; gap: 12px; background: rgba(255,255,255,0.01);">
        <div>
          <strong style="color: var(--primary);"><i class="fa-solid fa-clock"></i> Leave Requests</strong>
          <p style="margin-top: 4px; color: var(--text-muted);">Must be submitted at least 24 hours prior. Medical leaves require doctor certificates.</p>
        </div>
        <div>
          <strong style="color: var(--warning);"><i class="fa-solid fa-landmark"></i> Club Events</strong>
          <p style="margin-top: 4px; color: var(--text-muted);">Seminar halls must be booked 3 days in advance. Requires budget approval from HoD.</p>
        </div>
        <div>
          <strong style="color: var(--success);"><i class="fa-solid fa-shield-halved"></i> Lab Safety</strong>
          <p style="margin-top: 4px; color: var(--text-muted);">Out-of-hours lab access requires supervisor sign-off on safety guidelines.</p>
        </div>
      </div>
    `;
    return;
  }

  DOM.sidePanelTitle.innerHTML = `<i class="fa-solid fa-bell" style="color: var(--warning);"></i>Actions Queue`;
  DOM.sidePanelDesc.textContent = "Items awaiting your immediate sign-off";

  if (pending.length === 0) {
    DOM.sidePanelQueueList.innerHTML = `
      <div class="empty-state" style="padding: 30px 10px;">
        <i class="fa-solid fa-circle-check" style="font-size: 2rem; padding: 16px; color: var(--success);"></i>
        <div class="empty-state-title" style="font-size: 0.95rem;">You're All Caught Up!</div>
        <p style="font-size: 0.75rem;">No pending approvals remaining in your queue.</p>
      </div>
    `;
    return;
  }

  DOM.sidePanelQueueList.innerHTML = pending.map(r => {
    return `
      <div class="pending-card-small" data-id="${r.id}">
        <div class="pc-header">
          <div class="pc-user-avatar">${r.requester.charAt(0)}</div>
          <div class="pc-meta">
            <span class="pc-user-name">${r.requester}</span>
            <span class="pc-user-dept">${r.roll} | ${r.dept}</span>
          </div>
        </div>
        <div class="pc-details">
          <span class="pc-type-tag">${r.category} request</span>
          <p style="font-weight: 500; font-size: 0.82rem; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
            ${r.title}
          </p>
        </div>
        <div class="pc-actions">
          <button class="pc-btn reject" data-action="reject" data-id="${r.id}"><i class="fa-solid fa-xmark"></i> Reject</button>
          <button class="pc-btn approve" data-action="approve" data-id="${r.id}"><i class="fa-solid fa-check"></i> Approve</button>
        </div>
      </div>
    `;
  }).join('');

  DOM.sidePanelQueueList.querySelectorAll('.pc-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = btn.getAttribute('data-action');
      const id = btn.getAttribute('data-id');
      
      if (action === 'approve') {
        quickApprove(id);
      } else {
        openRequestDetails(id);
        setTimeout(() => {
          DOM.drawerActionFeedback.focus();
          showToast("Please enter decision comment before rejecting.", "info");
        }, 300);
      }
    });
  });

  DOM.sidePanelQueueList.querySelectorAll('.pending-card-small').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      openRequestDetails(id);
    });
  });
}

// --- INTERACTIVE CALENDAR ENGINE ---

function renderCalendar() {
  const date = App.calendarDate;
  const year = date.getFullYear();
  const month = date.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  DOM.calendarMonthYearLabel.textContent = `${monthNames[month]} ${year}`;

  const firstDayIndex = new Date(year, month, 1).getDay();
  const lastDay = new Date(year, month + 1, 0).getDate();
  const prevLastDay = new Date(year, month, 0).getDate();

  // Grid headers
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let calendarHtml = days.map(d => `<div class="calendar-header-day">${d}</div>`).join('');

  // Previous month dates pad
  for (let i = firstDayIndex; i > 0; i--) {
    const dVal = prevLastDay - i + 1;
    calendarHtml += `<div class="calendar-cell different-month"><span class="calendar-cell-date">${dVal}</span></div>`;
  }

  // Active month dates
  for (let i = 1; i <= lastDay; i++) {
    const currentDate = new Date(year, month, i);
    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    
    // Check for approved requests on this day
    const dayEvents = App.requests.filter(r => {
      if (r.status !== 'approved') return false;
      const start = r.details["Start Date"] || r.details["Access Date"];
      const end = r.details["End Date"] || r.details["Access Date"];
      if (!start) return false;
      
      return dateString >= start && dateString <= end;
    });

    const isToday = i === 4 && month === 5 && year === 2026; // June 4 today simulation
    const isSelected = App.calendarSelectedDate && 
                       App.calendarSelectedDate.getDate() === i && 
                       App.calendarSelectedDate.getMonth() === month && 
                       App.calendarSelectedDate.getFullYear() === year;

    // Dots indicator based on categories
    let dotsHtml = "";
    if (dayEvents.length > 0) {
      dotsHtml = `<div class="calendar-cell-dots">`;
      dayEvents.forEach(evt => {
        dotsHtml += `<span class="calendar-cell-dot dot-${evt.category}"></span>`;
      });
      dotsHtml += `</div>`;
    }

    calendarHtml += `
      <div class="calendar-cell ${isToday ? 'today' : ''} ${isSelected ? 'active-selected' : ''}" data-date="${dateString}" data-day="${i}">
        <span class="calendar-cell-date">${i}</span>
        ${dotsHtml}
      </div>
    `;
  }

  DOM.calendarGridContainer.innerHTML = calendarHtml;

  // Bind clicks
  DOM.calendarGridContainer.querySelectorAll('.calendar-cell').forEach(cell => {
    if (cell.classList.contains('different-month')) return;
    
    cell.addEventListener('click', () => {
      const day = parseInt(cell.getAttribute('data-day'));
      App.calendarSelectedDate = new Date(year, month, day);
      
      // Toggle highlights
      DOM.calendarGridContainer.querySelectorAll('.calendar-cell').forEach(c => c.classList.remove('active-selected'));
      cell.classList.add('active-selected');
      
      renderCalendarAgendaList();
    });
  });

  renderCalendarAgendaList();
}

function renderCalendarAgendaList() {
  const sel = App.calendarSelectedDate;
  if (!sel) return;

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  DOM.calendarSelectedDateLabel.textContent = sel.toLocaleDateString("en-US", options);

  const dateString = `${sel.getFullYear()}-${String(sel.getMonth() + 1).padStart(2, '0')}-${String(sel.getDate()).padStart(2, '0')}`;

  const dayEvents = App.requests.filter(r => {
    if (r.status !== 'approved') return false;
    const start = r.details["Start Date"] || r.details["Access Date"];
    const end = r.details["End Date"] || r.details["Access Date"];
    if (!start) return false;
    
    return dateString >= start && dateString <= end;
  });

  if (dayEvents.length === 0) {
    DOM.calendarAgendaList.innerHTML = `
      <div style="padding:32px; text-align:center; color:var(--text-muted); font-size:0.8rem;">
        <i class="fa-solid fa-calendar-xmark" style="font-size:1.8rem; margin-bottom:8px; display:block;"></i>
        No approved events or leaves scheduled on this day.
      </div>
    `;
    return;
  }

  DOM.calendarAgendaList.innerHTML = dayEvents.map(evt => {
    const timeVal = evt.details["Access Time"] || "All-Day Permission";
    return `
      <div class="calendar-agenda-item" data-id="${evt.id}">
        <div class="calendar-agenda-item-left bar-${evt.category}"></div>
        <div class="calendar-agenda-item-body">
          <h4 class="calendar-agenda-item-title">${evt.title}</h4>
          <span class="calendar-agenda-item-time"><i class="fa-solid fa-clock"></i> ${timeVal}</span>
          <span class="calendar-agenda-item-time"><i class="fa-solid fa-circle-user"></i> ${evt.requester} (${evt.dept})</span>
        </div>
      </div>
    `;
  }).join('');

  DOM.calendarAgendaList.querySelectorAll('.calendar-agenda-item').forEach(item => {
    item.addEventListener('click', () => {
      openRequestDetails(item.getAttribute('data-id'));
    });
  });
}

// --- WIZARD FORM (NEW REQUEST MODAL) ---

let activeSelectedCategory = 'leave';

function updateFormFields(category) {
  activeSelectedCategory = category;
  
  DOM.catPickerCards.forEach(c => {
    if (c.getAttribute('data-category') === category) {
      c.classList.add('selected');
    } else {
      c.classList.remove('selected');
    }
  });

  let fieldsHtml = "";
  
  if (category === 'leave') {
    fieldsHtml = `
      <div class="form-group-grid">
        <div>
          <label class="form-control-label" for="form-leave-type">Leave / OD Type</label>
          <select id="form-leave-type" class="form-select-native" required>
            <option value="Personal Leave">Personal Leave</option>
            <option value="Sick Leave">Sick Leave</option>
            <option value="On Duty (OD)">On Duty (OD)</option>
          </select>
        </div>
        <div>
          <label class="form-control-label" for="form-leave-hours">Total Days/Hours</label>
          <input type="text" id="form-leave-hours" class="form-input" placeholder="E.g., 2 Days or 6 Hours" required>
        </div>
      </div>
      <div class="form-group-grid">
        <div>
          <label class="form-control-label" for="form-start-date">Start Date</label>
          <input type="date" id="form-start-date" class="form-input" required>
        </div>
        <div>
          <label class="form-control-label" for="form-end-date">End Date</label>
          <input type="date" id="form-end-date" class="form-input" required>
        </div>
      </div>
      <div class="form-group-full">
        <label class="form-control-label" for="form-advisor">Select Mentor/Faculty Advisor</label>
        <select id="form-advisor" class="form-select-native">
          <option value="Dr. Anand">Dr. Anand (Computer Science)</option>
          <option value="Prof. Mehra">Prof. Mehra (Mechanical Eng.)</option>
        </select>
      </div>
    `;
  } else if (category === 'event') {
    fieldsHtml = `
      <div class="form-group-full">
        <label class="form-control-label" for="form-event-name">Event Title / Description</label>
        <input type="text" id="form-event-name" class="form-input" placeholder="E.g., Annual Tech Fest Seminar" required>
      </div>
      <div class="form-group-grid">
        <div>
          <label class="form-control-label" for="form-event-club">Hosting Club / Dept</label>
          <input type="text" id="form-event-club" class="form-input" placeholder="E.g., AI Club" required>
        </div>
        <div>
          <label class="form-control-label" for="form-event-venue">Requested Venue</label>
          <select id="form-event-venue" class="form-select-native" required>
            <option value="Seminar Hall Alpha (Main)">Seminar Hall Alpha (Main)</option>
            <option value="Mini Auditorium">Mini Auditorium</option>
            <option value="ECE Dept Conference Hall">ECE Dept Conference Hall</option>
          </select>
        </div>
      </div>
      <div class="form-group-grid">
        <div>
          <label class="form-control-label" for="form-event-start">Event Start Date</label>
          <input type="date" id="form-event-start" class="form-input" required>
        </div>
        <div>
          <label class="form-control-label" for="form-event-budget">Required Budget ($)</label>
          <input type="number" id="form-event-budget" class="form-input" placeholder="E.g., 150" required>
        </div>
      </div>
    `;
  } else if (category === 'lab') {
    fieldsHtml = `
      <div class="form-group-full">
        <label class="form-control-label" for="form-lab-name">Lab / Research Facility</label>
        <select id="form-lab-name" class="form-select-native" required>
          <option value="Advanced Robotics Lab (Room 304)">Advanced Robotics Lab (Room 304)</option>
          <option value="AI & Deep Learning Center">AI & Deep Learning Center</option>
          <option value="VLSI Systems Design Room">VLSI Systems Design Room</option>
        </select>
      </div>
      <div class="form-group-grid">
        <div>
          <label class="form-control-label" for="form-lab-date">Access Date</label>
          <input type="date" id="form-lab-date" class="form-input" required>
        </div>
        <div>
          <label class="form-control-label" for="form-lab-duration">Access Timing / Duration</label>
          <input type="text" id="form-lab-duration" class="form-input" placeholder="E.g., 5 PM - 8 PM (3 hrs)" required>
        </div>
      </div>
    `;
  } else if (category === 'cert') {
    fieldsHtml = `
      <div class="form-group-grid">
        <div>
          <label class="form-control-label" for="form-cert-type">Certificate / Document Type</label>
          <select id="form-cert-type" class="form-select-native" required>
            <option value="Bonafide Certificate">Bonafide Certificate</option>
            <option value="LOR (Letter of Recommendation)">LOR (Letter of Recommendation)</option>
            <option value="Official Transcript Request">Official Transcript Request</option>
          </select>
        </div>
        <div>
          <label class="form-control-label" for="form-cert-copies">No. of Copies Needed</label>
          <input type="number" id="form-cert-copies" class="form-input" min="1" max="5" value="1" required>
        </div>
      </div>
      <div class="form-group-full">
        <label class="form-control-label" style="display: flex; align-items: center; gap: 8px; margin-top:8px;">
          <input type="checkbox" id="form-cert-urgent" style="width: 18px; height: 18px; cursor: pointer;">
          Request Urgent Processing (Sign-off within 24 hours)
        </label>
      </div>
    `;
  }

  DOM.dynamicFormFields.innerHTML = fieldsHtml;
}

function openModal() {
  DOM.newRequestModal.classList.add('open');
  updateFormFields('leave');
  DOM.newRequestForm.reset();
  DOM.uploadedFileIndicator.style.display = 'none';
}

function closeModal() {
  DOM.newRequestModal.classList.remove('open');
}

function submitRequestForm(e) {
  e.preventDefault();
  
  const category = activeSelectedCategory;
  const reason = DOM.formReason.value;
  
  if (!reason.trim()) {
    showToast("Please provide description reason.", "warning");
    return;
  }

  const details = {};
  let title = "";

  if (category === 'leave') {
    const leaveType = document.getElementById('form-leave-type').value;
    const start = document.getElementById('form-start-date').value;
    const end = document.getElementById('form-end-date').value;
    const hours = document.getElementById('form-leave-hours').value;
    const advisorVal = document.getElementById('form-advisor').value;

    title = `${leaveType} Permission Request`;
    details["Activity Type"] = leaveType;
    details["Start Date"] = start;
    details["End Date"] = end;
    details["Total Class Hours Missed"] = hours;
    details["Advisor assigned"] = advisorVal;
  } else if (category === 'event') {
    const eventName = document.getElementById('form-event-name').value;
    const club = document.getElementById('form-event-club').value;
    const venue = document.getElementById('form-event-venue').value;
    const start = document.getElementById('form-event-start').value;
    const budget = document.getElementById('form-event-budget').value;

    title = `Event: ${eventName} at ${venue}`;
    details["Event Name"] = eventName;
    details["Host Club"] = club;
    details["Venue"] = venue;
    details["Required Budget"] = `$${budget}`;
    details["Start Date"] = start;
    details["End Date"] = start;
  } else if (category === 'lab') {
    const lab = document.getElementById('form-lab-name').value;
    const date = document.getElementById('form-lab-date').value;
    const duration = document.getElementById('form-lab-duration').value;
    
    title = `Lab Access: ${lab}`;
    details["Facility Requested"] = lab;
    details["Access Date"] = date;
    details["Duration"] = duration;
    details["Lab Supervisor"] = "Prof. Mehra";
    details["Start Date"] = date;
    details["End Date"] = date;
  } else if (category === 'cert') {
    const docType = document.getElementById('form-cert-type').value;
    const copies = document.getElementById('form-cert-copies').value;
    const urgent = document.getElementById('form-cert-urgent').checked ? "Yes" : "No";

    title = `Certificate Application: ${docType}`;
    details["Document Type"] = docType;
    details["Copies Needed"] = `${copies} Official Copies`;
    details["Urgent Processing"] = urgent;
    
    // Simulate certificates today
    const todayStr = new Date().toISOString().split('T')[0];
    details["Start Date"] = todayStr;
    details["End Date"] = todayStr;
  }

  const hasAttachedFile = DOM.uploadedFileIndicator.style.display === 'block';
  const fileName = hasAttachedFile ? DOM.uploadedFilename.textContent : "";
  const randomId = "REQ-" + Math.floor(1000 + Math.random() * 9000);
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];

  const newReq = {
    id: randomId,
    category: category,
    title: title,
    date: dateStr,
    requester: App.studentSettings.name,
    roll: App.studentSettings.roll,
    dept: App.studentSettings.dept,
    status: "pending",
    reason: reason,
    advisor: "Dr. Anand",
    hod: "Dr. Radhakrishnan",
    feedback: "",
    details: details,
    file: fileName,
    history: [
      { title: "Submitted", desc: `${App.studentSettings.name} submitted request`, time: `${dateStr} 10:00 AM`, status: "completed" },
      { title: "Advisor Review", desc: "Awaiting review from Advisor Dr. Anand", time: "Pending", status: "active" },
      { title: "HoD Final Approval", desc: "Awaiting final decision from HoD Dr. Radhakrishnan", time: "Pending", status: "pending" }
    ],
    chat: []
  };

  App.addRequest(newReq);
  closeModal();
  renderDashboard();
  renderArchive();
  renderCalendar();
  showToast(`Successfully submitted request ${randomId}!`, "success");
}

// --- DOCUMENT VISUAL PREVIEW GENERATOR ---

function renderDocumentPreview(req) {
  if (!req.file) {
    DOM.drawerDocViewerContainer.style.display = 'none';
    return;
  }

  DOM.drawerDocViewerContainer.style.display = 'block';

  let previewContent = "";

  if (req.category === 'leave') {
    previewContent = `
      <div class="doc-preview-card">
        <div class="doc-preview-watermark">MEDICAL</div>
        <div class="doc-preview-header">
          <div class="doc-preview-logo" style="background:#ef4444;"><i class="fa-solid fa-square-h"></i></div>
          <div class="doc-preview-org">
            <span class="doc-preview-org-name">City Healthcare Clinic</span>
            <span class="doc-preview-org-sub">Medical Certificate of Fitness</span>
          </div>
        </div>
        <div class="doc-preview-body">
          <p><strong>To Whom It May Concern,</strong></p>
          <p>This is to certify that student <strong>${req.requester}</strong> was under our care and treatment from <strong>${req.details["Start Date"] || "N/A"}</strong> to <strong>${req.details["End Date"] || "N/A"}</strong>.</p>
          <p>The student was suffering from viral symptoms and was advised complete rest during this period.</p>
        </div>
        <div class="doc-preview-signatures">
          <span>Date: ${req.date}</span>
          <span style="font-style:italic;">Signed: Dr. S. K. Roy (Chief Medical Officer)</span>
        </div>
      </div>
    `;
  } else if (req.category === 'event') {
    previewContent = `
      <div class="doc-preview-card">
        <div class="doc-preview-watermark">AGENDA</div>
        <div class="doc-preview-header">
          <div class="doc-preview-logo" style="background:#f59e0b;"><i class="fa-solid fa-landmark"></i></div>
          <div class="doc-preview-org">
            <span class="doc-preview-org-name">${req.details["Host Club"] || "Student Club"}</span>
            <span class="doc-preview-org-sub">Official Event Agenda Proposals</span>
          </div>
        </div>
        <div class="doc-preview-body">
          <p><strong>Subject: Proposed Event Agenda for Seminar Hall Booking</strong></p>
          <p>Event Title: <strong>${req.details["Event Name"] || "Workshop"}</strong></p>
          <p>Target strength: <strong>${req.details["Estimated Attendance"] || "100"}</strong>. Proposed Budget: <strong>${req.details["Required Budget"] || "$0"}</strong>.</p>
          <p>Agenda Includes: Guest introduction, Hands-on software design lab setups, group Q&A session, and coffee refreshments.</p>
        </div>
        <div class="doc-preview-signatures">
          <span>Sponsor: ${req.requester}</span>
          <span style="font-weight:700;">Host: Student Activities Board</span>
        </div>
      </div>
    `;
  } else {
    // default/other
    previewContent = `
      <div class="doc-preview-card">
        <div class="doc-preview-watermark">SUPPORT</div>
        <div class="doc-preview-header">
          <div class="doc-preview-logo"><i class="fa-solid fa-file-invoice"></i></div>
          <div class="doc-preview-org">
            <span class="doc-preview-org-name">Technical Attachments</span>
            <span class="doc-preview-org-sub">${req.file}</span>
          </div>
        </div>
        <div class="doc-preview-body">
          <p><strong>Document ID:</strong> ${req.id}-ATTACH</p>
          <p><strong>Brief description:</strong> Project schematic drawing, course flyer, or formal invoice submitted alongside activity clearance.</p>
          <div style="background:#f3f4f6; border-radius:4px; height:60px; display:flex; align-items:center; justify-content:center; border:1px solid #d1d5db;">
            <span style="font-size:0.75rem; color:#6b7280; font-family:monospace;"><i class="fa-solid fa-image"></i> Mock Schematic Layout Loaded</span>
          </div>
        </div>
        <div class="doc-preview-signatures">
          <span>Uploader: ${req.requester}</span>
          <span>Verified Secure</span>
        </div>
      </div>
    `;
  }

  DOM.drawerDocViewer.innerHTML = previewContent;
}

// --- OPEN DETAILS DRAWER ---

function openRequestDetails(reqId) {
  const req = App.requests.find(r => r.id === reqId);
  if (!req) return;

  App.activeRequestDetail = req;

  DOM.drawerReqId.textContent = req.id;
  DOM.drawerTitle.textContent = req.title;

  let infoHtml = `
    <div class="info-item" style="grid-column: span 2;">
      <span class="info-label">Requester Student</span>
      <span class="info-value" style="font-size: 1.05rem; display: flex; align-items: center; gap: 8px;">
        <i class="fa-solid fa-circle-user" style="color: var(--primary);"></i>
        ${req.requester} (${req.roll})
      </span>
    </div>
    <div class="info-item">
      <span class="info-label">Department</span>
      <span class="info-value">${req.dept}</span>
    </div>
    <div class="info-item">
      <span class="info-label">Submission Date</span>
      <span class="info-value">${req.date}</span>
    </div>
    <div class="info-item" style="grid-column: span 2; margin-top: 6px;">
      <span class="info-label">Description / Reason</span>
      <span class="info-value" style="font-weight: 400; line-height: 1.4; color: var(--text-main); font-size: 0.85rem; padding: 12px; background: var(--bg-card); border-radius: var(--border-radius-sm); border: 1px solid var(--border-color);">
        ${req.reason}
      </span>
    </div>
  `;

  for (const [key, value] of Object.entries(req.details)) {
    if (key === 'Start Date' || key === 'End Date') continue; // hide calendar helpers from specs table
    infoHtml += `
      <div class="info-item">
        <span class="info-label">${key}</span>
        <span class="info-value">${value}</span>
      </div>
    `;
  }

  DOM.drawerInfoGrid.innerHTML = infoHtml;

  // Visual preview document
  renderDocumentPreview(req);

  // Router route
  renderDrawerTimeline(req);
  renderDrawerChat(req);
  updateDrawerActionsPanel(req);

  DOM.detailsDrawerOverlay.classList.add('open');
  DOM.detailsDrawer.classList.add('open');
}

function closeDrawer() {
  DOM.detailsDrawerOverlay.classList.remove('open');
  DOM.detailsDrawer.classList.remove('open');
  App.activeRequestDetail = null;
}

function renderDrawerTimeline(req) {
  DOM.drawerTimeline.innerHTML = req.history.map(step => {
    let stepClass = "";
    if (step.status === 'completed') {
      if (req.status === 'rejected' && step.title.toLowerCase().includes('reject')) {
        stepClass = "rejected";
      } else {
        stepClass = "completed";
      }
    } else if (step.status === 'active') {
      stepClass = "active";
    }

    return `
      <div class="timeline-step ${stepClass}">
        <div class="timeline-bullet"></div>
        <div class="timeline-content">
          <div class="timeline-header-row">
            <span class="timeline-title">${step.title}</span>
            <span class="timeline-time">${step.time}</span>
          </div>
          <span class="timeline-desc">${step.desc}</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderDrawerChat(req) {
  if (req.chat.length === 0) {
    DOM.drawerChatMessages.innerHTML = `
      <div class="empty-state" style="padding: 20px; font-size: 0.78rem;">
        <i class="fa-solid fa-comments" style="font-size: 1.5rem; padding: 10px;"></i>
        <p>No queries logged. Enter a message below to start a clarification thread.</p>
      </div>
    `;
    return;
  }

  DOM.drawerChatMessages.innerHTML = req.chat.map(msg => {
    const isStudent = msg.sender === 'student';
    const bubbleClass = isStudent ? 'student' : 'faculty';
    const senderName = isStudent ? req.requester : (msg.sender === 'hod' ? "HoD Dr. Radhakrishnan" : "Dr. Anand");
    
    return `
      <div class="chat-bubble ${bubbleClass}">
        <p>${msg.text}</p>
        <div class="chat-meta">
          <span>${senderName}</span>
          <span>${msg.time}</span>
        </div>
      </div>
    `;
  }).join('');

  DOM.drawerChatMessages.scrollTop = DOM.drawerChatMessages.scrollHeight;
}

function updateDrawerActionsPanel(req) {
  DOM.drawerActionFeedback.value = "";
  
  let canReview = false;
  if (App.currentRole === 'advisor' && req.status === 'pending' && req.advisor === 'Dr. Anand') {
    canReview = true;
  } else if (App.currentRole === 'hod' && req.status === 'under-review') {
    canReview = true;
  }

  DOM.drawerActionsPanel.style.display = canReview ? 'block' : 'none';
}

function processDecision(isApproved) {
  const req = App.activeRequestDetail;
  if (!req) return;

  const comment = DOM.drawerActionFeedback.value.trim();
  const now = new Date();
  const timeStr = now.toLocaleDateString() + " " + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (isApproved) {
    if (App.currentRole === 'advisor') {
      req.status = 'under-review';
      req.history[1] = { title: "Advisor Approved", desc: `Dr. Anand approved & forwarded to HoD`, time: timeStr, status: "completed" };
      req.history[2] = { title: "HoD Final Approval", desc: `Awaiting final decision from HoD Dr. Radhakrishnan`, time: "Pending", status: "active" };
      App.addNotification(`Advisor Dr. Anand approved request ${req.id} and forwarded to HoD.`);
      showToast(`Approved & forwarded request ${req.id} to HoD!`, "success");
    } else if (App.currentRole === 'hod') {
      req.status = 'approved';
      req.feedback = comment || "Fully approved by Head of Department.";
      req.history[2] = { title: "HoD Approved", desc: `Dr. Radhakrishnan granted final sign-off. Comment: "${req.feedback}"`, time: timeStr, status: "completed" };
      App.addNotification(`HoD Dr. Radhakrishnan granted final approval on request ${req.id}.`);
      showToast(`Request ${req.id} fully approved!`, "success");
    }
  } else {
    if (!comment) {
      showToast("Please provide a reason for rejection in comments.", "warning");
      return;
    }
    req.status = 'rejected';
    req.feedback = comment;
    
    if (App.currentRole === 'advisor') {
      req.history[1] = { title: "Advisor Rejected", desc: `Dr. Anand rejected request. Comment: "${comment}"`, time: timeStr, status: "completed" };
      req.history[2] = { title: "Workflow Cancelled", desc: "No further action", time: "Pending", status: "pending" };
    } else {
      req.history[2] = { title: "HoD Rejected", desc: `Dr. Radhakrishnan rejected request. Comment: "${comment}"`, time: timeStr, status: "completed" };
    }
    App.addNotification(`Request ${req.id} was rejected by ${App.currentRole === 'advisor' ? 'Advisor' : 'HoD'}.`);
    showToast(`Request ${req.id} rejected.`, "danger");
  }

  App.updateRequest(req);
  closeDrawer();
  renderDashboard();
  renderArchive();
  renderCalendar();
  renderNotificationsList();
}

function quickApprove(reqId) {
  const req = App.requests.find(r => r.id === reqId);
  if (!req) return;

  const now = new Date();
  const timeStr = now.toLocaleDateString() + " " + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (App.currentRole === 'advisor') {
    req.status = 'under-review';
    req.history[1] = { title: "Advisor Approved", desc: `Dr. Anand approved & forwarded to HoD`, time: timeStr, status: "completed" };
    req.history[2] = { title: "HoD Final Approval", desc: `Awaiting final decision from HoD Dr. Radhakrishnan`, time: "Pending", status: "active" };
    App.addNotification(`Advisor Dr. Anand quick-approved ${req.id}.`);
    showToast(`Quick approved ${req.id} and forwarded to HoD!`, "success");
  } else if (App.currentRole === 'hod') {
    req.status = 'approved';
    req.feedback = "Approved via quick approval queue.";
    req.history[2] = { title: "HoD Approved", desc: `Dr. Radhakrishnan granted final sign-off.`, time: timeStr, status: "completed" };
    App.addNotification(`HoD Dr. Radhakrishnan quick-approved ${req.id}.`);
    showToast(`Quick approved request ${req.id}!`, "success");
  }

  App.updateRequest(req);
  renderDashboard();
  renderArchive();
  renderCalendar();
  renderNotificationsList();
}

function sendChatMessage() {
  const req = App.activeRequestDetail;
  const text = DOM.drawerChatInput.value.trim();
  if (!req || !text) return;

  const now = new Date();
  const timeStr = now.toLocaleDateString() + " " + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  let sender = 'student';
  if (App.currentRole === 'advisor') sender = 'faculty';
  if (App.currentRole === 'hod') sender = 'hod';

  req.chat.push({
    sender: sender,
    text: text,
    time: timeStr
  });

  App.updateRequest(req);
  DOM.drawerChatInput.value = "";
  renderDrawerChat(req);
}

// --- CLIENT-SIDE EXPORT UTILITIES ---

function exportArchiveToCSV() {
  const data = App.getFilteredRequests('archive');
  if (data.length === 0) {
    showToast("No records found to export.", "warning");
    return;
  }

  // Define Headers
  const headers = ["Request ID", "Category", "Title", "Requester", "Roll No", "Department", "Status", "Date Submitted", "Reason", "Reviewer Comment"];
  
  // Format CSV rows
  const rows = data.map(r => [
    r.id,
    r.category,
    `"${r.title.replace(/"/g, '""')}"`,
    r.requester,
    r.roll,
    r.dept,
    r.status,
    r.date,
    `"${r.reason.replace(/"/g, '""')}"`,
    `"${r.feedback.replace(/"/g, '""')}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  
  // Click temporary download link
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", `approvex_requests_export_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast("CSV file downloaded successfully.", "success");
}

function printAnalyticsReport() {
  window.print();
}

// --- DYNAMIC SVG GRAPH RENDERERS ---

function drawAnalyticsCharts() {
  drawTrendChart();
  drawDonutChart();
}

function drawTrendChart() {
  const container = DOM.trendChartContainer;
  if (!container) return;
  
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const totalCount = App.requests.length;
  const leaveCount = App.requests.filter(r => r.category === 'leave').length;
  const otherCount = totalCount - leaveCount;

  const leaveData = [12, 18, 15, 24, 28, 22 + leaveCount];
  const eventLabData = [5, 9, 7, 12, 18, 14 + otherCount];

  const width = container.clientWidth || 500;
  const height = container.clientHeight || 240;
  const paddingX = 40;
  const paddingY = 30;

  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  const maxVal = Math.max(...leaveData, ...eventLabData, 30);

  const getCoordinates = (data) => {
    return data.map((val, index) => {
      const x = paddingX + (index / (data.length - 1)) * chartWidth;
      const y = paddingY + chartHeight - (val / maxVal) * chartHeight;
      return { x, y, val };
    });
  };

  const coords1 = getCoordinates(leaveData);
  const coords2 = getCoordinates(eventLabData);

  const getLinePath = (coords) => {
    return `M ${coords[0].x} ${coords[0].y} ` + coords.slice(1).map(c => `L ${c.x} ${c.y}`).join(' ');
  };

  const getAreaPath = (coords) => {
    const linePath = getLinePath(coords);
    return `${linePath} L ${coords[coords.length - 1].x} ${paddingY + chartHeight} L ${coords[0].x} ${paddingY + chartHeight} Z`;
  };

  const areaPath1 = getAreaPath(coords1);
  const linePath1 = getLinePath(coords1);
  const areaPath2 = getAreaPath(coords2);
  const linePath2 = getLinePath(coords2);

  let gridLines = "";
  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const y = paddingY + (i / gridSteps) * chartHeight;
    const labelVal = Math.round(maxVal - (i / gridSteps) * maxVal);
    gridLines += `
      <line x1="${paddingX}" y1="${y}" x2="${width - paddingX}" y2="${y}" stroke="var(--border-color)" stroke-width="1" stroke-dasharray="4,4" />
      <text x="${paddingX - 10}" y="${y + 4}" fill="var(--text-muted)" font-size="10" text-anchor="end">${labelVal}</text>
    `;
  }

  let monthLabels = "";
  months.forEach((m, idx) => {
    const x = paddingX + (idx / (months.length - 1)) * chartWidth;
    monthLabels += `
      <text x="${x}" y="${height - 8}" fill="var(--text-muted)" font-size="11" text-anchor="middle">${m}</text>
      <line x1="${x}" y1="${paddingY + chartHeight}" x2="${x}" y2="${paddingY + chartHeight + 4}" stroke="var(--border-color)" stroke-width="1" />
    `;
  });

  container.innerHTML = `
    <svg class="svg-chart" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="violet-area-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="var(--primary)" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="sky-area-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--info)" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="var(--info)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${gridLines}
      ${monthLabels}
      <path d="${areaPath1}" fill="url(#violet-area-grad)" />
      <path d="${areaPath2}" fill="url(#sky-area-grad)" />
      <path d="${linePath1}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" />
      <path d="${linePath2}" fill="none" stroke="var(--info)" stroke-width="2.5" stroke-linecap="round" />
      ${coords1.map((c, i) => `
        <circle cx="${c.x}" cy="${c.y}" r="4" fill="var(--bg-app)" stroke="var(--primary)" stroke-width="2.5" style="cursor:pointer;" 
                onmouseover="showTrendTooltip(event, '${c.val} Leaves & ODs', ${c.x}, ${c.y})" 
                onmouseout="hideTrendTooltip()" />
      `).join('')}
      ${coords2.map((c, i) => `
        <circle cx="${c.x}" cy="${c.y}" r="4" fill="var(--bg-app)" stroke="var(--info)" stroke-width="2" style="cursor:pointer;" 
                onmouseover="showTrendTooltip(event, '${c.val} Events & Labs', ${c.x}, ${c.y})" 
                onmouseout="hideTrendTooltip()" />
      `).join('')}
    </svg>
  `;
}

window.showTrendTooltip = (event, text, x, y) => {
  const tooltip = DOM.trendTooltip;
  tooltip.textContent = text;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y - 35}px`;
  tooltip.style.opacity = 1;
};

window.hideTrendTooltip = () => {
  DOM.trendTooltip.style.opacity = 0;
};

function drawDonutChart() {
  const container = DOM.distChartContainer;
  if (!container) return;

  const counts = { leave: 0, event: 0, lab: 0, cert: 0 };
  App.requests.forEach(r => {
    if (counts[r.category] !== undefined) counts[r.category]++;
  });

  const total = App.requests.length;
  if (total === 0) return;

  const catDetails = {
    leave: { name: "Leaves & OD", color: "var(--primary)", percent: 0 },
    event: { name: "Events & Club", color: "var(--warning)", percent: 0 },
    lab: { name: "Lab Access", color: "var(--info)", percent: 0 },
    cert: { name: "Certificates", color: "var(--success)", percent: 0 }
  };

  for (const k in catDetails) {
    catDetails[k].percent = Math.round((counts[k] / total) * 100);
  }

  const width = 240;
  const height = 240;
  const cx = width / 2;
  const cy = height / 2;
  const r = 70;
  const circ = 2 * Math.PI * r;

  let currentOffset = 0;
  let strokeSegmentsHtml = "";

  const entries = Object.entries(catDetails);
  
  entries.forEach(([key, item]) => {
    const percent = counts[key] / total;
    if (percent === 0) return;

    const strokeLength = percent * circ;
    const strokeDash = `${strokeLength} ${circ - strokeLength}`;
    const rotation = (currentOffset / circ) * 360 - 90;
    currentOffset += strokeLength;

    strokeSegmentsHtml += `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" 
              stroke="${item.color}" stroke-width="20" 
              stroke-dasharray="${strokeDash}" 
              transform="rotate(${rotation} ${cx} ${cy})"
              stroke-linecap="round"
              style="cursor:pointer; transition: stroke-width 0.2s;"
              onmouseover="showDistTooltip(event, '${item.name}: ${item.percent}% (${counts[key]})')"
              onmouseout="hideDistTooltip(event)" />
    `;
  });

  container.innerHTML = `
    <svg class="svg-chart" viewBox="0 0 ${width} ${height}" style="display:block; margin:auto; width:220px; height:220px;">
      <circle cx="${cx}" cy="${cy}" r="${r - 10}" fill="var(--bg-app)" />
      ${strokeSegmentsHtml}
      <text x="${cx}" y="${cy - 4}" fill="var(--text-muted)" font-size="11" text-anchor="middle" font-weight="500">TOTAL</text>
      <text x="${cx}" y="${cy + 16}" fill="var(--text-main)" font-size="20" text-anchor="middle" font-weight="700" font-family="var(--font-heading)">${total}</text>
    </svg>
  `;

  DOM.distChartLegend.innerHTML = entries.map(([key, item]) => {
    return `
      <div class="legend-item">
        <span class="legend-color" style="background: ${item.color};"></span>
        <span>${item.name} (${item.percent}%)</span>
      </div>
    `;
  }).join('');
}

window.showDistTooltip = (event, text) => {
  const tooltip = DOM.distTooltip;
  const containerRect = DOM.distChartContainer.getBoundingClientRect();
  const x = event.clientX - containerRect.left;
  const y = event.clientY - containerRect.top;

  tooltip.textContent = text;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y - 30}px`;
  tooltip.style.opacity = 1;
  event.target.setAttribute('stroke-width', '24');
};

window.hideDistTooltip = (event) => {
  DOM.distTooltip.style.opacity = 0;
  event.target.setAttribute('stroke-width', '20');
};

// --- SYSTEM TOASTS ---

function showToast(message, type = 'info') {
  const icons = {
    success: 'fa-solid fa-circle-check',
    info: 'fa-solid fa-circle-info',
    warning: 'fa-solid fa-triangle-exclamation',
    danger: 'fa-solid fa-circle-xmark'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="${icons[type] || icons.info} toast-icon"></i>
    <div class="toast-content">${message}</div>
  `;

  DOM.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('show');
  }, 50);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3200);
}

// --- SYSTEM EVENT LISTENERS ---

function setupEventListeners() {
  
  // Theme Switching
  DOM.themeToggleBtn.addEventListener('click', () => {
    App.currentTheme = App.currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', App.currentTheme);
    updateThemeIcon();
    App.saveToLocalStorage();
    showToast(`Switched to ${App.currentTheme} theme.`, "info");
    drawAnalyticsCharts();
    renderCalendar();
  });

  // Notifications Bell dropdown toggle
  DOM.notifBellBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    DOM.notifDropdown.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    DOM.notifDropdown.classList.remove('open');
  });

  DOM.notifDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  DOM.btnMarkNotifRead.addEventListener('click', markAllNotificationsRead);

  // Role Swapping
  DOM.roleSelector.addEventListener('change', (e) => {
    App.currentRole = e.target.value;
    updateUserWidget();
    App.saveToLocalStorage();
    
    switchView('dashboard');
    showToast(`Switched workspace view to: ${App.getCurrentUser().role}`, "success");
  });

  // Navigation Panel swapping
  DOM.navItems.forEach(item => {
    const view = item.getAttribute('data-view');
    if (view === 'new-request-nav') {
      item.querySelector('button').addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    } else {
      item.addEventListener('click', () => {
        switchView(view);
      });
    }
  });

  // Calendar prev/next Month buttons
  DOM.btnPrevMonth.addEventListener('click', () => {
    const current = App.calendarDate;
    App.calendarDate = new Date(current.getFullYear(), current.getMonth() - 1, 1);
    renderCalendar();
  });

  DOM.btnNextMonth.addEventListener('click', () => {
    const current = App.calendarDate;
    App.calendarDate = new Date(current.getFullYear(), current.getMonth() + 1, 1);
    renderCalendar();
  });

  // Export CSV
  DOM.btnExportArchive.addEventListener('click', exportArchiveToCSV);

  // Print Analytics
  DOM.btnExportAnalytics.addEventListener('click', printAnalyticsReport);

  // Settings profile form binder submit
  DOM.settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    App.studentSettings.name = DOM.settingsStudentName.value.trim();
    App.studentSettings.roll = DOM.settingsStudentRoll.value.trim();
    App.studentSettings.dept = DOM.settingsStudentDept.value.trim();
    App.studentSettings.advisor = DOM.settingsStudentAdvisor.value;
    App.saveToLocalStorage();
    
    updateUserWidget();
    showToast("Profile settings saved successfully.", "success");
    
    // Switch to dashboard to see changes
    switchView('dashboard');
  });

  // Open modal buttons
  DOM.btnCreateRequestDash.addEventListener('click', openModal);
  DOM.btnCreateRequestActivity.addEventListener('click', openModal);

  // Close modal buttons
  DOM.btnCloseModal.addEventListener('click', closeModal);
  DOM.btnCancelModal.addEventListener('click', closeModal);

  // Modal Category Picker Selection
  DOM.catPickerCards.forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-category');
      updateFormFields(cat);
    });
  });

  // Support document file upload
  DOM.fileDropzone.addEventListener('click', () => {
    DOM.formFileHidden.click();
  });

  DOM.formFileHidden.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      DOM.uploadedFilename.textContent = file.name;
      DOM.uploadedFileIndicator.style.display = 'block';
      showToast(`Attached document: ${file.name}`, "info");
    }
  });

  DOM.newRequestForm.addEventListener('submit', submitRequestForm);
  DOM.btnSubmitRequest.addEventListener('click', () => {
    DOM.newRequestForm.requestSubmit();
  });

  // Search and Category Filters - Dashboard
  DOM.dashboardSearch.addEventListener('input', (e) => {
    App.filters.dashSearch = e.target.value;
    renderRequestsList(DOM.dashboardRequestsList, 'dashboard');
  });

  DOM.dashboardFilterCategory.addEventListener('change', (e) => {
    App.filters.dashCat = e.target.value;
    renderRequestsList(DOM.dashboardRequestsList, 'dashboard');
  });

  // Search and Filters - Archives
  DOM.archiveSearch.addEventListener('input', (e) => {
    App.filters.archiveSearch = e.target.value;
    renderRequestsList(DOM.archiveRequestsList, 'archive');
  });

  DOM.archiveFilterCategory.addEventListener('change', (e) => {
    App.filters.archiveCat = e.target.value;
    renderRequestsList(DOM.archiveRequestsList, 'archive');
  });

  DOM.archiveFilterStatus.addEventListener('change', (e) => {
    App.filters.archiveStatus = e.target.value;
    renderRequestsList(DOM.archiveRequestsList, 'archive');
  });

  // Drawer Close
  DOM.btnCloseDrawer.addEventListener('click', closeDrawer);
  DOM.detailsDrawerOverlay.addEventListener('click', closeDrawer);

  // Review decision actions
  DOM.btnDrawerApprove.addEventListener('click', () => processDecision(true));
  DOM.btnDrawerReject.addEventListener('click', () => processDecision(false));

  // Chat conversation
  DOM.btnSendChat.addEventListener('click', sendChatMessage);
  DOM.drawerChatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendChatMessage();
    }
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (App.currentView === 'analytics') {
        drawAnalyticsCharts();
      }
    }, 200);
  });
}

function updateThemeIcon() {
  DOM.themeIcon.className = App.currentTheme === 'light' ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

// Kick-off
document.addEventListener('DOMContentLoaded', initApp);
