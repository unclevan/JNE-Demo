# 后续开发交接说明

## 开始工作前

1. 完整阅读 `.codex/README.md` 中列出的上下文文档。
2. 检查当前工作区和未提交修改，保留用户已有变更。
3. 阅读用户本次需求涉及的最少文件，不要重新搭建项目或替换现有技术栈。

## 技术结构

- Vite + 原生 JavaScript + CSS；后台外壳采用 Vue 3 单文件组件。数值型图表使用 ECharts 按需注册；交易总览区域热力使用百度地图 JavaScript API 4.0 与 `BMapLib.HeatmapOverlay`。
- `src/main.js`：页面模板、路由状态和交互逻辑。
- `src/data.js`：标的和驾驶舱本地演示数据。
- `src/style.css`：门户、详情、AI助手和基础驾驶舱样式。
- `src/cockpit.css`：驾驶舱子页组件样式。
- `src/cockpit-layout.css`：驾驶舱满屏布局、指标卡、问号说明和核心分析样式。
- `src/admin.js`：后台 Vue 应用挂载、卸载和浏览器历史同步。
- `src/admin/AdminApp.vue`：后台侧栏、单组自动展开、多标签、右上角驾驶舱直达及原型交互。
- `src/admin/registry.js`：32 个 `module` 路由与页面元数据注册。
- `src/admin/pages/`：按工作台、资产解析、智能撮合、咨询运营、知识规则、风险辅助、报告和系统管理拆分的页面文件，合计覆盖 32 个后台路由。
- `src/admin/components.js`：页面标题、指标卡、筛选器、表格、微型趋势图等共享组件。
- `src/admin/icons.js`：后台菜单图标；`src/admin/overlays.js`：通用详情抽屉及弹窗。
- `src/admin-data.js`：运营后台菜单、指标、表格和专题页面的集中模拟数据。
- `src/admin.css`：运营后台独立的桌面端高密度管理界面样式。
- `vite.config.js`：GitHub Pages 相对资源路径配置。
- `.github/workflows/deploy-pages.yml`：GitHub Pages 自动发布流程。
- `.openai/hosting.json`：现有 Sites 项目标识；不得创建重复站点。

## 修改原则

- 门户、详情和驾驶舱沿用现有轻量结构；后台 Vue 外壳与原有业务页面模板并存，不引入整套外部后台模板或图表库。
- 演示数据集中维护，避免在大量事件处理代码中重复散落。
- 不接线上业务接口，不提交真实交易数据。
- 不展示真实个人敏感信息。
- 新增驾驶舱指标时同步补充问号口径说明。
- 新增数值型可视化时沿用 `src/main.js` 中的 ECharts 初始化机制，并为每个系列补充可读的 tooltip 和单位。
- 百度热力图依赖百度 JSAPI 与官方热力插件 CDN；保留 `overviewRegion` ECharts 降级图，不要删除地图加载失败后的兜底逻辑。正式域名变更时同步维护百度地图 AK 的 Referer 白名单。
- 新增 AI 推测性结论时标明依据和适用边界；涉及投资或风险判断时保留“仅供参考”、人工复核等必要提示。不要重新加入“演示环境”“本地模拟数据”等页面制作提示。
- 驾驶舱不在公开门户出现；内部后台右上角提供入口，`?page=cockpit` 和 `?page=admin&module=cockpit-entry` 均可直达。
- 门户 AI 和详情页 AI 使用同一助手形象，但回复上下文不同。

## 每次交付前验证

- 执行 `npm run build`，修复构建错误。
- 启动本地预览并确认 `/?page=cockpit` 能正常打开。
- 确认 `/?page=admin&module=workbench` 能正常打开，并抽查列表、抽屉、弹窗、字段复核和驾驶舱跳转。
- 按需求检查首页、详情页、页面跳转、AI咨询、AI资产解析和驾驶舱页签。
- 若修改驾驶舱，检查 1920×1080 下是否铺满、是否出现大面积空白或文字挤压。
- 若修改区域热力，需同时检查百度地图正常加载、暗色低干扰底图、热力云团与悬浮数值，以及断网或 AK 校验失败时的 ECharts 降级显示。
- 检查模拟数据标识和敏感信息边界。
- 完成后更新 `.codex/CURRENT_STATUS.md` 和受影响的设计文档。

## 源码和发布

- GitHub 仓库：`https://github.com/unclevan/JNE-Demo.git`（`unclevan/JNE-Demo`）。
- 目标分支：`main`。
- 客户访问优先使用 GitHub Pages：`https://unclevan.github.io/JNE-Demo/`。
- GitHub Pages 驾驶舱直达：`https://unclevan.github.io/JNE-Demo/?page=cockpit`。
- 工作区未必保留 `.git` 元数据。开始提交前先检查，不要对源文件执行破坏性重置；必要时使用安全的临时 Git 元数据连接现有远端。
- `.openai/hosting.json` 已绑定现有 Sites 项目，禁止重复创建项目或持久化临时凭证。
- 只有文档变化且不影响网页时，无需重新部署网页；页面源码或构建产物变化时再执行构建、推送和发布。
