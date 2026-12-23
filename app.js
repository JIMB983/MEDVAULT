/* ==========================================================================
   CONFIGURACIÓN DE USUARIOS (Agrega, edita o elimina usuarios aquí)
   - IMPORTANTE: Usa claves exclusivas para MedVault (nunca claves personales).
   - role: "admin"  -> Puede leer, crear y editar temas.
   - role: "lector" -> Solo puede leer y buscar temas (oculta los botones de edición).
   - Para desactivar el login en el futuro, cambia REQUIRE_LOGIN a false.
   ========================================================================== */
const ACCESS_CONFIG = {
  REQUIRE_LOGIN: true,
  USERS: [
    { user: "medvault", pass: "medicina2026", name: "Admin", role: "admin" },
    { user: "invitado1", pass: "salud2026", name: "Invitado 1", role: "lector" }
  ]
};

const AUTH_SESSION_KEY = "medvault_auth_user_v2";

/* ==========================================================================
   MedVault — Motor Clínico (Sin dependencias externas)
   Lee automáticamente temas/catalogo.json y archivos .md en GitHub Pages.
   ========================================================================== */

const SPECIALTIES = {
  "pediatria": {
    name: "Pediatría",
    desc: "Lactantes, escolares, dosis por peso y urgencias pediátricas.",
    color: "var(--spec-pediatria)",
    bg: "rgba(13, 148, 136, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="5.5" r="2.1"/><path d="M4.2 14.5l.7-3.8A2.5 2.5 0 0 1 7.4 8.6h.2a2.5 2.5 0 0 1 2.3 1.5l2.1 4"/><path d="M6 12v8M9 12v8M6 15.6h3"/><circle cx="17" cy="11.2" r="1.7"/><path d="M12 14.1l2.2 1.1h3.3a2 2 0 0 1 1.9 1.4l.6 2.1"/><path d="M15.4 15.2V20M18.2 15.2V20M15.4 17.7h2.8"/></svg>'
  },
  "neonatologia": {
    name: "Neonatología",
    desc: "Líquidos basales, hipoglicemia, electrolitos y manejo del recién nacido.",
    color: "#F59E0B",
    bg: "rgba(245, 158, 11, 0.13)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="6.2" r="2.6"/><path d="M8.6 9.8C7.3 10.9 6.8 12.8 7.2 15.4c.5 3.1 2.2 5.6 4.8 5.6s4.3-2.5 4.8-5.6c.4-2.6-.1-4.5-1.4-5.6"/><path d="M7.5 11.7c2.4 2.1 5.3 3.7 8.7 4.6"/><path d="M16.5 11.7c-1.4 1.3-2.9 2.3-4.5 3"/><path d="M16.2 16.3c-2.2 1.9-5.1 2.9-8.2 3"/></svg>'
  },
  "ginecologia": {
    name: "Ginecología",
    desc: "Obstetricia de alto riesgo, emergencias y salud femenina.",
    color: "var(--spec-ginecologia)",
    bg: "rgba(225, 29, 72, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.8c-1.2-1.2-1.2-3.2 0-4.4 1.2-1.2 3.1-1.1 4.6 0 1.2.9 2.5 1.4 3.9 1.4s2.7-.5 3.9-1.4c1.5-1.1 3.4-1.2 4.6 0 1.2 1.2 1.2 3.2 0 4.4"/><path d="M8.8 6.8c1.9-1.2 4.5-1.2 6.4 0"/><path d="M7 7.8c1.1 2.2 1.5 4.9 2.4 7.4.4 1.1.7 2.2.8 3.6h3.6c.1-1.4.4-2.5.8-3.6.9-2.5 1.3-5.2 2.4-7.4"/><path d="M5.2 10.4c-.4-.7-.2-1.6.5-2.1.6-.4 1.4-.3 2.1.3M18.8 10.4c.4-.7.2-1.6-.5-2.1-.6-.4-1.4-.3-2.1.3"/></svg>'
  },
  "medicina-interna": {
    name: "Medicina Interna",
    desc: "Patología del adulto, escalas de severidad y manejo hospitalario.",
    color: "var(--spec-medicina)",
    bg: "rgba(59, 130, 246, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 3.5H6a2 2 0 0 0-2 2v3a5 5 0 0 0 10 0v-3a2 2 0 0 0-2-2h-1.5"/><path d="M9 13.5V16a4.5 4.5 0 0 0 9 0v-1.5"/><circle cx="18" cy="12" r="2.4"/><circle cx="18" cy="12" r="0.7" fill="currentColor" stroke="none"/></svg>'
  },
  "cardiologia": {
    name: "Cardiología",
    desc: "ECG, síndromes coronarios, hipertensión, insuficiencia cardíaca y arritmias.",
    color: "#EF4444",
    bg: "rgba(239, 68, 68, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20S4 14.8 4 9a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 5.8-8 11-8 11Z"/><path d="M6.5 11.2h2.7l1.3-2.4 2 4.8 1.3-2.4h3.7"/></svg>'
  },
  "cirugia": {
    name: "Cirugía General",
    desc: "Abdomen agudo, trauma, manejo pre y posoperatorio y patología quirúrgica.",
    color: "#0EA5E9",
    bg: "rgba(14, 165, 233, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.2 4.6a1.7 1.7 0 0 1 2.4 2.4l-8.8 8.8-6.3 3.4 3.4-6.3 9.3-8.3Z"/><path d="m9.4 11.4 3.2 3.2"/></svg>'
  },
  "traumatologia": {
    name: "Traumatología",
    desc: "Fracturas, luxaciones, inmovilización y lesiones osteomusculares.",
    color: "#F97316",
    bg: "rgba(249, 115, 22, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.2 10.2c.6-.6 1.5 0 2.2 0a2.1 2.1 0 1 0 0-4.2.4.4 0 0 1-.4-.4 2.1 2.1 0 1 0-4.2 0c0 .7.6 1.6 0 2.2l-6 6c-.6.6-1.5 0-2.2 0a2.1 2.1 0 0 0 0 4.2.4.4 0 0 1 .4.4 2.1 2.1 0 1 0 4.2 0c0-.7-.6-1.6 0-2.2Z"/></svg>'
  },
  "urologia": {
    name: "Urología",
    desc: "Infecciones urinarias, litiasis renal, patología prostática y urgencias.",
    color: "#06B6D4",
    bg: "rgba(6, 182, 212, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 10c0-2.8-1.4-5-3.4-5C4.2 5 3 7 3 10s1.2 5 3.1 5c1.1 0 1.8-.6 2.3-1.4"/><path d="M14.5 10c0-2.8 1.4-5 3.4-5 1.9 0 3.1 2 3.1 5s-1.2 5-3.1 5c-1.1 0-1.8-.6-2.3-1.4"/><path d="M8.5 10.8c1.6.5 2.3 1.7 2.3 3.7V19M15.5 10.8c-1.6.5-2.3 1.7-2.3 3.7V19"/></svg>'
  },
  "otorrinolaringologia": {
    name: "Otorrinolaringología",
    desc: "Oído, nariz, faringe, laringe, vértigo y patología de vía aérea superior.",
    color: "#10B981",
    bg: "rgba(16, 185, 129, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 10a5.5 5.5 0 1 1 11 0c0 2.2-1.1 3.7-2.2 4.8-.9.9-1.5 1.8-1.8 3.1-.3 1.3-1.3 2.1-2.5 2.1a2.5 2.5 0 0 1-2.5-2.5"/><path d="M9.5 10a2.5 2.5 0 1 1 5 0c0 1.2-.8 2-1.6 2.7-.6.5-1 1.2-1 2"/></svg>'
  },
  "dermatologia": {
    name: "Dermatología",
    desc: "Lesiones elementales, infecciones cutáneas, dermatitis y urgencias de piel.",
    color: "#EC4899",
    bg: "rgba(236, 72, 153, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 9.5c2.8-1.2 5.7-1.2 8.5 0s5.7 1.2 8.5 0"/><path d="M3.5 14c2.8-1.2 5.7-1.2 8.5 0s5.7 1.2 8.5 0"/><path d="M3.5 18.5c2.8-1.2 5.7-1.2 8.5 0s5.7 1.2 8.5 0"/><path d="M12 9V4.5"/><circle cx="12" cy="14" r="1.2" fill="currentColor" stroke="none"/></svg>'
  },
  "emergencias": {
    name: "Emergencias",
    desc: "Reanimación, choque, vía aérea, intoxicaciones y soporte vital.",
    color: "#F43F5E",
    bg: "rgba(244, 63, 94, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l2.5-7 5 14 2.5-7h4"/></svg>'
  },
  "farmacologia": {
    name: "Farmacología",
    desc: "Mecanismos, espectros, posología y efectos adversos clave.",
    color: "var(--spec-farmacologia)",
    bg: "rgba(139, 92, 246, 0.12)",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.7 19.3 19.3 10.7a4.2 4.2 0 1 0-6-6l-8.6 8.6a4.2 4.2 0 1 0 6 6Z"/><path d="m9 9 6 6"/></svg>'
  }
};

const FALLBACK_TOPICS = [];
const DRAFTS_KEY = "medvault_local_drafts_v1";
const THEME_KEY = "medvault_theme_v1";

const state = {
  topics: [],
  activeFilter: "all",
  searchQuery: "",
  currentTopicId: null,
  editingTopicId: null,
  loadedFromFiles: false
};

/* ---------- Safe Storage Helpers ---------- */
function getLocalDrafts() {
  try {
    return JSON.parse(localStorage.getItem(DRAFTS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveLocalDrafts(drafts) {
  try {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  } catch {}
}

/* ---------- Markdown Parser (Zero Dependencies) ---------- */
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "tema";
}

function formatInline(text) {
  let s = escapeHtml(text);
  s = s.replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return s;
}

function parseMarkdown(md) {
  const lines = (md || "").replace(/\r\n/g, "\n").split("\n");
  let html = "";
  const toc = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i++;
      continue;
    }

    const h2 = trimmed.match(/^##\s+(.+)/);
    if (h2) {
      const title = h2[1].trim();
      const id = "sec-" + slugify(title) + "-" + toc.length;
      toc.push({ id, title });
      html += `<h2 id="${id}">${formatInline(title)}</h2>`;
      i++;
      continue;
    }

    const h3 = trimmed.match(/^###\s+(.+)/);
    if (h3) {
      html += `<h3>${formatInline(h3[1].trim())}</h3>`;
      i++;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const bqLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        bqLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      let type = "pearl";
      if (bqLines[0] && bqLines[0].includes("[!ALARMA]")) {
        type = "alarm";
        bqLines.shift();
      } else if (bqLines[0] && bqLines[0].includes("[!PERLA]")) {
        type = "pearl";
        bqLines.shift();
      }
      html += `<div class="callout callout-${type}">${parseCalloutInner(bqLines)}</div>`;
      continue;
    }

    if (trimmed.startsWith("|") && i + 1 < lines.length && lines[i + 1].trim().match(/^\|?[\s:\-|]+\|$/)) {
      const headerCells = splitTableRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[i].trim()));
        i++;
      }
      let tHtml = `<div class="table-wrap"><table><thead><tr>`;
      headerCells.forEach(c => { tHtml += `<th>${formatInline(c)}</th>`; });
      tHtml += `</tr></thead><tbody>`;
      rows.forEach(r => {
        tHtml += `<tr>`;
        headerCells.forEach((_, idx) => {
          tHtml += `<td>${formatInline(r[idx] || "")}</td>`;
        });
        tHtml += `</tr>`;
      });
      tHtml += `</tbody></table></div>`;
      html += tHtml;
      continue;
    }

    if (trimmed.match(/^[-*]\s+/)) {
      html += "<ul>";
      while (i < lines.length && lines[i].trim().match(/^[-*]\s+/)) {
        const item = lines[i].trim().replace(/^[-*]\s+/, "");
        html += `<li>${formatInline(item)}</li>`;
        i++;
      }
      html += "</ul>";
      continue;
    }

    if (trimmed.match(/^\d+\.\s+/)) {
      html += "<ol>";
      while (i < lines.length && lines[i].trim().match(/^\d+\.\s+/)) {
        const item = lines[i].trim().replace(/^\d+\.\s+/, "");
        html += `<li>${formatInline(item)}</li>`;
        i++;
      }
      html += "</ol>";
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().match(/^[-*]\s+/) &&
      !lines[i].trim().match(/^\d+\.\s+/)
    ) {
      para.push(lines[i].trim());
      i++;
    }
    html += `<p>${formatInline(para.join(" "))}</p>`;
  }

  return { html, toc };
}

function splitTableRow(row) {
  return row.replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
}

function parseCalloutInner(bqLines) {
  let out = "";
  let inList = false;
  bqLines.forEach(l => {
    const t = l.trim();
    if (!t) return;
    if (t.match(/^[-*]\s+/)) {
      if (!inList) { out += "<ul>"; inList = true; }
      out += `<li>${formatInline(t.replace(/^[-*]\s+/, ""))}</li>`;
    } else {
      if (inList) { out += "</ul>"; inList = false; }
      out += `<p>${formatInline(t)}</p>`;
    }
  });
  if (inList) out += "</ul>";
  return out;
}

/* ---------- Data Loading (Live .md files + Local Drafts) ---------- */
async function loadAllTopics() {
  let baseTopics = [];
  try {
    const res = await fetch("temas/catalogo.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Catalogo no disponible");
    const catalog = await res.json();
    const fetched = await Promise.all(
      catalog.map(async item => {
        try {
          const mdRes = await fetch(item.file, { cache: "no-store" });
          const content = mdRes.ok ? await mdRes.text() : "";
          return { ...item, content, isDraft: false };
        } catch {
          return { ...item, content: "", isDraft: false };
        }
      })
    );
    baseTopics = fetched;
    state.loadedFromFiles = true;
  } catch {
    baseTopics = FALLBACK_TOPICS.map(t => ({ ...t, isDraft: false }));
    state.loadedFromFiles = false;
  }

  const drafts = getLocalDrafts();
  const mergedMap = new Map();
  baseTopics.forEach(t => mergedMap.set(t.id, t));
  Object.values(drafts).forEach(d => {
    mergedMap.set(d.id, { ...d, isDraft: true });
  });

  state.topics = Array.from(mergedMap.values());
  updateStorageBadge();
}

function updateStorageBadge() {
  const badge = document.getElementById("storageBadge");
  if (!badge) return;
  badge.textContent = state.loadedFromFiles
    ? "Conectado a archivos .md"
    : "Modo vista local";
}

/* ---------- Theme Management ---------- */
function initTheme() {
  let saved = "light";
  try { saved = localStorage.getItem(THEME_KEY) || "light"; } catch {}
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem(THEME_KEY, theme); } catch {}
  const icon = theme === "dark" ? "☀" : "☾";
  const label = theme === "dark" ? "Modo claro" : "Modo oscuro";
  ["themeIcon", "authThemeIcon"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = icon;
  });
  ["themeLabel", "authThemeLabel"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = label;
  });
}

/* ---------- Views & Navigation ---------- */
function showView(viewId) {
  ["homeView", "readerView", "editorView"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("active", id === viewId);
  });
  const navHome = document.getElementById("navHomeBtn");
  if (navHome) navHome.classList.toggle("active", viewId === "homeView");
  closeMobileSidebar();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderSidebar() {
  const nav = document.getElementById("sidebarNav");
  const searchEl = document.getElementById("sidebarSearch");
  const q = (searchEl ? searchEl.value : "").toLowerCase().trim();
  nav.innerHTML = "";

  Object.entries(SPECIALTIES).forEach(([key, spec]) => {
    const items = state.topics.filter(t => {
      if (t.specialty !== key) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        (t.tags || []).some(tag => tag.toLowerCase().includes(q))
      );
    });

    const group = document.createElement("div");
    group.className = "nav-group";

    const header = document.createElement("div");
    header.className = "nav-group-title";
    header.innerHTML = `<span><span class="nav-dot" style="background:${spec.color}"></span>${spec.name}</span><span>${items.length}</span>`;
    group.appendChild(header);

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.style.cssText = "padding:4px 14px;font-size:0.78rem;color:var(--text-soft);";
      empty.textContent = q ? "Sin coincidencias" : "Sin temas aún";
      group.appendChild(empty);
    } else {
      items.forEach(t => {
        const btn = document.createElement("button");
        btn.className = "nav-item" + (state.currentTopicId === t.id && document.getElementById("readerView").classList.contains("active") ? " active" : "");
        btn.textContent = t.title;
        btn.addEventListener("click", () => openTopic(t.id));
        group.appendChild(btn);
      });
    }

    nav.appendChild(group);
  });
}

function renderHome() {
  const totalBadge = document.getElementById("totalTopicsBadge");
  if (totalBadge) totalBadge.textContent = `${state.topics.length} ${state.topics.length === 1 ? "tema" : "temas"}`;

  const specGrid = document.getElementById("specialtyGrid");
  specGrid.innerHTML = "";
  Object.entries(SPECIALTIES).forEach(([key, spec]) => {
    const count = state.topics.filter(t => t.specialty === key).length;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "spec-card";
    card.style.borderTopColor = spec.color;
    card.innerHTML = `
      <div class="spec-card-top">
        <span class="spec-icon" style="background:${spec.bg};color:${spec.color}">${spec.icon}</span>
        <span class="count-pill" style="background:${spec.bg};color:${spec.color}">${count} ${count === 1 ? "tema" : "temas"}</span>
      </div>
      <h3>${spec.name}</h3>
      <p>${spec.desc}</p>
    `;
    card.addEventListener("click", () => {
      state.activeFilter = key;
      renderFilterPills();
      renderTopicsGrid();
      document.getElementById("topicsGrid").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    specGrid.appendChild(card);
  });

  renderFilterPills();
  renderTopicsGrid();
}

function renderFilterPills() {
  const container = document.getElementById("filterPills");
  container.innerHTML = "";
  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = "filter-pill" + (state.activeFilter === "all" ? " active" : "");
  allBtn.textContent = "Todas";
  allBtn.addEventListener("click", () => {
    state.activeFilter = "all";
    renderFilterPills();
    renderTopicsGrid();
  });
  container.appendChild(allBtn);

  Object.entries(SPECIALTIES).forEach(([key, spec]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill" + (state.activeFilter === key ? " active" : "");
    btn.textContent = spec.name;
    btn.addEventListener("click", () => {
      state.activeFilter = key;
      renderFilterPills();
      renderTopicsGrid();
    });
    container.appendChild(btn);
  });
}

function renderTopicsGrid() {
  const grid = document.getElementById("topicsGrid");
  grid.innerHTML = "";
  const q = state.searchQuery.toLowerCase().trim();

  const filtered = state.topics.filter(t => {
    const matchSpec = state.activeFilter === "all" || t.specialty === state.activeFilter;
    if (!matchSpec) return false;
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      (t.summary || "").toLowerCase().includes(q) ||
      (t.content || "").toLowerCase().includes(q) ||
      (t.tags || []).some(tag => tag.toLowerCase().includes(q))
    );
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No hay fichas clínicas en esta selección todavía.</div>`;
    return;
  }

  filtered.forEach(t => {
    const spec = SPECIALTIES[t.specialty] || SPECIALTIES["pediatria"];
    const card = document.createElement("article");
    card.className = "topic-card";
    card.innerHTML = `
      <span class="spec-badge" style="background:${spec.bg};color:${spec.color}">${spec.name}</span>
      <h3>${escapeHtml(t.title)}</h3>
      <p>${escapeHtml(t.summary || "Abrir ficha clínica completa.")}</p>
      <div class="tag-row">
        ${(t.tags || []).map(tag => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("")}
      </div>
    `;
    card.addEventListener("click", () => openTopic(t.id));
    grid.appendChild(card);
  });
}

function openHome() {
  state.currentTopicId = null;
  document.getElementById("topbarBreadcrumb").innerHTML = `<strong>MedVault</strong> / Inicio`;
  showView("homeView");
  renderHome();
  renderSidebar();
  if (location.hash) history.replaceState(null, "", location.pathname);
}

function openTopic(id) {
  const topic = state.topics.find(t => t.id === id);
  if (!topic) return openHome();

  state.currentTopicId = id;
  const spec = SPECIALTIES[topic.specialty] || SPECIALTIES["pediatria"];
  document.getElementById("topbarBreadcrumb").innerHTML = `${spec.name} / <strong>${escapeHtml(topic.title)}</strong>`;

  const badge = document.getElementById("articleSpecialtyBadge");
  badge.textContent = spec.name;
  badge.style.background = spec.bg;
  badge.style.color = spec.color;

  document.getElementById("articleUpdated").textContent = topic.updated ? `Actualizado: ${topic.updated}` : "";
  document.getElementById("articleTitle").textContent = topic.title;
  document.getElementById("articleSummary").textContent = topic.summary || "";
  document.getElementById("draftIndicator").classList.toggle("hidden", !topic.isDraft);

  const tagsEl = document.getElementById("articleTags");
  tagsEl.innerHTML = (topic.tags || []).map(tag => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("");

  const parsed = parseMarkdown(topic.content);
  document.getElementById("articleContent").innerHTML = parsed.html;

  const tocList = document.getElementById("tocList");
  tocList.innerHTML = "";
  parsed.toc.forEach(item => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + item.id;
    a.textContent = item.title;
    li.appendChild(a);
    tocList.appendChild(li);
  });

  showView("readerView");
  renderSidebar();
  location.hash = "tema/" + id;
}

/* ---------- Editor ---------- */
const CLINICAL_TEMPLATE = `## Definición y Epidemiología

Breve definición clínica y datos epidemiológicos clave.

## Etiología

- **Agente principal:** Descripción breve.
- **Otros agentes:** Descripción breve.

## Cuadro Clínico

- Síntoma cardinal 1.
- Síntoma cardinal 2.

> [!ALARMA]
> **Signos de Alarma:**
> - Signo crítico 1 que requiere derivación inmediata.
> - Signo crítico 2.

## Diagnóstico

Criterios clínicos, escalas y exámenes complementarios clave.

> [!PERLA]
> **Perla Clínica:** Dato fundamental que siempre debes recordar en la guardia.

## Tratamiento

| Escenario | Fármaco | Dosis | Duración |
| :--- | :--- | :--- | :--- |
| **Primera línea** | Fármaco A | Dosis exacta | 7 días |
| **Alternativa** | Fármaco B | Dosis exacta | 7 días |
`;

function openEditor(topicId = null) {
  state.editingTopicId = topicId;
  const existing = topicId ? state.topics.find(t => t.id === topicId) : null;

  document.getElementById("editorHeading").textContent = existing ? "Editar Tema" : "Nuevo Tema Clínico";
  document.getElementById("edTitle").value = existing ? existing.title : "";
  document.getElementById("edSpecialty").value = existing ? existing.specialty : "pediatria";
  document.getElementById("edTags").value = existing ? (existing.tags || []).join(", ") : "";
  document.getElementById("edSummary").value = existing ? (existing.summary || "") : "";
  document.getElementById("edBody").value = existing ? existing.content : CLINICAL_TEMPLATE;

  document.getElementById("topbarBreadcrumb").innerHTML = `<strong>Editor</strong> / ${existing ? escapeHtml(existing.title) : "Nuevo tema"}`;
  showView("editorView");
  updateEditorPreview();
}

function updateEditorPreview() {
  const body = document.getElementById("edBody").value;
  document.getElementById("edPreview").innerHTML = parseMarkdown(body).html;
  const title = document.getElementById("edTitle").value.trim() || "mi-tema";
  const spec = document.getElementById("edSpecialty").value;
  document.getElementById("hintFilePath").textContent = `temas/${spec}/${slugify(title)}.md`;
}

function buildTopicFromEditor() {
  const title = document.getElementById("edTitle").value.trim();
  if (!title) {
    showToast("Escribe un título para el tema primero.");
    return null;
  }
  const specialty = document.getElementById("edSpecialty").value;
  const id = state.editingTopicId || slugify(title);
  const summary = document.getElementById("edSummary").value.trim();
  const tags = document.getElementById("edTags").value
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
  const content = document.getElementById("edBody").value.trim();
  const today = new Date().toISOString().slice(0, 10);

  return {
    id,
    title,
    specialty,
    summary,
    tags,
    updated: today,
    file: `temas/${specialty}/${id}.md`,
    content,
    isDraft: true
  };
}

function applyToolbarAction(action) {
  const ta = document.getElementById("edBody");
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  const sel = ta.value.slice(start, end);
  let replacement = "";

  switch (action) {
    case "h2":
      replacement = `\n## ${sel || "Título de Sección"}\n`;
      break;
    case "h3":
      replacement = `\n### ${sel || "Subtítulo"}\n`;
      break;
    case "bold":
      replacement = `**${sel || "texto en negrita"}**`;
      break;
    case "italic":
      replacement = `*${sel || "texto en cursiva"}*`;
      break;
    case "list":
      replacement = `\n- ${sel || "Elemento 1"}\n- Elemento 2\n`;
      break;
    case "numlist":
      replacement = `\n1. ${sel || "Paso 1"}\n2. Paso 2\n`;
      break;
    case "table":
      replacement = `\n| Fármaco | Dosis | Observaciones |\n| :--- | :--- | :--- |\n| **Ejemplo** | 500 mg c/8 h | Nota clínica |\n`;
      break;
    case "alarma":
      replacement = `\n> [!ALARMA]\n> **Signos de Alarma:**\n> - ${sel || "Describe el signo de alarma aquí."}\n`;
      break;
    case "perla":
      replacement = `\n> [!PERLA]\n> **Perla Clínica:** ${sel || "Dato clave para recordar rápido."}\n`;
      break;
    case "template":
      if (ta.value.trim() && !confirm("¿Insertar la plantilla clínica al final del texto actual?")) return;
      replacement = (ta.value.trim() ? "\n\n" : "") + CLINICAL_TEMPLATE;
      break;
  }

  ta.setRangeText(replacement, start, end, "end");
  ta.focus();
  updateEditorPreview();
}

function triggerDownload(filename, content, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function saveDraftToMemory() {
  const topic = buildTopicFromEditor();
  if (!topic) return null;

  const idx = state.topics.findIndex(t => t.id === topic.id);
  if (idx >= 0) state.topics[idx] = topic;
  else state.topics.push(topic);

  const drafts = getLocalDrafts();
  drafts[topic.id] = topic;
  saveLocalDrafts(drafts);

  return topic;
}

/* ---------- Mobile Sidebar & Toast ---------- */
function openMobileSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").classList.add("open");
}

function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("open");
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

/* ---------- Event Wiring ---------- */
function wireEvents() {
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const curr = document.documentElement.getAttribute("data-theme");
    applyTheme(curr === "dark" ? "light" : "dark");
  });

  document.getElementById("brandBtn").addEventListener("click", openHome);
  document.getElementById("navHomeBtn").addEventListener("click", openHome);
  document.getElementById("backHomeBtn").addEventListener("click", openHome);
  document.getElementById("newTopicBtn").addEventListener("click", () => openEditor(null));
  document.getElementById("editCurrentTopicBtn").addEventListener("click", () => openEditor(state.currentTopicId));

  document.getElementById("openSidebarBtn").addEventListener("click", openMobileSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  document.getElementById("sidebarSearch").addEventListener("input", renderSidebar);
  document.getElementById("homeSearchInput").addEventListener("input", e => {
    state.searchQuery = e.target.value;
    renderTopicsGrid();
  });

  ["edBody", "edTitle", "edSpecialty"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", updateEditorPreview);
    el.addEventListener("change", updateEditorPreview);
  });

  document.querySelectorAll(".toolbar button[data-action]").forEach(btn => {
    btn.addEventListener("click", () => applyToolbarAction(btn.dataset.action));
  });

  document.getElementById("cancelEditorBtn").addEventListener("click", () => {
    if (state.editingTopicId) openTopic(state.editingTopicId);
    else openHome();
  });

  document.getElementById("saveLocalBtn").addEventListener("click", () => {
    const topic = saveDraftToMemory();
    if (!topic) return;
    showToast("Borrador guardado en este navegador.");
    openTopic(topic.id);
  });

  document.getElementById("downloadMdBtn").addEventListener("click", () => {
    const topic = saveDraftToMemory();
    if (!topic) return;
    triggerDownload(`${topic.id}.md`, topic.content + "\n", "text/markdown;charset=utf-8");
    showToast(`Descargado ${topic.id}.md — súbelo a temas/${topic.specialty}/`);
  });

  document.getElementById("downloadCatalogBtn").addEventListener("click", () => {
    const topic = saveDraftToMemory();
    if (!topic) return;
    const cleanCatalog = state.topics.map(t => ({
      id: t.id,
      title: t.title,
      specialty: t.specialty,
      summary: t.summary || "",
      tags: t.tags || [],
      updated: t.updated || new Date().toISOString().slice(0, 10),
      file: t.file || `temas/${t.specialty}/${t.id}.md`
    }));
    triggerDownload("catalogo.json", JSON.stringify(cleanCatalog, null, 2) + "\n", "application/json;charset=utf-8");
    showToast("Descargado catalogo.json — reemplaza temas/catalogo.json en GitHub.");
  });

  window.addEventListener("hashchange", () => {
    const match = location.hash.match(/^#tema\/(.+)$/);
    if (match) openTopic(match[1]);
    else if (!location.hash) openHome();
  });
}

/* ---------- Auth & Boot (Multiusuario con roles) ---------- */
let appBooted = false;
let currentUser = null;

function makeUserSig(u) {
  try {
    return btoa(unescape(encodeURIComponent(`${u.user}:${u.pass}`)));
  } catch {
    return `${u.user}:${u.pass}`;
  }
}

function findMatchingUser(userInput, passInput) {
  const cleanUser = (userInput || "").trim().toLowerCase();
  return (ACCESS_CONFIG.USERS || []).find(
    u => u.user.toLowerCase() === cleanUser && u.pass === passInput
  ) || null;
}

function getAuthenticatedUser() {
  if (!ACCESS_CONFIG.REQUIRE_LOGIN) {
    return { user: "public", name: "Acceso libre", role: "admin" };
  }
  try {
    const raw =
      sessionStorage.getItem(AUTH_SESSION_KEY) ||
      localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    const active = (ACCESS_CONFIG.USERS || []).find(
      u => u.user.toLowerCase() === (saved.user || "").toLowerCase() && makeUserSig(u) === saved.sig
    );
    return active || null;
  } catch {
    return null;
  }
}

function setAuthenticatedUser(userObj, remember) {
  const payload = JSON.stringify({
    user: userObj.user,
    sig: makeUserSig(userObj)
  });
  try {
    sessionStorage.setItem(AUTH_SESSION_KEY, payload);
    if (remember) localStorage.setItem(AUTH_SESSION_KEY, payload);
    else localStorage.removeItem(AUTH_SESSION_KEY);
  } catch {}
}

function applyUserRoleUI(userObj) {
  const isAdmin = !ACCESS_CONFIG.REQUIRE_LOGIN || (userObj && userObj.role === "admin");
  const newBtn = document.getElementById("newTopicBtn");
  const editBtn = document.getElementById("editCurrentTopicBtn");
  if (newBtn) newBtn.classList.toggle("hidden", !isAdmin);
  if (editBtn) editBtn.classList.toggle("hidden", !isAdmin);

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    if (!ACCESS_CONFIG.REQUIRE_LOGIN) {
      logoutBtn.classList.add("hidden");
    } else {
      logoutBtn.classList.remove("hidden");
      const label = (userObj && (userObj.name || userObj.user)) || "";
      logoutBtn.textContent = label ? `Cerrar sesión · ${label}` : "Cerrar sesión";
    }
  }
}

function logoutSession() {
  currentUser = null;
  try {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_SESSION_KEY);
  } catch {}
  document.getElementById("appShell").classList.add("hidden");
  document.getElementById("authGate").classList.remove("hidden");
  document.getElementById("authPass").value = "";
  document.getElementById("authError").classList.add("hidden");
  document.getElementById("authUser").focus();
}

async function enterApp(userObj) {
  currentUser = userObj;
  document.getElementById("authGate").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");

  applyUserRoleUI(userObj);

  if (!appBooted) {
    wireEvents();
    appBooted = true;
  }

  await loadAllTopics();
  renderSidebar();

  const match = location.hash.match(/^#tema\/(.+)$/);
  if (match && state.topics.some(t => t.id === match[1])) {
    openTopic(match[1]);
  } else {
    openHome();
  }
}

function wireAuthEvents() {
  const authThemeBtn = document.getElementById("authThemeBtn");
  if (authThemeBtn) {
    authThemeBtn.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme");
      applyTheme(curr === "dark" ? "light" : "dark");
    });
  }

  const togglePassBtn = document.getElementById("togglePassBtn");
  const passInput = document.getElementById("authPass");
  if (togglePassBtn && passInput) {
    togglePassBtn.addEventListener("click", () => {
      const showing = passInput.type === "text";
      passInput.type = showing ? "password" : "text";
      togglePassBtn.textContent = showing ? "👁" : "🙈";
    });
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutSession);
  }

  const form = document.getElementById("authForm");
  const errBox = document.getElementById("authError");
  const card = document.getElementById("authCard");

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const userVal = document.getElementById("authUser").value;
    const passVal = document.getElementById("authPass").value;
    const remember = document.getElementById("authRemember").checked;

    const matched = findMatchingUser(userVal, passVal);
    if (matched) {
      errBox.classList.add("hidden");
      setAuthenticatedUser(matched, remember);
      await enterApp(matched);
    } else {
      errBox.classList.remove("hidden");
      card.classList.remove("auth-shake");
      void card.offsetWidth;
      card.classList.add("auth-shake");
      document.getElementById("authPass").select();
    }
  });
}

async function init() {
  initTheme();
  wireAuthEvents();

  const activeUser = getAuthenticatedUser();
  if (activeUser) {
    await enterApp(activeUser);
  } else {
    document.getElementById("authGate").classList.remove("hidden");
    document.getElementById("appShell").classList.add("hidden");
    const u = document.getElementById("authUser");
    if (u) u.focus();
  }
}

document.addEventListener("DOMContentLoaded", init);