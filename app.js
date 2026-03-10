// ── STATE ────────────────────────────────────────────────────────────────────
let path  = null;   // null = intro, [] = root, ['Engineering'] = inside Engineering, ...
let openFile = null;

// ── FOLDER SVG ───────────────────────────────────────────────────────────────
function folderSVG(color, size = 'medium') {
  const c = color || '#8e8e93';
  const dark  = c;
  const light = lighten(c);
  return `<svg class="folder-icon-svg ${size}" viewBox="0 0 56 46" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 10C0 7.24 2.24 5 5 5H20L26 11H51C53.76 11 56 13.24 56 16V41C56 43.76 53.76 46 51 46H5C2.24 46 0 43.76 0 41V10Z" fill="${dark}" opacity="0.6"/>
    <path d="M0 17C0 14.24 2.24 12 5 12H51C53.76 12 56 14.24 56 17V41C56 43.76 53.76 46 51 46H5C2.24 46 0 43.76 0 41V17Z" fill="${dark}"/>
    <path d="M0 17C0 14.24 2.24 12 5 12H51C53.76 12 56 14.24 56 17V23H0V17Z" fill="${light}" opacity="0.3"/>
  </svg>`;
}

// ── FILE SVG ─────────────────────────────────────────────────────────────────
function fileSVG(color, size = '') {
  const c = color || '#8e8e93';
  return `<svg class="file-icon-svg ${size}" viewBox="0 0 44 54" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 0H30L44 14V50C44 52.2 42.2 54 40 54H4C1.8 54 0 52.2 0 50V4C0 1.8 1.8 0 4 0Z" fill="#f5f5f7"/>
    <path d="M4 0H30L44 14V50C44 52.2 42.2 54 40 54H4C1.8 54 0 52.2 0 50V4C0 1.8 1.8 0 4 0Z" stroke="${c}" stroke-width="1.5" fill="#ffffff"/>
    <path d="M30 0L44 14H30V0Z" fill="${c}" opacity="0.3"/>
    <path d="M30 0L44 14H30V0Z" stroke="${c}" stroke-width="1.5" fill="${c}" opacity="0.2"/>
    <line x1="10" y1="24" x2="34" y2="24" stroke="${c}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
    <line x1="10" y1="31" x2="34" y2="31" stroke="${c}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
    <line x1="10" y1="38" x2="26" y2="38" stroke="${c}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
  </svg>`;
}

// ── COLOR HELPER ─────────────────────────────────────────────────────────────
function lighten(hex) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  const lr = Math.min(255, r + 60), lg = Math.min(255, g + 60), lb = Math.min(255, b + 60);
  return `#${lr.toString(16).padStart(2,'0')}${lg.toString(16).padStart(2,'0')}${lb.toString(16).padStart(2,'0')}`;
}

// ── TREE NAVIGATION ───────────────────────────────────────────────────────────
function getNode(pathArr) {
  let node = TREE;
  for (const seg of pathArr) {
    node = node.children.find(c => c.name === seg);
    if (!node) return null;
  }
  return node;
}

function getColor(pathArr) {
  // Walk down path and return the first non-null color found
  let node = TREE;
  let color = null;
  for (const seg of pathArr) {
    node = node.children.find(c => c.name === seg);
    if (!node) break;
    if (node.color) color = node.color;
  }
  return color;
}

// ── RENDER ────────────────────────────────────────────────────────────────────
function render() {
  const app = document.getElementById('app');
  if (path === null) {
    app.innerHTML = renderIntro();
  } else {
    app.innerHTML = renderExplorer();
    if (openFile) renderDrawer();
  }
}

// ── INTRO ─────────────────────────────────────────────────────────────────────
function renderIntro() {
  return `
    <div class="intro-screen">
      <div class="intro-folder" onclick="enterRoot()">
        ${folderSVG('#1c1c1e', 'large')}
        <div class="intro-folder-name">ILAN/</div>
        <div class="intro-hint">click to open</div>
      </div>
    </div>`;
}

// Add large class to CSS dynamically
const style = document.createElement('style');
style.textContent = `.folder-icon-svg.large { width:120px; height:100px; filter: drop-shadow(0 4px 16px rgba(0,0,0,0.12)); }`;
document.head.appendChild(style);

function enterRoot() {
  const icon = document.querySelector('.intro-folder');
  if (icon) { icon.style.transform = 'scale(1.05)'; icon.style.opacity = '0'; }
  setTimeout(() => { path = []; render(); }, 160);
}

// ── EXPLORER ─────────────────────────────────────────────────────────────────
function renderExplorer() {
  const node = getNode(path);
  const accentColor = path.length > 0 ? getColor(path) : '#1c1c1e';
  return `
    <div class="explorer">
      ${renderTopbar(accentColor)}
      <div class="explorer-content">
        <div class="item-grid">
          ${node ? node.children.map(child => renderItem(child, accentColor)).join('') : ''}
        </div>
      </div>
    </div>`;
}

function renderTopbar(color) {
  const crumbs = ['ILAN', ...path];
  const items = crumbs.map((name, i) => {
    const isCurrent = i === crumbs.length - 1;
    const icon = i === 0 ? `${folderSVG('#1c1c1e', 'tiny')} ` : '';
    return `<span class="breadcrumb-item ${isCurrent ? 'current' : ''}" onclick="navigateToIndex(${i})">${icon}${name}</span>`;
  }).join('<span class="breadcrumb-sep">/</span>');
  return `<div class="topbar">${items}</div>`;
}

function renderItem(node, inheritColor) {
  const color = node.color || inheritColor || '#8e8e93';
  if (node.type === 'folder') {
    const count = node.children ? node.children.length : 0;
    const label = countLabel(node.children || []);
    return `
      <div class="folder-card" onclick="navigateInto('${esc(node.name)}')">
        ${folderSVG(color, 'medium')}
        <div class="folder-label">${node.name}</div>
        <div class="folder-count">${label}</div>
      </div>`;
  } else {
    return `
      <div class="file-card" onclick="openFileDrawer('${esc(node.name)}')">
        ${fileSVG(color, 'small')}
        <div class="file-label">${node.title || node.name}</div>
      </div>`;
  }
}

function countLabel(children) {
  const folders = children.filter(c => c.type === 'folder').length;
  const files   = children.filter(c => c.type === 'file').length;
  const parts = [];
  if (folders) parts.push(`${folders} folder${folders>1?'s':''}`);
  if (files)   parts.push(`${files} file${files>1?'s':''}`);
  return parts.join(', ') || 'empty';
}

// ── NAVIGATION ────────────────────────────────────────────────────────────────
function navigateTo(newPath) {
  openFile = null;
  path = newPath;
  render();
}

function navigateToIndex(i) {
  openFile = null;
  // i=0 → ILAN root (path=[]), i=1 → first segment, etc.
  path = i === 0 ? [] : path.slice(0, i);
  render();
}

function navigateInto(name) {
  openFile = null;
  path = [...path, name];
  render();
}

// ── FILE DRAWER ───────────────────────────────────────────────────────────────
function openFileDrawer(name) {
  const node = getNode(path);
  if (!node) return;
  openFile = node.children.find(c => c.name === name && c.type === 'file');
  renderDrawer();
}

function renderDrawer() {
  // Remove existing drawer
  document.querySelectorAll('.drawer-overlay,.drawer').forEach(el => el.remove());

  if (!openFile) return;
  const f = openFile;
  const b = f.body || {};
  const color = getColor(path) || '#8e8e93';

  // Overlay
  const overlay = document.createElement('div');
  overlay.className = 'drawer-overlay';
  overlay.onclick = closeDrawer;
  document.body.appendChild(overlay);

  // Drawer
  const drawer = document.createElement('div');
  drawer.className = 'drawer';

  let badges = '';
  if (b.status) badges += `<span class="badge badge-${b.status}">${b.status}</span>`;
  if (b.track)  badges += `<span class="badge badge-${b.track}">${b.track} track</span>`;

  let bodyHTML = '';
  if (badges) bodyHTML += `<div class="badge-row">${badges}</div>`;
  if (b.desc)  bodyHTML += `<div class="drawer-desc">${b.desc}</div>`;
  if (b.highlight) bodyHTML += `<div class="drawer-highlight">★ ${b.highlight}</div>`;
  if (b.note)  bodyHTML += `<div class="drawer-note">${b.note}</div>`;
  if (b.stack && b.stack.length) {
    bodyHTML += `<div class="stack-row">${b.stack.map(s=>`<span class="pill">${s}</span>`).join('')}</div>`;
  }
  if (b.sections && b.sections.length) {
    b.sections.forEach(sec => {
      const items = (sec.items || []).map(i => `<div class="section-item">${i}</div>`).join('');
      bodyHTML += `<div class="section-block"><div class="section-title">${sec.title}</div>${items}</div>`;
    });
  }
  if (b.next && b.next.length) {
    const items = b.next.map(n => `<div class="next-item">${n}</div>`).join('');
    bodyHTML += `<div class="next-list-title">Next Steps</div>${items}`;
  }

  drawer.innerHTML = `
    <div class="drawer-header">
      <div style="display:flex;gap:12px;align-items:flex-start">
        ${fileSVG(color, 'small')}
        <div class="drawer-title-block">
          <div class="drawer-title">${f.title || f.name}</div>
          <div class="drawer-sub">${f.name}.md</div>
        </div>
      </div>
      <button class="drawer-close" onclick="closeDrawer()">✕ Close</button>
    </div>
    <div class="drawer-body">${bodyHTML}</div>`;

  document.body.appendChild(drawer);
}

function closeDrawer() {
  openFile = null;
  document.querySelectorAll('.drawer-overlay,.drawer').forEach(el => el.remove());
}

// ── UTILS ─────────────────────────────────────────────────────────────────────
function esc(s) { return s.replace(/'/g, "\\'"); }

// ── BOOT ──────────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', render);
