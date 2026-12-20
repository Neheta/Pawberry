
function renderLayout(activePage) {
  const navItems = [
    { id: "overview", href: "index.html", label: "🏠 Overview" },
    { id: "shelters", href: "shelters.html", label: "🏢 Manage Shelters" },
    { id: "staff", href: "staff.html", label: "👤 Manage Staff" },
    { id: "users", href: "users.html", label: "👥 Manage Users" },
    { id: "statistics", href: "statistics.html", label: "📊 Adoption Statistics" },
    { id: "reports", href: "reports.html", label: "📄 Generate Reports" },
    { id: "quiz", href: "quiz.html", label: "❓ Quiz Question Management" },
    { id: "boarding", href: "boarding.html", label: "📅 Boarding Overview" },
    { id: "notifications", href: "notifications.html", label: "🔔 Notifications", badge: true },
    { id: "settings", href: "settings.html", label: "⚙️ Settings" }
  ];

  const navbarHTML = `
  <header class="top-navbar">
    <div class="navbar-left">
      <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle Menu">☰</button>
      <a href="index.html" class="brand-logo">
        <span class="brand-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/>
            <circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>
          </svg>
        </span>
        <span>pawberry</span>
      </a>
    </div>
    <div class="navbar-right">
      <a href="notifications.html" class="nav-icon-btn" title="Notifications">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
        </svg>
        <span class="notif-dot"></span>
      </a>
      <span class="role-pill">Admin</span>
      <a href="settings.html" class="nav-profile" style="text-decoration:none;color:inherit;">
        <div class="avatar-circle">OC</div>
        <div class="profile-info">
          <span class="profile-name">Olivia Chen</span>
          <span class="profile-role">Platform admin</span>
        </div>
      </a>
    </div>
  </header>`;

  const sidebarHTML = `
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-user">
      <div class="avatar-circle light">OC</div>
      <div>
        <div class="sidebar-user-name">Olivia Chen</div>
        <div class="sidebar-user-role">ADMIN</div>
      </div>
    </div>
    <nav class="sidebar-nav">
      ${navItems.map(item => `
        <a href="${item.href}" class="nav-item${item.id === activePage ? " active" : ""}" data-page="${item.id}">
          <span class="nav-item-content">${item.label}</span>
          ${item.badge ? '<span class="nav-badge" id="sidebarNotifBadge">3</span>' : ''}
        </a>`).join("")}
    </nav>
    <div class="sidebar-footer">
      <button class="nav-item" onclick="showToast('Logged out (demo action)')">
        <span class="nav-item-content">↪ Log out</span>
      </button>
    </div>
  </aside>`;

  const navMount = document.getElementById("navbar-mount");
  const sideMount = document.getElementById("sidebar-mount");
  if (navMount) navMount.outerHTML = navbarHTML;
  if (sideMount) sideMount.outerHTML = sidebarHTML;
}
