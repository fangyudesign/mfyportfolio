import { NAV, PAGES } from "./content.js?v=53";
import { paintSpecimen, reduceSpecimen, scaleSpecimens, specimenMarkup } from "./specimens.js?v=53";
import { COMPONENT_SOURCES } from "./component-sources.js?v=1";

const COLUMNS = {
  token: [
    { key: "token", label: "Token", kind: "token" },
    { key: "value", label: "值", kind: "value" },
    { key: "alias", label: "引用" },
    { key: "usage", label: "用途" },
  ],
  state: [
    { key: "state", label: "状态" },
    { key: "visual", label: "视觉" },
    { key: "behavior", label: "行为" },
  ],
  adapt: [
    { key: "end", label: "端" },
    { key: "size", label: "尺寸" },
    { key: "note", label: "说明" },
  ],
  kv: [
    { key: "item", label: "项目" },
    { key: "value", label: "规格" },
  ],
  level: [
    { key: "level", label: "档位" },
    { key: "scale", label: "倍数" },
    { key: "note", label: "说明" },
  ],
  scale: [
    { key: "token", label: "Token", kind: "token" },
    { key: "s1", label: "×1" },
    { key: "s125", label: "×1.25" },
    { key: "s15", label: "×1.5" },
    { key: "s175", label: "×1.75" },
    { key: "s2", label: "×2" },
  ],
  voice: [
    { key: "scene", label: "场景" },
    { key: "template", label: "模板" },
    { key: "example", label: "示例" },
  ],
};

const svg = {
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 5.8 8.2 12l6.5 6.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h.01M12 12h.01M18 12h.01" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10.5 12 4.5l7.5 6V19a1 1 0 0 1-1 1h-4.2v-5.2H9.7V20H5.5a1 1 0 0 1-1-1v-8.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 16.5h11l-1.2-2.1V10a4.3 4.3 0 0 0-8.6 0v4.4L6.5 16.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 17.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6.2 18.5a6 6 0 0 1 11.6 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 9.2 16.5 19 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

function isColor(value) {
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value) || /^rgba?\(/i.test(value);
}

function ink(hex) {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
  const num = Number.parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  return luminance > 0.45 ? "#17181F" : "#FFFFFF";
}

function phone(inner) {
  return `<div class="phone">
    <div class="phone-status"><span>9:41</span><span></span></div>
    ${inner}
  </div>`;
}

const SPECIMENS = {
  button: () => `<div class="demo-block">
      <p class="demo-label">类型</p>
      <div class="ui-row">
        <button class="ui-btn ui-btn-primary" type="button">下一步</button>
        <button class="ui-btn ui-btn-secondary" type="button">取消</button>
        <button class="ui-btn ui-btn-ghost" type="button">文字按钮</button>
        <button class="ui-btn ui-btn-danger" type="button">删除</button>
      </div>
    </div>
    <div class="demo-block">
      <p class="demo-label">尺寸</p>
      <div class="ui-row">
        <button class="ui-btn ui-btn-primary ui-btn-sm" type="button">小</button>
        <button class="ui-btn ui-btn-primary" type="button">默认</button>
        <button class="ui-btn ui-btn-primary ui-btn-lg" type="button">大</button>
      </div>
    </div>
    <div class="demo-block">
      <p class="demo-label">状态</p>
      <div class="ui-row">
        <button class="ui-btn ui-btn-secondary is-focus" type="button">聚焦</button>
        <button class="ui-btn ui-btn-primary" type="button" disabled>禁用</button>
        <button class="ui-btn ui-btn-primary is-loading" type="button" disabled aria-label="加载中"><span class="spinner"></span></button>
      </div>
    </div>`,
  switch: () => `<div class="switch-line" data-switch-row>
      <div><b>夜间模式</b><small class="switch-state">已关闭</small></div>
      <button class="ui-switch" type="button" role="switch" aria-checked="false" aria-label="夜间模式"><i></i></button>
    </div>
    <div class="switch-line is-locked">
      <div><b>自动更新</b><small>不可用</small></div>
      <button class="ui-switch" type="button" role="switch" aria-checked="true" disabled aria-label="自动更新，不可用"><i></i></button>
    </div>`,
  list: () => `<div class="ui-list" role="listbox" aria-label="示例列表">
      <button type="button" data-row class="is-on" aria-selected="true">
        <span class="row-text"><b>语言</b><small>简体中文</small></span>
        <span class="tick">${svg.check}</span>
      </button>
      <button type="button" data-row aria-selected="false">
        <span class="row-text"><b>显示</b><small>跟随系统</small></span>
        <span class="tick">${svg.check}</span>
      </button>
      <button type="button" data-row aria-selected="false">
        <span class="row-text"><b>通知</b><small>已打开</small></span>
        <span class="tick">${svg.check}</span>
      </button>
    </div>`,
  dialog: () => phone(`<div class="phone-body">
      <p>当前页面保持不动。确认类弹窗点遮罩不会关闭。</p>
      <button class="ui-btn ui-btn-primary" type="button" data-open="dialog">打开弹窗</button>
    </div>
    <div class="overlay" data-close></div>
    <div class="ui-dialog" role="dialog" aria-label="确认删除">
      <h3>确认删除</h3>
      <p>删除后不可恢复。</p>
      <div class="ui-dialog-actions">
        <button class="ui-btn ui-btn-secondary" type="button" data-close>取消</button>
        <button class="ui-btn ui-btn-danger" type="button" data-close>删除</button>
      </div>
    </div>`),
  bindsheet: () => phone(`<div class="phone-body">
      <p>默认停在半屏。点遮罩或向下拖过阈值后关闭。</p>
      <button class="ui-btn ui-btn-primary" type="button" data-open="sheet">打开半模态</button>
    </div>
    <div class="overlay" data-close></div>
    <div class="ui-sheet" role="dialog" aria-label="筛选">
      <div class="handle"></div>
      <h3>筛选</h3>
      <div class="ui-seg" role="radiogroup" aria-label="时间范围">
        <span class="ui-seg-thumb" aria-hidden="true"></span>
        <button type="button" data-pick role="radio" aria-checked="true">本周</button>
        <button type="button" data-pick role="radio" aria-checked="false">本月</button>
        <button type="button" data-pick role="radio" aria-checked="false">今年</button>
      </div>
      <p class="sheet-copy">半屏。继续上拉可以全展。</p>
      <button class="ui-btn ui-btn-primary" type="button" data-close>完成</button>
    </div>`),
  segmented: () => `<div class="demo-block">
      <p class="demo-label">时间范围</p>
      <div class="ui-seg" role="radiogroup" aria-label="时间范围">
        <span class="ui-seg-thumb" aria-hidden="true"></span>
        <button type="button" data-pick role="radio" aria-checked="false">日</button>
        <button type="button" data-pick role="radio" aria-checked="true">周</button>
        <button type="button" data-pick role="radio" aria-checked="false">月</button>
      </div>
    </div>`,
  titlebar: () => `<div class="demo-block">
      <p class="demo-label">顶部</p>
      <div class="ui-titlebar">
        <button class="icon-btn" type="button" aria-label="返回">${svg.back}</button>
        <b>详情</b>
        <button class="icon-btn" type="button" aria-label="更多">${svg.more}</button>
      </div>
    </div>
    <div class="demo-block">
      <p class="demo-label">滚动超过 8px</p>
      <div class="ui-titlebar is-scrolled">
        <button class="icon-btn" type="button" aria-label="返回">${svg.back}</button>
        <b>详情</b>
        <button class="icon-btn" type="button" aria-label="更多">${svg.more}</button>
      </div>
    </div>`,
  toolbar: () => `<div class="ui-toolbar" role="radiogroup" aria-label="工具栏">
      <button type="button" data-pick role="radio" aria-checked="true">${svg.home}<span>首页</span></button>
      <button type="button" data-pick role="radio" aria-checked="false">${svg.grid}<span>发现</span></button>
      <button type="button" data-pick role="radio" aria-checked="false">${svg.bell}<span>消息</span></button>
      <button type="button" data-pick role="radio" aria-checked="false">${svg.user}<span>我的</span></button>
    </div>`,
  aging: () => `<div class="scale-lab">
      <div class="scale-picks" role="radiogroup" aria-label="放大档位">
        <button type="button" data-scale="1" aria-checked="false">标准 ×1</button>
        <button type="button" data-scale="1.25" aria-checked="false">较大 ×1.25</button>
        <button type="button" data-scale="1.5" aria-checked="true">大 ×1.5</button>
        <button type="button" data-scale="1.75" aria-checked="false">特大 ×1.75</button>
        <button type="button" data-scale="2" aria-checked="false">最大 ×2</button>
      </div>
      <div class="scale-preview" style="--scale:1.5">
        <p class="scale-readout">正文 24px · 辅助 18px</p>
        <p class="pv-caption">辅助说明</p>
        <p class="pv-body">正文使用语义字号，随档位成倍放大，不另写一套字号。</p>
        <button class="ui-btn ui-btn-primary" type="button">下一步</button>
      </div>
    </div>`,
};

const DEVICES = {
  phone: `<div class="board board-phone" aria-hidden="true">
      <div class="zone zone-status">状态栏 · 54</div>
      <div class="zone zone-title">标题栏 · 56</div>
      <div class="zone zone-content"><span>页边距 16</span><div class="cols"><i></i><i></i><i></i><i></i></div></div>
      <div class="zone zone-tool">工具栏 · 64</div>
      <div class="zone zone-home">安全区 · 34</div>
    </div>`,
  pad: `<div class="board board-pad" aria-hidden="true">
      <div class="pad-side"><div class="zone">列表 · 5 栏</div></div>
      <div class="pad-main"><div class="zone zone-title">标题栏 · 64</div><div class="zone zone-content">详情 · 7 栏</div></div>
    </div>`,
  hmi: `<div class="board board-hmi" aria-hidden="true">
      <div class="zone hmi-rail">左轨<br>96</div>
      <div class="zone hmi-main">主信息</div>
      <div class="zone hmi-side">右区<br>400</div>
      <div class="zone hmi-dock">底栏 · 96</div>
    </div>`,
};

const railIcons = {
  language: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h10M5 17h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  params: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h10M4 16h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="17" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="13" cy="16" r="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  layout: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 10h16M10 10v10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  components: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  aging: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17V9M12 17V6M18 17v-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  versions: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="5.5" width="15" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 10h15M8 3.8v3.2M16 3.8v3.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
};

let versionState = { versions: [], ready: false, text: "" };

function chinaToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function versionStamp(version) {
  const match = String(version?.date || "").match(/^\d{4}-(\d{2})-(\d{2})$/);
  return match ? `${match[1]}.${match[2]}` : "";
}

function formatRecorded(iso) {
  const match = String(iso || "").match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/);
  return match ? `${match[1]} ${match[2]}` : "";
}

async function loadVersions() {
  try {
    const response = await fetch("js/versions.json", { cache: "no-store" });
    if (!response.ok) throw new Error(String(response.status));
    const text = await response.text();
    if (text === versionState.text) return;
    const data = JSON.parse(text);
    versionState = {
      versions: Array.isArray(data.versions) ? data.versions : [],
      ready: true,
      text,
    };
  } catch {
    if (versionState.ready && !versionState.error) return;
    versionState = { versions: [], ready: true, error: true, text: "" };
  }
  if (!currentId) return;
  renderRail(currentId);
  if (currentId === "versions") paintVersions(parseHash().section);
}

let openGroup = "";

function groupOf(pageId) {
  return NAV.find((item) => item.children?.some((child) => child.id === pageId));
}

function navPlace(pageId) {
  const primary = NAV.findIndex((item) => item.id === pageId || item.children?.some((child) => child.id === pageId));
  if (primary < 0) return null;
  const item = NAV[primary];
  const secondary = item.children ? item.children.findIndex((child) => child.id === pageId) : -1;
  return { primary, secondary };
}

function slideDirection(fromId, toId) {
  const from = navPlace(fromId);
  const to = navPlace(toId);
  if (!from || !to) return 0;
  if (from.primary === to.primary && from.secondary >= 0 && to.secondary >= 0 && from.secondary !== to.secondary) {
    return Math.sign(to.secondary - from.secondary);
  }
  if (from.primary === to.primary) return 0;
  return Math.sign(to.primary - from.primary);
}

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function renderRail(activeId) {
  const activeGroup = groupOf(activeId);
  const drawerOpen = Boolean(openGroup);
  const items = NAV.map((item) => {
    const icon = railIcons[item.icon] ?? "";
    if (item.id) {
      const selected = !drawerOpen && item.id === activeId;
      return `<a class="rail-item${selected ? " is-selected" : ""}" href="#/${item.id}" data-nav="${item.id}"${selected ? ` aria-current="page"` : ""}>${icon}<span>${esc(item.label)}</span></a>`;
    }
    const open = openGroup === item.key;
    const childSelected = open && activeGroup?.key === item.key;
    const selected = drawerOpen ? open && !childSelected : activeGroup?.key === item.key;
    return `<button type="button" class="rail-item${selected ? " is-selected" : ""}${open ? " is-open" : ""}" data-group="${item.key}" aria-expanded="${open}" aria-controls="nav-drawer">${icon}<span>${esc(item.label)}</span></button>`;
  }).join("");
  const current = versionState.versions[0];
  const stamp = versionStamp(current);
  const versionSelected = activeId === "versions";
  const versionLink = `<a class="rail-item rail-version${versionSelected ? " is-selected" : ""}" href="#/versions"${versionSelected ? ` aria-current="page"` : ""}>${railIcons.versions}<span>版本</span>${stamp ? `<small>${esc(stamp)}</small>` : ""}</a>`;
  document.getElementById("sidebar").innerHTML = `<nav class="rail" aria-label="目录">${items}</nav>${versionLink}`;
}

function renderDrawer(activeId) {
  const drawer = document.getElementById("nav-drawer");
  const group = NAV.find((item) => item.key === openGroup);
  document.body.classList.toggle("drawer-open", Boolean(group));
  if (!group) {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    return;
  }
  const links = group.children.map((child) => (
    child.heading
      ? `<p class="nav-drawer-label">${esc(child.heading)}</p>`
      : `<a class="${child.id === activeId ? "is-active" : ""}" href="#/${child.id}" data-nav="${child.id}">${esc(child.label)}</a>`
  )).join("");
  drawer.innerHTML = `<p class="nav-drawer-title">${esc(group.label)}</p>${links}`;
  drawer.setAttribute("aria-hidden", "false");
  if (!drawer.classList.contains("is-open")) {
    const key = group.key;
    requestAnimationFrame(() => {
      if (openGroup === key) drawer.classList.add("is-open");
    });
  }
}

function closeDrawer() {
  if (!openGroup) return;
  openGroup = "";
  renderDrawer("");
  if (currentId) renderRail(currentId);
}

function toggleGroup(key) {
  openGroup = openGroup === key ? "" : key;
  renderRail(currentId);
  renderDrawer(currentId);
}

function renderTable(block) {
  const columns = Array.isArray(block.columns) ? block.columns : COLUMNS[block.columns];
  const head = columns.map((column) => `<th>${esc(column.label)}</th>`).join("");
  const body = block.rows.map((row) => {
    const cells = columns.map((column) => {
      const raw = row[column.key] ?? "—";
      if (block.html) return `<td>${raw}</td>`;
      if (column.kind === "token") return `<td class="token-cell">${esc(raw)}</td>`;
      if (column.kind === "preview") {
        const size = Number(row.size);
        const px = Number.isFinite(size) ? size : 16;
        return `<td><span class="type-preview" style="font-size:${px}px">${esc(raw)}</span></td>`;
      }
      if (column.kind === "role") return `<td class="role-cell">${esc(raw)}</td>`;
      if (column.key === "group") return `<td class="group-cell">${esc(raw)}</td>`;
      if (column.kind === "value" && isColor(String(raw))) {
        return `<td><span class="value"><i style="background:${esc(raw)}"></i>${esc(raw)}</span></td>`;
      }
      return `<td>${esc(raw)}</td>`;
    }).join("");
    return `<tr>${cells}</tr>`;
  }).join("");
  return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function renderPaletteBoard(block) {
  const tiles = block.rows.flatMap((row) => {
    const count = Math.max(row.light.length, row.dark.length);
    const paired = [];
    for (let index = 0; index < count; index += 1) {
      if (row.light[index]) paired.push({ ...row.light[index], mode: "light", role: row.role });
      if (row.dark[index]) paired.push({ ...row.dark[index], mode: "dark", role: row.role });
    }
    return paired;
  });
  return `<div class="masonry">${tiles.map((item) => `<article class="swatch"><i style="background:${esc(item.color)}"></i><b>${esc(item.name)}</b><span>${esc(item.role)} · ${esc(item.mode)}</span><code>${esc(item.value)}</code></article>`).join("")}</div>`;
}

function renderBlock(block) {
  switch (block.type) {
    case "h2":
      return `<h2 id="${esc(block.id)}">${esc(block.title)}</h2>${block.desc ? `<p class="sec-desc">${esc(block.desc)}</p>` : ""}`;
    case "h3":
      return `<h3>${esc(block.title)}</h3>`;
    case "prose":
      return `<p class="prose">${block.html ? block.text : esc(block.text)}</p>`;
    case "rich":
      return block.html;
    case "ul":
      return `<ul>${block.items.map((item) => `<li>${block.html ? item : esc(item)}</li>`).join("")}</ul>`;
    case "ol":
      return `<ol>${block.items.map((item) => `<li>${block.html ? item : esc(item)}</li>`).join("")}</ol>`;
    case "cards":
      return `<div class="cards">${block.items.map((card) => `<article class="card"><div class="idx">${esc(card.index)}</div><h3>${esc(card.title)}</h3><p>${esc(card.body)}</p></article>`).join("")}</div>`;
    case "chain":
      return `<ol class="chain">${block.items.map((item) => `<li><small>${esc(item.level)}</small><strong>${esc(item.name)}</strong><span>${esc(item.note)}</span></li>`).join("")}</ol>`;
    case "callout":
      return `<div class="callout">${esc(block.text)}</div>`;
    case "code":
      return `<pre class="codeblock">${esc(block.text)}</pre>`;
    case "table":
      return renderTable(block);
    case "paletteBoard":
      return renderPaletteBoard(block);
    case "palettes":
      return block.items.map((palette) => `<section class="palette"><h3>${esc(palette.name)}</h3><div class="strip-scroll"><div class="strip">${palette.steps.map((step) => `<span style="background:${step.hex};color:${ink(step.hex)}">${esc(step.step)}</span>`).join("")}</div></div></section>`).join("");
    case "chips":
      return `<h3>${esc(block.title)}</h3><div class="chips">${block.items.map((item) => `<div class="chip"><b style="background:${item.hex}"></b><span>${esc(item.token)}</span><code>${esc(item.hex)}</code></div>`).join("")}</div>`;
    case "shapes":
      return `<div class="shapes">${block.items.map((item) => {
        const radius = item.value >= 999 ? "999px" : `${item.value}px`;
        return `<div class="shape"><i style="border-radius:${radius}"></i><b>${esc(item.token)}</b><span>${item.value >= 999 ? "999" : item.value}</span></div>`;
      }).join("")}</div>`;
    case "ramp":
      return block.items.map((item) => `<div class="ramp-row"><div class="ramp-meta"><b>${esc(item.token)}</b>${item.size} / ${item.line} · ${item.weight}</div><div style="font-size:${item.size}px;line-height:${item.line}px;font-weight:${item.weight}">${esc(item.sample)}</div></div>`).join("");
    case "spaces":
      return block.items.map((item) => `<div class="space-row"><b>${esc(item.token)}</b><span>${item.value}</span><i style="width:${item.value * 4}px"></i></div>`).join("");
    case "specimen": {
      const fresh = specimenMarkup(block.kind);
      if (fresh) return fresh;
      if (SPECIMENS[block.kind]) return `<div class="stage">${SPECIMENS[block.kind]()}</div>`;
      return "";
    }
    case "source": {
      const source = COMPONENT_SOURCES[block.kind];
      if (!source) return "";
      return `<section class="source-block">
        <div class="source-bar">
          <span class="source-file">${esc(source.file)}</span>
          <button type="button" class="source-copy" data-copy-source>复制</button>
        </div>
        <pre class="codeblock source-code">${esc(source.text)}</pre>
      </section>`;
    }
    case "device":
      return `${DEVICES[block.kind]}<p class="caption">${esc(block.caption)}</p>`;
    default:
      return "";
  }
}

const COLOR_PANELS = ["base", "semantic", "component"];

function colorPanelFor(section) {
  if (!section || section === "base" || section === "chain") return "base";
  if (section === "component") return "component";
  return "semantic";
}

function splitColorBlocks(blocks) {
  const intro = [];
  const panels = [];
  let current = null;
  for (const block of blocks) {
    if (block.type === "h2" && COLOR_PANELS.includes(block.id)) {
      current = { id: block.id, title: block.title, blocks: [] };
      panels.push(current);
    }
    if (current) current.blocks.push(block);
    else intro.push(block);
  }
  const base = panels.find((panel) => panel.id === "base");
  if (base && intro.length) base.blocks = [...intro, ...base.blocks];
  return panels;
}

function renderColorPage(page, section) {
  const panels = splitColorBlocks(page.blocks);
  const active = colorPanelFor(section);
  const chips = panels.map((panel) => (
    `<button type="button" role="tab" data-token-panel="${panel.id}" aria-selected="${panel.id === active ? "true" : "false"}">${esc(panel.title)}</button>`
  )).join("");
  const bodies = panels.map((panel) => {
    const own = panel.blocks.find((block) => block.type === "h2" && block.id === panel.id);
    const rest = panel.blocks.filter((block) => block !== own);
    const desc = own?.desc ? `<p class="sec-desc">${esc(own.desc)}</p>` : "";
    return `<div class="token-panel" id="${esc(panel.id)}" data-panel="${panel.id}"${panel.id === active ? "" : " hidden"}>${desc}${rest.map(renderBlock).join("")}</div>`;
  }).join("");
  return `<div class="token-switch" role="tablist" aria-label="色彩 token">${chips}</div><p class="page-lead">${esc(page.lead)}</p>${bodies}`;
}

function headerPin() {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-pin")) || 72;
}

function updateTokenSwitch() {
  const bar = document.querySelector(".token-switch");
  if (!bar) return;
  bar.classList.toggle("is-stuck", bar.getBoundingClientRect().top <= headerPin() + 1);
}

const topBar = document.querySelector(".top");
let topAway = false;

function pageScrollY() {
  return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
}

let lastScrollY = pageScrollY();

function setTopAway(next) {
  if (document.body.classList.contains("nav-open")) next = false;
  if (pageScrollY() <= 8) next = false;
  if (topAway === next) return;
  topAway = next;
  topBar?.classList.toggle("is-away", next);
  document.documentElement.style.setProperty("--header-pin", next ? "0px" : "72px");
  updateTokenSwitch();
}

function onWindowScroll() {
  const y = pageScrollY();
  const dy = y - lastScrollY;
  if (y <= 8 || dy < -6) setTopAway(false);
  else if (dy > 6) setTopAway(true);
  lastScrollY = y;
  updateTokenSwitch();
}

window.addEventListener("scroll", onWindowScroll, { passive: true });

let tokenSwitchBound = false;
function bindTokenSwitch() {
  if (!tokenSwitchBound) {
    tokenSwitchBound = true;
    window.addEventListener("scroll", updateTokenSwitch, { passive: true });
  }
  updateTokenSwitch();
}

function syncColorToc(section) {
  const panel = document.querySelector(".token-panel:not([hidden])");
  if (!panel) return;
  const headings = [...panel.querySelectorAll("h2")];
  document.getElementById("toc").innerHTML = `<div class="toc"><p>本页</p>${headings.map((heading) => `<a href="#/color/${heading.id}" data-section="${heading.id}">${esc(heading.textContent)}</a>`).join("")}</div>`;
  bindSpy();
  highlightToc(section);
}

let pageSlide = 0;

function renderPage(page, direction, section) {
  const toc = page.blocks.filter((block) => block.type === "h2");
  document.title = `${page.title} · 设计规范`;
  document.getElementById("crumb").innerHTML = `${esc(page.group)} / <b>${esc(page.title)}</b>`;
  renderRail(page.id);
  const activeGroup = groupOf(page.id);
  if (openGroup && activeGroup?.key !== openGroup) closeDrawer();
  else renderDrawer(page.id);

  const content = document.getElementById("content");
  const token = ++pageSlide;
  const paint = () => {
    if (token !== pageSlide) return;
    const isColor = page.id === "color";
    const body = isColor ? renderColorPage(page, section) : page.blocks.map(renderBlock).join("");
    content.innerHTML = `<article class="page">
      <header class="page-hero">
        <p class="kicker">${esc(page.eyebrow)}</p>
        <h1 class="page-title" tabindex="-1">${esc(page.title)}</h1>
        ${isColor ? "" : `<p class="page-lead">${esc(page.lead)}</p>`}
      </header>
      ${body}
    </article>`;
    if (isColor) {
      syncColorToc(section);
      bindTokenSwitch();
    }
    else {
      document.getElementById("toc").innerHTML = `<div class="toc"><p>本页</p>${toc.map((item) => `<a href="#/${page.id}/${item.id}" data-section="${item.id}">${esc(item.title)}</a>`).join("")}</div>`;
      bindSpy();
      highlightToc(section);
    }
    if (section) document.getElementById(section)?.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
    lastScrollY = pageScrollY();
    setTopAway(false);
    scaleSpecimens(content);
    fitSourceBlocks();
    initSegs();
    if (!direction || reduceMotion()) return;
    const from = direction > 0 ? "48px" : "-48px";
    content.querySelector(".page")?.animate(
      [{ transform: `translateY(${from})` }, { transform: "translateY(0)" }],
      { duration: 240, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "backwards" }
    );
  };

  const current = content.querySelector(".page");
  if (!direction || !current || reduceMotion()) {
    paint();
    return;
  }
  const to = direction > 0 ? "-48px" : "48px";
  current.getAnimations().forEach((animation) => animation.cancel());
  const anim = current.animate(
    [{ transform: "translateY(0)" }, { transform: `translateY(${to})` }],
    { duration: 220, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "forwards" }
  );
  let painted = false;
  const finish = () => {
    if (painted || token !== pageSlide) return;
    painted = true;
    paint();
  };
  anim.onfinish = finish;
  window.setTimeout(finish, 280);
}

let spy;
function bindSpy() {
  spy?.disconnect();
  const links = [...document.querySelectorAll(".toc a")];
  spy = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach((link) => link.classList.toggle("is-active", link.dataset.section === visible.target.id));
  }, { rootMargin: "-20% 0px -65% 0px", threshold: [0.2, 0.6] });
  document.querySelectorAll("#content h2").forEach((heading) => {
    if (heading.closest("[hidden]")) return;
    spy.observe(heading);
  });
}

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [id, section] = raw.split("/");
  return { id: id || "language", section };
}

function paintVersions(section) {
  document.title = "版本管理 · 设计规范";
  document.getElementById("crumb").innerHTML = `站点 / <b>版本管理</b>`;
  const today = chinaToday();
  const versions = versionState.versions;
  const latest = versions[0];
  let body = "";
  if (!versionState.ready) {
    body = `<p class="version-note">正在读取版本记录。</p>`;
  } else if (versionState.error) {
    body = `<p class="version-note">版本记录暂时读不到。</p>`;
  } else if (!versions.length) {
    body = `<p class="version-note">还没有版本。规范一旦有更新，会按中国时间记入当天。</p>`;
  } else {
    const quietToday = latest.date !== today
      ? `<p class="version-note">今天（${esc(today)}）没有更新，所以未记入版本。</p>`
      : "";
    const items = versions.map((version, index) => {
      const current = index === 0 ? `<em>当前版本</em>` : "";
      const when = formatRecorded(version.recordedAt);
      const href = version.href || (version.date ? `../../versions/${version.date}/index.html#/language` : "");
      const browse = href ? `<a class="version-browse" href="${esc(href)}">浏览此版本</a>` : "";
      return `<li>
        <div>
          <b>${esc(version.label || version.date)}</b>
          ${current}
          <p>${esc(version.summary || "当日有更新")}</p>
          ${browse}
        </div>
        ${when ? `<time datetime="${esc(version.recordedAt)}">${esc(when)}</time>` : ""}
      </li>`;
    }).join("");
    body = `${quietToday}<ol class="version-list">${items}</ol>`;
  }
  document.getElementById("content").innerHTML = `<article class="page">
    <header class="page-hero">
      <p class="kicker">站点</p>
      <h1 class="page-title" tabindex="-1">版本管理</h1>
      <p class="page-lead">规范按中国时间的自然日自动记版本。一天最多一个版本；当天没有更新时，这一天不会记入。</p>
    </header>
    <h2 id="log">已记录版本</h2>
    ${body}
  </article>`;
  document.getElementById("toc").innerHTML = `<div class="toc"><p>本页</p><a href="#/versions/log" data-section="log">已记录版本</a></div>`;
  bindSpy();
  highlightToc(section);
  if (section) document.getElementById(section)?.scrollIntoView({ block: "start" });
  else window.scrollTo(0, 0);
  lastScrollY = pageScrollY();
  setTopAway(false);
}

let currentId = "";
function route() {
  const { id, section } = parseHash();
  if (id === "versions") {
    const changed = currentId !== "versions";
    currentId = "versions";
    if (changed) closeNav();
    closeDrawer();
    renderRail("versions");
    paintVersions(section);
    return;
  }
  if (!PAGES[id]) {
    location.hash = "#/language";
    return;
  }
  const changed = id !== currentId;
  if (changed) {
    const direction = currentId ? slideDirection(currentId, id) : 0;
    currentId = id;
    closeNav();
    renderPage(PAGES[id], direction, section);
    return;
  }
  if (id === "color") {
    const panelId = colorPanelFor(section);
    document.querySelectorAll(".token-panel").forEach((panel) => {
      panel.hidden = panel.dataset.panel !== panelId;
    });
    document.querySelectorAll("[data-token-panel]").forEach((chip) => {
      chip.setAttribute("aria-selected", String(chip.dataset.tokenPanel === panelId));
    });
    syncColorToc(section);
  }
  highlightToc(section);
  if (section) {
    requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
    });
  }
}

function highlightToc(section) {
  document.querySelectorAll(".toc a").forEach((link, index) => {
    link.classList.toggle("is-active", section ? link.dataset.section === section : index === 0);
  });
}

function syncSegThumb(seg) {
  const thumb = seg.querySelector(".ui-seg-thumb");
  const active = seg.querySelector('[data-pick][aria-checked="true"]');
  if (!thumb || !active) return;
  thumb.style.width = `${active.offsetWidth}px`;
  thumb.style.transform = `translateX(${active.offsetLeft}px)`;
}

function initSegs() {
  document.querySelectorAll(".ui-seg").forEach((seg) => {
    syncSegThumb(seg);
    requestAnimationFrame(() => {
      seg.dataset.ready = "true";
    });
  });
  document.fonts?.ready.then(() => {
    document.querySelectorAll(".ui-seg").forEach(syncSegThumb);
  });
}

function setScrim(open) {
  const scrim = document.getElementById("scrim");
  scrim.classList.toggle("is-open", open);
  scrim.setAttribute("aria-hidden", String(!open));
}

function closeNav() {
  document.getElementById("sidebar").classList.remove("is-open");
  document.body.classList.remove("nav-open");
  setScrim(false);
  document.getElementById("nav-toggle").setAttribute("aria-expanded", "false");
  if (window.innerWidth <= 860) closeDrawer();
}

document.getElementById("nav-toggle").addEventListener("click", () => {
  const sidebar = document.getElementById("sidebar");
  const open = !sidebar.classList.contains("is-open");
  sidebar.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
  setScrim(open);
  document.getElementById("nav-toggle").setAttribute("aria-expanded", String(open));
  if (open) setTopAway(false);
  if (!open) closeDrawer();
});
document.getElementById("scrim").addEventListener("click", closeNav);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
    closeNav();
  }
});

document.addEventListener("input", (event) => {
  const field = event.target.closest("[data-live-field]");
  if (!field) return;
  const stage = field.closest("[data-specimen]");
  if (!stage) return;
  const state = JSON.parse(stage.dataset.state);
  state[field.dataset.liveField] = field.value;
  stage.dataset.state = JSON.stringify(state);
});

function fitSourceBlocks() {
  document.querySelectorAll(".source-block").forEach((block) => {
    const code = block.querySelector(".source-code");
    if (!code) return;
    code.style.maxHeight = "none";
    const full = block.getBoundingClientRect().height;
    const bar = block.querySelector(".source-bar")?.getBoundingClientRect().height || 0;
    code.style.maxHeight = `${Math.max(0, full / 4 - bar)}px`;
  });
}

function copySourceText(button, text) {
  const done = () => {
    button.textContent = "已复制";
    button.classList.add("is-copied");
    window.setTimeout(() => {
      button.textContent = "复制";
      button.classList.remove("is-copied");
    }, 1600);
  };
  const fallback = () => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (ok) done();
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  } else {
    fallback();
  }
}

document.addEventListener("click", (event) => {
  const copySource = event.target.closest("[data-copy-source]");
  if (copySource) {
    const code = copySource.closest(".source-block")?.querySelector(".source-code");
    if (code) copySourceText(copySource, code.textContent);
  }

  const tokenChip = event.target.closest("[data-token-panel]");
  if (tokenChip) {
    const next = `#/color/${tokenChip.dataset.tokenPanel}`;
    if (location.hash !== next) location.hash = next;
    else document.getElementById(tokenChip.dataset.tokenPanel)?.scrollIntoView({ block: "start" });
  }

  const stageAxis = event.target.closest("[data-specimen-axis]");
  if (stageAxis) {
    const stage = stageAxis.closest("[data-specimen]");
    const state = JSON.parse(stage.dataset.state);
    state[stageAxis.dataset.specimenAxis] = stageAxis.dataset.value;
    if (stageAxis.dataset.specimenAxis === "count" && Number(state.index) >= Number(stageAxis.dataset.value)) state.index = 0;
    if (stage.dataset.specimen === "menu-group" && (stageAxis.dataset.specimenAxis === "count" || stageAxis.dataset.specimenAxis === "trigger")) {
      state.open = false;
    }
    paintSpecimen(stage, state);
  }
  const live = !stageAxis && event.target.closest("[data-live-action]");
  if (live) {
    const stage = live.closest("[data-specimen]");
    if (stage) {
      const state = JSON.parse(stage.dataset.state);
      const next = reduceSpecimen(stage.dataset.specimen, state, live.dataset.liveAction, live, event.target);
      if (next) paintSpecimen(stage, next);
    }
  }

  const groupBtn = event.target.closest("[data-group]");
  if (groupBtn) toggleGroup(groupBtn.dataset.group);

  const opener = event.target.closest("[data-open]");
  if (opener) {
    const frame = opener.closest(".phone");
    frame.classList.remove("show-dialog", "show-sheet");
    frame.classList.add(`show-${opener.dataset.open}`);
  }
  const closer = event.target.closest("[data-close]");
  if (closer) closer.closest(".phone")?.classList.remove("show-dialog", "show-sheet");

  const switchRow = event.target.closest("[data-switch-row]");
  if (switchRow) {
    const control = switchRow.querySelector(".ui-switch");
    if (control.disabled) return;
    const on = control.getAttribute("aria-checked") !== "true";
    control.setAttribute("aria-checked", String(on));
    switchRow.querySelector(".switch-state").textContent = on ? "已打开" : "已关闭";
  }

  const pick = event.target.closest("[data-pick]");
  if (pick) {
    pick.parentElement.querySelectorAll("[data-pick]").forEach((item) => item.setAttribute("aria-checked", "false"));
    pick.setAttribute("aria-checked", "true");
    if (pick.parentElement.classList.contains("ui-seg")) syncSegThumb(pick.parentElement);
  }

  const row = event.target.closest("[data-row]");
  if (row) {
    row.parentElement.querySelectorAll("[data-row]").forEach((item) => {
      item.classList.remove("is-on");
      item.setAttribute("aria-selected", "false");
    });
    row.classList.add("is-on");
    row.setAttribute("aria-selected", "true");
  }

  const scale = event.target.closest("[data-scale]");
  if (scale) {
    const value = Number(scale.dataset.scale);
    scale.parentElement.querySelectorAll("[data-scale]").forEach((item) => item.setAttribute("aria-checked", "false"));
    scale.setAttribute("aria-checked", "true");
    const preview = scale.closest(".scale-lab").querySelector(".scale-preview");
    preview.style.setProperty("--scale", String(value));
    preview.querySelector(".scale-readout").textContent = `正文 ${Math.round(16 * value)}px · 辅助 ${Math.round(12 * value)}px`;
  }

  const inNav = event.target.closest(".sidebar, #nav-drawer, #nav-toggle");
  if (!groupBtn && openGroup && !inNav) closeDrawer();
  if (event.target.closest(".sidebar a, #nav-drawer a") && window.innerWidth <= 860) closeNav();
});

let sheetDrag = null;

document.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 && event.pointerType === "mouse") return;
  const sheet = event.target.closest(".ui-sheet");
  if (!sheet || event.target.closest("button")) return;
  const frame = sheet.closest(".phone.show-sheet");
  if (!frame) return;
  sheet.setPointerCapture(event.pointerId);
  sheetDrag = {
    sheet,
    frame,
    overlay: frame.querySelector(".overlay"),
    pointerId: event.pointerId,
    startY: event.clientY,
    startTime: performance.now(),
    rawDy: 0,
  };
  if (!reduceMotion()) {
    sheet.classList.add("is-dragging");
    frame.classList.add("is-dragging-sheet");
  }
});

document.addEventListener("pointermove", (event) => {
  if (!sheetDrag || event.pointerId !== sheetDrag.pointerId) return;
  const rawDy = event.clientY - sheetDrag.startY;
  sheetDrag.rawDy = rawDy;
  if (reduceMotion()) return;
  const dy = rawDy < 0 ? rawDy * 0.2 : rawDy;
  sheetDrag.sheet.style.transform = `translateY(${dy}px)`;
  if (sheetDrag.overlay) {
    const progress = Math.min(1, Math.max(0, dy / Math.max(1, sheetDrag.sheet.offsetHeight)));
    sheetDrag.overlay.style.opacity = String(1 - progress);
  }
});

function endSheetDrag(event) {
  if (!sheetDrag || event.pointerId !== sheetDrag.pointerId) return;
  const { sheet, frame, overlay, startTime, rawDy } = sheetDrag;
  sheetDrag = null;
  sheet.classList.remove("is-dragging");
  frame.classList.remove("is-dragging-sheet");
  sheet.style.transform = "";
  if (overlay) overlay.style.opacity = "";
  const elapsedMs = Math.max(1, performance.now() - startTime);
  const velocity = rawDy / elapsedMs;
  if (rawDy > 80 || velocity > 0.11) {
    frame.classList.remove("show-sheet");
  }
}

document.addEventListener("pointerup", endSheetDrag);
document.addEventListener("pointercancel", endSheetDrag);

window.addEventListener("resize", () => {
  document.querySelectorAll(".ui-seg").forEach(syncSegThumb);
});

window.addEventListener("hashchange", route);
window.addEventListener("focus", () => { loadVersions(); });
loadVersions().finally(route);
