function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

function glyph(size, body, viewBox = "0 0 24 24") {
  return `<svg width="${size}" height="${size}" viewBox="${viewBox}" fill="none" aria-hidden="true">${body}</svg>`;
}

const icon = {
  back: glyph(24, `<path fill="currentColor" d="M26.5176 6.19961L26.5176 3.09381C26.5176 2.82461 26.2083 2.67595 25.9993 2.84068L7.88683 16.9876C7.68095 17.1477 7.52889 17.3668 7.451 17.6158C7.37311 17.8647 7.37311 18.1314 7.451 18.3803C7.52889 18.6292 7.68095 18.8484 7.88683 19.0085L25.9993 33.1554C26.2123 33.3201 26.5176 33.1715 26.5176 32.9023L26.5176 29.7965C26.5176 29.5996 26.4252 29.4108 26.2725 29.2902L11.8083 18.0001L26.2725 6.70586C26.4252 6.58532 26.5176 6.39649 26.5176 6.19961Z"/>`, "0 0 36 36"),
  search: glyph(16, `<path fill="currentColor" d="M33.97 31.76 23.54 21.33a12.1 12.1 0 1 0-2.22 2.22l10.43 10.43 2.22-2.22ZM13.98 23a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z"/>`, "0 0 36 36"),
  searchLg: glyph(24, `<path fill="currentColor" d="M33.97 31.76 23.54 21.33a12.1 12.1 0 1 0-2.22 2.22l10.43 10.43 2.22-2.22ZM13.98 23a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z"/>`, "0 0 36 36"),
  more: glyph(24, `<circle cx="6.75" cy="18" r="2.2" fill="currentColor"/><circle cx="18" cy="18" r="2.2" fill="currentColor"/><circle cx="29.25" cy="18" r="2.2" fill="currentColor"/>`, "0 0 36 36"),
  down: glyph(16, `<path fill="currentColor" d="M30.2 9.2 18 24.8 5.8 9.2h24.4Z"/>`, "0 0 36 36"),
  chevron: glyph(16, `<path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`),
  check: glyph(14, `<path d="m6.2 12.2 3.2 3.2 8-8.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`),
  star: (size) => glyph(size, `<path d="m12 4.2 2.2 4.4 4.8.7-3.5 3.4.8 4.8L12 15.2 7.7 17.5l.8-4.8L5 9.3l4.8-.7L12 4.2Z" fill="currentColor"/>`),
  grid: glyph(16, `<rect x="4.5" y="4.5" width="6" height="6" rx="1.4" stroke="currentColor" stroke-width="1.8"/><rect x="13.5" y="4.5" width="6" height="6" rx="1.4" stroke="currentColor" stroke-width="1.8"/><rect x="4.5" y="13.5" width="6" height="6" rx="1.4" stroke="currentColor" stroke-width="1.8"/><rect x="13.5" y="13.5" width="6" height="6" rx="1.4" stroke="currentColor" stroke-width="1.8"/>`),
  home: glyph(16, `<path d="M4.5 11.2 12 5.2l7.5 6v7.2a1 1 0 0 1-1 1h-4.2v-4.6H9.7v4.6H5.5a1 1 0 0 1-1-1v-7.2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`),
  list: glyph(16, `<path d="M8 7.5h11M8 12h11M8 16.5h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="5" cy="7.5" r="1" fill="currentColor"/><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="5" cy="16.5" r="1" fill="currentColor"/>`),
  pie: glyph(16, `<path d="M12 5.2v6.6l5.2 2.2a7 7 0 1 1-5.2-8.8Z" stroke="currentColor" stroke-width="1.8"/><path d="M13.2 4.8A7 7 0 0 1 19 10h-5.8V4.8Z" stroke="currentColor" stroke-width="1.8"/>`),
  plus: glyph(16, `<path d="M12 6.5v11M6.5 12h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`),
  card: glyph(18, `<rect x="3.5" y="6" width="17" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17" stroke="currentColor" stroke-width="1.8"/>`),
  empty: `<svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true"><rect x="10" y="18" width="52" height="36" rx="8" fill="var(--comp-listcard)"/><rect x="10" y="18" width="52" height="10" rx="8" fill="var(--brand)"/><circle cx="50" cy="42" r="6" fill="var(--brand)" opacity="0.35"/><rect x="18" y="38" width="18" height="3" rx="1.5" fill="var(--primary-40)"/></svg>`,
};

const NAV_ICONS = [icon.grid, icon.home, icon.list, icon.pie];

function buttonView(type, size, state, label) {
  const loading = state === "Loading";
  const disabled = state === "Disabled" || loading;
  const isIcon = type === "Icon";
  const motion = type === "Ghost" || type === "Secondary" ? "mos-motion-press-fade" : "mos-motion-press-snappy";
  const cls = [
    "mos-btn",
    `mos-btn--${type.toLowerCase()}`,
    `mos-btn--${size.toLowerCase()}`,
    isIcon ? "mos-btn--icon" : "",
    motion,
    loading ? "is-loading" : "",
  ].filter(Boolean).join(" ");
  const spin = size === "Large" ? 18 : 16;
  const star = icon.star(size === "Large" ? 20 : 17);
  const body = loading
    ? `<span class="mos-btn__spinner" style="width:${spin}px;height:${spin}px"></span>${isIcon ? "" : `<span class="mos-btn__label is-busy">${esc(label)}</span>`}`
    : isIcon
      ? star
      : `<span class="mos-btn__label">${esc(label)}</span>`;
  return `<button type="button" class="${cls}" ${disabled ? "disabled" : ""} ${isIcon ? `aria-label="${loading ? "加载中" : "图标按钮"}"` : ""} data-live-action="button">${body}</button>`;
}

function switchView(status, disabled, action = "switch") {
  const on = status === "On";
  return `<button type="button" class="mos-switch mos-switch--${on ? "on" : "off"} mos-motion-control-snap" role="switch" aria-checked="${on}" ${disabled ? "disabled" : ""} data-live-action="${action}"><span class="mos-switch__knob"></span></button>`;
}

function checkView(status, disabled, decorative) {
  const active = status === "Active";
  const cls = `mos-check mos-motion-control-snap${active ? " mos-check--active" : ""}${disabled ? " mos-check--disabled" : ""}`;
  const mark = active ? icon.check : "";
  if (decorative) return `<span class="${cls}" aria-hidden="true">${mark}</span>`;
  return `<button type="button" class="${cls}" role="checkbox" aria-checked="${active}" ${disabled ? "disabled" : ""} data-live-action="check">${mark}</button>`;
}

function fliterView(status, withIcon, label, action = "fliter") {
  const selected = status === "Selected";
  return `<button type="button" class="mos-fliter mos-fliter--${selected ? "selected" : "normal"} mos-motion-press-fade" aria-pressed="${selected}" data-live-action="${action}">${withIcon ? `<span class="mos-fliter__icon">${icon.down}</span>` : ""}${esc(label)}</button>`;
}

function menuView({ status, withIcon, label, arrow, divider, action, index }) {
  return `<button type="button" class="mos-menu mos-menu--${status === "Active" ? "active" : "default"} mos-motion-press-fade" data-live-action="${action || "menu"}" data-index="${index ?? 0}">
    <span class="mos-menu__leading">${withIcon ? `<span class="mos-menu__icon">${icon.grid}</span>` : ""}<span class="mos-menu__label">${esc(label)}</span></span>
    ${arrow ? `<span class="mos-menu__arrow">${icon.chevron}</span>` : ""}
    ${divider ? `<span class="mos-menu__line"></span>` : ""}
  </button>`;
}

function toastView(type, withIcon) {
  const copy = { Info: "已更新", Success: "提交成功", Warning: "网络不稳定", Error: "同步失败" }[type];
  return `<div class="mos-toast mos-toast--${type.toLowerCase()} mos-motion-toast-slide" role="${type === "Error" || type === "Warning" ? "alert" : "status"}">${withIcon ? `<span class="mos-toast__dot">${icon.check}</span>` : ""}${copy}</div>`;
}

function dots(style, index) {
  const current = Number(index) || 0;
  if (style === "Bars") {
    return `<div class="mos-bars mos-motion-fade-through" data-live-action="carousel">${[0, 1, 2].map((item) => `<i class="${item === current ? "is-on" : ""}" data-index="${item}"></i>`).join("")}</div>`;
  }
  if (style === "Progress") {
    const offset = (current / 2) * (39 - 11);
    return `<div class="mos-progress mos-motion-fade-through" data-live-action="carousel"><i><span style="transform:translateX(${offset}px)"></span></i></div>`;
  }
  return `<div class="mos-dots mos-motion-fade-through" data-live-action="carousel">${[0, 1, 2].map((item) => `<i class="${item === current ? "is-on" : ""}" data-index="${item}"></i>`).join("")}</div>`;
}

function navItem(label, glyph, status, width, action, index) {
  const active = status === "Active";
  const tag = action ? "button" : "span";
  const attrs = action
    ? `type="button" data-live-action="${action}" data-index="${index}" aria-current="${active ? "page" : "false"}"`
    : "";
  return `<${tag} class="mos-navitem mos-motion-press-fade${active ? " mos-navitem--active" : ""}" style="width:${width}px" ${attrs}><span class="mos-navitem__icon">${glyph}</span><span>${esc(label)}</span></${tag}>`;
}

function titlebarView(state) {
  const type = state.type;
  const sub = state.subtitle === "True";
  const rule = `<span class="mos-titlebar__rule"></span>`;
  const back = `<button type="button" class="mos-iconbtn mos-motion-press-snappy" aria-label="返回" data-live-action="back">${icon.back}</button>`;
  const trailing = `<button type="button" class="mos-trailing mos-motion-press-fade" data-live-action="trailing">${esc(state.trailing || "操作")}</button>`;
  if (type === "Large") {
    return `<header class="mos-titlebar mos-titlebar--large" style="width:402px"><div class="mos-titlebar__titles"><div class="mos-titlebar__large">页面大标题</div>${sub ? `<div class="mos-titlebar__sub">一级模块总览描述</div>` : ""}</div>${rule}</header>`;
  }
  if (type === "Search") {
    return `<header class="mos-titlebar mos-titlebar--bar" style="width:402px">${back}<label class="mos-search">${icon.search}<input placeholder="搜索内容" aria-label="搜索内容" data-live-field="query" value="${esc(state.query || "")}"></label><button type="button" class="mos-trailing mos-motion-press-fade" data-live-action="trailing">搜索</button>${rule}</header>`;
  }
  if (type === "CapsuleTabs") {
    const tabs = ["支出", "收入"];
    const active = Number(state.tab) || 0;
    return `<header class="mos-titlebar mos-titlebar--bar mos-titlebar--capsule" style="width:402px">${back}<div class="mos-capsule-hit" role="tablist">${tabs.map((tab, index) => `<button type="button" role="tab" class="mos-capsule__tab mos-motion-press-fade${index === active ? " is-on" : ""}" aria-selected="${index === active}" data-live-action="tab" data-index="${index}">${tab}</button>`).join("")}</div>${trailing}${rule}</header>`;
  }
  if (type === "Small Left") {
    return `<header class="mos-titlebar mos-titlebar--bar mos-titlebar--leading" style="width:402px">${back}<div class="mos-titlebar__titles"><div class="mos-titlebar__lead">页面标题</div>${sub ? `<div class="mos-titlebar__sub">副标题说明</div>` : ""}</div>${trailing}${rule}</header>`;
  }
  if (type === "Small Center Icon") {
    return `<header class="mos-titlebar mos-titlebar--bar" style="width:402px;position:relative">${back}<div class="mos-titlebar__center">页面标题</div><div class="mos-titlebar__actions"><button type="button" class="mos-iconbtn mos-motion-press-snappy" aria-label="搜索" data-live-action="trailing">${icon.searchLg}</button><button type="button" class="mos-iconbtn mos-motion-press-snappy" aria-label="更多" data-live-action="trailing">${icon.more}</button></div>${rule}</header>`;
  }
  return `<header class="mos-titlebar mos-titlebar--bar" style="width:402px;position:relative">${back}<div class="mos-titlebar__center">页面标题</div>${trailing}${rule}</header>`;
}

function listLeftView(state, action) {
  const sub = state.type === "TitleSubtitle";
  const lead = state.content === "IconText"
    ? `<span class="mos-listleft__icon">${icon.card}</span>`
    : state.content === "Switch"
      ? switchView(state.switch || "Off", false, action || "list-switch")
      : "";
  return `<div class="mos-listleft">${lead}<div class="mos-listleft__text"><div class="mos-listleft__title">支付宝</div>${sub ? `<div class="mos-listleft__sub">模拟直连 · 只读</div>` : ""}</div></div>`;
}

function listRightView(trailing) {
  if (trailing === "None") return `<span class="mos-listright"></span>`;
  if (trailing === "Value") return `<span class="mos-listright"><span class="mos-listright__value">-¥36</span></span>`;
  if (trailing === "Action") return `<span class="mos-listright"><button type="button" class="mos-listright__action mos-motion-press-fade" data-live-action="row-action">断开</button></span>`;
  return `<span class="mos-listright" aria-hidden="true">${icon.chevron}</span>`;
}

const DEFS = {
  button: {
    note: "点按钮只演示按压动效。Disabled 透明度 0.4；Loading 保持实色并转圈，两者都不可点。",
    axes: [
      ["type", "Type", ["Primary", "Secondary", "Ghost", "Danger", "Icon"]],
      ["size", "Size", ["Large", "Medium"]],
      ["state", "State", ["Default", "Disabled", "Loading"]],
    ],
    initial: { type: "Primary", size: "Large", state: "Default" },
    render(state) {
      const labels = { Primary: "确认", Secondary: "取消", Ghost: "了解更多", Danger: "确认断开" };
      const label = state.state === "Loading" ? "授权中" : labels[state.type];
      return buttonView(state.type, state.size, state.state, label);
    },
  },
  fliter: {
    note: "点标签可在 Selected 与 Normal 之间切换。Icon=Falus 时不显示下拉箭头。",
    axes: [
      ["status", "Status", ["Selected", "Normal"]],
      ["icon", "Icon", ["True", "Falus"]],
    ],
    initial: { status: "Normal", icon: "Falus" },
    render: (state) => fliterView(state.status, state.icon === "True", "筛选"),
  },
  switch: {
    note: "点开关立即切换。Disabled 保持当前开合，透明度为 0.4。",
    axes: [
      ["status", "Status", ["Off", "On"]],
      ["state", "State", ["Default", "Disabled"]],
    ],
    initial: { status: "Off", state: "Default" },
    render: (state) => switchView(state.status, state.state === "Disabled"),
  },
  checkbox: {
    note: "点方框切换勾选。Disabled 不可点，透明度 0.4。",
    axes: [
      ["status", "Status", ["Inactive", "Active"]],
      ["state", "State", ["Default", "Disabled"]],
    ],
    initial: { status: "Inactive", state: "Default" },
    render: (state) => checkView(state.status, state.state === "Disabled", false),
  },
  "checkbox-text": {
    note: "整行可点。Disabled 时整行透明度 0.4。",
    axes: [
      ["status", "Status", ["Inactive", "Active"]],
      ["state", "State", ["Default", "Disabled"]],
    ],
    initial: { status: "Inactive", state: "Default" },
    render(state) {
      const disabled = state.state === "Disabled";
      return `<button type="button" class="mos-checktext mos-motion-control-snap${disabled ? " mos-checktext--disabled" : ""}" ${disabled ? "disabled" : ""} data-live-action="check">${checkView(state.status, disabled, true)}读取余额与交易流水</button>`;
    },
  },
  toast: {
    note: "切换 Type 与是否带图标。Toast 本身不承接点击。",
    axes: [
      ["type", "Type", ["Info", "Success", "Warning", "Error"]],
      ["icon", "Icon", ["True", "False"]],
    ],
    initial: { type: "Info", icon: "True" },
    render: (state) => toastView(state.type, state.icon === "True"),
  },
  amount: {
    note: "三档只差字号。金额本身不是按钮。",
    axes: [["type", "Type", ["Primary", "Secondary", "Tertiary"]]],
    initial: { type: "Primary", tick: true },
    render: (state) => `<span class="mos-amount mos-amount--${state.type.toLowerCase()} mos-motion-layout-morph__tick${state.tick ? " is-tick" : ""}">12,860.00</span>`,
  },
  divider: {
    note: "无变体。线宽随父级，这里放在 370 宽的卡片里。",
    axes: [],
    initial: {},
    render: () => `<div style="width:370px;background:var(--comp-listcard);border-radius:12px;overflow:hidden"><div style="padding:16px;font-size:16px">上一行</div><div class="mos-divider" style="width:100%"></div><div style="padding:16px;font-size:16px">下一行</div></div>`,
  },
  mask: {
    note: "点「显示蒙层」，再点蒙层本身关闭。",
    frame: "specimen-frame--tall",
    axes: [],
    initial: { open: false },
    render(state) {
      return `<div class="specimen-mask"><div class="specimen-mask__copy"><p>页面内容仍在蒙层下面。</p>${buttonView("Primary", "Medium", "Default", "显示蒙层").replace('data-live-action="button"', 'data-live-action="mask-open"')}</div>${state.open ? `<div class="mos-mask mos-motion-overlay-enter" data-live-action="mask-close"></div>` : ""}</div>`;
    },
  },
  empty: {
    note: "Action=True 时主按钮可点。",
    axes: [["action", "Action", ["False", "True"]]],
    initial: { action: "False", done: false },
    render(state) {
      const withAction = state.action === "True";
      return `<section class="mos-empty mos-motion-fade-through ${withAction ? "mos-empty--action" : "mos-empty--plain"}"><div class="mos-empty__art">${icon.empty}</div><h2>${state.done ? "已发起连接" : "还没有账户"}</h2><p>${state.done ? "按钮已经点过。" : "连接一个账户后，就能看到总资产和最近交易。"}</p>${withAction ? buttonView("Primary", "Medium", "Default", state.done ? "已确认" : "确认").replace('data-live-action="button"', 'data-live-action="empty"') : ""}</section>`;
    },
  },
  carousel: {
    note: "点圆点或短条切换当前位置。Progress 点轨道也会前进一格。",
    axes: [["style", "Style", ["Dots", "Bars", "Progress"]]],
    initial: { style: "Dots", index: 0 },
    render: (state) => `<div style="width:220px;height:96px;border-radius:12px;background:var(--comp-listcard);display:flex;align-items:flex-end;justify-content:center;padding:16px">${dots(state.style, state.index)}</div>`,
  },
  dialog: {
    note: "点取消或确认，正文会换成结果。这是面板本身，不含背后的 Mask。",
    axes: [["type", "Type", ["Default", "With image"]]],
    initial: { type: "Default", result: "" },
    render(state) {
      const art = state.type === "With image" ? `<div class="mos-dialog__art">${icon.empty}</div>` : "";
      const copy = state.result || "正文文本正文文本正文文本正正文文本文文本正文文本";
      return `<section class="mos-dialog mos-motion-overlay-enter" role="dialog" aria-modal="true">${art}<div class="mos-dialog__body"><h2>标题</h2><p>${esc(copy)}</p></div><div class="mos-dialog__actions">${buttonView("Secondary", "Medium", "Default", "取消").replace('data-live-action="button"', 'data-live-action="dialog-cancel"')}${buttonView("Primary", "Medium", "Default", "确认").replace('data-live-action="button"', 'data-live-action="dialog-ok"')}</div></section>`;
    },
  },
  bindsheet: {
    note: "Large / Medium / Small 对应高 750 / 500 / 250。点关闭会收起，再点可以打开。",
    frame: "specimen-frame--tall",
    axes: [["size", "Size", ["Large", "Medium", "Small"]]],
    initial: { size: "Medium", closed: false },
    render(state) {
      if (state.closed) return buttonView("Primary", "Medium", "Default", "打开半模态").replace('data-live-action="button"', 'data-live-action="sheet-open"');
      const height = { Large: 750, Medium: 500, Small: 250 }[state.size];
      return `<section class="mos-bindsheet mos-motion-sheet-present" style="width:370px;height:${height}px"><div class="mos-bindsheet__header"><header class="mos-titlebar mos-titlebar--large" style="width:370px"><div class="mos-titlebar__titles"><div class="mos-titlebar__large">页面大标题</div></div><span class="mos-titlebar__rule"></span></header><div class="mos-bindsheet__close">${buttonView("Icon", "Medium", "Default", "").replace('data-live-action="button"', 'data-live-action="sheet-close" aria-label="关闭"')}</div></div><div class="mos-bindsheet__body"><p style="margin:0;color:var(--font-secondary);font-size:14px">面板里的内容随宽度自适应。</p></div></section>`;
    },
  },
  list: {
    note: "整行展示左槽和右槽。Content=Switch 时点开关；Trailing=Action 时点「断开」。",
    axes: [
      ["type", "Type", ["Title", "TitleSubtitle"]],
      ["content", "Content", ["Text", "IconText"]],
      ["trailing", "Trailing", ["None", "Value", "Chevron", "Action"]],
    ],
    initial: { type: "Title", content: "Text", trailing: "Chevron", notice: "" },
    render(state) {
      return `<div class="mos-list mos-motion-press-fade${state.shake ? " mos-motion-feedback-shake" : ""}${state.type === "TitleSubtitle" ? " mos-list--sub" : ""}">${listLeftView(state)}<div style="margin-left:auto">${listRightView(state.trailing)}</div><span class="mos-list__line"></span></div>`;
    },
  },
  "list-left": {
    note: "这是行的左侧槽。Content=Switch 时开关可以点。",
    axes: [
      ["type", "Type", ["Title", "TitleSubtitle"]],
      ["content", "Content", ["Text", "IconText", "Switch"]],
    ],
    initial: { type: "Title", content: "Text", switch: "Off" },
    render: (state) => `<div class="mos-list mos-motion-press-fade${state.type === "TitleSubtitle" ? " mos-list--sub" : ""}" style="width:320px">${listLeftView(state, "list-switch")}</div>`,
  },
  "list-right": {
    note: "这是行的右侧槽。Action 的胶囊可以点。",
    axes: [["trailing", "Trailing", ["None", "Value", "Chevron", "Action"]]],
    initial: { trailing: "Chevron", notice: "" },
    render: (state) => `<div class="mos-list mos-motion-press-fade" style="width:320px"><div class="mos-listleft"><div class="mos-listleft__text"><div class="mos-listleft__title">支付宝</div></div></div>${listRightView(state.trailing)}</div>`,
  },
  menu: {
    note: "点这一行可在 Default 与 Active 之间切换。",
    axes: [
      ["status", "Status", ["Default", "Active"]],
      ["icon", "Icon", ["False", "True"]],
    ],
    initial: { status: "Default", icon: "False" },
    render: (state) => `<div class="mos-menubg mos-motion-overlay-enter" style="width:200px">${menuView({ status: state.status, withIcon: state.icon === "True", label: "Menu item", arrow: true, divider: true })}</div>`,
  },
  "menu-group": {
    note: "点顶部 Active Menu 或 Fliter 展开/收起下方选项；点下方行选中并收起。",
    axes: [
      ["count", "Count", ["2", "3", "4"]],
      ["trigger", "Trigger", ["Active", "Fliter"]],
    ],
    initial: { count: "3", trigger: "Active", index: 0, open: false },
    render(state) {
      const count = Number(state.count);
      const labels = ["转账", "收款", "账单", "设置"].slice(0, count);
      const selected = Math.min(Number(state.index) || 0, labels.length - 1);
      const open = Boolean(state.open);
      const headLabel = labels[selected] || "选中项";
      const bodyItems = labels
        .map((label, index) => ({ label, index }))
        .filter((item) => item.index !== selected)
        .slice(0, count - 1);
      const head = state.trigger === "Active"
        ? menuView({ status: "Active", label: headLabel, arrow: true, divider: false, action: "group-toggle", index: selected })
        : `<div class="mos-menugroup__fliter">${fliterView("Selected", true, headLabel, "group-toggle")}</div>`;
      const body = open
        ? `<div class="mos-menugroup__body">${bodyItems.map((item, index) => menuView({
            status: item.index === selected ? "Active" : "Default",
            label: item.label,
            arrow: false,
            divider: index < bodyItems.length - 1,
            action: "group",
            index: item.index,
          })).join("")}</div>`
        : "";
      return `<div class="mos-menugroup mos-motion-stagger-enter${open ? " is-open is-in" : ""}" data-open="${open ? "true" : "false"}"><div class="mos-menubg mos-menubg--fill mos-motion-overlay-enter"></div><div class="mos-menugroup__content">${head}${body}</div></div>`;
    },
  },
  "menu-bg": {
    note: "背景本身不接收点击。叠在上面的菜单行可以点，用来看圆角底。",
    axes: [],
    initial: { status: "Default" },
    render: (state) => `<div class="mos-menubg mos-motion-overlay-enter" style="width:200px;padding:8px 0">${menuView({ status: state.status, label: "Menu item", arrow: true, divider: false })}</div>`,
  },
  "navigation-bar": {
    note: "点这一项可在 Active 与 Inactive 之间切换。",
    axes: [["status", "Status", ["Inactive", "Active"]]],
    initial: { status: "Inactive" },
    render: (state) => `<div class="mos-navgroup__pill" style="width:auto">${navItem("首页", icon.home, state.status, 72, "nav", 0)}</div>`,
  },
  "navigation-bar-group": {
    note: "点底栏项切换选中。数量只在 2、3、4 之间变化。",
    axes: [["count", "Count", ["2", "3", "4"]]],
    initial: { count: "3", index: 0 },
    render(state) {
      const count = Number(state.count);
      const labels = ["首页", "资产", "发现", "我的"];
      const glyphs = NAV_ICONS;
      const width = count === 4 ? 60 : 72;
      const items = labels.slice(0, count).map((label, index) => navItem(label, glyphs[index], Number(state.index) === index ? "Active" : "Inactive", width, "nav", index)).join("");
      return `<div class="mos-navgroup"><div class="mos-navgroup__pill">${items}</div><button type="button" class="mos-navgroup__fab mos-motion-press-snappy" data-live-action="fab">${navItem("添加", icon.plus, "Inactive", 56, "", 0)}</button></div>`;
    },
  },
  searchbar: {
    note: "Typing 时可以直接输入。Recommend 点标签，Autocomplete 点一行会写进搜索词。",
    axes: [["type", "Type", ["Default", "Typing", "Recommend", "Autocomplete"]]],
    initial: { type: "Default", query: "", chip: 0 },
    render(state) {
      const typing = state.type === "Typing" || state.type === "Autocomplete";
      const field = state.type === "Typing"
        ? `<input class="mos-searchbar__field" data-live-field="query" value="${esc(state.query || "")}" placeholder="暗纹词" aria-label="搜索">`
        : typing
          ? `<span class="mos-searchbar__query">${esc(state.query || "Search")}<i class="mos-searchbar__caret"></i></span>`
          : `<span class="mos-searchbar__placeholder">暗纹词</span>`;
      const extra = state.type === "Recommend"
        ? `<div class="mos-searchbar__recommend">${["近7日", "转账", "理财", "账单"].map((label, index) => fliterView(Number(state.chip) === index ? "Selected" : "Normal", false, label, "chip").replace('data-live-action="chip"', `data-live-action="chip" data-index="${index}"`)).join("")}</div>`
        : state.type === "Autocomplete"
          ? `<div class="mos-searchbar__menu">${["转账记录", "转账到银行卡", "转账设置"].map((label, index) => menuView({ status: "Default", label, arrow: false, divider: index < 2, action: "suggest", index })).join("")}</div>`
          : "";
      return `<div class="mos-searchbar mos-motion-layout-morph" style="width:402px"><div class="mos-searchbar__bar"><span class="mos-searchbar__icon">${icon.search}</span>${field}${buttonView("Primary", "Medium", "Default", "搜索").replace('data-live-action="button"', 'data-live-action="search-go"')}</div>${extra}</div>`;
    },
  },
  titlebar: {
    note: "切换 Type。CapsuleTabs 的两项可以点。Search 的输入框可以直接打字。",
    axes: [
      ["type", "Type", ["Large", "Small Center", "Small Center Icon", "Small Left", "Search", "CapsuleTabs"]],
      ["subtitle", "Subtitle", ["True", "False"]],
    ],
    initial: { type: "Large", subtitle: "True", tab: 0, query: "", trailing: "操作", notice: "" },
    render: (state) => titlebarView(state),
  },
};

export function specimenMarkup(id) {
  const def = DEFS[id];
  if (!def) return "";
  const state = { ...def.initial };
  const axes = def.axes.map(([key, label, values]) => `<fieldset><legend>${esc(label)}</legend>${values.map((value) => `<button type="button" class="specimen-chip" data-specimen-axis="${esc(key)}" data-value="${esc(value)}" aria-pressed="${state[key] === value}">${esc(value)}</button>`).join("")}</fieldset>`).join("");
  return `<div class="mos-stage" data-specimen="${esc(id)}" data-state="${esc(JSON.stringify(state))}">
    <div class="specimen-frame${def.frame ? ` ${def.frame}` : ""}"><div data-live>${def.render(state)}</div></div>
    ${axes ? `<div class="specimen-axes">${axes}</div>` : ""}
    <p class="specimen-note" data-note>${esc(def.note)}</p>
  </div>`;
}

const SPECIMEN_SCALE = 1.5;

export function scaleSpecimens(root = document) {
  root.querySelectorAll("[data-live]").forEach((live) => {
    let box = live.parentElement;
    if (!box || !box.classList.contains("specimen-scale")) {
      box = document.createElement("div");
      box.className = "specimen-scale";
      live.replaceWith(box);
      box.appendChild(live);
    }
    live.style.transform = "none";
    live.style.width = "max-content";
    const width = live.offsetWidth;
    const height = live.offsetHeight;
    box.style.width = `${width * SPECIMEN_SCALE}px`;
    box.style.height = `${height * SPECIMEN_SCALE}px`;
    live.style.width = `${width}px`;
    live.style.transformOrigin = "top left";
    live.style.transform = `scale(${SPECIMEN_SCALE})`;
  });
}

export function paintSpecimen(stage, state) {
  const id = stage.dataset.specimen;
  const def = DEFS[id];
  if (!def) return;
  const nextState = { ...state };
  if (id === "amount") nextState.tick = true;
  stage.dataset.state = JSON.stringify({ ...nextState, tick: false, shake: false });
  stage.querySelector("[data-live]").innerHTML = def.render(nextState);
  scaleSpecimens(stage);
  stage.querySelectorAll("[data-specimen-axis]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.value === String(state[button.dataset.specimenAxis] ?? "")));
  });
  const note = stage.querySelector("[data-note]");
  if (note) note.textContent = state.notice || def.note;
  if (nextState.shake) {
    stage.querySelector(".mos-motion-feedback-shake")?.addEventListener("animationend", () => {
      const current = JSON.parse(stage.dataset.state);
      paintSpecimen(stage, { ...current, shake: false, notice: current.notice || state.notice });
    }, { once: true });
  }
  if (id === "amount") {
    const amount = stage.querySelector(".mos-amount");
    amount?.addEventListener("animationend", () => amount.classList.remove("is-tick"), { once: true });
  }
}

export function reduceSpecimen(id, state, action, source, target) {
  const next = { ...state };
  next.notice = "";
  if (action === "button") {
    return null;
  }
  if (action === "switch" || action === "list-switch") {
    if (next.state === "Disabled") return null;
    const key = action === "list-switch" ? "switch" : "status";
    next[key] = next[key] === "On" ? "Off" : "On";
    return next;
  }
  if (action === "check") {
    if (next.state === "Disabled") return null;
    next.status = next.status === "Active" ? "Inactive" : "Active";
    return next;
  }
  if (action === "fliter") {
    next.status = next.status === "Selected" ? "Normal" : "Selected";
    return next;
  }
  if (action === "menu") {
    next.status = next.status === "Active" ? "Default" : "Active";
    return next;
  }
  if (action === "group-toggle") {
    next.open = !next.open;
    next.notice = next.open ? "已展开下方菜单。" : "已收起下方菜单。";
    return next;
  }
  if (action === "group") {
    next.index = Number(source.dataset.index || 0);
    next.open = false;
    next.notice = "已选中并收起。";
    return next;
  }
  if (action === "nav" || action === "chip" || action === "tab") {
    next[action === "chip" ? "chip" : action === "tab" ? "tab" : "index"] = Number(source.dataset.index || 0);
    return next;
  }
  if (action === "suggest") {
    const label = target.querySelector(".mos-menu__label")?.textContent || "";
    next.query = label;
    next.notice = `已选「${label}」`;
    return next;
  }
  if (action === "carousel") {
    const mark = target?.closest?.("i");
    if (mark?.dataset.index != null) next.index = Number(mark.dataset.index);
    else next.index = ((Number(next.index) || 0) + 1) % 3;
    return next;
  }
  if (action === "dialog-ok") {
    next.result = "已确认。";
    return next;
  }
  if (action === "dialog-cancel") {
    next.result = "已取消。";
    return next;
  }
  if (action === "empty") {
    next.done = true;
    return next;
  }
  if (action === "sheet-close") {
    next.closed = true;
    return next;
  }
  if (action === "sheet-open") {
    next.closed = false;
    return next;
  }
  if (action === "mask-open") {
    next.open = true;
    return next;
  }
  if (action === "mask-close") {
    next.open = false;
    return next;
  }
  if (action === "row-action") {
    next.notice = "已点「断开」。";
    next.shake = true;
    return next;
  }
  if (action === "back" || action === "trailing") {
    next.notice = action === "back" ? "已点返回。" : "已点右侧操作。";
    return next;
  }
  if (action === "fab") {
    next.notice = "已点添加。";
    return next;
  }
  if (action === "search-go") {
    next.notice = next.query ? `搜索「${next.query}」。` : "已点搜索。";
    return next;
  }
  return null;
}
