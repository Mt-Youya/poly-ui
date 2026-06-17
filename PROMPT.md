# PolyUI 官网设计 · 四个 Skill 的实战提示词

针对你指定的四个真实 skill，按它们**各自的真实接口**写的提示词。我已读过四者文档（impeccable / taste-skill 的 README、baseline-ui 与 ui-ux-pro-max 的 SKILL.md），命令与安装方式准确。

| Skill             | 是什么                                                                                                                            | 角色                                                           | 调用方式                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------- |
| **ui-ux-pro-max** | 设计情报库 + 设计系统生成器：67 风格 / 161 配色 / 57 字体搭配 / 99 UX 规则 / 161 推理规则 + 搜索脚本，stack 感知，集成 shadcn MCP | **起手**：选风格方向、出配色/字体/设计系统（`MASTER.md`）      | `/ui-ux-pro-max` + `uipro` CLI          |
| **impeccable**    | 完整设计 skill，23 命令 + 7 领域参考（排版/OKLCH 配色/空间/动效/交互/响应式/UX 文案）+ 反模式检测                                 | **主力**：承接方向，跑全流程（规划→构建→评审→打磨）            | `/impeccable <命令>`                    |
| **gpt-taste**     | taste-skill 仓库内的 skill，GPT/Codex 取向、反 slop 更激进、GSAP 动效、三拨盘可调                                                 | **可选**：生成更大胆的视觉方向 / Hero 备选，与 impeccable 对比 | 设拨盘 + 自然语言（自动加载 SKILL.md）  |
| **baseline-ui**   | 严格的"去 slop / 质量闸"约束集（栈/可访问性/动效/排版/布局/性能/设计）                                                            | **收口**：构建后逐文件审查 + 最终打磨                          | `/baseline-ui` 或 `/baseline-ui <file>` |

> 四者都是框架无关、Tailwind 取向，与 PolyUI 官网技术栈（Next.js + Tailwind v4 + PolyUI 令牌）天然契合。其中 **baseline-ui 明确推荐 Base UI + Tailwind tokens**、**ui-ux-pro-max 与 impeccable 都支持 shadcn/Next.js 栈与 OKLCH**——和你刚定的栈一致。
> ⚠️ ui-ux-pro-max 与 impeccable 都能"生成设计系统"，**只让其中一个当设计系统的真相来源**（见文末冲突速查），否则两套审美打架。

## 安装（Claude Code）

```bash
# ui-ux-pro-max：插件市场安装，或用 uipro CLI
# 方式1（Claude Code 插件）：
#   /plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
#   /plugin install ui-ux-pro-max@ui-ux-pro-max-skill
# 方式2（CLI，项目内执行）：
npm install -g uipro-cli && uipro init --ai claude

# impeccable：从仓库 dist 拷贝（或去 impeccable.style 下 ZIP）
cp -r dist/claude-code/.claude your-project/        # 项目级
# 或全局： cp -r dist/claude-code/.claude/* ~/.claude/

# gpt-taste（taste-skill 仓库里的单个 skill）
npx skills add https://github.com/Leonxlnx/taste-skill --skill "gpt-taste"

# baseline-ui
npx skills add https://github.com/ibelick/ui-skills --skill baseline-ui
```

---

## 通用 BRIEF（每条提示词都内嵌，这里单列便于改）

```
项目：PolyUI —— 基于 shadcn 理念的跨框架 UI 库。
一句话：一套设计令牌 + 一套 variants 配方，适配 React(Base UI)/Vue(Reka)/Svelte(Bits)/Solid(Kobalte)，
        及元框架 Next/Nuxt/SvelteKit/SolidStart。

三个卖点（按重要性）：
1. 跨框架一致：同一套 props/外观/可访问性，四框架写法对齐。
2. token.css 三级定制：一个文件覆盖全部设计令牌，运行时换肤、零重建（Tailwind v4 + oklch 令牌）。
3. 类 shadcn 的 CLI + registry：可 add / diff / eject 完全接管。

诚实边界（要在站点体现以建立信任）：
- 不是"编译一次出四端"；逻辑分框架实现，PolyUI 把这层压到最薄。
- 个别高级组件（如 Charts）只保证令牌/视觉一致，引擎按框架最优选。

受众：跨 React/Vue/Svelte/Solid 的前端与设计系统团队；受够 shadcn-vue/-svelte/-solid 各自为政的人。
站点首页单一目标：让持怀疑态度的工程师 10 秒内相信——
"一套设计系统真能跨四框架，而且我能用一个文件给它换肤。"
技术栈：Next.js(App Router) + Tailwind v4 + PolyUI 令牌（官网自身吃狗粮、可主题化）。

★ SIGNATURE（全站记忆点）：一个"会自证"的交互式 Hero——
中央渲染同一个组件（登录卡）；顶部 React/Vue/Svelte/Solid 四个 tab，切换时旁边代码面板同步换成该框架写法
（import/模板语法不同，props/外观完全一致）；一组主题控件（预设色 + 主色色相 + 圆角 + 暗色），
拖动即改 CSS 变量、组件实时换肤零重建，旁边实时显示对应的 token.css。把库的主张直接变成能玩的东西。

起步资产：已有可运行的 polyui-token-demo.html，已实现"实时换肤 + token.css 同步"。可作 Hero 种子，
只需在其上加"框架 tab + 代码同步"。给构建型 skill 时一并附上。
```

---

# 0. ui-ux-pro-max —— 起手，出风格方向与设计系统

ui-ux-pro-max 强在**前端选型**：用它内置的 161 套配色 / 57 组字体搭配 / 67 风格 / 99 UX 规则，先定一个连贯的设计系统（它会落成 `design-system/MASTER.md`，后续生成都读它）。它 stack 感知、集成 shadcn MCP——但 PolyUI 用的是 **Base UI**、且自带 oklch 令牌，所以要给它两条约束：① 把 PolyUI 的 oklch 令牌当"既有主题"、只在其上选表达层（强调色方向、字体搭配、风格族、动效、布局），别另造一套调色板；② 组件用 PolyUI（Base UI 底座）渲染，不要退回原版 shadcn。

### 0a. 生成设计系统（MASTER.md）

```
/ui-ux-pro-max

（粘贴文末「通用 BRIEF」+ SIGNATURE）
stack：Next.js + Tailwind v4。项目类型：开发者工具的 landing page + 文档站。
请据此产出 design-system/MASTER.md：选定 1 个风格族与备选、一套字体搭配（display/body/mono，
避开 Inter/系统默认）、强调色方向、间距与圆角刻度、动效基调、UX 文案语气（技术、自信、诚实）。

两条硬约束（PolyUI 专属）：
1. 颜色以 PolyUI 的 oklch 令牌为"既有主题"（--background/--primary/--radius…），只在其上挑表达层，
   不要另起一套调色板；官网自身要可被 PolyUI 主题化。
2. 组件用 PolyUI（Base UI 底座）渲染，不要退回原版 shadcn 组件。
先只产出设计系统与风格方向，不写页面代码。
```

### 0b. 用搜索脚本拉灵感（配色 / 字体搭配 / 风格）

```bash
# 它带 BM25+正则混合搜索，可直接查库（domain：colors / typography / styles / ux …）
python3 src/ui-ux-pro-max/scripts/search.py "developer tool dark oklch accent" --domain colors -n 5
python3 src/ui-ux-pro-max/scripts/search.py "mono + grotesk pairing technical" --domain typography -n 5
python3 src/ui-ux-pro-max/scripts/search.py "minimal technical landing" --domain styles -n 5
```

> 产出的 `MASTER.md` 就是后续 impeccable / gpt-taste / baseline-ui 共用的设计系统真相来源。**若用了它，就别再跑 impeccable `teach`** 生成第二套，改为把 MASTER.md 喂给 impeccable 当既定系统（见文末冲突速查）。

---

# A. impeccable —— 主力，跑全流程

impeccable 的命令带可选参数（区域名）。下面按 `teach → shape → craft → critique → audit → polish` 顺序。每步把 BRIEF 贴进去。

### A1. 建立设计上下文

> 若你已在第 0 步用 ui-ux-pro-max 生成了 `MASTER.md`，**跳过本步**，改为把 MASTER.md 贴进 `/impeccable shape` 当既定系统；不要再 `teach` 生成第二套设计系统。下面的 `teach` 仅用于"不使用 ui-ux-pro-max、让 impeccable 当唯一设计系统来源"的情况。

```
/impeccable teach

（粘贴上面的「通用 BRIEF」全文。补充：）
品牌气质：技术、自信、诚实，工程师向，不要营销腔。
请据此写出根目录 PRODUCT.md 与 DESIGN.md：明确受众、单一目标、品牌 vs 产品的语气基调，
并给出一套从 PolyUI oklch 令牌出发的颜色/排版/空间基线（官网自身要可被 PolyUI 主题化）。
```

### A2. 先规划再写码

```
/impeccable shape landing

（粘贴 BRIEF + SIGNATURE）
规划首页 UX/UI，给出区块顺序与线框，重点把 SIGNATURE（自证式 Hero）的交互时序讲清楚。
区块至少包含：① Hero（signature）② 问题：shadcn 四套移植各自为政、令牌不互通（用一张"分裂→收敛"对比图）
③ 三层架构图（令牌层/配方层框架无关/适配层），结构本身传达"样式共享、逻辑分框架"
④ 实时令牌 Playground（至少 Tier1 运行时）⑤ 四框架并排代码 + 同一渲染结果
⑥ 组件画廊（标出引擎框架无关的：Data Table/Carousel/Rich Text 等）
⑦ 诚实区块"我们不假装做到的事"（信任放大器，别省）⑧ 安装/CTA ⑨ 页脚。
先只产出方案与线框，不要写代码。
```

### A3. 构建（带视觉迭代）

```
/impeccable craft landing

按 A2 的方案在 Next.js(App Router) + Tailwind v4 实现首页。官网自身用 PolyUI 令牌、可主题化。
严格照方案的颜色/字体/间距，不要临时发挥。SIGNATURE 用 polyui-token-demo.html 作种子升级（附件）。
利用你的 7 个领域参考：排版要有人格（避开 Inter/系统默认），配色走 OKLCH 色阶，
动效只在 Hero 这一处花预算且尊重 reduced-motion。完成后自审一轮再交。
```

### A4. 评审（设计 + 技术双查）

```
/impeccable critique landing
/impeccable audit landing
```

> `critique` 查层级/清晰度/情感共鸣；`audit` 查可访问性/性能/响应式。按反模式逐条挑（禁 Inter、禁灰字压彩底、禁纯黑灰要 tint、禁卡片套卡片、禁 bounce 缓动）。

### A5. 收尾 + CI 反模式检测

```
/impeccable polish landing
```

```bash
# 无需 LLM 的反模式扫描，可进 CI
npx impeccable detect src/
npx impeccable detect http://localhost:3000
```

---

# B. gpt-taste —— 可选，出更大胆的方向 / Hero 备选

gpt-taste 用三个 1–10 拨盘（写在调用里或文件顶部），自动加载 SKILL.md，禁用 em-dash，动效走 GSAP。

**给 PolyUI 官网的推荐拨盘**：`DESIGN_VARIANCE 7`（现代/不对称但对工程师仍可信，别到 9–10 的混乱）、`MOTION_INTENSITY 5`（signature 的交互本身就是"动效"，环境动效克制）、`VISUAL_DENSITY 4`（落地页留白；组件画廊那一段可临时提到 6）。

```
按 gpt-taste 执行。拨盘：DESIGN_VARIANCE=7, MOTION_INTENSITY=5, VISUAL_DENSITY=4。

（粘贴「通用 BRIEF」+ SIGNATURE）

目标：生成 PolyUI 官网 Hero 的一个大胆备选版（Next.js + Tailwind v4 + PolyUI oklch 令牌）。
把 SIGNATURE 做成视觉记忆点：四框架 tab 切换 + 实时换肤 + token.css 同步。
动效用 GSAP，但只在 Hero 花预算、尊重 prefers-reduced-motion，交互反馈别拖沓。
排版要有人格、配色避开紫色/多色渐变与发光。先给方向描述，再给可运行实现。
（注意：本站颜色来自 PolyUI 令牌，请把令牌当作"既有主题"扩展，不要另起一套调色板。）
```

> 用法建议：让 impeccable 出主线、gpt-taste 单独出一版 Hero，二选一或融合。两者都生成时**只挑一个做最终主线**，避免两套审美打架。

---

# C. baseline-ui —— 收口，去 slop 质量闸

baseline-ui 是约束集，最适合**构建完成后逐文件审查**，输出"违规行 + 为何 + 修法"。

### C1. 审查关键文件

```
/baseline-ui app/page.tsx
/baseline-ui components/hero/*.tsx
```

### C2. 把约束挂到本轮所有 UI 改动

```
/baseline-ui

接下来本会话所有 UI 工作都遵守这套基线。两点 PolyUI 专属说明：
1. 「用既有 theme / Tailwind tokens 优先」——PolyUI 的 oklch 令牌（--primary/--radius 等）就是本项目的既有主题，
   请把它们当作 tokens 使用与扩展，不要回退成 Tailwind 默认色或另造调色板。
2. 新 primitive 优先 Base UI（与本项目栈一致）；图标按钮要 aria-label；不要手搓键盘/焦点逻辑。
其余照基线：动效只动 transform/opacity 且 ≤200ms、ease-out、尊重 reduced-motion；
排版用 text-balance/ text-pretty、数据用 tabular-nums；用 h-dvh 而非 h-screen；
z-index 用固定刻度；禁渐变/发光/紫色多色渐变；每屏至多一个强调色；空状态给一个明确动作。
```

> 注意动效库：baseline-ui 倾向 `motion/react`，而 gpt-taste 用 GSAP。**全站只选一个**——若主线走 gpt-taste 的 GSAP，就在跑 baseline-ui 时声明"动效库已定为 GSAP，按其余约束审查"，避免它要求你换库。

---

# 推荐组合工作流

0. **ui-ux-pro-max `/ui-ux-pro-max`** → 定风格方向 + 出 `design-system/MASTER.md`（配色/字体/风格/UX 语气；带两条 PolyUI 约束）。
1. **impeccable `shape landing`**（把 MASTER.md 当既定系统贴入）→ 方案 + 线框（先不写码，最省返工）。
   - 若**不用** ui-ux-pro-max，则先跑 impeccable `teach` 生成 PRODUCT.md/DESIGN.md 作底座，再 `shape`。二者**只取其一**当设计系统来源。
2. **（可选）gpt-taste** → 单出一版大胆 Hero，与主线对比定稿。
3. **impeccable `craft landing`** → 用 polyui-token-demo.html 作种子构建首页。
4. **baseline-ui `/baseline-ui <files>`** → 逐文件去 slop（注意令牌/动效库两条说明）。
5. **impeccable `critique` + `audit` + `polish`** → 设计与技术双评审、收尾。
6. **`npx impeccable detect`** → 进 CI，挡住回潮的反模式。

## 四者一致 / 冲突速查

- **一致**：都反 AI-slop、都 Tailwind 取向；baseline-ui 与 PolyUI 都偏好 Base UI；impeccable / ui-ux-pro-max 与 PolyUI 都支持 OKLCH 与 shadcn/Next 栈。
- **设计系统归属（最重要）**：ui-ux-pro-max 与 impeccable 都能生成设计系统。**只让一个当真相来源**——推荐 ui-ux-pro-max 出 `MASTER.md`（它配色/字体库最全），impeccable 只负责执行+评审；此时**别再跑 impeccable `teach`**。反之若让 impeccable 当来源，就不用 ui-ux-pro-max 的 MASTER。
- **令牌**：PolyUI 的 oklch CSS 变量是"既有主题"，四者都应在其上扩展、官网可被 PolyUI 主题化，别回退 Tailwind 默认色或另造调色板（baseline-ui 与 ui-ux-pro-max 尤其要点明）。
- **组件底座**：ui-ux-pro-max 默认偏原版 shadcn + shadcn MCP，但本项目用 **PolyUI（Base UI 底座）**——提示词里已要求用 PolyUI 组件渲染，别退回原版 shadcn。
- **动效库**：gpt-taste=GSAP、baseline-ui=motion/react——**全站二选一**，并在另一个 skill 运行时声明已定库。
- **em-dash**：gpt-taste 禁用 em-dash（—），若与中文文案混排注意它会改写标点。
