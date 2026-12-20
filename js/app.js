

let activeModalTargetId = null;
let notifFilter = "all";
let reportReady = false;

// Initialize on DOM Load
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderShelters();
  renderStaff();
  renderUsers();
  renderQuiz();
  renderBoarding();
  renderNotifications();
  initCharts();
  initSettingsTabs();
  initMobileSidebar();
});

/* --------------------------------------------------------------------------
   Navigation & Page Switching
   -------------------------------------------------------------------------- */
function initNavigation() {
  // Multi-page navigation uses standard <a href="..."> links.
  // Keep switchPage() available as a fallback for SPA links.
}

function switchPage(pageId) {
  // Update sidebar active state
  document.querySelectorAll(".nav-item[data-page]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-page") === pageId);
  });

  // Show target section
  document.querySelectorAll(".page-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `page-${pageId}`);
  });

  // Close mobile sidebar if open
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initMobileSidebar() {
  const btn = document.getElementById("mobileMenuBtn");
  const sidebar = document.getElementById("sidebar");
  if (btn && sidebar) {
    btn.addEventListener("click", () => sidebar.classList.toggle("open"));
  }
}

/* --------------------------------------------------------------------------
   Toast & Modal Helpers
   -------------------------------------------------------------------------- */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function openModal(modalId) {
  document.getElementById(modalId).classList.add("open");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("open");
}

// Close modal when clicking outside dialog box
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    e.target.classList.remove("open");
  }
});

/* --------------------------------------------------------------------------
   Charts Initialization (Chart.js)
   -------------------------------------------------------------------------- */
function initCharts() {
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const monthlyValues = [30, 38, 35, 49, 45, 59, 53, 66, 63, 74, 70, 83];

  // Overview: Monthly Adoptions Line Chart
  const overviewLineCtx = document.getElementById("overviewLineChart");
  if (overviewLineCtx) {
    new Chart(overviewLineCtx, {
      type: "line",
      data: {
        labels: months,
        datasets: [{
          label: "Adoptions",
          data: monthlyValues,
          borderColor: "#23384a",
          backgroundColor: "#ffffff",
          borderWidth: 2.5,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: "#ffffff",
          pointBorderColor: "#23384a",
          pointBorderWidth: 2.5,
          tension: 0.2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { min: 0, max: 100, ticks: { stepSize: 25 }, border: { display: false } }
        }
      }
    });
  }

  // Overview: Species Distribution Donut Chart
  const overviewDonutCtx = document.getElementById("overviewDonutChart");
  if (overviewDonutCtx) {
    new Chart(overviewDonutCtx, {
      type: "doughnut",
      data: {
        labels: ["Dogs", "Cats", "Other"],
        datasets: [{
          data: [54, 34, 12],
          backgroundColor: ["#23384a", "#e8a59e", "#ecc874"],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: { legend: { display: false } }
      }
    });
  }

  // Statistics: Monthly Adoption Trends Bar Chart
  const statsBarCtx = document.getElementById("statsBarChart");
  if (statsBarCtx) {
    new Chart(statsBarCtx, {
      type: "bar",
      data: {
        labels: months,
        datasets: [{
          label: "Adoptions",
          data: monthlyValues,
          backgroundColor: months.map((_, i) => i === months.length - 1 ? "#23384a" : "#c8d9e8"),
          borderRadius: 6,
          barPercentage: 0.55
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { min: 0, max: 100, ticks: { stepSize: 25 }, border: { display: false } }
        }
      }
    });
  }

  // Statistics: Species-wise Adoptions Donut Chart
  const statsDonutCtx = document.getElementById("statsDonutChart");
  if (statsDonutCtx) {
    new Chart(statsDonutCtx, {
      type: "doughnut",
      data: {
        labels: ["Dogs", "Cats", "Other"],
        datasets: [{
          data: [1245, 764, 175],
          backgroundColor: ["#23384a", "#e8a59e", "#ecc874"],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: { legend: { display: false } }
      }
    });
  }
}

/* --------------------------------------------------------------------------
   Manage Shelters CRUD & Modals
   -------------------------------------------------------------------------- */
function renderShelters() {
  const grid = document.getElementById("sheltersGrid");
  if (!grid) return;
  const query = (document.getElementById("shelterSearch")?.value || "").toLowerCase();
  const filtered = sheltersData.filter(
    (s) => s.name.toLowerCase().includes(query) || s.location.toLowerCase().includes(query)
  );

  grid.innerHTML = filtered.map((s) => `
    <div class="shelter-card">
      <div class="shelter-banner ${s.color}">
        <span class="badge ${s.status === 'ACTIVE' ? 'active' : 'inactive'}">${s.status}</span>
        <div class="shelter-initials">${s.code}</div>
      </div>
      <div class="shelter-body">
        <div class="shelter-name">${s.name}</div>
        <div class="shelter-meta">
          <div class="shelter-meta-row">📍 ${s.location}</div>
          <div class="shelter-meta-row">✉️ ${s.email}</div>
        </div>
        <div class="shelter-pets-bar">
          <span>Available pets</span>
          <strong>${s.availablePets}</strong>
        </div>
        <div class="shelter-actions">
          <button class="btn btn-outline" onclick="viewShelterDetails(${s.id})">👁 Details</button>
          <button class="btn-icon" title="Edit Shelter" onclick="openEditShelter(${s.id})">✏️</button>
          <button class="btn-icon delete" title="Deactivate Shelter" onclick="openDeactivateShelter(${s.id})">🛡️</button>
          <button class="btn-icon" title="Manage Staff" onclick="openManageShelterStaff(${s.id})">👥</button>
        </div>
      </div>
    </div>
  `).join("");
}

function handleAddShelter(e) {
  e.preventDefault();
  const name = document.getElementById("addShelterName").value.trim();
  const location = document.getElementById("addShelterLocation").value.trim();
  const phone = document.getElementById("addShelterPhone").value.trim();
  const email = document.getElementById("addShelterEmail").value.trim();
  const hours = document.getElementById("addShelterHours").value.trim();
  const capacity = parseInt(document.getElementById("addShelterCapacity").value) || 40;
  const about = document.getElementById("addShelterAbout").value.trim();

  const words = name.split(" ");
  const code = (words[0][0] + (words[1]?.[0] || "S")).toUpperCase();
  const colors = ["green", "pink", "blue", "yellow", "purple"];

  sheltersData.unshift({
    id: Date.now(),
    code,
    name,
    location,
    address: location,
    phone,
    email,
    hours,
    capacity,
    availablePets: Math.floor(capacity * 0.6),
    status: "ACTIVE",
    color: colors[sheltersData.length % colors.length],
    since: "June 2026",
    about
  });

  renderShelters();
  e.target.reset();
  closeModal("modalAddShelter");
  showToast("New shelter added successfully!");
}

function viewShelterDetails(id) {
  const s = sheltersData.find((item) => item.id === id);
  if (!s) return;
  activeModalTargetId = id;
  document.getElementById("detailShelterTitle").textContent = s.name;
  document.getElementById("detailShelterCode").textContent = s.code;
  document.getElementById("detailShelterLocation").textContent = s.location;
  document.getElementById("detailShelterSince").textContent = `Verified pawberry partner since ${s.since}`;
  document.getElementById("detailShelterAbout").textContent = s.about;
  document.getElementById("detailShelterAddress").textContent = s.address;
  document.getElementById("detailShelterPhone").textContent = s.phone;
  document.getElementById("detailShelterEmail").textContent = s.email;
  document.getElementById("detailShelterHours").textContent = s.hours;
  openModal("modalShelterDetails");
}

function openEditShelter(id) {
  const s = sheltersData.find((item) => item.id === id);
  if (!s) return;
  activeModalTargetId = id;
  document.getElementById("editShelterName").value = s.name;
  document.getElementById("editShelterLocation").value = s.location;
  document.getElementById("editShelterPhone").value = s.phone;
  document.getElementById("editShelterEmail").value = s.email;
  document.getElementById("editShelterHours").value = s.hours;
  document.getElementById("editShelterCapacity").value = s.capacity;
  document.getElementById("editShelterAbout").value = s.about;
  openModal("modalEditShelter");
}

function handleEditShelter(e) {
  e.preventDefault();
  const s = sheltersData.find((item) => item.id === activeModalTargetId);
  if (!s) return;
  s.name = document.getElementById("editShelterName").value.trim();
  s.location = document.getElementById("editShelterLocation").value.trim();
  s.phone = document.getElementById("editShelterPhone").value.trim();
  s.email = document.getElementById("editShelterEmail").value.trim();
  s.hours = document.getElementById("editShelterHours").value.trim();
  s.capacity = parseInt(document.getElementById("editShelterCapacity").value) || s.capacity;
  s.about = document.getElementById("editShelterAbout").value.trim();
  renderShelters();
  closeModal("modalEditShelter");
  showToast("Shelter changes saved!");
}

function openDeactivateShelter(id) {
  const s = sheltersData.find((item) => item.id === id);
  if (!s) return;
  activeModalTargetId = id;
  document.getElementById("deactivateShelterText").textContent =
    `${s.name} will be hidden from adopters and its ${s.availablePets} listed pets won't receive new applications. You can reactivate it at any time.`;
  openModal("modalDeactivateShelter");
}

function confirmDeactivateShelter() {
  const s = sheltersData.find((item) => item.id === activeModalTargetId);
  if (s) {
    s.status = s.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    renderShelters();
    showToast(`Shelter status changed to ${s.status}.`);
  }
  closeModal("modalDeactivateShelter");
}

function openManageShelterStaff(id) {
  const s = sheltersData.find((item) => item.id === id);
  if (!s) return;
  activeModalTargetId = id;
  document.getElementById("manageStaffModalTitle").textContent = `Manage staff · ${s.name}`;
  const container = document.getElementById("shelterStaffAssignList");
  container.innerHTML = staffData.map((st) => {
    const isAssigned = st.assignedTo.includes(id);
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:10px;">
        <div class="cell-flex">
          <div class="table-avatar">${st.code}</div>
          <div>
            <div style="font-weight:600;">${st.name}</div>
            <div style="font-size:12px;color:#64748b;">${st.role}</div>
          </div>
        </div>
        <button class="btn ${isAssigned ? 'btn-outline' : 'btn-primary'}" style="padding:6px 12px;font-size:12px;" onclick="toggleStaffAssign(${st.id}, ${id})">
          ${isAssigned ? '✓ Assigned' : '+ Assign'}
        </button>
      </div>
    `;
  }).join("");
  openModal("modalManageShelterStaff");
}

function toggleStaffAssign(staffId, shelterId) {
  const st = staffData.find((x) => x.id === staffId);
  if (!st) return;
  if (st.assignedTo.includes(shelterId)) {
    st.assignedTo = st.assignedTo.filter((x) => x !== shelterId);
  } else {
    st.assignedTo.push(shelterId);
  }
  openManageShelterStaff(shelterId);
}

/* --------------------------------------------------------------------------
   Manage Staff CRUD & Filtering
   -------------------------------------------------------------------------- */
function renderStaff() {
  const tbody = document.getElementById("staffTableBody");
  if (!tbody) return;
  const query = (document.getElementById("staffSearch")?.value || "").toLowerCase();
  const shelterFilter = document.getElementById("staffShelterFilter")?.value || "ALL";

  const filtered = staffData.filter((st) => {
    const matchText = st.name.toLowerCase().includes(query) || st.email.toLowerCase().includes(query);
    const matchShelter = shelterFilter === "ALL" || st.shelter === shelterFilter;
    return matchText && matchShelter;
  });

  tbody.innerHTML = filtered.map((st) => `
    <tr>
      <td>
        <div class="cell-flex">
          <div class="table-avatar">${st.code}</div>
          <strong>${st.name}</strong>
        </div>
      </td>
      <td>${st.email}</td>
      <td>${st.shelter}</td>
      <td>${st.role}</td>
      <td><span class="badge ${st.status === 'ACTIVE' ? 'active' : 'inactive'}">${st.status}</span></td>
      <td>
        <div style="display:flex;gap:8px;">
          <button class="btn-icon" title="Edit Staff" onclick="openEditStaff(${st.id})">✏️</button>
          <button class="btn-icon delete" title="Deactivate Staff" onclick="openDeactivateStaff(${st.id})">🛡️</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function handleAddStaff(e) {
  e.preventDefault();
  const name = document.getElementById("addStaffName").value.trim();
  const email = document.getElementById("addStaffEmail").value.trim();
  const shelter = document.getElementById("addStaffShelter").value;
  const role = document.getElementById("addStaffRole").value;
  const code = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  staffData.unshift({ id: Date.now(), code, name, email, shelter, role, status: "ACTIVE", assignedTo: [] });
  renderStaff();
  e.target.reset();
  closeModal("modalAddStaff");
  showToast("Staff account created!");
}

function openEditStaff(id) {
  const st = staffData.find((x) => x.id === id);
  if (!st) return;
  activeModalTargetId = id;
  document.getElementById("editStaffName").value = st.name;
  document.getElementById("editStaffEmail").value = st.email;
  document.getElementById("editStaffShelter").value = st.shelter;
  document.getElementById("editStaffRole").value = st.role;
  openModal("modalEditStaff");
}

function handleEditStaff(e) {
  e.preventDefault();
  const st = staffData.find((x) => x.id === activeModalTargetId);
  if (!st) return;
  st.name = document.getElementById("editStaffName").value.trim();
  st.email = document.getElementById("editStaffEmail").value.trim();
  st.shelter = document.getElementById("editStaffShelter").value;
  st.role = document.getElementById("editStaffRole").value;
  renderStaff();
  closeModal("modalEditStaff");
  showToast("Staff member updated!");
}

function openDeactivateStaff(id) {
  activeModalTargetId = id;
  openModal("modalDeactivateStaff");
}

function confirmDeactivateStaff() {
  const st = staffData.find((x) => x.id === activeModalTargetId);
  if (st) {
    st.status = st.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    renderStaff();
    showToast(`Staff account is now ${st.status}.`);
  }
  closeModal("modalDeactivateStaff");
}

/* --------------------------------------------------------------------------
   Manage Users Table, Export & Account Modal
   -------------------------------------------------------------------------- */
function renderUsers() {
  const tbody = document.getElementById("usersTableBody");
  if (!tbody) return;
  const query = (document.getElementById("userSearch")?.value || "").toLowerCase();
  const roleFilter = document.getElementById("userRoleFilter")?.value || "ALL";

  const filtered = usersData.filter((u) => {
    const matchText = u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query);
    const matchRole = roleFilter === "ALL" || u.role === roleFilter;
    return matchText && matchRole;
  });

  tbody.innerHTML = filtered.map((u) => `
    <tr>
      <td>
        <div class="cell-flex">
          <div class="table-avatar">${u.code}</div>
          <strong>${u.name}</strong>
        </div>
      </td>
      <td>${u.email}</td>
      <td><span class="badge role">${u.role}</span></td>
      <td>${u.joined}</td>
      <td><span class="badge ${u.status === 'ACTIVE' ? 'active' : 'suspended'}">${u.status}</span></td>
      <td><button class="action-link" onclick="openUserModal(${u.id})">View / Manage</button></td>
    </tr>
  `).join("");
}

function openUserModal(id) {
  const u = usersData.find((x) => x.id === id);
  if (!u) return;
  activeModalTargetId = id;
  document.getElementById("userModalCode").textContent = u.code;
  document.getElementById("userModalName").textContent = u.name;
  document.getElementById("userModalEmail").textContent = u.email;
  const badge = document.getElementById("userModalBadge");
  badge.textContent = u.status;
  badge.className = `badge ${u.status === 'ACTIVE' ? 'active' : 'suspended'}`;
  document.getElementById("userModalRole").textContent = u.role;
  document.getElementById("userModalJoined").textContent = u.joined;
  document.getElementById("userModalApps").textContent = u.apps;
  document.getElementById("userModalLastActive").textContent = u.lastActive;

  const actionBtn = document.getElementById("userModalActionBtn");
  if (u.status === "ACTIVE") {
    actionBtn.textContent = "Suspend account";
    actionBtn.className = "btn btn-danger-soft";
  } else {
    actionBtn.textContent = "Restore account";
    actionBtn.className = "btn btn-primary";
  }
  openModal("modalUserAccount");
}

function toggleUserStatus() {
  const u = usersData.find((x) => x.id === activeModalTargetId);
  if (!u) return;
  u.status = u.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
  renderUsers();
  closeModal("modalUserAccount");
  showToast(`${u.name} account is now ${u.status}.`);
}

function exportUsersCSV() {
  const headers = ["Name,Email,Role,Registration Date,Status"];
  const rows = usersData.map((u) => `"${u.name}","${u.email}","${u.role}","${u.joined}","${u.status}"`);
  const blob = new Blob([[...headers, ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "pawberry-users.csv";
  link.click();
  showToast("Users exported to CSV!");
}

/* --------------------------------------------------------------------------
   Generate Reports: Preview, Print & PDF Download
   -------------------------------------------------------------------------- */
function generateReportAction() {
  reportReady = true;
  document.getElementById("reportStatusTitle").textContent = "Report is ready";
  document.getElementById("reportStatusSub").textContent =
    "Your adoption summary includes 2,663 applications across all verified shelters.";
  document.getElementById("reportReadyBox").style.display = "block";
  document.getElementById("btnPreviewReport").disabled = false;
  showToast("Report generated successfully!");
}

function openReportPreview() {
  const tbody = document.getElementById("reportPreviewRows");
  tbody.innerHTML = reportRowsData.map((r) => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td>${r.adopter}</td>
      <td>${r.pet}</td>
      <td>${r.species}</td>
      <td>${r.shelter}</td>
      <td><span class="badge ${r.status.toLowerCase()}">${r.status}</span></td>
      <td>${r.date}</td>
    </tr>
  `).join("");
  openModal("modalReportPreview");
}

function printReport() {
  openReportPreview();
  setTimeout(() => {
    window.print();
  }, 300);
}

function downloadReportPDF() {
  const element = document.getElementById("printable-report-area");
  openReportPreview();
  setTimeout(() => {
    if (typeof html2pdf !== "undefined") {
      html2pdf()
        .set({
          margin: 10,
          filename: "Pawberry-Platform-Adoption-Report.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "landscape" }
        })
        .from(element)
        .save();
      showToast("Downloading PDF report...");
    } else {
      window.print();
    }
  }, 300);
}

/* --------------------------------------------------------------------------
   Quiz Question Management CRUD
   -------------------------------------------------------------------------- */
function renderQuiz() {
  const list = document.getElementById("quizList");
  if (!list) return;
  document.getElementById("quizCountLabel").textContent = `${quizData.length} eligibility questions`;

  list.innerHTML = quizData.map((q, idx) => `
    <div class="quiz-card">
      <div class="quiz-header">
        <div class="quiz-left">
          <div class="quiz-num">${String(idx + 1).padStart(2, "0")}</div>
          <div>
            <div class="quiz-tags">
              <span class="badge role">${q.category}</span>
              <span style="font-size:11.5px;color:#94a3b8;">${q.weight} point weight</span>
            </div>
            <div class="quiz-title">${q.question}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <label class="switch">
            <input type="checkbox" ${q.active ? "checked" : ""} onchange="toggleQuizActive(${q.id})" />
            <span class="slider"></span>
          </label>
          <button class="btn-icon" title="Edit Question" onclick="openEditQuiz(${q.id})">✏️</button>
          <button class="btn-icon delete" title="Delete Question" onclick="openDeleteQuiz(${q.id})">🗑️</button>
        </div>
      </div>
      <div class="quiz-options-grid">
        ${["A", "B", "C", "D"].map((letter, i) => `
          <div class="quiz-option">
            <span class="quiz-opt-letter">${letter}</span>
            <span>${q.options[i] || ""}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function toggleQuizActive(id) {
  const q = quizData.find((x) => x.id === id);
  if (q) {
    q.active = !q.active;
    showToast(`Question ${q.active ? "enabled" : "disabled"}.`);
  }
}

function handleAddQuiz(e) {
  e.preventDefault();
  quizData.push({
    id: Date.now(),
    question: document.getElementById("addQuizQuestion").value.trim(),
    category: document.getElementById("addQuizCategory").value.toUpperCase(),
    weight: parseInt(document.getElementById("addQuizWeight").value) || 8,
    options: [
      document.getElementById("addQuizOptA").value.trim(),
      document.getElementById("addQuizOptB").value.trim(),
      document.getElementById("addQuizOptC").value.trim(),
      document.getElementById("addQuizOptD").value.trim()
    ],
    active: true
  });
  renderQuiz();
  e.target.reset();
  closeModal("modalAddQuiz");
  showToast("New quiz question added!");
}

function openEditQuiz(id) {
  const q = quizData.find((x) => x.id === id);
  if (!q) return;
  activeModalTargetId = id;
  document.getElementById("editQuizQuestion").value = q.question;
  document.getElementById("editQuizCategory").value = q.category;
  document.getElementById("editQuizWeight").value = q.weight;
  document.getElementById("editQuizOptA").value = q.options[0] || "";
  document.getElementById("editQuizOptB").value = q.options[1] || "";
  document.getElementById("editQuizOptC").value = q.options[2] || "";
  document.getElementById("editQuizOptD").value = q.options[3] || "";
  openModal("modalEditQuiz");
}

function handleEditQuiz(e) {
  e.preventDefault();
  const q = quizData.find((x) => x.id === activeModalTargetId);
  if (!q) return;
  q.question = document.getElementById("editQuizQuestion").value.trim();
  q.category = document.getElementById("editQuizCategory").value.toUpperCase();
  q.weight = parseInt(document.getElementById("editQuizWeight").value) || 8;
  q.options = [
    document.getElementById("editQuizOptA").value.trim(),
    document.getElementById("editQuizOptB").value.trim(),
    document.getElementById("editQuizOptC").value.trim(),
    document.getElementById("editQuizOptD").value.trim()
  ];
  renderQuiz();
  closeModal("modalEditQuiz");
  showToast("Quiz question updated!");
}

function openDeleteQuiz(id) {
  activeModalTargetId = id;
  openModal("modalDeleteQuiz");
}

function confirmDeleteQuiz() {
  quizData = quizData.filter((x) => x.id !== activeModalTargetId);
  renderQuiz();
  closeModal("modalDeleteQuiz");
  showToast("Question deleted.");
}

function generateDemoQuestions() {
  const category = document.getElementById("aiCategory").value.toUpperCase();
  quizData.unshift({
    id: Date.now(),
    category,
    weight: 8,
    question: "How prepared are you to commit to daily exercise and enrichment for your pet?",
    options: ["Fully prepared daily", "Most days with backup", "Weekends mainly", "Not sure yet"],
    active: true
  });
  renderQuiz();
  showToast("Demo AI question generated!");
}

/* --------------------------------------------------------------------------
   Boarding Overview Filtering
   -------------------------------------------------------------------------- */
function renderBoarding() {
  const tbody = document.getElementById("boardingTableBody");
  if (!tbody) return;
  const query = (document.getElementById("boardingSearch")?.value || "").toLowerCase();
  const shelter = document.getElementById("boardingShelterFilter")?.value || "ALL";
  const status = document.getElementById("boardingStatusFilter")?.value || "ALL";

  const filtered = boardingData.filter((b) => {
    const matchText = b.pet.toLowerCase().includes(query) || b.owner.toLowerCase().includes(query) || b.id.toLowerCase().includes(query);
    const matchShelter = shelter === "ALL" || b.shelter === shelter;
    const matchStatus = status === "ALL" || b.status === status;
    return matchText && matchShelter && matchStatus;
  });

  document.getElementById("boardingCount").textContent = `${filtered.length} requests found`;

  tbody.innerHTML = filtered.map((b) => {
    let badgeClass = "boarding";
    if (b.status === "PENDING") badgeClass = "pending";
    if (b.status === "COMPLETED") badgeClass = "completed";
    return `
      <tr>
        <td><strong>${b.id}</strong></td>
        <td>
          <div class="cell-flex">
            <div class="pet-icon-circle">🐾</div>
            <strong>${b.pet}</strong>
          </div>
        </td>
        <td>${b.owner}</td>
        <td>${b.shelter}</td>
        <td>${b.dates}</td>
        <td>${b.notes}</td>
        <td><span class="badge ${badgeClass}">${b.status}</span></td>
      </tr>
    `;
  }).join("");
}

/* --------------------------------------------------------------------------
   Notifications Page
   -------------------------------------------------------------------------- */
function renderNotifications() {
  const list = document.getElementById("notificationsList");
  const unreadCount = notificationsData.filter((n) => n.unread).length;
  const sidebarBadge = document.getElementById("sidebarNotifBadge");
  if (sidebarBadge) {
    sidebarBadge.textContent = unreadCount;
    sidebarBadge.style.display = unreadCount > 0 ? "inline-block" : "none";
  }
  if (!list) return;
  const unreadTab = document.getElementById("unreadTabCount");
  if (unreadTab) unreadTab.textContent = `Unread (${unreadCount})`;

  const filtered = notifFilter === "unread" ? notificationsData.filter((n) => n.unread) : notificationsData;

  if (filtered.length === 0) {
    list.innerHTML = `<div style="padding:36px;text-align:center;color:#94a3b8;">No unread notifications.</div>`;
    return;
  }

  list.innerHTML = filtered.map((n) => `
    <div class="notif-row ${n.unread ? 'unread' : ''}">
      <div class="cell-flex">
        <div class="notif-icon-box">🔔</div>
        <div>
          <div style="font-weight:600;color:#1e293b;">${n.title}</div>
          <div style="font-size:12.5px;color:#64748b;">${n.desc}</div>
        </div>
      </div>
      <div style="font-size:12px;color:#94a3b8;white-space:nowrap;">${n.time}</div>
    </div>
  `).join("");
}

function setNotifFilter(type) {
  notifFilter = type;
  document.getElementById("tabNotifAll").classList.toggle("active", type === "all");
  document.getElementById("tabNotifUnread").classList.toggle("active", type === "unread");
  renderNotifications();
}

function markAllNotificationsRead() {
  notificationsData.forEach((n) => (n.unread = false));
  renderNotifications();
  showToast("All notifications marked as read.");
}

/* --------------------------------------------------------------------------
   System Settings Tabs
   -------------------------------------------------------------------------- */
function initSettingsTabs() {
  document.querySelectorAll(".settings-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      document.querySelectorAll(".settings-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".settings-panel").forEach((p) => {
        p.classList.toggle("active", p.id === `settings-${target}`);
      });
    });
  });
}
