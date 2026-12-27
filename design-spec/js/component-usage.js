export const COMPONENT_NAV = [
  {
    "heading": "导航类"
  },
  {
    "id": "titlebar",
    "label": "Title bar"
  },
  {
    "id": "searchbar",
    "label": "Searchbar"
  },
  {
    "id": "navigation-bar",
    "label": "Navigation bar"
  },
  {
    "id": "navigation-bar-group",
    "label": "Navigation bar group"
  },
  {
    "id": "carousel",
    "label": "Carousel"
  },
  {
    "heading": "容器类"
  },
  {
    "id": "dialog",
    "label": "Dialog"
  },
  {
    "id": "bindsheet",
    "label": "Bindsheet"
  },
  {
    "id": "list",
    "label": "List"
  },
  {
    "id": "list-left",
    "label": "List_left"
  },
  {
    "id": "list-right",
    "label": "List_right"
  },
  {
    "id": "menu",
    "label": "Menu"
  },
  {
    "id": "menu-group",
    "label": "Menu group"
  },
  {
    "id": "menu-bg",
    "label": "Menu_bg"
  },
  {
    "id": "mask",
    "label": "Mask"
  },
  {
    "id": "divider",
    "label": "Divider"
  },
  {
    "heading": "操作类"
  },
  {
    "id": "button",
    "label": "Button"
  },
  {
    "id": "fliter",
    "label": "Fliter"
  },
  {
    "id": "switch",
    "label": "Switch"
  },
  {
    "id": "checkbox",
    "label": "Checkbox"
  },
  {
    "id": "checkbox-text",
    "label": "Checkbox_text"
  },
  {
    "heading": "状态类"
  },
  {
    "id": "toast",
    "label": "Toast"
  },
  {
    "id": "amount",
    "label": "Amount"
  },
  {
    "heading": "Pattern"
  },
  {
    "id": "empty",
    "label": "Empty"
  }
];

export const COMPONENT_PAGES = [
  {
    "id": "titlebar",
    "group": "组件",
    "eyebrow": "组件 · Title bar",
    "title": "Title bar",
    "lead": "页面顶部导航栏（非底栏）。外框宽 402；内部主内容左右边距 16。Large 高 72；其余 Type 高 56。底部分割线通栏 402。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "顶栏信息架构与返回 / 搜索 / 段控用本组件；底栏 Tab 用 Navigation bar / group。",
          "Large 用于一级模块总览；Small 系用于子页。",
          "右侧要图标组时用 <code>Small Center Icon</code>；要文字操作时用 <code>Small Center</code> 或 <code>Small Left</code>。",
          "不要把 Button 的 Primary/Danger 语义塞进 Title bar 变体轴。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Title bar 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "需要告诉用户「现在在哪一页」；",
          "需要「返回上一层」或页级操作（搜索、完成、更多）；",
          "需要在顶栏做<strong>二分段</strong>切换（CapsuleTabs）。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Title bar 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "应用级底栏 Tab → 用 <strong>Navigation bar / group</strong>；",
          "页面中部筛选标签 → 用 <strong>Fliter</strong>；",
          "整页搜索体验（推荐词 / 联想）→ 用 <strong>Searchbar</strong>（Title bar 的 Search 只是顶栏内嵌搜索槽）；",
          "半模态面板标题区 → 跟 <strong>Bindsheet</strong> 头栏组合，不另造一套顶栏变体。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Type 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Type",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Large</strong>",
            "c1": "一级模块总览；需要强调页名，可带副标题",
            "c2": "有返回需求的子页；不要在 Large 上塞返回或右侧主操作"
          },
          {
            "c0": "<strong>Small Center</strong>",
            "c1": "普通子页；标题居中；右侧一个<strong>文字</strong>操作",
            "c2": "右侧需要多个图标时"
          },
          {
            "c0": "<strong>Small Center Icon</strong>",
            "c1": "普通子页；右侧 <strong>1～2 个图标</strong>（搜索 / more）",
            "c2": "右侧主操作是文案（如「完成」「编辑」）时改用 Small Center"
          },
          {
            "c0": "<strong>Small Left</strong>",
            "c1": "子页且标题偏长，或要副标题辅助说明",
            "c2": "需要强居中标题的短标题页"
          },
          {
            "c0": "<strong>Search</strong>",
            "c1": "从顶栏直接进入轻量搜索；保留返回 + 右侧「搜索」",
            "c2": "搜索是页面主任务且有推荐/联想 → Searchbar"
          },
          {
            "c0": "<strong>CapsuleTabs</strong>",
            "c1": "同级二分内容（如「支出 / 收入」）且必须顶栏切换",
            "c2": "超过 2 段；或已有底栏承担同级切换"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度（Ant / Material / Harmony 共性原则）"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "顶栏默认结构：<strong>返回（子页）+ 标题 + 至多 1 个主操作</strong>（或 2 个图标）。",
          "已有 CapsuleTabs 时，右侧只保留一个文字操作或留空，避免「段控 + 图标组」同时抢注意力。",
          "标题过长：截断省略；不要为塞满文案而压矮顶栏（Material：保持默认高度；Harmony：单行默认 56vp，与本地 Small 系 56 对齐）。",
          "右侧操作必须与<strong>当前页</strong>相关；全局入口优先放底栏或一级 Large 页内容区。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 组件集<strong>不展开</strong>独立 <code>State</code> 变体轴（与 Button 禁用用透明度、不另造轴的约定一致）。工程侧按下列状态实现反馈。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于：返回、右侧文字操作、右侧图标、搜索槽、胶囊项。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "可点、未按",
            "c2": "图标 <code>icon_primary</code>；文字操作 <code>font_emphasize</code>；胶囊未选 <code>font_tertiary</code>",
            "c3": "响应点击"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "指尖按下未抬起",
            "c2": "透明度 <strong>0.64</strong> 或等价按压态；不改色相",
            "c3": "抬起后触发回调"
          },
          {
            "c0": "<strong>Disabled</strong>",
            "c1": "暂不可用",
            "c2": "整控件透明度 <strong>0.4</strong>（同 Button）；保留布局",
            "c3": "不触发回调；不进入 Pressed"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘 / 读屏焦点",
            "c2": "可见焦点环（对比 ≥ 3:1，Material 要求）",
            "c3": "Enter / Space 等同点击"
          },
          {
            "c0": "<strong>Selected</strong>",
            "c1": "仅 CapsuleTabs 选中项",
            "c2": "底 <code>comp_listcard</code>；字 <code>font_primary</code> SemiBold",
            "c3": "同一时刻仅一项 Selected"
          }
        ]
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "返回箭头 = 「返回上一层」（Harmony 元服务导航共识），不是「回到任意历史页」。",
          "若系统已提供边缘滑动返回，顶栏返回仍应保留，保证可见出口（Harmony：非一级页须有返回/关闭）。"
        ]
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "视觉尺寸与可点热区分离：图标可仍为 <strong>24×24</strong>，热区必须放大。系统下限见 <code>general/layout/热区.md</code>（手机宽高均 ≥ <strong>36 vp</strong>）。本组件高于下限：必须 <strong>44</strong>，推荐 <strong>48</strong>（Ant ≥ 44；Material / Harmony 推荐 <strong>48</strong>，Harmony 手机端必须 ≥ <strong>40</strong>）。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "返回 / 图标操作",
            "c1": "24×24",
            "c2": "<strong>44×44</strong>",
            "c3": "<strong>48×48</strong>",
            "c4": "热区居中包住图标；可用 padding / 负边距保持光学边距 16"
          },
          {
            "c0": "右侧文字操作",
            "c1": "字高约 22",
            "c2": "高 ≥ <strong>44</strong>，宽 = 文案 + 左右各 ≥ 8",
            "c3": "高 <strong>48</strong>",
            "c4": "垂直在 56 栏内居中"
          },
          {
            "c0": "搜索槽（Search）",
            "c1": "约 298×32",
            "c2": "高 ≥ <strong>44</strong>（槽外扩或整槽抬到 44）",
            "c3": "高 <strong>48</strong>",
            "c4": "整槽可点聚焦输入，不只点图标"
          },
          {
            "c0": "胶囊单项",
            "c1": "约 72×28 / 弹性宽×28",
            "c2": "高 ≥ <strong>44</strong>（含轨道可点扩展）",
            "c3": "高 <strong>48</strong>",
            "c4": "两项热区不可重叠；项间距由轨道 padding 承担"
          },
          {
            "c0": "Large 标题区",
            "c1": "文本",
            "c2": "非按钮，无热区",
            "c3": "—",
            "c4": "不要把整段大标题做成误触按钮"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "相邻热区净距建议 ≥ <strong>8</strong>（Material），避免返回与标题操作抢触。",
          "左右内容距屏幕边 <strong>16</strong>；热区可略侵入边距，但不要贴物理屏幕边缘小于 4。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "热区扩大优先用控件自身 <code>min-width/min-height</code> 或等价 <code>responseRegion</code>，不要只画示意矩形。",
          "Small Center Icon 两个图标热区并列时，各自满足 44×44，中间保留间隙；不够则改为「一个图标 + 更多菜单」。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Type</strong>",
            "c1": "六种布局之一",
            "c2": "<code>type</code>"
          },
          {
            "c0": "<strong>标题 / 副标题文案</strong>",
            "c1": "业务文案；过长截断",
            "c2": "<code>title</code>、<code>subtitleText</code>；<code>subtitle</code> True/False"
          },
          {
            "c0": "<strong>右侧文字</strong>",
            "c1": "当前页主操作文案",
            "c2": "<code>trailing</code>"
          },
          {
            "c0": "<strong>胶囊文案与选中项</strong>",
            "c1": "仅两项",
            "c2": "<code>tabs</code>、<code>activeTab</code>、<code>onTabChange</code>"
          },
          {
            "c0": "<strong>宽度</strong>",
            "c1": "默认 402；嵌入异形容器时可改",
            "c2": "<code>width</code>"
          },
          {
            "c0": "<strong>返回 / 右侧点击</strong>",
            "c1": "导航与页级操作回调",
            "c2": "<code>onBack</code>、<code>onTrailing</code>"
          },
          {
            "c0": "<strong>主题</strong>",
            "c1": "随语义色 Light/Dark",
            "c2": "不另开 Type"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "返回",
            "c1": "默认箭头；少数场景可换成关闭",
            "c2": "子页必须有离开出口；不要同时放返回+关闭"
          },
          {
            "c0": "右侧图标组",
            "c1": "搜索、更多等 ≤ 2 个",
            "c2": "仅 <code>Small Center Icon</code>；第三个起收进「更多」"
          },
          {
            "c0": "搜索占位",
            "c1": "占位文案",
            "c2": "保持搜索语义，勿改成无关入口"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "高度：Large 72 / 其余 56",
            "c1": "对齐 Harmony 单行 56 与本地画板；禁止业务压成 36 等高密顶栏"
          },
          {
            "c0": "左右内容边距 16、底部分割线通栏",
            "c1": "画板与 List 等内容区对齐"
          },
          {
            "c0": "色 / 字号 / 圆角",
            "c1": "只绑语义 token，禁止业务色写死"
          },
          {
            "c0": "把 Button Primary/Danger 塞进顶栏变体轴",
            "c1": "顶栏右侧保持文字或图标，强操作放内容区 Button"
          },
          {
            "c0": "底栏职责",
            "c1": "Tab 切换不进 Title bar"
          },
          {
            "c0": "拼写与布尔关闭值",
            "c1": "仓库其它组件保持 Fliter / Falus；本组件无该轴"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "页面顶\n  └─ Title bar          ← 本规范\n内容区\n  ├─ Searchbar          ← 重搜索\n  ├─ List / …\n  └─ Button             ← 主行动\n页面底\n  └─ Navigation bar*    ← 应用级 Tab\n浮层\n  └─ Bindsheet / Dialog ← 自带头栏或标题，不复用页面 Title bar 实例当壳"
      }
    ]
  },
  {
    "id": "searchbar",
    "group": "组件",
    "eyebrow": "组件 · Searchbar",
    "title": "Searchbar",
    "lead": "页面级搜索栏。外框宽 402。搜索条本体宽 370、高 44（左右各 16）。Default / Typing 整组高 56；Recommend 高 86；Autocomplete 高 188。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "搜索是页面主任务，且需要推荐词或联想时用本组件。",
          "只在顶栏嵌一个搜索槽、仍要返回和页级操作时，用 Title bar 的 <code>Type=Search</code>。",
          "Recommend 里的芯片引用 Fliter；联想行引用 Menu。不要把这两套轴抄进 Searchbar。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Searchbar 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "用户打开的就是搜索页，或搜索占据页面上部的主任务；",
          "需要推荐词或输入联想。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Searchbar 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "顶栏里顺手搜一下 → 用 <strong>Title bar</strong> <code>Type=Search</code>；",
          "只有筛选标签、没有输入 → 用 <strong>Fliter</strong>；",
          "从一组已知菜单里选 → 用 <strong>Menu group</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Type 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Type",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "还没输入，展示暗纹词",
            "c2": "已经有输入内容"
          },
          {
            "c0": "<strong>Typing</strong>",
            "c1": "正在输入",
            "c2": "还要展示推荐芯片或联想列表"
          },
          {
            "c0": "<strong>Recommend</strong>",
            "c1": "未输入时给出可点的推荐条件",
            "c2": "推荐其实是另一页的主内容"
          },
          {
            "c0": "<strong>Autocomplete</strong>",
            "c1": "根据输入给出不多于样例规模的联想",
            "c2": "结果是完整账单列表时改用 List 页面"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "搜索条右侧只有一个「搜索」按钮。",
          "Recommend 芯片遵守 Fliter 的密度，放不下就收起，不要加高搜索条本身。",
          "Autocomplete 样例是 3 行 Menu。更多结果进入结果页，不要把本组件拉成整页列表。",
          "暗纹词写成用户会搜的对象，不要写成按钮文案。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso <strong>不展开</strong> State 轴。四种 Type 是内容形态，不是按下或禁用。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于搜索条、右侧搜索按钮、推荐 Fliter、联想 Menu 行。子组件的颜色仍遵循各自规范。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "可输入或可点",
            "c2": "暗纹词或已输入文案",
            "c3": "条内聚焦；按钮触发 <code>onSearch</code>"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按钮或列表项按下",
            "c2": "该控件透明度 <strong>0.64</strong>",
            "c3": "抬起后触发对应回调"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "输入焦点或键盘焦点",
            "c2": "搜索条保持浅底；光标为品牌色；按钮有焦点环",
            "c3": "键盘搜索键等同 <code>onSearch</code>"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "本集没有 Disabled。搜索不可用时不要把整条涂成 0.4 的新变体，改用不进入搜索页。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无返回槽。从搜索页离开用页面自己的 Title bar 或系统返回，不在 Searchbar 上再画一个返回。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "搜索条高 <strong>44</strong>，右侧按钮是 Button Medium（高 <strong>36</strong>）。两者视觉都已经 ≥ 36，热区等于各自视觉。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "搜索条",
            "c1": "370 × 44",
            "c2": "整条可聚焦",
            "c3": "—",
            "c4": "不只点放大镜"
          },
          {
            "c0": "搜索按钮",
            "c1": "Button Medium",
            "c2": "视觉即热区",
            "c3": "—",
            "c4": "遵循 Button"
          },
          {
            "c0": "推荐 Fliter",
            "c1": "高 28",
            "c2": "高补到 <strong>36</strong>",
            "c3": "—",
            "c4": "遵循 Fliter"
          },
          {
            "c0": "联想行",
            "c1": "宽 × 44",
            "c2": "整行可点",
            "c3": "—",
            "c4": "遵循 Menu"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "搜索条距屏幕左右 <strong>16</strong>。",
          "推荐芯片净距 ≥ <strong>8</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "聚焦区域是整条搜索槽。",
          "子组件热区不要叠在同一落点上。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>形态</strong>",
            "c1": "四种 Type 之一",
            "c2": "<code>type</code>"
          },
          {
            "c0": "<strong>暗纹词 / 输入</strong>",
            "c1": "未输入与已输入文案",
            "c2": "<code>placeholder</code>、<code>query</code>"
          },
          {
            "c0": "<strong>宽度</strong>",
            "c1": "默认 402",
            "c2": "<code>width</code>"
          },
          {
            "c0": "<strong>搜索</strong>",
            "c1": "点击搜索按钮",
            "c2": "<code>onSearch</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "推荐行",
            "c1": "Fliter 实例",
            "c2": "只在 Recommend；芯片规则不在这里重写"
          },
          {
            "c0": "联想列表",
            "c1": "Menu 实例",
            "c2": "只在 Autocomplete；不要换成任意卡片"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "搜索条 370 × 44、组高 56 / 86 / 188",
            "c1": "画稿"
          },
          {
            "c0": "圆角 <code>corner_radius_2</code>",
            "c1": "搜索条与按钮档"
          },
          {
            "c0": "把返回、底栏塞进本组件",
            "c1": "返回用 Title bar；Tab 用 Navigation bar"
          },
          {
            "c0": "为某个推荐词建 Type",
            "c1": "文案不是轴"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Title bar Type=Search  ← 顶栏轻量槽\nSearchbar              ← 本规范，整页搜索\n  ├─ Fliter            ← Recommend\n  └─ Menu              ← Autocomplete"
      }
    ]
  },
  {
    "id": "navigation-bar",
    "group": "组件",
    "eyebrow": "组件 · Navigation bar",
    "title": "Navigation bar",
    "lead": "底栏单个 Tab。尺寸 72 × 56。图标槽 24，图形约 20 × 19。可被 Navigation bar group 引用。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "只表示一个底栏目的地。",
          "两个到四个项的整条底栏用 Navigation bar group。",
          "顶栏标题和返回用 Title bar。不要把本组件放进页面顶部。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Navigation bar 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "应用级模块切换中的一项，需要图标和短名称。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Navigation bar 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "整条底栏含多项和 Fab → 用 <strong>Navigation bar group</strong>；",
          "页内标题、返回、顶部分段 → 用 <strong>Title bar</strong>；",
          "同一页里的筛选 → 用 <strong>Fliter</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Status 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Status",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Active</strong>",
            "c1": "当前所在模块",
            "c2": "用它表示按钮按下"
          },
          {
            "c0": "<strong>Inactive</strong>",
            "c1": "其他可去的模块",
            "c2": "模块不可用时；本集没有禁用项，应直接不放该项"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "文案 2–4 个字。过长截断，不换行，不撑高 56。",
          "同一时刻一组里只有一项 Active。选中态由 group 的 <code>activeIndex</code> 管。",
          "不要在项上再叠角标变体；画稿没有角标轴。",
          "图标和文字表达同一个目的地，不要图标是首页、文字是转账。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 只有 <code>Status</code>，没有 State 轴。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于整项。<code>interactive=false</code> 时只展示。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Inactive</strong>",
            "c1": "可进入的其他模块",
            "c2": "图标 <code>icon_tertiary</code>，字 <code>font_tertiary</code> Regular",
            "c3": "点击切换"
          },
          {
            "c0": "<strong>Active</strong>",
            "c1": "当前模块",
            "c2": "图标 <code>icon_emphasize</code>，字 <code>font_primary</code> Medium",
            "c3": "再点当前项不重复跳转"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下未抬起",
            "c2": "透明度 <strong>0.64</strong>",
            "c3": "抬起后触发 <code>onClick</code>"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘 / 读屏焦点",
            "c2": "可见焦点环（对比 ≥ 3:1）",
            "c3": "Enter 等同点击"
          }
        ]
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。底栏项是目的地切换，不是「返回上一页」。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "视觉 <strong>72 × 56</strong>，两条边都大于 36。热区等于整项。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Navigation bar",
            "c1": "72 × 56",
            "c2": "整项",
            "c3": "—",
            "c4": "图标 24 只是图形，点击落在整项上"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "同一条底栏里项可以相邻，落点不能重叠。",
          "贴画板底部时由 group 预留安全边距，不要让热区伸出屏幕圆角里点不中的区域。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "不要只让 24 的图标可点。",
          "Active 项不再次触发导航。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>选中</strong>",
            "c1": "Inactive / Active",
            "c2": "<code>status</code>"
          },
          {
            "c0": "<strong>文案</strong>",
            "c1": "模块短名",
            "c2": "<code>label</code>"
          },
          {
            "c0": "<strong>图标</strong>",
            "c1": "与文案同一目的地",
            "c2": "<code>icon</code>"
          },
          {
            "c0": "<strong>项宽</strong>",
            "c1": "放进 Pill 时可被压窄",
            "c2": "<code>width</code>"
          },
          {
            "c0": "<strong>点击</strong>",
            "c1": "切换模块",
            "c2": "<code>onClick</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "图标",
            "c1": "图标系统里的 24 档图形",
            "c2": "选中色仍是 <code>icon_emphasize</code>，未选中仍是 <code>icon_tertiary</code>"
          },
          {
            "c0": "仅展示",
            "c1": "关掉点击",
            "c2": "<code>interactive</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "高 56、图标槽 24、字号 Body_S",
            "c1": "画稿"
          },
          {
            "c0": "选中 / 未选中的色和字重",
            "c1": "禁止业务色"
          },
          {
            "c0": "角标、返回、标题",
            "c1": "没有这些槽"
          },
          {
            "c0": "项的个数",
            "c1": "交给 Navigation bar group 的 Count"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Navigation bar group\n  ├─ Navigation bar × Count  ← 本规范\n  └─ Fab                     ← 仍是一项目的地或主入口，不在单项上开轴\nTitle bar                    ← 顶栏，不复用本组件"
      }
    ]
  },
  {
    "id": "navigation-bar-group",
    "group": "组件",
    "eyebrow": "组件 · Navigation bar group",
    "title": "Navigation bar group",
    "lead": "底栏组合。左侧胶囊 Pill 里放 Navigation bar 项，右侧圆形 Fab。整体高 72。Count=2 宽 337，Count=3 / 4 宽 338。Pill 与 Fab 底 comp_listcard，圆角 corner_radius_7。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "应用最外层的模块切换。",
          "<code>Count</code> 只表示项数。当前项用 <code>activeIndex</code>。",
          "Fab 与 Pill 并列，不另开 Type。不要把顶栏分段或筛选放进底栏。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Navigation bar group 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "全应用有 2–4 个始终可去的模块，并且需要一条独立的圆形入口。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Navigation bar group 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "只有一项 → 不要用底栏；",
          "页内返回和标题 → 用 <strong>Title bar</strong>；",
          "超过 4 个模块 → 把多余的收进「更多」页，不要把 Count 加到 5；",
          "临时筛选 → 用 <strong>Fliter</strong> 或 <strong>Bindsheet</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Count 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Count",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>2</strong>",
            "c1": "两个主模块 + Fab",
            "c2": "其实还有第三个隐藏模块却不展示"
          },
          {
            "c0": "<strong>3</strong>",
            "c1": "三个模块 + Fab",
            "c2": "其中一项只是按钮而不是目的地"
          },
          {
            "c0": "<strong>4</strong>",
            "c1": "四个模块必须同时可见",
            "c2": "文案已经长到必须换行时；应先缩短文案"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "同一时刻只有一项 Active。",
          "Fab 只放一个与全局相关的入口，不放「取消」这种页内动作。",
          "Count=4 时优先缩短文字，不要把 Pill 加高。",
          "底栏不重复 Title bar 里已经有的返回。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 组件集没有 State 轴。按下、焦点落在子项上。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于每一个 Navigation bar 项和 Fab。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Inactive / Active</strong>",
            "c1": "见 Navigation bar",
            "c2": "见 Navigation bar",
            "c3": "<code>onChange(index)</code>"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "项或 Fab 按下",
            "c2": "该块透明度 <strong>0.64</strong>",
            "c3": "抬起后切换或触发 <code>onFab</code>"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘焦点在某一项",
            "c2": "该项焦点环",
            "c3": "Enter 等同点击"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "没有 Disabled 项。某个模块下线时从 <code>items</code> 里拿掉，并让 Count 与项数一致。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "底栏切换会离开当前模块栈的展示，不等于系统返回。返回仍由 Title bar 或边缘滑动负责。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "项的视觉高 56、Fab 为 <strong>72 × 72</strong>，都已经超过 36。热区等于各自视觉块。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Pill 内的项",
            "c1": "约 72 × 56，Count=4 时更窄",
            "c2": "整项",
            "c3": "—",
            "c4": "变窄后宽仍须 ≥ 36"
          },
          {
            "c0": "Fab",
            "c1": "72 × 72",
            "c2": "整圆",
            "c3": "—",
            "c4": "与 Pill 之间不要重叠"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "项与项的落点不重叠。",
          "底边保留约 <strong>10</strong> 的安全距离。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "点中 Pill 的空白如果没有落在某一项上，不触发切换。",
          "当前 Active 项再次点击不重复 <code>onChange</code>。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>项数</strong>",
            "c1": "2、3、4",
            "c2": "<code>count</code>"
          },
          {
            "c0": "<strong>各项</strong>",
            "c1": "文案与图标",
            "c2": "<code>items</code>"
          },
          {
            "c0": "<strong>当前项</strong>",
            "c1": "与子项 Active 对齐",
            "c2": "<code>activeIndex</code>"
          },
          {
            "c0": "<strong>Fab 文案</strong>",
            "c1": "圆形入口的短名",
            "c2": "<code>fabLabel</code>"
          },
          {
            "c0": "<strong>回调</strong>",
            "c1": "切换与 Fab",
            "c2": "<code>onChange</code>、<code>onFab</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "项图标",
            "c1": "图标系统 24 档",
            "c2": "色仍按选中 / 未选中，不自定义"
          },
          {
            "c0": "Fab",
            "c1": "一个全局入口",
            "c2": "不放页内取消、删除"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "高 72、Pill / Fab 全圆、底 <code>comp_listcard</code>",
            "c1": "画稿"
          },
          {
            "c0": "Count 超出 2–4",
            "c1": "画稿没有"
          },
          {
            "c0": "把 Active 做成 group 的轴",
            "c1": "选中在子项"
          },
          {
            "c0": "顶栏职责",
            "c1": "不替代 Title bar"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "页面顶  Title bar\n页面底  Navigation bar group\n          ├─ Navigation bar × Count\n          └─ Fab"
      }
    ]
  },
  {
    "id": "carousel",
    "group": "组件",
    "eyebrow": "组件 · Carousel",
    "title": "Carousel",
    "lead": "轮播分页指示器，不是轮播卡片本身。高度统一 16。Mask 填 white。选中块圆角 corner_radius_1（4）；未选中点与轨道全圆 corner_radius_7。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "首页 Banner、引导页，需要告诉用户当前在第几页。",
          "翻页手势和卡片内容放在轮播容器里，不放进指示器。",
          "底部模块切换用 Navigation bar group，不用本组件冒充 Tab。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Carousel 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "同一块内容可以横滑，用户需要看见一共几页、当前在哪一页。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Carousel 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "应用级模块 → 用 <strong>Navigation bar group</strong>；",
          "两个固定分段 → 用 <strong>Title bar</strong> CapsuleTabs；",
          "筛选 → 用 <strong>Fliter</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Style 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Style",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Dots</strong>",
            "c1": "页数少，需要看出每一页",
            "c2": "页数多到点挤在一起"
          },
          {
            "c0": "<strong>Bars</strong>",
            "c1": "横幅宽度里用等分条表示少量页",
            "c2": "条会变成另一套 Tab"
          },
          {
            "c0": "<strong>Progress</strong>",
            "c1": "只关心进度，不需要点每一页",
            "c2": "用户必须跳到指定页；本组件没有跳页热区"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "指示器贴在轮播内容下方或内侧下方，高度保持 16。",
          "页数很多时用 Progress，不要排出一长串点。",
          "不要给指示器加文字页码。",
          "不要让指示器颜色超过内容的主标题。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无交互状态轴。当前页不是按下态。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。本组件不接收点击。翻页由外层轮播处理。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "横滑属于外层轮播，不属于这 16 高的指示条。不要在指示器上做边缘返回。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无热区。它只展示，不做成按钮。系统下限见 <code>general/layout/热区.md</code> 的「不设热区」。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Dots / Bars / Progress",
            "c1": "高 16",
            "c2": "无",
            "c3": "—",
            "c4": "不要为了达标把点放大成 36"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "与真正可点的按钮、底栏分开，避免用户以为点在点上会翻页。",
          "若产品以后把点做成可跳页，须先改本规范再补热区，不能只在页面上加一层透明按钮。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "<code>index</code> 越界时夹在 0 到 <code>count - 1</code>，不要画出第二套选中态。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>语法</strong>",
            "c1": "Dots、Bars、Progress",
            "c2": "<code>style</code>"
          },
          {
            "c0": "<strong>页数</strong>",
            "c1": "点或条的数量",
            "c2": "<code>count</code>"
          },
          {
            "c0": "<strong>当前页</strong>",
            "c1": "从 0 开始",
            "c2": "<code>index</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "无替换槽",
            "c1": "—",
            "c2": "不接受自定义图形替代点"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "高度 16、选中色 <code>icon_emphasize</code>、未选中 <code>icon_fourth</code>",
            "c1": "画稿"
          },
          {
            "c0": "圆角档",
            "c1": "选中块 <code>corner_radius_1</code>，点与轨道 <code>corner_radius_7</code>"
          },
          {
            "c0": "点击翻页",
            "c1": "当前组件没有热区"
          },
          {
            "c0": "页码文字",
            "c1": "无文字槽"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "轮播容器        ← 卡片与横滑，不在本规范\n  └─ Carousel   ← 只指示位置\nNavigation bar  ← 模块切换，不要互替"
      }
    ]
  },
  {
    "id": "dialog",
    "group": "组件",
    "eyebrow": "组件 · Dialog",
    "title": "Dialog",
    "lead": "居中确认浮层。宽 345。Default 高约 157，With image 高约 260。圆角 corner_radius_4（16）。底 comp_listcard。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "需要用户先选择再继续的阻断操作。",
          "取消保持中性。确认默认 Primary；断开、删除改用 Danger Button。",
          "一句无需选择的结果用 Toast。空列表用 Empty。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Dialog 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "离开、删除、断开、覆盖之前，必须让用户明确选一次。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Dialog 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "只通知结果 → 用 <strong>Toast</strong>；",
          "从底部拉起一块可滚动内容 → 用 <strong>Bindsheet</strong>；",
          "没有数据 → 用 <strong>Empty</strong>；",
          "页内主提交 → 用页面上的 <strong>Button</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Type 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Type",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "标题和一句话就够决定",
            "c2": "没有插画却硬留 79 的空槽"
          },
          {
            "c0": "<strong>With image</strong>",
            "c1": "插画能帮助理解后果",
            "c2": "把账单列表或表单塞进插画槽"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "标题一句，说明一句。",
          "按钮两个：取消在左，确认或危险在右。",
          "不放第三个按钮，不放输入框。需要输入时改页面或 Bindsheet。",
          "说明过长时优先缩短，不要把对话框拉成全屏。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Dialog 自身无 State 轴。按钮遵循 Button。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于取消和确认。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "可点",
            "c2": "取消 Secondary，确认 Primary 或 Danger",
            "c3": "<code>onCancel</code> / <code>onConfirm</code>"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下",
            "c2": "该按钮透明度 <strong>0.64</strong>",
            "c3": "抬起后关闭并回调"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "焦点在其中一个按钮",
            "c2": "Button 焦点环",
            "c3": "Enter 触发当前按钮"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "点 Mask 是否关闭由页面决定，不做成 Dialog 的变体。默认确认类对话框不要点遮罩就等于确认。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "系统返回应等价于取消，而不是确认。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "按钮高度遵循 Button Medium，视觉即热区。标题、说明、插画无热区。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "取消 / 确认",
            "c1": "Button Medium，高 36",
            "c2": "视觉即热区",
            "c3": "—",
            "c4": "两个热区净距 ≥ 8"
          },
          {
            "c0": "标题 / 说明 / 插画",
            "c1": "文本或 79 槽",
            "c2": "无",
            "c3": "—",
            "c4": "不要整块面板可点"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "对话框宽 345，在 402 画板里水平居中。",
          "两个按钮之间留出净距，避免误触确认。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "打开后焦点进到取消或确认，不要落在说明文字上。",
          "关闭后焦点回到打开它的那个控件。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>类型</strong>",
            "c1": "Default / With image",
            "c2": "<code>type</code>"
          },
          {
            "c0": "<strong>标题 / 说明</strong>",
            "c1": "两句",
            "c2": "<code>title</code>、<code>description</code>"
          },
          {
            "c0": "<strong>按钮文案</strong>",
            "c1": "取消与确认",
            "c2": "<code>cancelLabel</code>、<code>confirmLabel</code>"
          },
          {
            "c0": "<strong>回调</strong>",
            "c1": "左右两个动作",
            "c2": "<code>onCancel</code>、<code>onConfirm</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "插画",
            "c1": "79 × 79",
            "c2": "仅 With image"
          },
          {
            "c0": "确认按钮层级",
            "c1": "Primary 或 Danger",
            "c2": "仍是一颗 Button，不增加第三颗"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "宽 345、圆角 <code>corner_radius_4</code>、底 <code>comp_listcard</code>",
            "c1": "画稿"
          },
          {
            "c0": "标题 Title_S、说明 Body_S",
            "c1": "字号档"
          },
          {
            "c0": "表单、列表、第三个按钮",
            "c1": "不是页面"
          },
          {
            "c0": "遮罩",
            "c1": "用 Mask，不画进变体"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Mask\n  └─ Dialog\n       ├─ Slot/Icon     ← 仅 With image\n       └─ Button × 2    ← 取消 / 确认"
      }
    ]
  },
  {
    "id": "bindsheet",
    "group": "组件",
    "eyebrow": "组件 · Bindsheet",
    "title": "Bindsheet",
    "lead": "从底部升起的半模态面板。宽 370（放在 402 画板里水平居中）。Large 高 750，Medium 500，Small 250。背板 comp_listcard，圆角 corner_radius_6（24）。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "账户绑定、筛选详情、需要一块高度可预期的底部面板。",
          "只问一句取消或确认时用 Dialog。",
          "不要为面板里的每一个字段建 Size 以外的轴。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Bindsheet 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "当前页还在，用户临时处理一块关联内容，做完就收回去。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Bindsheet 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "两句文案加两个按钮 → 用 <strong>Dialog</strong>；",
          "进入一个完整子页面 → 用新页面 + <strong>Title bar</strong>；",
          "只要一个筛选标签 → 用 <strong>Fliter</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Size 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Size",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Large</strong>",
            "c1": "内容接近一页，但仍要看见背后是谁",
            "c2": "其实就是新页面；应跳转"
          },
          {
            "c0": "<strong>Medium</strong>",
            "c1": "一组详情或短流程",
            "c2": "只有两三行字"
          },
          {
            "c0": "<strong>Small</strong>",
            "c1": "少量选项",
            "c2": "内容会溢出 250 还硬塞"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "头栏只有标题和关闭，不放第二个主操作。",
          "主提交如果需要，放在内容区底部，用 Button，不改 Header。",
          "不要在三档之外再写一个自定义高度变体；内容滚动发生在面板内部。",
          "标题用页名，不用一整句说明。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "面板无 State 轴。关闭按钮遵循 Button 的 Icon Medium。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于关闭按钮。内容区里的控件遵循各自规范。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "可关闭",
            "c2": "Icon Button 36 × 36",
            "c3": "<code>onClose</code>"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下",
            "c2": "透明度 <strong>0.64</strong>",
            "c3": "抬起后关闭"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "焦点在关闭上",
            "c2": "焦点环",
            "c3": "Enter 等同点击"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "点 Mask 关闭与点关闭按钮相同，都不等于提交。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "系统返回等于关闭，不等于提交。画稿没有拖拽手柄轴；不要另造一个 Handle 变体。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "关闭按钮视觉 <strong>36 × 36</strong>，已经在下限上，热区等于按钮。标题文本无热区。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "关闭",
            "c1": "36 × 36",
            "c2": "视觉即热区",
            "c3": "—",
            "c4": "右距 16"
          },
          {
            "c0": "标题",
            "c1": "Title_L",
            "c2": "无",
            "c3": "—",
            "c4": "不要整条 Header 都变成关闭"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "关闭按钮与标题的热区不要重叠。",
          "面板左右留在 370 的宽度里，不贴到 402 的屏幕边缘。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "内容区按钮若贴着面板底，仍要满足各自热区，并避开屏幕底边安全区。",
          "关闭后焦点回到打开面板的控件。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>高度档</strong>",
            "c1": "Large / Medium / Small",
            "c2": "<code>size</code>"
          },
          {
            "c0": "<strong>标题</strong>",
            "c1": "面板名称",
            "c2": "<code>title</code>"
          },
          {
            "c0": "<strong>宽度</strong>",
            "c1": "默认 370",
            "c2": "<code>width</code>"
          },
          {
            "c0": "<strong>内容</strong>",
            "c1": "页面自己的内容",
            "c2": "<code>children</code>"
          },
          {
            "c0": "<strong>关闭</strong>",
            "c1": "按钮或遮罩",
            "c2": "<code>onClose</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "内容区",
            "c1": "列表、表单、按钮",
            "c2": "不改 Header 高度；主按钮用 Button"
          },
          {
            "c0": "关闭图标",
            "c1": "图标系统的关闭图形",
            "c2": "仍是 36 的 Icon Button"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "宽的默认 370、三档高度、头高 72",
            "c1": "画稿"
          },
          {
            "c0": "背板 <code>comp_listcard</code>、圆角 <code>corner_radius_6</code>",
            "c1": "面板档"
          },
          {
            "c0": "把 Dialog 的双按钮画进头栏",
            "c1": "确认用内容区或改用 Dialog"
          },
          {
            "c0": "拖拽手柄变体",
            "c1": "画稿没有"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Mask\n  └─ Bindsheet\n       ├─ Title bar Large\n       ├─ Icon Button      ← 关闭\n       └─ children         ← List / Button / 表单"
      }
    ]
  },
  {
    "id": "list",
    "group": "组件",
    "eyebrow": "组件 · List",
    "title": "List",
    "lead": "列表整行。宽 402，左右 padding 16（内容区 370）。只有标题时高 56，有副标题时高 72。圆角 corner_radius_3（12）。由 List_left 与 List_right 拼成，底部分割线可选。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "设置行、账户行、交易行。",
          "左侧结构用本集的 Type × Content。尾部用 <code>trailing</code>，不要为了箭头、金额、断开再复制一套 List 变体。",
          "整页没有行时用 Empty，不要留一行空的 List。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 List 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "多条同类信息纵向排列，每一行结构相同。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 List 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "只有左侧文字、还没拼进行 → 用 <strong>List_left</strong>；",
          "菜单浮层里的选项 → 用 <strong>Menu</strong>；",
          "底栏目的地 → 用 <strong>Navigation bar</strong>；",
          "单次确认 → 用 <strong>Dialog</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Type 与 Content 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "组合",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Title + Text</strong>",
            "c1": "一行一个名字",
            "c2": "还需要补充说明"
          },
          {
            "c0": "<strong>Title + IconText</strong>",
            "c1": "名字前要一个 28 的识别图标",
            "c2": "图标只是装饰且没有含义"
          },
          {
            "c0": "<strong>TitleSubtitle + Text</strong>",
            "c1": "名字下还有状态或账号",
            "c2": "副标题其实是另一条可点操作"
          },
          {
            "c0": "<strong>TitleSubtitle + IconText</strong>",
            "c1": "图标、名字、说明都要",
            "c2": "信息超过两行；应进详情页"
          },
          {
            "c0": "<strong>\\* + Switch（List_left）</strong>",
            "c1": "设置开合，说明在开关右侧",
            "c2": "与 IconText 同用；或开关应在行尾且左侧还要图标"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "标题单行，过长截断。不要把 56 的行撑高。",
          "副标题只在 TitleSubtitle 出现，同样单行截断。",
          "尾部只放一种 Trailing。又要金额又要箭头时，进详情页再展示第二层。",
          "行内独立动作最多一个：前置 Switch <strong>或</strong> List_right Action，不把 Primary Button 嵌进行内。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 不展开行的 State 轴。按下和焦点是工程状态。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "整行可进入下一级时，热区是整行。行尾 Action 或 Switch 单独可点时，它们吃掉自己的那一块，行的其余部分仍可进详情。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "可进入或可操作",
            "c2": "透明行底，文字保持 token",
            "c3": "点击行进入详情"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按在行上",
            "c2": "行透明度 <strong>0.64</strong>",
            "c3": "抬起后进入"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "焦点在行上",
            "c2": "焦点环",
            "c3": "Enter 等同点击"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "没有禁用行。某行不可用时不要做成 0.4 的新轴；从列表里去掉，或在副标题说明原因并去掉 Chevron。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "行点击是进入下一级。返回由详情页的 Title bar 负责。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "行高 <strong>56</strong> 或 <strong>72</strong>，已经大于 36。整行可点时，热区等于行。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "整行",
            "c1": "402 × 56 或 72",
            "c2": "行高即热区",
            "c3": "—",
            "c4": "含左右 16 的内边距区域"
          },
          {
            "c0": "行尾 Action",
            "c1": "约 48 × 34",
            "c2": "高补到 <strong>36</strong>",
            "c3": "—",
            "c4": "遵循 List_right；与行点击分开"
          },
          {
            "c0": "行内 Switch / Checkbox",
            "c1": "各自视觉",
            "c2": "按该组件",
            "c3": "—",
            "c4": "不和整行抢同一落点"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "行与行由分割线分开，热区上下相贴但不重叠。",
          "行尾若有独立动作，与标题热区之间留出可区分的落点。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "有 <code>onAction</code> 时，点在 Action 上不触发进入详情。",
          "标题文本本身不要再套一层按钮。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>信息结构</strong>",
            "c1": "Type × Content",
            "c2": "<code>type</code>、<code>content</code>"
          },
          {
            "c0": "<strong>文案</strong>",
            "c1": "标题与副标题",
            "c2": "<code>title</code>、<code>subtitle</code>"
          },
          {
            "c0": "<strong>图标</strong>",
            "c1": "仅 IconText",
            "c2": "<code>icon</code>"
          },
          {
            "c0": "<strong>尾部</strong>",
            "c1": "None / Value / Chevron / Action",
            "c2": "<code>trailing</code>、<code>value</code>、<code>action</code>、<code>actionTone</code>"
          },
          {
            "c0": "<strong>分割线</strong>",
            "c1": "显隐",
            "c2": "<code>divider</code>"
          },
          {
            "c0": "<strong>行尾动作</strong>",
            "c1": "仅 Action",
            "c2": "<code>onAction</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "图标",
            "c1": "28 的图形",
            "c2": "只在 IconText"
          },
          {
            "c0": "尾部",
            "c1": "List_right 的四种",
            "c2": "不同时堆两个尾部"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "宽 402、高 56 / 72、左右 16",
            "c1": "画稿"
          },
          {
            "c0": "圆角 <code>corner_radius_3</code>、分割线 <code>divider</code>",
            "c1": "列表档"
          },
          {
            "c0": "把 Button 的 Primary 写进行变体",
            "c1": "行内小动作用 Action"
          },
          {
            "c0": "三行标题",
            "c1": "画稿只有一行或标题加副标题"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "List\n  ├─ List_left\n  ├─ List_right\n  └─ Divider          ← 可选\n行内 Switch / Checkbox 仍是操作类\n无行时用 Empty"
      }
    ]
  },
  {
    "id": "list-left",
    "group": "组件",
    "eyebrow": "组件 · List_left",
    "title": "List_left",
    "lead": "列表行的左侧信息。宽度 Hug。可被 List 引用，也可以嵌进自定义行。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "只描述一行的主信息。",
          "尾部用 List_right。整行用 List。",
          "不要把 Chevron 画进左侧来省掉 List_right。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 List_left 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "在拼一行，或自定义容器里只需要左侧这截信息。",
          "设置项「说明在右、开关在左」→ <code>Content=Switch</code>。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 List_left 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "已经是标准 402 宽的行且只要 Text/IconText → 用 <strong>List</strong>；",
          "只需要行尾 → 用 <strong>List_right</strong>；",
          "菜单项 → 用 <strong>Menu</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按组合选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "组合",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Title + Text</strong>",
            "c1": "一个短名称",
            "c2": "还要说明状态"
          },
          {
            "c0": "<strong>Title + IconText</strong>",
            "c1": "名称需要识别图标",
            "c2": "没有 28 的槽却硬塞 Logo"
          },
          {
            "c0": "<strong>Title + Switch</strong>",
            "c1": "单行设置开合（如通知）",
            "c2": "开关应在行尾且左侧还要图标"
          },
          {
            "c0": "<strong>TitleSubtitle + Text</strong>",
            "c1": "名称下有一行辅助",
            "c2": "辅助信息其实是金额；金额放右侧"
          },
          {
            "c0": "<strong>TitleSubtitle + IconText</strong>",
            "c1": "图标、名称、说明都在左侧",
            "c2": "说明超过一行"
          },
          {
            "c0": "<strong>TitleSubtitle + Switch</strong>",
            "c1": "开关 + 名称 + 一行说明",
            "c2": "说明超过一行；或与 IconText 同用"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "标题和副标题都只一行，过长截断。",
          "前置槽只有一种：图标 <strong>或</strong> 开关，不要两个。",
          "不要在副标题里放可点的「断开」。",
          "与 List_right 并排时，左侧可被压缩，右侧保持内容宽度；<code>Content=Switch</code> 时右侧多用 <code>Trailing=None</code>。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "文本与图标槽：无。选中和按下不属于左侧文本槽。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "说明",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Switch（仅 <code>Content=Switch</code>）",
            "c1": "Off / On / Disabled",
            "c2": "状态在操作类 Switch；List_left 不另开 State 轴"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "若整行可点，状态写在 List 上，不要给标题单独加 Pressed。<code>Content=Switch</code> 时优先点开关，避免整行与开关抢点击。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无独立热区。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "标题 / 副标题 / 图标槽",
            "c1": "见上表",
            "c2": "无",
            "c3": "—",
            "c4": "图标槽不是按钮"
          },
          {
            "c0": "Switch",
            "c1": "48 × 28",
            "c2": "高 ≥ 36",
            "c3": "—",
            "c4": "规则见 <code>操作类/switch.md</code>"
          },
          {
            "c0": "所在的 List 行",
            "c1": "56 或 72",
            "c2": "行高即热区",
            "c3": "—",
            "c4": "热区算在行上；有 Switch 时勿吞掉开关点击"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "图标或开关与文字约 12，这是光学间距，不是热区间距。",
          "不要在左侧再叠一个 36 的透明按钮盖住文字或开关。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "不给 List_left 根节点加点击，除非它不在 List 里且产品明确把整段当成一行；那种情况优先改用 List。",
          "<code>Content=Switch</code> 时把 <code>onChange</code> 绑在 Switch 上，不要绑在整行。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>结构</strong>",
            "c1": "Type × Content",
            "c2": "<code>type</code>、<code>content</code>"
          },
          {
            "c0": "<strong>文案</strong>",
            "c1": "标题、副标题",
            "c2": "<code>title</code>、<code>subtitle</code>"
          },
          {
            "c0": "<strong>图标</strong>",
            "c1": "28 槽的内容",
            "c2": "<code>icon</code>（仅 IconText）"
          },
          {
            "c0": "<strong>开关</strong>",
            "c1": "Off / On / Disabled",
            "c2": "嵌 Switch；<code>switchStatus</code> 等"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Slot/Icon",
            "c1": "图形或小图",
            "c2": "仅 IconText；保持 28，圆角 4"
          },
          {
            "c0": "Switch",
            "c1": "操作类 Switch 实例",
            "c2": "仅 Content=Switch；保持 48×28，不改色"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "字号、字重、<code>font_primary</code> / <code>font_secondary</code>",
            "c1": "画稿"
          },
          {
            "c0": "图标槽 28 / Switch 48×28",
            "c1": "与 List 行高匹配"
          },
          {
            "c0": "尾部箭头和按钮",
            "c1": "属于 List_right"
          },
          {
            "c0": "文本区点击回调",
            "c1": "文本槽无热区"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "List\n  ├─ List_left     ← 本规范\n  └─ List_right"
      }
    ]
  },
  {
    "id": "list-right",
    "group": "组件",
    "eyebrow": "组件 · List_right",
    "title": "List_right",
    "lead": "列表行的右侧槽。可被 List 引用。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "和 List、List_left 一起用。",
          "进入下一级用 Chevron。只展示金额用 Value。行内一个小动作用 Action。",
          "需要标准主按钮时，把 Button 放在页面底部，不要把 Action 拉成 343 × 44。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 List_right 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "一行的右侧需要「没有 / 只读值 / 进入 / 一个小动作」里的一种。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 List_right 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "左侧标题 → 用 <strong>List_left</strong>；",
          "通栏提交 → 用 <strong>Button</strong>；",
          "开合设置 → 用 <strong>Switch</strong>，放在行尾但不改写成 Action 文案。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Trailing 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Trailing",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>None</strong>",
            "c1": "行不可进入，也没有尾部信息",
            "c2": "用户会以为能点进去"
          },
          {
            "c0": "<strong>Value</strong>",
            "c1": "金额、数量、状态词，只读",
            "c2": "这个数字是全页主金额；改用 Amount"
          },
          {
            "c0": "<strong>Chevron</strong>",
            "c1": "进入详情",
            "c2": "右侧已经是 Action"
          },
          {
            "c0": "<strong>Action</strong>",
            "c1": "行内一个短动作，如断开",
            "c2": "动作不可逆且需要说明；改用 Dialog，确认按钮用 Button"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "只保留一种尾部。",
          "Action 文案 2–4 个字。",
          "Value 过长就截断，不换行，不把行撑过 56 / 72。",
          "危险动作用 <code>alert</code>。普通强调才用 emphasize。不要用 Primary 实底按钮塞进行尾。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "只有 Action 有按下态。Chevron 的按下跟随整行。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Action Default</strong>",
            "c1": "小动作可点",
            "c2": "胶囊白底，字 <code>alert</code> 或强调色",
            "c3": "<code>onAction</code>"
          },
          {
            "c0": "<strong>Action Pressed</strong>",
            "c1": "按下",
            "c2": "透明度 <strong>0.64</strong>",
            "c3": "抬起后触发，不触发整行进入"
          },
          {
            "c0": "<strong>Action Focus</strong>",
            "c1": "焦点在胶囊上",
            "c2": "焦点环",
            "c3": "Enter 等同点击"
          },
          {
            "c0": "<strong>Chevron</strong>",
            "c1": "不可单独作为按钮",
            "c2": "无独立按下色",
            "c3": "点击算在整行上"
          },
          {
            "c0": "<strong>Value / None</strong>",
            "c1": "只读或空",
            "c2": "无",
            "c3": "无回调"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "没有 Disabled 轴。不能断开时去掉 Action，用副标题说明。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。进入下一级的返回在详情页 Title bar。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Chevron 和 Value 无独立热区。Action 视觉高 <strong>34</strong>，热区高补到 ≥ <strong>36</strong>，宽保持文案宽度（样例 48，已 ≥ 36）。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Action",
            "c1": "约 48 × 34",
            "c2": "高 <strong>36</strong>，宽 = 文案胶囊",
            "c3": "—",
            "c4": "不把胶囊画成 36 高"
          },
          {
            "c0": "Chevron",
            "c1": "24 × 24",
            "c2": "无独立热区",
            "c3": "—",
            "c4": "整行可点"
          },
          {
            "c0": "Value",
            "c1": "约 31 × 16",
            "c2": "无",
            "c3": "—",
            "c4": "只读"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "Action 与左侧文字之间留出净距，避免点标题也触发断开。",
          "相邻两行的 Action 因行高 56 或 72 而自然分开。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "热区用 min-height，视觉胶囊保持约 34。",
          "Action 的点击要阻止行的点击。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>尾部种类</strong>",
            "c1": "四种之一",
            "c2": "<code>trailing</code>"
          },
          {
            "c0": "<strong>只读文案</strong>",
            "c1": "Value",
            "c2": "<code>value</code>"
          },
          {
            "c0": "<strong>动作文案</strong>",
            "c1": "Action",
            "c2": "<code>action</code>"
          },
          {
            "c0": "<strong>语气</strong>",
            "c1": "alert 或 emphasize",
            "c2": "<code>actionTone</code>"
          },
          {
            "c0": "<strong>动作回调</strong>",
            "c1": "仅 Action",
            "c2": "<code>onAction</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Action 颜色",
            "c1": "<code>alert</code> / 强调",
            "c2": "不提供 Primary 实底、不提供 Ghost 描边"
          },
          {
            "c0": "Chevron 图标",
            "c1": "进入箭头",
            "c2": "不换成关闭或分享"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Value 的 Body_M 与 <code>font_secondary</code>",
            "c1": "画稿"
          },
          {
            "c0": "Action 的 Body_S SemiBold、全圆白底",
            "c1": "画稿"
          },
          {
            "c0": "两种尾部叠加",
            "c1": "密度"
          },
          {
            "c0": "把 Amount 或 Button 的轴合并进来",
            "c1": "职责不同"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "List\n  ├─ List_left\n  └─ List_right     ← 本规范\n不可逆确认 → Dialog + Button\n主金额     → Amount"
      }
    ]
  },
  {
    "id": "menu",
    "group": "组件",
    "eyebrow": "组件 · Menu",
    "title": "Menu",
    "lead": "菜单行。宽 200，高 44。可选前导图标、右侧箭头、底部分割线。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "下拉选项、Searchbar Autocomplete 的一行联想。",
          "一组选项用 Menu group。不要用 List 的 402 宽去冒充菜单。",
          "不要把 Button 的 Primary / Danger 写进 Menu 的轴。选中就是 Active。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Menu 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "从一个短列表里选一项，或展示一条搜索联想。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Menu 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "账户、账单那种整页列表 → 用 <strong>List</strong>；",
          "筛选芯片 → 用 <strong>Fliter</strong>；",
          "需要标题和说明的确认 → 用 <strong>Dialog</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Status 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Status",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "可选项",
            "c2": "当前已经选中"
          },
          {
            "c0": "<strong>Active</strong>",
            "c1": "当前选中的那一项",
            "c2": "用它表示鼠标按下；按下是 Pressed"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "<code>Icon=True</code> 只在选项需要类别符号时使用。纯文本用 <code>False</code>。"
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "文案单行。过长截断，不增高。",
          "一组里只有一项 Active。",
          "箭头只表示该项还会展开下级；普通选项关掉 <code>arrow</code>。",
          "末行通常关掉分割线，避免和 Menu_bg 的底边叠一层。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 的 Status 是选中，不是按下。没有 Disabled 轴。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于整行。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "未选中、可点",
            "c2": "无底，字 <code>font_primary</code>",
            "c3": "<code>onClick</code>"
          },
          {
            "c0": "<strong>Active</strong>",
            "c1": "已选中",
            "c2": "底 <code>comp_bg_emphasize</code>，字 <code>font_on_primary</code>",
            "c3": "可再次点击以确认"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下未抬起",
            "c2": "透明度 <strong>0.64</strong>",
            "c3": "抬起后触发"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘焦点",
            "c2": "焦点环",
            "c3": "Enter 等同点击"
          }
        ]
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "菜单的关闭由外层 Menu group（收起下方列表）或遮罩负责，不在每一行上放关闭图标。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "视觉 <strong>200 × 44</strong>，高已经大于 36。热区等于整行。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Menu 行",
            "c1": "200 × 44",
            "c2": "整行",
            "c3": "—",
            "c4": "含 padding，不只点文字"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "行与行上下相接，落点落在各自 44 高里，不重叠。",
          "菜单与触发器之间留出缝，避免点选项时误触触发器。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "箭头不可单独点击。",
          "分割线不吃点击。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>选中</strong>",
            "c1": "Default / Active",
            "c2": "<code>status</code>"
          },
          {
            "c0": "<strong>图标</strong>",
            "c1": "显隐",
            "c2": "<code>icon</code>"
          },
          {
            "c0": "<strong>文案</strong>",
            "c1": "选项名",
            "c2": "<code>label</code>"
          },
          {
            "c0": "<strong>箭头 / 分割线</strong>",
            "c1": "显隐",
            "c2": "<code>arrow</code>、<code>divider</code>"
          },
          {
            "c0": "<strong>点击</strong>",
            "c1": "选择该项",
            "c2": "<code>onClick</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "前导图标",
            "c1": "16–24 的符号",
            "c2": "仅 Icon=True；Active 时改 <code>icon_on_primary</code>"
          },
          {
            "c0": "箭头",
            "c1": "展开符号",
            "c2": "不换成勾选；勾选用 Active 底色表达"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "高 44、默认宽 200、左右 padding 16",
            "c1": "画稿"
          },
          {
            "c0": "Active 的底、字、圆角 <code>corner_radius_2</code>",
            "c1": "选中样式"
          },
          {
            "c0": "副标题、金额、主按钮",
            "c1": "那是 List / Button"
          },
          {
            "c0": "Disabled 变体",
            "c1": "画稿没有；不可选项不要放进行里"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Menu group\n  ├─ Menu          ← 本规范\n  └─ Menu_bg\nSearchbar Autocomplete  ← 复用 Menu 行"
      }
    ]
  },
  {
    "id": "menu-group",
    "group": "组件",
    "eyebrow": "组件 · Menu group",
    "title": "Menu group",
    "lead": "菜单组。宽 200。上面是触发物，下面是若干 Menu 行，背后可垫 Menu_bg。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "下拉选择，或用一颗筛选芯片打开短菜单。",
          "<code>Count</code> 只编码行数。不要为「哪一项选中」或「是否展开」再给 group 加轴。",
          "触发物拼写保持 Fliter。工程侧暴露 <code>count</code>、<code>trigger</code>、<code>open</code> / <code>defaultOpen</code>、<code>labels</code>、<code>activeIndex</code>。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Menu group 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "选项只有 2–4 个，并且从当前控件旁边弹出。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Menu group 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "选项更多或是账户列表 → 用 <strong>List</strong> 页面；",
          "只要芯片、没有菜单 → 用 <strong>Fliter</strong>；",
          "搜索联想长在搜索条下 → 用 <strong>Searchbar</strong> 的 Autocomplete，它内部再引用 Menu。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Trigger 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Trigger",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Active</strong>",
            "c1": "触发器本身就是当前选中的菜单项",
            "c2": "触发器是一颗筛选芯片"
          },
          {
            "c0": "<strong>Fliter</strong>",
            "c1": "用筛选标签打开/收起菜单",
            "c2": "标签只切换、不弹出列表"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "含触发行在内最多 4 行；展开后下方最多 3 行 Menu。",
          "菜单里只有一项呈现选中；顶部触发物展示当前选中文案。",
          "不要在菜单底部再放「确定」Button。选中即生效，并收起下方列表。",
          "行文案保持短。组的宽度锁在 200，不随长文案把面板拉宽。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "组本身无 State 轴。展开/收起是工程态（<code>open</code>）。子行和芯片遵循 Menu、Fliter。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>收起</strong>",
            "c1": "仅顶部触发物",
            "c2": "无下方 Menu；Active 箭头可回正",
            "c3": "点顶部 → 展开"
          },
          {
            "c0": "<strong>展开</strong>",
            "c1": "顶部 + 下方 Menu",
            "c2": "露出 Count−1 行；Active 箭头可旋转",
            "c3": "再点顶部 → 收起"
          },
          {
            "c0": "<strong>Menu Default / Active</strong>",
            "c1": "见 Menu",
            "c2": "见 Menu",
            "c3": "点下方行：选中该项并收起"
          },
          {
            "c0": "<strong>Menu Pressed</strong>",
            "c1": "按在某一行",
            "c2": "该行透明度 <strong>0.64</strong>",
            "c3": "抬起后选择"
          },
          {
            "c0": "<strong>Fliter</strong>",
            "c1": "见 Fliter",
            "c2": "见 Fliter",
            "c3": "点芯片：展开或收起下方 Menu"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "没有整组 Disabled。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "点顶部 Active Menu 或 Fliter：联动展开/收起下方 Menu。点下方 Menu：选中该项并收起。点菜单外或系统返回：收起，不用于改选中项。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Menu 行高 <strong>44</strong>，热区等于行。Fliter 视觉高 28，热区高补到 <strong>36</strong>。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "菜单行",
            "c1": "200 × 44",
            "c2": "整行",
            "c3": "—",
            "c4": "遵循 Menu"
          },
          {
            "c0": "顶部 Fliter",
            "c1": "约 65 × 28",
            "c2": "高 <strong>36</strong>",
            "c3": "—",
            "c4": "遵循 Fliter；不要盖住第一行 Menu"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "Fliter 与第一行 Menu 的热区不要重叠。",
          "菜单面板与页面其他按钮分开。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "背板 Menu_bg 不接收点击。",
          "行数必须和 <code>count</code> 一致，避免有热区的空行。",
          "顶部触发物负责展开/收起；不要给整组根节点再叠一层点击。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>行数</strong>",
            "c1": "2、3、4，含触发行",
            "c2": "<code>count</code>"
          },
          {
            "c0": "<strong>触发类型</strong>",
            "c1": "Active 或 Fliter",
            "c2": "<code>trigger</code>"
          },
          {
            "c0": "<strong>展开</strong>",
            "c1": "下方 Menu 显隐",
            "c2": "<code>open</code> / <code>defaultOpen</code> / <code>onOpenChange</code>"
          },
          {
            "c0": "<strong>选中与文案</strong>",
            "c1": "当前项与选项列表",
            "c2": "<code>activeIndex</code>、<code>labels</code>、<code>onSelect</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "子行文案与图标",
            "c1": "由 <code>labels</code> 注入；画稿样例可在 Menu 实例上改",
            "c2": "行数仍受 Count 约束"
          },
          {
            "c0": "背板",
            "c1": "Menu_bg",
            "c2": "只做底，不交互"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "宽 200、行高 44、行数上限 4",
            "c1": "画稿"
          },
          {
            "c0": "子项的选中色",
            "c1": "遵循 Menu"
          },
          {
            "c0": "底部确认按钮",
            "c1": "菜单选中即完成"
          },
          {
            "c0": "把 List 的 402 宽套进来",
            "c1": "这是浮层菜单"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "触发控件\n  └─ Menu group\n       ├─ Fliter 或 Active Menu   ← 点击展开/收起\n       ├─ Menu × (Count − 1)     ← 展开后可见；点击选中并收起\n       └─ Menu_bg"
      }
    ]
  },
  {
    "id": "menu-bg",
    "group": "组件",
    "eyebrow": "组件 · Menu_bg",
    "title": "Menu_bg",
    "lead": "菜单浮层的背板。默认 200 × 200，实际随 Menu group 的行数缩小。圆角 corner_radius_2（8）。底 bg_primary。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "给 Menu group 垫底，把菜单从页面内容上分离出来。",
          "不要拿它当列表卡片、对话框或页面底。",
          "卡片色的大面板用 Bindsheet 或 Dialog 的 <code>comp_listcard</code>。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Menu_bg 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "已经有 Menu group，需要一块圆角底把它托起来。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Menu_bg 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "页面分区卡片 → 用列表或普通容器，不要复用菜单背板的 200 宽；",
          "半模态 → 用 <strong>Bindsheet</strong>；",
          "确认框 → 用 <strong>Dialog</strong>；",
          "整页压暗 → 用 <strong>Mask</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "选型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "只有一种形态。菜单多高，背板就跟多高，不另做尺寸轴。"
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "背板上不放标题。",
          "不放按钮。",
          "阴影若页面需要，加在组的外层，不写进这个组件的变体。",
          "不要把背板做得比菜单行更宽。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无热区。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Menu_bg",
            "c1": "跟随菜单",
            "c2": "无",
            "c3": "—",
            "c4": "空白处不作为按钮"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "与触发器留缝，避免背板边缘盖住触发器的热区。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "不添加 onClick。",
          "点在背板空白上的行为由 Menu group 决定（通常关闭），不要在背板组件里写业务。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>尺寸跟随</strong>",
            "c1": "由父级缩放到菜单内容",
            "c2": "无独立文案属性"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "画稿组件没有业务属性。实现侧也不要新增标题或按钮参数。"
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "无",
            "c1": "—",
            "c2": "不接受子内容"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "底 <code>bg_primary</code>、圆角 <code>corner_radius_2</code>",
            "c1": "画稿"
          },
          {
            "c0": "默认宽 200",
            "c1": "与 Menu 行一致"
          },
          {
            "c0": "交互",
            "c1": "无热区"
          },
          {
            "c0": "当作通用卡片",
            "c1": "职责只为菜单垫底"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Menu group\n  ├─ Menu_bg    ← 本规范，最底\n  └─ Menu 行    ← 接住点击"
      }
    ]
  },
  {
    "id": "mask",
    "group": "组件",
    "eyebrow": "组件 · Mask",
    "title": "Mask",
    "lead": "页面级遮罩。画稿约 424 × 874，用在 402 画板时拉到 402 × 874。填色绑语义 mask。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "Dialog、Bindsheet 弹出时挡住背后的页面。",
          "不要把 Mask 做成带 Type 的组件集，也不要拿它当空状态背景。",
          "点遮罩关闭浮层，但不等于确认。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Mask 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "已经打开 Dialog 或 Bindsheet，需要把背后的列表和底栏挡住。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Mask 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "没有内容的说明 → 用 <strong>Empty</strong>；",
          "一句结果 → 用 <strong>Toast</strong>；",
          "菜单自己的白底 → 用 <strong>Menu_bg</strong>；",
          "局部分割 → 用 <strong>Divider</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "选型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "只有一种遮罩。不区分「轻蒙层 / 重蒙层」。"
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "一层就够。不要两块 Mask 叠加。",
          "遮罩上不写字。",
          "浮层内容必须自己带离开的方式（Dialog 的取消，Bindsheet 的关闭）。",
          "底部导航在遮罩打开时不可点。遮罩要盖住它，而不是停在底栏上面留一条还能点的缝。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无外观状态。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "整层可以接收一次点击，用来关闭浮层。没有 Pressed 变色，没有 Disabled。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "浮层开着",
            "c2": "保持 <code>mask</code>",
            "c3": "点击关闭浮层"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按在遮罩上",
            "c2": "不改色",
            "c3": "抬起后关闭，不触发确认"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "确认类 Dialog 若产品要求必须点按钮，页面可以不把点击绑到 Mask 上。这是页面策略，不新增 Mask 变体。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "系统返回关闭浮层，效果与点遮罩关闭相同，仍然不是确认。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "整层都是关闭区域。不按控件的 <strong>36 × 36</strong> 下限去切块。这条写在 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Mask",
            "c1": "视口",
            "c2": "整层",
            "c3": "—",
            "c4": "不在遮罩上放 36 的假按钮"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "浮层内容的热区必须落在遮罩之上，点按钮不能变成点遮罩。",
          "遮罩边缘与屏幕边缘对齐，不留一条还能点到底栏的边。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "点击关闭只关最上层浮层。",
          "不要给 Mask 加文字点击区。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>宽高</strong>",
            "c1": "跟随页面画板",
            "c2": "<code>width</code>、<code>height</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "无子内容",
            "c1": "—",
            "c2": "浮层是兄弟节点，不是 Mask 的插槽"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "色 <code>mask</code>",
            "c1": "唯一蒙层色"
          },
          {
            "c0": "变体轴",
            "c1": "画稿是单组件"
          },
          {
            "c0": "文案和按钮",
            "c1": "交给 Dialog / Bindsheet"
          },
          {
            "c0": "点遮罩等于确认",
            "c1": "关闭不等于提交"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "页面内容\nMask                 ← 本规范\n  之上 Dialog 或 Bindsheet"
      }
    ]
  },
  {
    "id": "divider",
    "group": "组件",
    "eyebrow": "组件 · Divider",
    "title": "Divider",
    "lead": "通用分割线。默认宽 285、高 0.5；实例中按父级拉宽。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "行间、顶栏底边、菜单项底边分隔。",
          "需要缩进时在父级改 x / width，不另开 Divider 变体。"
        ]
      }
    ]
  },
  {
    "id": "button",
    "group": "组件",
    "eyebrow": "组件 · Button",
    "title": "Button",
    "lead": "操作类主按钮。圆角 corner_radius_2（8）。变体由层级 Type、尺寸 Size 与可用性 State 正交组成。圆角系统里「按钮」档是 corner_radius_5（20）；本集画稿为 8，以画稿为准。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "Primary：页面主行动（提交、确认、下一步）。一块区域只放一个 Primary。",
          "Secondary：与主行动并列的次要实底操作（取消）。",
          "Ghost：弱强调、了解更多。",
          "Danger：不可逆或高风险提交。",
          "Icon：工具区关闭 / 收藏等纯图标行动（如 Bindsheet 关闭钮）。",
          "Large 偏通栏主操作；Medium 偏并排或工具区。",
          "顶栏文字操作用 Title bar，不用本组件去模拟顶栏。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Button 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "用户要点一下就提交、确认、取消或触发一个动作；",
          "需要明确的主次或风险层级。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Button 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "开 / 关一个设置 → 用 <strong>Switch</strong>；",
          "多选或协议勾选 → 用 <strong>Checkbox</strong> / <strong>Checkbox_text</strong>；",
          "一行里的筛选标签 → 用 <strong>Fliter</strong>；",
          "顶栏返回或页名 → 用 <strong>Title bar</strong>；",
          "列表行本身可点 → 用 <strong>List</strong>，行尾小操作用 <strong>List_right</strong> 的 Action。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Type 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Type",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Primary</strong>",
            "c1": "当前页唯一主行动",
            "c2": "取消、了解更多、第二个并列主按钮"
          },
          {
            "c0": "<strong>Secondary</strong>",
            "c1": "与 Primary 并列的中性操作",
            "c2": "需要描边弱化，或操作不可逆"
          },
          {
            "c0": "<strong>Ghost</strong>",
            "c1": "低强调、可有可无的了解更多",
            "c2": "页面主提交"
          },
          {
            "c0": "<strong>Danger</strong>",
            "c1": "断开、删除、不可逆确认",
            "c2": "普通确认；不要用 Primary 再涂红"
          },
          {
            "c0": "<strong>Icon</strong>",
            "c1": "无文案的关闭、收藏",
            "c2": "动作必须靠文案才能理解时"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "同一视区默认 <strong>1 个 Primary</strong>。并列时 Secondary 或 Ghost 在左，Primary 或 Danger 在右。",
          "Loading 期间不要再叠一个「处理中」Toast 当主反馈；结束后再切回 Default，或用 Toast 报结果。",
          "文案保持短动词。过长不要改高度，改文案或改用 Ghost 通栏。",
          "Icon 必须有可读名称（<code>aria-label</code>）；不能靠颜色单独表达危险。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 已展开 <code>State=Default / Disabled / Loading</code>。Pressed 与 Focus 不另造轴。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于整个按钮。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "可点",
            "c2": "上表实色",
            "c3": "响应点击"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下未抬起",
            "c2": "透明度 <strong>0.64</strong>，不改色相",
            "c3": "抬起后触发 <code>onClick</code>"
          },
          {
            "c0": "<strong>Disabled</strong>",
            "c1": "<code>State=Disabled</code>",
            "c2": "整控件透明度 <strong>0.4</strong>",
            "c3": "不触发回调；不进入 Pressed"
          },
          {
            "c0": "<strong>Loading</strong>",
            "c1": "<code>State=Loading</code>",
            "c2": "实色 + 转圈；不叠 0.4",
            "c3": "不触发回调"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘 / 读屏焦点",
            "c2": "可见焦点环（对比 ≥ 3:1）",
            "c3": "Enter / Space 等同点击"
          }
        ]
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。本组件不承担返回或系统边缘滑动。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "视觉高度已经 ≥ <strong>36</strong>。热区等于视觉外框，不再外扩。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Large 文案按钮",
            "c1": "343 × 44",
            "c2": "视觉即热区",
            "c3": "—",
            "c4": "通栏主操作"
          },
          {
            "c0": "Medium 文案按钮",
            "c1": "160 × 36",
            "c2": "视觉即热区",
            "c3": "—",
            "c4": "贴着下限，不要再压矮"
          },
          {
            "c0": "Icon Large",
            "c1": "44 × 44",
            "c2": "视觉即热区",
            "c3": "—",
            "c4": "图标约 20，居中"
          },
          {
            "c0": "Icon Medium",
            "c1": "36 × 36",
            "c2": "视觉即热区",
            "c3": "—",
            "c4": "图标约 17，居中"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "并排两个按钮之间净距 ≥ <strong>8</strong>。",
          "通栏按钮左右贴内容边距 <strong>16</strong>，不要贴到物理屏幕边缘。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "热区就是按钮自身。不要在按钮外再画一层示意矩形代替点击。",
          "Disabled / Loading 仍占原来的热区，不把这块让给旁边的控件。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Type / Size</strong>",
            "c1": "五档层级 × 两档尺寸",
            "c2": "<code>type</code>、<code>size</code>"
          },
          {
            "c0": "<strong>文案</strong>",
            "c1": "短动词；Icon 型不显示",
            "c2": "<code>label</code>"
          },
          {
            "c0": "<strong>图标</strong>",
            "c1": "仅 Icon 型替换图形",
            "c2": "<code>icon</code>、<code>aria-label</code>"
          },
          {
            "c0": "<strong>禁用 / 加载</strong>",
            "c1": "互斥；Loading 优先",
            "c2": "<code>disabled</code>、<code>loading</code>"
          },
          {
            "c0": "<strong>点击</strong>",
            "c1": "仅 Default 触发",
            "c2": "<code>onClick</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Label",
            "c1": "业务动词",
            "c2": "保持单行；不要塞说明段落"
          },
          {
            "c0": "Icon",
            "c1": "24 档图标",
            "c2": "只在 <code>Type=Icon</code>；色跟 <code>icon_on_primary</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "高度 44 / 36、圆角 <code>corner_radius_2</code>",
            "c1": "画稿与热区下限；禁止压成 32"
          },
          {
            "c0": "各 Type 的底色、描边、字色",
            "c1": "只绑语义 token"
          },
          {
            "c0": "把 Switch / Checkbox 语义塞进 Type",
            "c1": "开关与勾选有自己的组件"
          },
          {
            "c0": "Loading 再叠 0.4",
            "c1": "加载必须仍能看出原来的层级"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "页面\n  ├─ Title bar          ← 顶栏，不放 Button 主提交\n  ├─ Dialog / Bindsheet ← 取消 + 确认引用本组件\n  ├─ Empty              ← Action=True 时嵌 Medium Primary\n  └─ List_right Action  ← 行内小操作，不是本组件的 Type 轴"
      }
    ]
  },
  {
    "id": "fliter",
    "group": "组件",
    "eyebrow": "组件 · Fliter",
    "title": "Fliter",
    "lead": "筛选标签。高 28；宽随文案 Hug（样例：有图标 60，无图标 40）。圆角 corner_radius_2（8）。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "同一组里标出当前生效的筛选项；Searchbar 的 Recommend 行复用本组件。",
          "Menu group 的 <code>Trigger=Fliter</code> 用本组件当触发器，不要在 Menu 上再画一颗芯片。",
          "不要改名 Filter；关闭值保持 <code>Falus</code>。",
          "需要提交动作时用 Button，不要把 Fliter 涂成主按钮。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Fliter 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "在内容上方切换一个筛选条件；",
          "搜索推荐词需要可点的短标签。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Fliter 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "开 / 关设置 → 用 <strong>Switch</strong>；",
          "协议勾选 → 用 <strong>Checkbox_text</strong>；",
          "页面主提交 → 用 <strong>Button</strong>；",
          "顶栏二分段 → 用 <strong>Title bar</strong> 的 CapsuleTabs。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Status 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Status",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Selected</strong>",
            "c1": "该条件当前生效",
            "c2": "只是展示、不能点的说明"
          },
          {
            "c0": "<strong>Normal</strong>",
            "c1": "可选但未生效",
            "c2": "已经选中时"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "<code>Icon=True</code> 只在标签需要下拉或分类符号时使用。纯文案筛选用 <code>Falus</code>。"
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "一行里同时 Selected 的数量按业务互斥规则控制，视觉上不要整行都是强调底。",
          "文案保持短词。变长只拉宽，不增高。",
          "放不下时收到 <strong>Bindsheet</strong> 或 <strong>Menu group</strong>，不要把芯片高改成 36 来换行。",
          "图标只辅助识别，不能单独替代文案，除非旁边已有组别名称。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 用 <code>Status</code> 表达选中，<strong>没有</strong> <code>State</code> 轴，也不要补 Disabled 变体。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于整颗芯片。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Normal</strong>",
            "c1": "未选中、可点",
            "c2": "底 <code>comp_listcard</code>，字 <code>font_primary</code>",
            "c3": "点击后可变为 Selected"
          },
          {
            "c0": "<strong>Selected</strong>",
            "c1": "当前生效",
            "c2": "底 <code>comp_bg_emphasize</code>，字 <code>white</code> SemiBold",
            "c3": "再次点击按业务决定是否取消"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下未抬起",
            "c2": "透明度 <strong>0.64</strong>，不改色相",
            "c3": "抬起后触发 <code>onClick</code>"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘 / 读屏焦点",
            "c2": "可见焦点环（对比 ≥ 3:1）",
            "c3": "Enter / Space 等同点击"
          }
        ]
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "视觉高 <strong>28</strong> &lt; 36。热区高补到 ≥ <strong>36</strong>，图形保持 28。宽已经 ≥ 36 的不补宽；样例无图标宽 40，已过下限。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Fliter",
            "c1": "Hug × 28",
            "c2": "高 <strong>36</strong>，宽 = 视觉（不足 36 则补到 36）",
            "c3": "—",
            "c4": "用 min-height，不放大字号"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "相邻芯片净距 ≥ <strong>8</strong>。",
          "与搜索条、列表的左右内容边保持 <strong>16</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "热区做在芯片自身。示意框不能代替响应范围。",
          "一行放不下两个互不重叠的热区时，把多余筛选项收进「更多」或面板。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>选中态</strong>",
            "c1": "Selected / Normal",
            "c2": "<code>status</code>"
          },
          {
            "c0": "<strong>图标槽</strong>",
            "c1": "True / <code>Falus</code>",
            "c2": "<code>icon</code>"
          },
          {
            "c0": "<strong>文案</strong>",
            "c1": "短筛选词",
            "c2": "<code>label</code>"
          },
          {
            "c0": "<strong>点击</strong>",
            "c1": "切换或打开菜单",
            "c2": "<code>onClick</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "图标",
            "c1": "下拉或类别符号",
            "c2": "仅 <code>Icon=True</code>；保持 16 槽，不要换成插画"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "高度 28、圆角 <code>corner_radius_2</code>",
            "c1": "芯片档；热区外扩，不把视觉拉到 36"
          },
          {
            "c0": "选中 / 未选中的底、字、描边",
            "c1": "Selected 用强调底 + <code>white</code>；Normal 用卡片底 + <code>primary20</code>"
          },
          {
            "c0": "拼写",
            "c1": "组件名 Fliter，关闭值 <code>Falus</code>"
          },
          {
            "c0": "主按钮职责",
            "c1": "提交动作交给 Button"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Searchbar Recommend  ← 一行 Fliter\nMenu group           ← Trigger=Fliter 时顶上嵌一颗\nBindsheet            ← 筛选条件过多时的面板\nButton               ← 面板里的「确定」"
      }
    ]
  },
  {
    "id": "switch",
    "group": "组件",
    "eyebrow": "组件 · Switch",
    "title": "Switch",
    "lead": "开关。轨道 48 × 28，旋钮 22。圆角 corner_radius_7（全圆）。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "设置项立即生效的开关，例如功能启用。",
          "On 用品牌强调底。不要用 Primary Button 或 Checkbox 代替开关。",
          "需要用户确认才生效的危险动作，用 Dialog + Button，不用 Switch 直接提交。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Switch 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "一个设置只有开和关，并且立即生效。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Switch 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "多选、必须勾选的协议 → 用 <strong>Checkbox</strong> / <strong>Checkbox_text</strong>；",
          "提交、删除 → 用 <strong>Button</strong>；",
          "筛选条件 → 用 <strong>Fliter</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Status 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Status",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>On</strong>",
            "c1": "功能已启用",
            "c2": "只是「推荐开启」的说明文案"
          },
          {
            "c0": "<strong>Off</strong>",
            "c1": "功能已关闭",
            "c2": "控件不可用时（那是 Disabled）"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "开关放在行的右侧，左侧用 List 说明「这是什么」。",
          "不要在轨道里写「开 / 关」二字。",
          "一行一个开关。相关说明用副标题，不要再叠一颗 Fliter。",
          "危险且不可逆的切换，先经 Dialog 确认，再改变 Status。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 已展开 <code>State=Default / Disabled</code>。Pressed 与 Focus 不另造轴。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于整条轨道。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Off / On</strong>",
            "c1": "可切换",
            "c2": "Off 底 <code>primary5</code>；On 底 <code>comp_bg_emphasize</code>",
            "c3": "点击翻转 <code>status</code>"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下未抬起",
            "c2": "透明度 <strong>0.64</strong>",
            "c3": "抬起后触发 <code>onChange</code>"
          },
          {
            "c0": "<strong>Disabled</strong>",
            "c1": "暂不可改",
            "c2": "整控件透明度 <strong>0.4</strong>",
            "c3": "不触发回调"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘 / 读屏焦点",
            "c2": "可见焦点环（对比 ≥ 3:1）",
            "c3": "Space 等同点击"
          }
        ]
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。不要把 Switch 做成滑动返回。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "轨道高 <strong>28</strong> &lt; 36。热区高补到 ≥ <strong>36</strong>，轨道视觉保持 28 × 48。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Switch",
            "c1": "48 × 28",
            "c2": "48 × <strong>36</strong>",
            "c3": "—",
            "c4": "旋钮仍是 22，不放大"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "与行内其他独立热区净距 ≥ <strong>8</strong>。",
          "放在 56 / 72 的 List 行右侧时，优先让整行的说明区不可误触开关；开关单独可点。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "用控件自身的 min-height 补热区，不要把轨道画成 36 高。",
          "Disabled 仍占原来的热区。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>开合</strong>",
            "c1": "On / Off",
            "c2": "<code>status</code>"
          },
          {
            "c0": "<strong>禁用</strong>",
            "c1": "整控件 0.4",
            "c2": "<code>disabled</code>"
          },
          {
            "c0": "<strong>变化回调</strong>",
            "c1": "返回新的开合",
            "c2": "<code>onChange</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "无独立槽",
            "c1": "—",
            "c2": "说明文案放在相邻 List，不塞进轨道"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "轨道 48 × 28、旋钮 22、全圆",
            "c1": "画稿胶囊"
          },
          {
            "c0": "On 底 <code>comp_bg_emphasize</code>、Off 底 <code>primary5</code>",
            "c1": "禁止业务换色"
          },
          {
            "c0": "轨道内文字",
            "c1": "本组件没有文字槽"
          },
          {
            "c0": "用 Button 样式表示开",
            "c1": "即时开关不是提交按钮"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "List\n  ├─ List_left   ← Content=Switch 时前置嵌本组件；文案在右侧\n  └─ List_right  ← 开关行通常 Trailing=None"
      },
      {
        "type": "prose",
        "html": true,
        "text": "设置开合优先用 **List_left <code>Content=Switch</code>**（开关在左、说明在右），与画稿一致；不要再把 Switch 单独塞进 List_right。"
      }
    ]
  },
  {
    "id": "checkbox",
    "group": "组件",
    "eyebrow": "组件 · Checkbox",
    "title": "Checkbox",
    "lead": "勾选方盒。视觉 20 × 20，圆角 corner_radius_1（4）。Status 管勾选，State 管禁用，两轴正交。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "多选、列表里的批量选择、没有长说明的勾选。",
          "有一句说明必须一起点中时，用 Checkbox_text。",
          "即时开合的设置用 Switch。列表行仍归 List，勾选控件仍是本组件。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Checkbox 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "一项可以被勾上或取消，并且旁边没有必须一起阅读的长句。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Checkbox 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "句子和方盒必须一起点 → 用 <strong>Checkbox_text</strong>；",
          "立即生效的设置 → 用 <strong>Switch</strong>；",
          "单选筛选标签 → 用 <strong>Fliter</strong>；",
          "提交 → 用 <strong>Button</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Status 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Status",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Inactive</strong>",
            "c1": "未选",
            "c2": "控件坏了或不可用（那是 Disabled）"
          },
          {
            "c0": "<strong>Active</strong>",
            "c1": "已选",
            "c2": "用填色方盒表示「推荐」但实际未选"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "方盒单独出现时，点击目标是补大后的热区，不是 20 的像素。",
          "不要在方盒内写字。",
          "一组勾选纵向排列，行高至少让热区不重叠。",
          "全选是业务状态，不要为「半选」新造本集没有的轴；画稿没有 Indeterminate。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 已展开 State × Status。Pressed 与 Focus 不另造轴。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于方盒。<code>decorative=true</code> 时只展示，不接收点击。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Inactive</strong>",
            "c1": "未勾选、可点",
            "c2": "底 <code>bg_primary</code>",
            "c3": "点击变为 Active"
          },
          {
            "c0": "<strong>Active</strong>",
            "c1": "已勾选、可点",
            "c2": "底 <code>comp_bg_emphasize</code> + 勾",
            "c3": "点击变为 Inactive"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下未抬起",
            "c2": "透明度 <strong>0.64</strong>",
            "c3": "抬起后触发 <code>onChange</code>"
          },
          {
            "c0": "<strong>Disabled</strong>",
            "c1": "暂不可改",
            "c2": "整控件透明度 <strong>0.4</strong>",
            "c3": "不触发回调"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘 / 读屏焦点",
            "c2": "可见焦点环（对比 ≥ 3:1）",
            "c3": "Space 等同点击"
          }
        ]
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "视觉 <strong>20 × 20</strong>。两条边都要补到 ≥ <strong>36</strong>。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Checkbox",
            "c1": "20 × 20",
            "c2": "<strong>36 × 36</strong>",
            "c3": "—",
            "c4": "方盒保持 20，热区居中"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "相邻独立勾选热区净距 ≥ <strong>8</strong>。",
          "嵌在 List 行里且整行才是目标时，用行高作热区，不要再叠一个 36 的方盒热区和行热区抢触。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "用 min-width / min-height 补热区，不放大方盒。",
          "Disabled 仍占 36 × 36。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>勾选</strong>",
            "c1": "Inactive / Active",
            "c2": "<code>status</code>"
          },
          {
            "c0": "<strong>禁用</strong>",
            "c1": "透明度 0.4",
            "c2": "<code>state</code>"
          },
          {
            "c0": "<strong>仅展示</strong>",
            "c1": "不接收点击",
            "c2": "<code>decorative</code>"
          },
          {
            "c0": "<strong>变化回调</strong>",
            "c1": "返回是否选中",
            "c2": "<code>onChange</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "无",
            "c1": "—",
            "c2": "可见文案必须换 Checkbox_text，不要在方盒外松散拼接"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "方盒 20、圆角 <code>corner_radius_1</code>",
            "c1": "画稿"
          },
          {
            "c0": "Active 底 <code>comp_bg_emphasize</code>、勾 <code>on_primary100</code>",
            "c1": "禁止业务色"
          },
          {
            "c0": "半选轴",
            "c1": "画稿没有"
          },
          {
            "c0": "方盒内文字",
            "c1": "隐藏 Label 不展示"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Checkbox_text  ← 方盒 + 一句说明\nList           ← 行内可嵌本组件，行本身仍是容器\nSwitch         ← 即时设置，不要互替"
      }
    ]
  },
  {
    "id": "checkbox-text",
    "group": "组件",
    "eyebrow": "组件 · Checkbox_text",
    "title": "Checkbox_text",
    "lead": "勾选方盒加右侧说明。样例 195 × 36。仍是操作类，不是列表容器。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "授权说明、设置里必须连文案一起点的勾选。",
          "文案不是变体轴。没有说明句子时用 Checkbox。",
          "不要把本组件放进容器类，也不要把它当成 List 行。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Checkbox_text 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "一句说明和勾选必须同时生效，点文字也要切换。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Checkbox_text 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "只有方盒 → 用 <strong>Checkbox</strong>；",
          "即时开关 → 用 <strong>Switch</strong>；",
          "账户、账单那种信息行 → 用 <strong>List</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Status 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Status",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Inactive</strong>",
            "c1": "用户还没同意或还没选中",
            "c2": "条款不可用"
          },
          {
            "c0": "<strong>Active</strong>",
            "c1": "已同意或已选中",
            "c2": "用加粗文案假装选中"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "默认一行。说明超过一行时可以换行，但不要把行高压到 36 以下。",
          "不要在右侧再放 Button。需要另一步操作时，勾选和按钮分开。",
          "一组协议纵向排列，热区不要重叠。",
          "法律或授权文案里的链接如果必须单独点，链接热区和勾选热区分开，净距 ≥ 8。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Pixso 已展开 State × Status。Pressed 与 Focus 不另造轴。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "适用于整行（方盒 + 文案）。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Inactive / Active</strong>",
            "c1": "可切换",
            "c2": "方盒遵循 Checkbox；文案保持 <code>font_primary</code>",
            "c3": "点击翻转"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按下未抬起",
            "c2": "整行透明度 <strong>0.64</strong>",
            "c3": "抬起后触发 <code>onChange</code>"
          },
          {
            "c0": "<strong>Disabled</strong>",
            "c1": "暂不可改",
            "c2": "整行透明度 <strong>0.4</strong>，只叠一层",
            "c3": "不触发回调"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "键盘 / 读屏焦点",
            "c2": "可见焦点环（对比 ≥ 3:1）",
            "c3": "Space 等同点击"
          }
        ]
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "行高 <strong>36</strong>，已经到达下限。热区等于整段（方盒 + 文案），不再把方盒单独扩成另一块会和文字脱节的热区。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Checkbox_text",
            "c1": "文案宽 × 36；方盒 20",
            "c2": "整段高 <strong>36</strong>，宽 = 文案行",
            "c3": "—",
            "c4": "点文字与点方盒等价"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "上下两条勾选之间净距 ≥ <strong>8</strong>。",
          "行内不要再塞第二个可点控件。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "点击目标覆盖 Label，不只覆盖 20 的方盒。",
          "Disabled 仍占整段热区。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>勾选</strong>",
            "c1": "Inactive / Active",
            "c2": "<code>status</code>"
          },
          {
            "c0": "<strong>禁用</strong>",
            "c1": "整行 0.4",
            "c2": "<code>state</code>"
          },
          {
            "c0": "<strong>说明文案</strong>",
            "c1": "单句",
            "c2": "<code>label</code>"
          },
          {
            "c0": "<strong>变化回调</strong>",
            "c1": "返回是否选中",
            "c2": "<code>onChange</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Label",
            "c1": "授权或选项说明",
            "c2": "保持 <code>font_primary</code> / Body_M；不要塞入按钮"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "行高 36、方盒 20",
            "c1": "画稿与热区下限"
          },
          {
            "c0": "方盒配色",
            "c1": "跟随 Checkbox，禁止再写一套"
          },
          {
            "c0": "禁用双层透明度",
            "c1": "内部 Checkbox 不再单独乘 0.4"
          },
          {
            "c0": "归类",
            "c1": "保持操作类，不改成 List"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Checkbox       ← 无文案时用\nCheckbox_text  ← 本规范\nButton         ← 「同意并继续」放在勾选下方，不嵌进行内"
      }
    ]
  },
  {
    "id": "toast",
    "group": "组件",
    "eyebrow": "组件 · Toast",
    "title": "Toast",
    "lead": "短时反馈条。高度 36；宽度随文案 Hug。左右 padding 20。Icon=True 时左侧加 16 圆点。圆角 corner_radius_4（16）。底 white。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "一件事已经发生，用一句短话告诉用户。",
          "需要用户选择时用 Dialog，不用 Toast。",
          "页面主按钮的加载中状态用 Button 的 Loading，不要同时再挡一条「处理中」Toast。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Toast 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "复制、更新、提交成功、弱网、同步失败，结果用一句话就能说清。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Toast 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "必须确认或取消 → 用 <strong>Dialog</strong>；",
          "整页没有数据 → 用 <strong>Empty</strong>；",
          "金额展示 → 用 <strong>Amount</strong>；",
          "表单字段错误 → 写在字段旁，不弹一条飘在中间的长说明。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Type 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Type",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Info</strong>",
            "c1": "已更新、已复制等中性结果",
            "c2": "失败"
          },
          {
            "c0": "<strong>Success</strong>",
            "c1": "提交成功、同步成功",
            "c2": "还在进行中"
          },
          {
            "c0": "<strong>Warning</strong>",
            "c1": "弱网、部分完成",
            "c2": "已经完全失败"
          },
          {
            "c0": "<strong>Error</strong>",
            "c1": "同步失败、导入失败",
            "c2": "需要用户立刻二选一；改用 Dialog"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "<code>Icon=True</code> 在需要用颜色点帮助扫读时使用。纯文字也够清楚时用 <code>False</code>。"
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "一句，尽量不超过一行。",
          "不放按钮、链接、关闭叉。",
          "同一时刻一条。新的结果替换旧的，不叠成一列。",
          "Error 如果还需要重试，重试 Button 留在页面上，不放进 Toast。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无点击状态。Type 是结果类别，不是 Pressed。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。Toast 不接收点击，没有 Disabled。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。不要做成上滑关闭的操作控件；消失由展示时长负责。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无热区。高度 36 是视觉高度，不是点击目标。系统下限见 <code>general/layout/热区.md</code>：纯展示不设热区。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Toast",
            "c1": "Hug × 36",
            "c2": "无",
            "c3": "—",
            "c4": "圆点也不是按钮"
          },
          {
            "c0": "页面上的重试",
            "c1": "Button",
            "c2": "按 Button",
            "c3": "—",
            "c4": "不要画在 Toast 里面"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "浮在内容之上，避开底栏热区，避免挡住 Navigation bar 的项。",
          "不与 Dialog 同时抢同一句消息。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "不要给 Toast 加 onClick 来补热区。",
          "自动消失后把焦点还给原来的控件。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>结果类别</strong>",
            "c1": "四种 Type",
            "c2": "<code>type</code>"
          },
          {
            "c0": "<strong>圆点</strong>",
            "c1": "显隐",
            "c2": "<code>icon</code>"
          },
          {
            "c0": "<strong>文案</strong>",
            "c1": "一句结果",
            "c2": "<code>text</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Dot",
            "c1": "仅显隐",
            "c2": "颜色随 Type，不能换成任意图标或插画"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "高 36、圆角 <code>corner_radius_4</code>、底 <code>white</code>",
            "c1": "画稿"
          },
          {
            "c0": "点色与 Warning / Error 描边",
            "c1": "Info <code>comp_bg_emphasize</code>，Success <code>success</code>，Warning <code>warning</code>，Error <code>alert</code>"
          },
          {
            "c0": "按钮、关闭、长文",
            "c1": "不是 Dialog"
          },
          {
            "c0": "点击回调",
            "c1": "无热区"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "Button Loading / 完成后\n  └─ Toast          ← 一句结果\n失败且要选择\n  └─ Dialog         ← 不复用 Toast 当壳\n无数据\n  └─ Empty"
      }
    ]
  },
  {
    "id": "amount",
    "group": "组件",
    "eyebrow": "组件 · Amount",
    "title": "Amount",
    "lead": "金额数字。宽度 Hug，高度约 34。字色 font_primary，字重 Bold。没有底，没有图标。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "资产总览、账单金额、卡片上的主数字。",
          "页里最大的那一个金额用 Primary，从属金额降到 Secondary 或 Tertiary。",
          "金额本身不能点。要点进去看明细时，外包 List 或 Button。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Amount 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "界面需要读一个金额，并且这个数字是信息而不是动作。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Amount 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "行尾的小额附注 → 用 <strong>List_right</strong> 的 Value（Body_M / <code>font_secondary</code>）；",
          "涨跌结果的一句话 → 用 <strong>Toast</strong>；",
          "可点的「去转账」 → 用 <strong>Button</strong>。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Type 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Type",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Primary</strong>",
            "c1": "当前屏最重要的一笔金额",
            "c2": "列表里每一行都用 32"
          },
          {
            "c0": "<strong>Secondary</strong>",
            "c1": "卡片或模块里的次级金额",
            "c2": "和 Primary 抢同一块视觉中心"
          },
          {
            "c0": "<strong>Tertiary</strong>",
            "c1": "辅助金额、对比数字",
            "c2": "长说明文字；说明用 Body，不用本组件"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "一屏一个 Primary。",
          "正负号和货币符号跟数字在同一串文本里，字号不单独缩小成另一个轴。",
          "过长金额允许 Hug 变宽，不缩小到下一档来硬塞；塞不进就换行策略由页面决定，不改组件高。",
          "不要用红色表示支出、绿色表示收入来替换 <code>font_primary</code>。涨跌若要着色，另写说明，不改本组件的锁定色。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无交互状态。三档 Type 是字号，不是选中。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无热区。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Amount",
            "c1": "Hug × 34",
            "c2": "无",
            "c3": "—",
            "c4": "不要把数字做成按钮"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "与相邻 Button 分开，避免大数字的包围盒误触。",
          "放进 List 时，行的热区属于 List，Amount 仍只是行里的文本。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "不添加 onClick。",
          "Primary 的 32 不映射到 Display token；Display 档是 Pad 用的 28–36 名称，本组件保持画稿 32。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>字号档</strong>",
            "c1": "三档之一",
            "c2": "<code>type</code>"
          },
          {
            "c0": "<strong>数字文本</strong>",
            "c1": "含货币符号和正负号",
            "c2": "<code>value</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "无前后缀槽",
            "c1": "符号写进 value",
            "c2": "不要拆出单独的「¥」组件轴"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "Bold、<code>font_primary</code>、无底",
            "c1": "画稿"
          },
          {
            "c0": "Primary 字号 32",
            "c1": "无对应 token，不改去迁就字号表"
          },
          {
            "c0": "点击、涨跌色",
            "c1": "不是按钮，也不承担行情色"
          },
          {
            "c0": "行内次级金额的样式",
            "c1": "那是 List_right Value"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "资产页\n  └─ Amount Primary     ← 总资产\n卡片\n  └─ Amount Secondary / Tertiary\nList_right Value        ← 行尾小数字，不用 Amount"
      }
    ]
  },
  {
    "id": "empty",
    "group": "组件",
    "eyebrow": "组件 · Empty",
    "title": "Empty",
    "lead": "空状态。宽 280。无行动高 180，有行动高 228。插画槽 120 × 120，加标题和说明；可选一颗按钮。",
    "blocks": [
      {
        "type": "h2",
        "id": "usage",
        "title": "用法"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "没有账户、没有账单、没有搜索结果。",
          "失败且只需要告诉一声，用 Toast。必须选择时用 Dialog。",
          "带按钮的空状态仍是 Pattern，不要改成操作类组件。"
        ]
      },
      {
        "type": "h2",
        "id": "when",
        "title": "何时使用"
      },
      {
        "type": "h3",
        "title": "要用 Empty 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "这块区域本该有列表或结果，现在确实没有。"
        ]
      },
      {
        "type": "h3",
        "title": "不要用 Empty 时"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "操作刚成功或刚失败的一句反馈 → 用 <strong>Toast</strong>；",
          "要用户确认删除 → 用 <strong>Dialog</strong>；",
          "数据还在加载 → 用 Button 的 Loading 或页面加载，不用空状态占位。"
        ]
      },
      {
        "type": "h3",
        "title": "按 Action 选型"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "Action",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "何时用",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "何时不用",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>False</strong>",
            "c1": "用户在这里无事可做，例如筛选后没有结果且清筛选在别处",
            "c2": "有一个明确的下一步却只写在说明里"
          },
          {
            "c0": "<strong>True</strong>",
            "c1": "有一个直接的下一步，例如去添加账户",
            "c2": "下一步有两个同级主动作；应离开空状态，到正常页面再排按钮"
          }
        ]
      },
      {
        "type": "h3",
        "title": "内容密度"
      },
      {
        "type": "ol",
        "html": true,
        "items": [
          "标题一句，说明一句。",
          "按钮最多一颗，放在说明下方。",
          "不要把账单列表的表头留在空状态里面。",
          "插画保持在 120 槽内，不把空状态拉成整页英雄图。"
        ]
      },
      {
        "type": "h2",
        "id": "states",
        "title": "交互状态类型"
      },
      {
        "type": "prose",
        "html": true,
        "text": "Empty 自身无 State 轴。按钮的状态遵循 Button。"
      },
      {
        "type": "h3",
        "title": "可交互控件状态"
      },
      {
        "type": "prose",
        "html": true,
        "text": "仅 <code>Action=True</code> 的按钮。"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "状态",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "定义",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "视觉反馈（工程）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "行为",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>Default</strong>",
            "c1": "按钮可点",
            "c2": "Button Medium Primary",
            "c3": "<code>onAction</code>"
          },
          {
            "c0": "<strong>Pressed</strong>",
            "c1": "按钮按下",
            "c2": "按钮透明度 <strong>0.64</strong>",
            "c3": "抬起后触发"
          },
          {
            "c0": "<strong>Disabled / Loading</strong>",
            "c1": "若业务需要",
            "c2": "遵循 Button",
            "c3": "空状态很少禁用；加载中不要同时显示 Empty"
          },
          {
            "c0": "<strong>Focus</strong>",
            "c1": "焦点在按钮上",
            "c2": "Button 的焦点环",
            "c3": "Enter 等同点击"
          }
        ]
      },
      {
        "type": "prose",
        "html": true,
        "text": "插画、标题、说明没有这些状态。"
      },
      {
        "type": "h3",
        "title": "手势与系统导航"
      },
      {
        "type": "prose",
        "html": true,
        "text": "无。"
      },
      {
        "type": "h2",
        "id": "hit",
        "title": "热区范围"
      },
      {
        "type": "prose",
        "html": true,
        "text": "插画和文字无热区。按钮视觉 <strong>160 × 36</strong>，热区等于按钮。系统下限见 <code>general/layout/热区.md</code>。"
      },
      {
        "type": "h3",
        "title": "Money OS 热区标准"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "控件",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "视觉",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "热区（必须）",
            "kind": "html"
          },
          {
            "key": "c3",
            "label": "热区（推荐）",
            "kind": "html"
          },
          {
            "key": "c4",
            "label": "备注",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "插画 / 标题 / 说明",
            "c1": "280 柱内",
            "c2": "无",
            "c3": "—",
            "c4": "不要整块空状态可点"
          },
          {
            "c0": "CTA",
            "c1": "160 × 36",
            "c2": "视觉即热区",
            "c3": "—",
            "c4": "遵循 Button Medium"
          }
        ]
      },
      {
        "type": "h3",
        "title": "间距"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "按钮与说明分开，热区只在按钮上。",
          "空状态在页面中水平居中，不贴屏幕左右 16 的内容边去拉伸成 402。"
        ]
      },
      {
        "type": "h3",
        "title": "实现注意"
      },
      {
        "type": "ul",
        "html": true,
        "items": [
          "不要给根节点加 onClick。",
          "<code>Action=False</code> 时不保留一个透明按钮。"
        ]
      },
      {
        "type": "h2",
        "id": "open",
        "title": "开放能力"
      },
      {
        "type": "h3",
        "title": "开放（业务可配）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "能力",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "说明",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "对应",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "<strong>是否有按钮</strong>",
            "c1": "False / True",
            "c2": "<code>action</code>"
          },
          {
            "c0": "<strong>标题 / 说明</strong>",
            "c1": "两句原因",
            "c2": "<code>title</code>、<code>description</code>"
          },
          {
            "c0": "<strong>按钮文案</strong>",
            "c1": "一个下一步",
            "c2": "<code>actionLabel</code>"
          },
          {
            "c0": "<strong>点击</strong>",
            "c1": "仅有按钮时",
            "c2": "<code>onAction</code>"
          }
        ]
      },
      {
        "type": "h3",
        "title": "半开放（有约束的槽）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "槽位",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "可替换内容",
            "kind": "html"
          },
          {
            "key": "c2",
            "label": "约束",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "插画",
            "c1": "120 × 120 插画",
            "c2": "不换成照片墙或列表"
          },
          {
            "c0": "按钮层级",
            "c1": "样例是 Medium Primary",
            "c2": "若改成 Ghost，仍只能一颗，且不把 Type 写成 Empty 的轴"
          }
        ]
      },
      {
        "type": "h3",
        "title": "不开放（锁定）"
      },
      {
        "type": "table",
        "html": true,
        "columns": [
          {
            "key": "c0",
            "label": "锁定项",
            "kind": "html"
          },
          {
            "key": "c1",
            "label": "原因",
            "kind": "html"
          }
        ],
        "rows": [
          {
            "c0": "宽 280、插画 120、两档高度",
            "c1": "画稿"
          },
          {
            "c0": "标题与说明的字号色",
            "c1": "Title_S / Body_M"
          },
          {
            "c0": "两颗主按钮",
            "c1": "空状态只给一个下一步"
          },
          {
            "c0": "把 Button 的轴抄进来",
            "c1": "Button 仍是操作类"
          }
        ]
      },
      {
        "type": "h3",
        "title": "与周边组件协作"
      },
      {
        "type": "code",
        "text": "有数据  List / Amount\n无数据  Empty            ← 本规范\n          └─ Button      ← 可选的一颗\n失败一句 Toast\n要选择  Dialog"
      }
    ]
  }
];
