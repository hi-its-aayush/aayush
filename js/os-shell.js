/**
 * AAYUSH_ACHARYA_OS — Shared Ecosystem Topbar & Cmd+K Command Palette
 * Renders the unified OS node switcher (for subdomains) and glassmorphic
 * Spotlight-style launcher (Cmd/Ctrl+K) across aayush.com.au properties.
 */
(function () {
  if (window.__aayushOsShellLoaded) return;
  window.__aayushOsShellLoaded = true;

  const moduleName = (document.body && document.body.getAttribute('data-os-module')) || 'HUB';
  const isHub = moduleName === 'HUB';

  const NODES = [
    { id: 'HUB', label: 'Hub', title: 'AAYUSH_ACHARYA_OS', sub: 'Personal hub — Sydney', url: 'https://aayush.com.au', group: 'OS Nodes' },
    { id: 'ACWS', label: 'ACWS', title: 'Aayush Creative Web Studio (ACWS)', sub: 'Websites for Sydney local businesses', url: 'https://acws.com.au', group: 'OS Nodes' },
    { id: 'IT', label: 'Aayush IT', title: 'Aayush IT Services', sub: 'Managed IT, Microsoft 365 & cloud support', url: 'https://it.acws.com.au', group: 'OS Nodes' },
    { id: 'PROJECTS', label: 'Projects', title: 'IT Infrastructure Labs', sub: 'M365, Entra ID, VLAN, DNS builds', url: 'https://projects.aayush.com.au', group: 'OS Nodes' },
    { id: 'KB', label: 'KB', title: 'IT Knowledge Base', sub: '153 technical troubleshooting articles', url: 'https://kb.aayush.com.au', group: 'OS Nodes' },
    { id: 'UNI', label: 'Uni', title: 'BCA Study Portal', sub: 'Online Manipal coursework (exp. 2029)', url: 'https://uni.aayush.com.au', group: 'OS Nodes' },
  ];

  const ITEMS = [
    ...NODES.map((n) => ({
      group: n.group,
      title: n.title,
      sub: `${n.url.replace('https://', '')} — ${n.sub}`,
      badge: n.label.toUpperCase(),
      action: () => window.open(n.url, n.id === moduleName ? '_self' : '_blank', 'noopener'),
    })),
    {
      group: 'Labs & Credentials',
      title: 'M365 Modern Workplace Lab',
      sub: 'Entra ID, Intune MDM, Exchange Online',
      badge: 'LAB',
      action: () => window.open('https://projects.aayush.com.au/m365-tenant.html', '_blank', 'noopener'),
    },
    {
      group: 'Labs & Credentials',
      title: 'Multi-VLAN 802.1Q Network Design',
      sub: 'Inter-VLAN routing & segmented switching',
      badge: 'LAB',
      action: () => window.open('https://projects.aayush.com.au/vlan-design.html', '_blank', 'noopener'),
    },
    {
      group: 'Labs & Credentials',
      title: 'Virtual AD & Site-to-Site VPN',
      sub: 'Azure VMs, GPOs, hybrid identity',
      badge: 'LAB',
      action: () => window.open('https://projects.aayush.com.au/virtual-ad-vpn.html', '_blank', 'noopener'),
    },
    {
      group: 'Labs & Credentials',
      title: 'Credentials & Certifications',
      sub: 'Verified Microsoft, Cisco, CompTIA & Google PDFs',
      badge: 'CERTS',
      action: () => window.open('https://aayush.com.au/#credentials', '_self'),
    },
    {
      group: 'Quick Actions',
      title: 'Copy Email (hello@acws.com.au)',
      sub: 'Copy direct email to clipboard',
      badge: 'COPY',
      copy: 'hello@acws.com.au',
    },
    {
      group: 'Quick Actions',
      title: 'Copy Phone (0434 201 889)',
      sub: 'Copy Sydney phone number to clipboard',
      badge: 'COPY',
      copy: '0434201889',
    },
    {
      group: 'Quick Actions',
      title: 'Open LinkedIn Profile',
      sub: 'linkedin.com/in/aayushacharya',
      badge: 'LINK',
      action: () => window.open('https://www.linkedin.com/in/aayushacharya/', '_blank', 'noopener'),
    },
    {
      group: 'Quick Actions',
      title: 'Open GitHub Profile',
      sub: 'github.com/hi-its-aayush',
      badge: 'LINK',
      action: () => window.open('https://github.com/hi-its-aayush', '_blank', 'noopener'),
    },
  ];

  // Inject self-contained OS Bar & Spotlight Palette styles
  const style = document.createElement('style');
  style.textContent = `
    .os-bar {
      position: relative;
      z-index: 1100;
      background: #0B0D10;
      border-bottom: 1px solid rgba(246, 245, 241, 0.1);
      font-family: 'IBM Plex Mono', monospace;
      color: #F6F5F1;
      font-size: 12px;
    }
    .os-bar-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 8px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .os-bar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      white-space: nowrap;
    }
    .os-brand-title {
      color: #F6F5F1;
      font-weight: 500;
      letter-spacing: -0.02em;
    }
    .os-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #84cc16;
      font-size: 11px;
      border: 1px solid rgba(132, 204, 22, 0.3);
      background: rgba(132, 204, 22, 0.08);
      padding: 2px 8px;
      border-radius: 999px;
    }
    .os-status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #84cc16;
      animation: os-pulse 2s infinite;
    }
    @keyframes os-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .os-nodes {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .os-node-link {
      color: #91908A;
      text-decoration: none;
      padding: 3px 8px;
      border: 1px solid transparent;
      border-radius: 999px;
      transition: color 0.15s, border-color 0.15s, background 0.15s;
    }
    .os-node-link:hover {
      color: #F6F5F1;
      border-color: rgba(246, 245, 241, 0.14);
      background: #161A22;
    }
    .os-node-link.active {
      color: #84cc16;
      border-color: rgba(132, 204, 22, 0.4);
      background: rgba(132, 204, 22, 0.08);
    }
    .os-cmd-trigger {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 11px;
      color: #C7C6C1;
      background: #161A22;
      border: 1px solid rgba(246, 245, 241, 0.14);
      padding: 5px 11px;
      border-radius: 999px;
      cursor: pointer;
      transition: border-color 0.15s, color 0.15s;
    }
    .os-cmd-trigger:hover {
      border-color: rgba(132, 204, 22, 0.55);
      color: #F6F5F1;
    }
    .os-kbd {
      color: #84cc16;
      font-weight: 500;
    }

    /* Spotlight Command Palette */
    .os-pal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(8, 9, 12, 0.76);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      display: none;
      align-items: flex-start;
      justify-content: center;
      padding: 12vh 16px 16px;
      font-family: 'IBM Plex Mono', monospace;
    }
    .os-pal-backdrop.open {
      display: flex;
    }
    .os-pal-modal {
      width: 100%;
      max-width: 600px;
      background: rgba(22, 26, 34, 0.96);
      border: 1px solid rgba(246, 245, 241, 0.14);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
      border-radius: 16px;
      overflow: hidden;
    }
    .os-pal-head {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 16px;
      border-bottom: 1px solid rgba(246, 245, 241, 0.1);
      background: #111419;
    }
    .os-pal-prompt {
      color: #84cc16;
      font-weight: 500;
      font-size: 12px;
    }
    .os-pal-input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #F6F5F1;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 13px;
    }
    .os-pal-input::placeholder {
      color: #91908A;
    }
    .os-pal-esc {
      font-size: 10px;
      color: #91908A;
      border: 1px solid rgba(246, 245, 241, 0.14);
      border-radius: 6px;
      padding: 2px 6px;
      cursor: pointer;
    }
    .os-pal-list {
      max-height: 360px;
      overflow-y: auto;
      padding: 6px;
    }
    .os-pal-group {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #91908A;
      padding: 8px 10px 4px;
    }
    .os-pal-item {
      width: 100%;
      text-align: left;
      background: transparent;
      border: 1px solid transparent;
      border-radius: 10px;
      padding: 9px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      cursor: pointer;
      font-family: 'Plus Jakarta Sans', sans-serif;
      color: #F6F5F1;
    }
    .os-pal-item:hover,
    .os-pal-item.selected {
      background: #1E232E;
      border-color: rgba(132, 204, 22, 0.45);
    }
    .os-pal-title {
      font-size: 13px;
      font-weight: 600;
      display: block;
    }
    .os-pal-sub {
      font-size: 11px;
      color: #91908A;
      display: block;
      margin-top: 2px;
    }
    .os-pal-badge {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 10px;
      color: #C7C6C1;
      border: 1px solid rgba(246, 245, 241, 0.14);
      border-radius: 999px;
      padding: 2px 8px;
      white-space: nowrap;
    }
    .os-pal-foot {
      padding: 10px 16px;
      border-top: 1px solid rgba(246, 245, 241, 0.1);
      background: #111419;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #91908A;
    }
    .os-toast {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 10000;
      background: #161A22;
      color: #F6F5F1;
      border: 1px solid rgba(132, 204, 22, 0.5);
      border-radius: 999px;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      padding: 8px 16px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      display: none;
    }
    .os-toast.show {
      display: block;
    }
    @media (max-width: 720px) {
      .os-nodes { display: none; }
    }
  `;
  document.head.appendChild(style);

  // Inject Unified OS Topbar on subdomains (Hub uses its existing navbar + ⌘K button)
  if (!isHub) {
    const bar = document.createElement('div');
    bar.className = 'os-bar';
    bar.innerHTML = `
      <div class="os-bar-inner">
        <div class="os-bar-left">
          <a href="https://aayush.com.au" class="os-brand-title">AAYUSH_ACHARYA_OS // ${moduleName}</a>
          <span class="os-status"><span class="os-status-dot"></span>ONLINE</span>
        </div>
        <div class="os-nodes" aria-label="OS Ecosystem Nodes">
          ${NODES.map((n) => `<a href="${n.url}" class="os-node-link${n.id === moduleName ? ' active' : ''}">${n.label}</a>`).join('')}
        </div>
        <button type="button" class="os-cmd-trigger" id="osCmdOpen" aria-label="Open Command Palette">
          <span>Search / Jump</span>
          <span class="os-kbd">⌘K</span>
        </button>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);
  } else {
    const nav = document.querySelector('header nav');
    if (nav) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'os-cmd-trigger';
      btn.id = 'osCmdOpen';
      btn.setAttribute('aria-label', 'Open Command Palette');
      btn.innerHTML = '<span>Jump</span><span class="os-kbd">⌘K</span>';
      nav.appendChild(btn);
    }
  }

  // Build Spotlight Command Palette modal
  const backdrop = document.createElement('div');
  backdrop.className = 'os-pal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'AAYUSH_ACHARYA_OS Command Palette');
  backdrop.innerHTML = `
    <div class="os-pal-modal">
      <div class="os-pal-head">
        <span class="os-pal-prompt">aayush@sydney:~$</span>
        <input type="text" class="os-pal-input" id="osPalInput" placeholder="Jump to venture, lab, credential, or copy contact..." autocomplete="off" />
        <span class="os-pal-esc" id="osPalEsc">ESC</span>
      </div>
      <div class="os-pal-list" id="osPalList"></div>
      <div class="os-pal-foot">
        <span>↑↓ navigate · ↵ open / copy</span>
        <span>AAYUSH_ACHARYA_OS</span>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const toast = document.createElement('div');
  toast.className = 'os-toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);

  const input = document.getElementById('osPalInput');
  const listEl = document.getElementById('osPalList');
  const openBtn = document.getElementById('osCmdOpen');
  const escBtn = document.getElementById('osPalEsc');

  let filtered = ITEMS.slice();
  let selectedIdx = 0;

  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  };

  const runItem = (item) => {
    closePalette();
    if (item.copy) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(item.copy).then(() => showToast(`Copied: ${item.copy}`));
      } else {
        showToast(item.copy);
      }
      return;
    }
    if (item.action) item.action();
  };

  const renderList = () => {
    const q = (input.value || '').trim().toLowerCase();
    filtered = ITEMS.filter(
      (i) => i.title.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
    if (selectedIdx >= filtered.length) selectedIdx = 0;

    if (!filtered.length) {
      listEl.innerHTML = '<div class="os-pal-group">No matching OS nodes or actions</div>';
      return;
    }

    let lastGroup = '';
    listEl.innerHTML = filtered
      .map((item, idx) => {
        const groupHeader = item.group !== lastGroup ? `<div class="os-pal-group">${item.group}</div>` : '';
        lastGroup = item.group;
        return `${groupHeader}<button type="button" class="os-pal-item${idx === selectedIdx ? ' selected' : ''}" data-idx="${idx}">
          <span><span class="os-pal-title">${item.title}</span><span class="os-pal-sub">${item.sub}</span></span>
          <span class="os-pal-badge">${item.badge}</span>
        </button>`;
      })
      .join('');

    listEl.querySelectorAll('.os-pal-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-idx'));
        if (!Number.isNaN(idx) && filtered[idx]) runItem(filtered[idx]);
      });
    });
  };

  const openPalette = () => {
    backdrop.classList.add('open');
    input.value = '';
    selectedIdx = 0;
    renderList();
    setTimeout(() => input.focus(), 20);
  };

  const closePalette = () => {
    backdrop.classList.remove('open');
  };

  if (openBtn) openBtn.addEventListener('click', openPalette);
  if (escBtn) escBtn.addEventListener('click', closePalette);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePalette();
  });

  input.addEventListener('input', () => {
    selectedIdx = 0;
    renderList();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) closePalette();
      else openPalette();
      return;
    }
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) {
        selectedIdx = (selectedIdx + 1) % filtered.length;
        renderList();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) {
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        renderList();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIdx]) runItem(filtered[selectedIdx]);
    }
  });
})();
