# IQC 来料检验看板

面向工厂质量团队的来料检验与供应商质量可视化平台。连接 QMS 检验数据，集中展示检验任务、质量指标与供应商风险，支持日常业务查看和车间大屏展示。

[![CI](https://github.com/Marginal-Z/iqc-quality-dashboard/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Marginal-Z/iqc-quality-dashboard/actions/workflows/ci.yml)

[在线访问](https://iqc.namecheap.xin/) · [快速开始](#快速开始) · [维护指南](docs/MAINTENANCE.md) · [更新日志](CHANGELOG.md)

## 项目概览

项目采用轻量级 HTML/CSS/JavaScript 前端，运行于 Cloudflare Pages。独立云端同步服务通过内部绑定读取 QMS，并按工厂保存完整快照；Pages 验证账号和会话后读取这些快照。ECharts 展示质量趋势与供应商分析，GitHub Actions 负责自动验证和构建。

| 模块 | 功能 |
| --- | --- |
| 质量总览 | 今日送检、待检、超时、合格率与加急指标，检验流转、质量趋势及异常预警 |
| 检验任务 | 按日期、状态、加急和关键词筛选，支持排序、分页、详情查看及 CSV 导出 |
| 供应商质量 | 供应商指标、月度趋势、风险矩阵、质量排名、风险列表与供应商详情 |
| 来料检验大屏 | 全部筛选任务连续循环滚动；检验结果、全部检验员待检统计和供应商排行三块等宽并排 |
| 供应商质量大屏 | 固定高度的图表与风险区域，列表在区域内部滚动，适用于持续展示 |
| 多工厂与多语言 | 支持切换工厂；通过左侧侧边栏设置选择中文、英文、泰文、中泰双语和英泰双语 |
| 界面设置 | 统一浅色导航与工作区；独立设置中心管理语言与账号，保留两种看板原样 |
| 账号与权限 | 管理员开通、停用、启用账号及重置密码；查看者访问看板；个人修改密码和退出登录 |
| 飞书待检提醒 | 中泰双语卡片私信，展示数量与物料明细；后台每分钟检查，新增任务按检验员去重推送；支持管理员手动急料通知 |

独立云端服务在免费运行预算内持续同步，关闭浏览器也会继续运行：泰国工厂任务目标约 10 秒、近期统计约 30 秒；其余工厂任务约 60 秒、统计约 300 秒。同步根据 QMS 实际耗时和剩余运行预算自动放缓。打开页面优先读取云端最近成功快照，服务不可用或预算暂停时自动改用已登录的 QMS 后端查询，并明确显示当前模式；不在浏览器持久化业务记录。当前为近实时轮询，并非 QMS 事件推送。历史月份明细和 Cpk 分析仍按需查询。具体周期、免费额度限制与恢复规则见 [云端同步](docs/CLOUD_SYNC.md)。物料名称、供应商名称、人员姓名及料号保留 QMS 原文；界面标签、已知物料类别与流程枚举随语言切换，不改写源记录或筛选值。

英文、泰文覆盖普通页面、两种看板、详情、日期与批次单位、登录及账号操作提示。当前七个工厂在所有语言中统一显示为红色 **SHARETRONIC + 英文地名**：Tangxia、Thailand、Yantian、Bonded Zone、Anhui、PH、Dongguan；PH 沿用现有简称。名称目录集中在 `assets/factory-brand.js`，由普通页面、看板、设置和 Cpk 共用；工厂代码、QMS 查询条件和检验员映射保持原值。

页面已声明使用应用自带的多语言，避免浏览器自动翻译再次改写界面、日期和业务名称。语言切换请使用系统设置；这不会更改浏览器本身的翻译偏好。相关标准见 [HTML translate 属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/translate)。

普通模式与设置中心使用统一的浅色侧栏、浅色背景与实色卡片，导航选中项采用单一浅蓝底色，不提供额外主题或透明度调节，不使用渐变背景。环形统计图采用纯色 SVG 分段展示数据占比。

平板横屏保留并列统计；竖屏将面板纵向排列，向下滚动即可查看全部内容。浏览器可用高度不足时也允许页面纵向滚动。任务表可在卡片内左右滑动查看所有列，自动循环与语言设置继续生效；建议横屏用于持续展示。

点击左侧侧边栏 **设置** 进入个人设置页，通过折叠选择框，选择 **English**、**ไทย** 或 **English + ไทย** 即时生效并自动保存。**English + ไทย** 是独立的英泰双语选项，同屏显示英文和泰文，覆盖普通页面、两种看板及登录与管理页面；原有中文、英文、泰文、中泰选项保持可用。两种大屏均隐藏侧边栏和设置入口，需先退出看板调整语言，再重新进入。可通过侧栏切换设置功能，或点击“返回看板”回到业务页面。

管理员在设置中心分别管理 **QC 通知员工** 与 **仓库通知员工**，按飞书姓名检索并选择接收者，编辑对应角色的通知功能，无需手填 Open ID。公司通讯录的检索范围受飞书授权约束；提醒由云端独立定时检查，关闭浏览器后继续运行。角色配置与升级步骤见 [员工检索与通知角色](docs/EMPLOYEE_ROLES.md)，提醒口径见 [检验员待检提醒指南](docs/INSPECTOR_REMINDERS.md)。

## 技术架构

| 层级 | 技术 | 职责 |
| --- | --- | --- |
| 页面与交互 | HTML、CSS、原生 JavaScript | 页面布局、筛选、状态管理与多语言 |
| 数据可视化 | ECharts | 趋势、排名及风险图表 |
| 账号服务 | Cloudflare Pages Worker、D1 | 账号、会话、权限与同源查询网关 |
| 接口代理 | 独立 Cloudflare Worker | 内部服务绑定访问 QMS，保存 QMS Secrets |
| 待检提醒 | 定时 Cloudflare Worker、独立 D1、飞书应用机器人 | 完整查询待检任务、按人和泰国日期去重、私信发送及状态记录 |
| 数据源 | QMS | 提供工厂字典与检验记录 |
| 检查与测试 | Node.js 内置工具 | 语法检查、资源校验与回归测试 |
| 持续集成与部署 | GitHub Actions、Cloudflare Pages | CI 验证，官方 Wrangler Direct Upload 发布 |

浏览器登录后向同源 `/api/qms` 发送查询条件，QMS 登录凭证保存在独立 Worker Secrets 中。本仓库包含前端、账号服务、数据库结构、测试及部署配置；QMS 代理仍独立部署，通过服务绑定访问。

## 快速开始

### 环境要求

- Git
- Node.js 22 或更新版本
- 支持现代 JavaScript、Canvas 与 Popover API 的新版浏览器

静态预览、测试和构建只需 Node.js。Cloudflare 登录版部署使用锁定版本的 Wrangler，可通过 pnpm 安装开发依赖。

### 独立账号登录版

独立登录版采用 Cloudflare Pages Functions + D1，提供管理员开通账号、查看者权限、停用账号、重置密码和个人修改密码；不依赖 Cloudflare Access。看板页面和同源 QMS 接口均由服务端验证会话，密码使用原生 scrypt 加盐哈希，浏览器通过 HttpOnly Cookie 登录。

登录版构建到 `dist-auth/`，仅用于 Cloudflare Pages 高级模式；`dist/` 用于界面静态预览。原 GitHub Pages 发布工作流和 CNAME 文件已经移除。详细配置、切换状态和恢复流程见 [账号登录部署指南](docs/ACCOUNT_LOGIN.md)。

在 PowerShell 7 或 WSL Ubuntu 中执行以下命令，可使用完全独立的虚构数据和内存数据库验证登录界面：

```sh
node scripts/serve-auth.mjs
```

终端会显示本机初始化链接。此入口不连接 QMS、不使用正式账号，停止进程后测试账号全部清空。不要在本机测试页面使用正式密码。

### 获取代码并启动

```sh
git clone https://github.com/Marginal-Z/iqc-quality-dashboard.git
cd iqc-quality-dashboard
node scripts/serve.mjs
```

上述命令在 PowerShell 7 或 WSL Ubuntu 中执行。启动后访问 [本地测试看板](http://127.0.0.1:8765/__test__/)，使用虚构数据验证界面。静态预览不提供服务端登录或真实 QMS 接口；完整账号流程使用前述 `serve-auth.mjs` 测试入口。

如需使用其他端口：

```sh
node scripts/serve.mjs 8766
```

### 使用测试数据

访问 [本地测试页面](http://127.0.0.1:8765/__test__/)，可在不连接 QMS 的情况下查看页面并验证大数据量展示。

测试场景包含 6,000 条虚构记录、1,500 条待检任务和 300 家风险供应商，使用独立的内存缓存。测试入口与数据不会进入生产构建。

## 常用命令

在项目根目录的 PowerShell 7 或 WSL Ubuntu 中执行：

| 命令 | 说明 |
| --- | --- |
| `node scripts/serve.mjs` | 启动本地预览服务 |
| `node scripts/check.mjs` | 检查脚本语法、静态资源引用及前端凭证字面量 |
| `node --test tests/*.test.cjs` | 运行自动化回归测试 |
| `node scripts/build.mjs` | 生成静态站点构建产物 |
| `node scripts/build-auth.mjs` | 生成受保护的 Cloudflare Pages 构建产物 |
| `node scripts/serve-auth.mjs` | 使用内存账号库与虚构 QMS 响应预览登录流程 |
| `node scripts/provision-reminders.mjs` | 首次配置提醒服务密钥；先按提醒指南部署独立数据库与 Worker |
| `git diff --check` | 检查差异中的空白格式问题 |

静态预览输出位于 `dist/`，正式认证版输出位于 `dist-auth/`。两种产物均采用资源白名单；测试、文档、本地凭据和一次性初始化令牌不进入构建产物。

## 项目结构

```text
iqc-quality-dashboard/
├── .github/workflows/
│   └── ci.yml                 # 测试与两种构建验证
├── assets/
│   ├── dashboard.css          # 通用页面与供应商大屏样式
│   ├── incoming-wallboard.css # 来料大屏布局与尺寸适配
│   ├── dashboard.js           # 数据请求、业务统计与页面渲染
│   ├── ui-i18n.js             # 补充界面翻译与日期格式化
│   ├── settings.css           # 语言设置面板
│   └── wallboard.js           # 自动滚动与图表尺寸调度
├── auth/                      # 登录、账号管理及机器人提醒配置界面
├── server/                    # 认证 Worker、待检查询及数据库结构
│   └── reminders/             # 独立提醒 Worker、飞书客户端与可靠发送记录
├── docs/                      # 维护及验证文档
├── scripts/                   # 预览、检查与构建脚本
├── tests/                     # 回归测试与本地测试数据
├── index.html                 # 页面入口
├── echarts.min.js             # 图表库
├── wrangler.jsonc             # 正式部署与隔离预览绑定配置
├── wrangler.reminders.jsonc   # 私有提醒 Worker、独立 D1 与定时触发器
├── package.json               # 项目信息与命令入口
└── CHANGELOG.md               # 更新日志
```

## 配置与部署

新增能力及统计边界见 [Cpk 与仓管通知](docs/QUALITY_EXTENSIONS.md)。Cpk 从侧栏进入；仓管通知在机器人提醒页独立配置，正式启用前需核实飞书接收者和应用可用范围。

### 数据接入

默认数据源配置位于 `assets/dashboard.js` 的 `QMS_CONFIG` 中，包括代理地址、QMS 接口地址和默认工厂。部署到其他环境时，应同步核对前端配置与 Worker 的上游设置。

账号、密码和认证密钥应仅在服务端配置，不应写入前端文件、提交记录或构建产物。当前前端无需填写 QMS 登录凭证。

### 自动发布

`main` 是正式源码分支。变更通过 Pull Request 与 CI 验证后合并，在 PowerShell 7 或 WSL Ubuntu 执行 `npm run release:pages`：统一入口调用官方 Wrangler 发布，验证当前生产提交和双域名后删除旧部署，仅保留最新成功生产部署。当前 CI 负责检查、测试和构建，不自动部署。清理失败或站点验证失败时停止删除，处置步骤见[维护指南](docs/MAINTENANCE.md#部署保留策略)。提醒 Worker 与 Pages 分别发布，步骤见 [提醒维护指南](docs/INSPECTOR_REMINDERS.md#发布与回滚)。

正式认证站使用 Cloudflare Pages Direct Upload，配置以 `wrangler.jsonc` 为准。生产域名为 [iqc.namecheap.xin](https://iqc.namecheap.xin/)，迁移和最新验证状态见 [账号登录部署指南](docs/ACCOUNT_LOGIN.md)。不再通过 GitHub Pages 发布；预览环境默认不绑定账号数据库或 QMS。

生产发布应使用完整构建产物，确保 HTML、CSS 和 JavaScript 来自同一版本。具体发布检查与回退方式见[维护指南](docs/MAINTENANCE.md)。

## 开发协作

1. 同步远程 `main`，创建独立开发分支。
2. 完成修改，并运行检查、测试和构建命令。
3. 涉及界面时，使用本地测试数据验证语言切换、筛选和大屏展示。
4. 更新相关文档，以 Conventional Commits 格式提交变更。
5. 推送分支并创建 Pull Request，说明变更范围与验证结果。

问题反馈可提交至 [Issues](https://github.com/Marginal-Z/iqc-quality-dashboard/issues)。请说明页面、语言、工厂范围及复现步骤；涉及业务数据的截图应先脱敏。

## 数据口径与使用说明

- 指标与趋势依赖 QMS 返回的数据及字段，缺少上游字段时显示空状态，不生成替代业务数据。
- 部分 KPI 与排名图采用不同合格率统计口径，比较前应确认分母与统计范围。
- 季度和年度筛选当前分别表示滚动 3 个月与 12 个月。
- 大屏自动滚动支持鼠标悬停暂停；页面切到后台时暂停动画，系统启用“减少动态效果”时保留手动操作。

详细的统计口径、缓存机制和运维边界见[维护指南](docs/MAINTENANCE.md)；验证记录见[验证文档](docs/VALIDATION.md)。

员工姓名选择、通知配置和权限边界见[设置中心说明](docs/SETTINGS.md)。
