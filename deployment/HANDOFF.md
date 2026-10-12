# Site-009 Terra Bath — 交接文档

## 项目概述

**站点**: Site-009 Terra Bath — 天然洗护 & 浴室用品独立站
**框架**: Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
**目标市场**: 美国（仅美国境内发货）
**dev server**: `http://localhost:3209`（端口 3209）
**项目路径**: `D:\site-factory\sites\site-009-natural-body-care\nextjs\`

---

## 快速启动

```powershell
# 杀旧进程
Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*next*3209*" -or $_.CommandLine -like "*site-009*" } | Stop-Process -Force
# 清缓存启动
Remove-Item -LiteralPath "D:\site-factory\sites\site-009-natural-body-care\nextjs\.next" -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3209" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-009-natural-body-care\nextjs"
# 验证（首次编译需 60-90 秒）
Start-Sleep -Seconds 60
node -e "const http=require('http');const req=http.get({hostname:'127.0.0.1',port:3209,path:'/',timeout:120000},res=>{let d='';res.on('data',c=>d+=c);res.on('end',()=>{console.log('HOME:',res.statusCode);process.exit(0);})});req.on('timeout',()=>{console.log('TIMEOUT');req.destroy();process.exit(1);});req.on('error',e=>{console.log('ERROR:',e.message);process.exit(1);});"
```

---

## 当前站点状态

### 路由清单（33 路由，全部 HTTP 200）

| 路径 | 类型 | 说明 |
|------|------|------|
| `/` | 页面 | 首页（Grid Collage Hero + Trust Bar + 大特征卡分类 + 瀑布流产品 + Ingredient Spotlight + Brand Story + Product Gallery + Newsletter） |
| `/shop` | 页面 | 商城页（分类过滤 + 排序 + pills） |
| `/shop?cat=xxx` | 页面 | 分类过滤 |
| `/product/[id]` | 页面 | 产品详情（JSON-LD + SKU + Specs + 味道/规格分开选择 + 相关推荐 + notFound） |
| `/cart` | 页面 | 购物车 |
| `/checkout` | 页面 | 3步 demo 结账（Contact→Shipping→Review）+ guest checkout |
| `/search` | 页面 | 实时搜索 + 分类过滤 |
| `/login` | 页面 | 登录（表单 + loading + 错误提示 + auth store） |
| `/register` | 页面 | 注册（表单 + 密码验证 + auth store） |
| `/account` | 页面 | 账户（登录后dashboard / 未登录提示） |
| `/about` | 页面 | 品牌故事（无虚构历史，含真实产品图） |
| `/contact` | 页面 | 联系表单 |
| `/faq` | 页面 | FAQ（18题 + 8分类 + 手风琴交互） |
| `/bath-guide` | 页面 | 洗护指南（6品类用法） |
| `/privacy` | 政策 | 19 条（CCPA+CPRA+COPPA+CAN-SPAM+数据泄露+第三方处理器+DNT+Sale定义+PCI） |
| `/terms` | 政策 | 32 条（仲裁+集体诉讼放弃+JAMS+FAA+责任上限+不可抗力+UGC+Severability+Waiver+Entire Agreement+Survival+Assignment） |
| `/refund` | 政策 | 10 条（部分退款+换货差价+取消订单+非退款项） |
| `/returns` | 政策 | 10 条（换货+退货标签+高价值$500+保险+损坏品48h） |
| `/shipping` | 政策 | 12 条（PO Box+APO/FPO+HI/AK+关税+延迟免责） |
| `/warranty` | 政策 | 10 条（1年+不可转让+付费维修+90天延长） |
| `/accessibility` | 政策 | 7 条（WCAG 2.1 AA + ADA） |
| `/cookie-policy` | 政策 | 8 条（独立 Cookie Policy） |
| `/prop65` | 政策 | 8 条（铅/镉披露 + 精油 + 致癌物 + OEHHA链接） |
| `/api/products` | API | 产品列表（支持 id/sort/category/limit） |
| `/api/categories` | API | 分类列表（含产品计数） |
| `/api/search` | API | 全文搜索 |
| `/api/auth/login` | API | Mock 登录 |
| `/api/auth/register` | API | Mock 注册 |
| `/api/auth/logout` | API | Mock 登出 |
| `/sitemap.xml` | SEO | 动态 sitemap |
| `/robots.txt` | SEO | robots.txt |

### 产品数据
- **125 个真实产品**（6 分类，全部 Shopify CDN 图片）
  - natural-soap: 20
  - shampoo-bars: 20
  - body-mist: 20
  - bath-bombs: 20
  - natural-deodorant: 23
  - body-lotion: 22
- 全部含 SKU（TRB-SOAP-0001 格式）
- 全部含 Materials（按品类匹配）
- 全部含 Specs（5-6 项/产品）
- **全部 125 产品变体已分离 scent + size**（味道和规格独立选择）
  - 每个产品 2-4 个变体组合
  - 味道选项：Eucalyptus / Lavender / Citrus / Unscented / Rose / Tea Tree / Rosemary Mint / Cedarwood / Cyprès 等
  - 规格选项：4 oz bar / 2 oz travel / 500 ml / 150 ml / 2.65 oz / 8 fl oz / Single / 3-Pack 等
  - 价格随规格联动（travel size -$15, value size +$20）
- Variant 标题已替换 "Default Title" → 具体规格
- 0 个 Default Title / 0 个 Unsplash / reviewCount === reviews.length（全 0）
- 产品来源：necessaire.com（102个）+ uncommonjames.com（23个）
- 12项质量门禁全部 PASS
- 变体审计：125/125 scent+size 分离，0 混合

### 设计系统
- **色调**: Dark Teal #0D3B3A + Amber #D4943A + Warm Stone #F2EDE7
- **字体**: Newsreader (display, serif) + Manrope (body, sans) — 不在已用14种内
- **CSS**: Tailwind v4 + CSS 变量 + `@theme inline` + `globals.css` + 30+ named classes
- **动画**: Framer Motion（RevealOnScroll + staggered + parallax）
- **Hero**: Grid Collage（4-tile asymmetric mosaic with product images）— 与已有8站完全不同

### 购物车 & 结账
- **无需登录即可加购物车和结账**（游客完整流程）
- CartDrawer: 居中弹窗 + spring 动画 + Zustand persist
- Checkout: 3步 (Contact→Shipping→Review) + guest checkout 提示条 + demo notice
- ProductCard: quick-add 按钮 + Sold Out 状态 + h-full + flex-col + mt-auto
- Product Detail: 味道选择 + 规格选择（分开）+ 数量 + 相关推荐（同分类4产品）+ 价格联动

### 登录/注册/账户
- 登录: 完整表单（邮箱+密码+图标）+ loading状态 + 错误提示 + 成功跳转/account
- 注册: 完整表单（姓名+邮箱+密码+确认密码）+ 密码匹配验证 + 最少6字符 + 成功跳转
- 账户: 登录后显示dashboard（用户信息+cart摘要+订单+登出）；未登录显示sign in提示
- Auth store: Zustand + persist + login/register/logout API调用
- Header: User图标（未登录→/login，已登录→/account）+ 移动端菜单含Sign in/Create account

### Header
- sticky top-0 z-50
- 搜索栏（可展开）
- User 图标 → /login 或 /account
- 购物车图标 + 数量 badge
- 移动菜单（含 Account 链接 + Sign in + Create account）

### Footer
- Newsletter 订阅表单（有成功反馈）
- 5 列布局：Brand / Shop / Support / Legal / Newsletter
- Support 列含 Bath Guide 链接
- Legal 列：Privacy, Cookie Policy, Terms, Refund, Prop 65, Do Not Sell My Info, Accessibility
- 底栏：版权 + 6个SVG支付图标组件（Visa/Mastercard/AMEX/Discover/PayPal/ApplePay）

---

## 合规要点（美国 DTC 独立站）

### 政策页对标（116条总计）
| 政策页 | 条款数 | 关键内容 |
|--------|--------|----------|
| Terms | 32 | 仲裁(JAMS+FAA) / 集体诉讼放弃 / 责任上限 / 不可抗力 / UGC / Severability / Waiver / Entire Agreement / Survival / Assignment |
| Privacy | 19 | CCPA+CPRA / COPPA / CAN-SPAM / 数据泄露72h / 第三方处理器 / DNT信号 / Sale定义 / PCI财务信息 |
| Shipping | 12 | PO Box / APO-FPO / HI-AK附加费 / 关税 / 延迟免责 / 丢失包裹 |
| Returns | 10 | 7天窗口 / 换货流程 / 退货标签 / 高价值$500+保险 / 损坏品48h |
| Refund | 10 | 原路退回 / 部分退款 / 换货差价 / 取消订单 / 非退款项 |
| Warranty | 10 | 1年 / 不可转让 / 付费维修 / 90天延长 |
| Cookie | 8 | 4类必要cookie / 未来规划 / 浏览器管理 / CCPA |
| Prop 65 | 8 | 铅/镉披露 / 精油 / 致癌物 / 天然矿物质 / OEHHA链接 |
| Accessibility | 7 | WCAG 2.1 AA / ADA / 已知限制 |

### 退货窗口
- **7 天**（在 config/site.ts 的 `returnsWindowDays` 统一定义）
- 全站同步：Returns / Refund / Terms / FAQ / Product Detail / Trust Strip

### Footer 必备链接
- "Do Not Sell My Info" → `/privacy#ccpa`
- "Prop 65 Warning" → `/prop65`
- "Cookie Policy" → `/cookie-policy`
- "Accessibility" → `/accessibility`

---

## 设计差异化声明（与已有8站对比）

| 维度 | 已有站点 | 本站 |
|------|---------|------|
| Hero | 008: Diagonal Split | Grid Collage (4-tile asymmetric mosaic) |
| 配色 | 008: Navy+Copper | Dark Teal #0D3B3A + Amber #D4943A |
| 字体 | 008: Bricolage+Hanken | Newsreader (serif) + Manrope (sans) |
| 分类 | 008: 横向滚动 | Large feature cards stacked (编号+图片+描述) |
| 产品 | 008: 4列网格 | Masonry waterfall |
| 导航 | 008: Standard sticky | Floating capsule nav (glass blur) |
| Section顺序 | 008: Hero→Trust→Cat→Feat→Science→Story→Reviews→News | Hero→Trust→Cat→Feat→Ingredient→Story→Gallery→News |
| 卡片圆角 | 008: 全圆角 | 混合 (sharp images, rounded controls) |
| 动画 | 008: RevealOnScroll+parallax | RevealOnScroll + staggered + accordion |

---

## 关键文件路径

```
sites/site-009-natural-body-care/nextjs/
├── app/
│   ├── page.tsx                 # 首页（8区段 + NewsletterForm组件）
│   ├── layout.tsx               # 根布局（Newsreader + Manrope）
│   ├── globals.css              # 全局样式 + CSS变量 + @theme inline + 30+ named classes
│   ├── sitemap.ts / robots.ts
│   ├── icon.svg
│   ├── product/[id]/
│   │   ├── page.tsx             # Server Component (generateStaticParams + notFound + JSON-LD)
│   │   └── ProductDetailClient.tsx  # Client Component (味道/规格分开选择 + 相关推荐)
│   ├── shop/page.tsx            # Suspense + useSearchParams
│   ├── cart/page.tsx
│   ├── checkout/page.tsx        # 3步 + guest checkout + 表单验证
│   ├── search/page.tsx          # Suspense
│   ├── login/register/account/
│   ├── about/contact/faq/bath-guide/
│   ├── privacy/terms/refund/returns/shipping/warranty/
│   ├── accessibility/cookie-policy/prop65/
│   └── api/
│       ├── products/route.ts
│       ├── categories/route.ts
│       ├── search/route.ts
│       └── auth/{login,register,logout}/route.ts
├── components/
│   ├── layout/{Header,Footer,CookieBanner}.tsx
│   ├── product/ProductCard.tsx  # h-full + flex-col + mt-auto + Sold Out
│   ├── cart/CartDrawer.tsx      # 居中弹窗 + spring
│   ├── animations/RevealOnScroll.tsx
│   ├── ui/{Toast,button}.tsx
│   └── Reveal.tsx               # 兼容 shim
├── lib/
│   ├── data/products.ts         # 125产品数据（含SKU/Materials/Specs/scent+size变体）
│   ├── api/{types,client}.ts
│   ├── store/{cart,ui,auth}.ts  # Zustand + persist
│   ├── format.ts / utils.ts
├── config/site.ts               # 品牌配置 + 分类 + 导航 + returnsWindowDays=7
├── fetch-real.cjs               # 产品抓取脚本（necessaire.com）
├── fetch-more.cjs               # 扩展抓取脚本
├── fix-variants-v2.cjs          # 变体分离脚本（scent + size）
├── fix-products-v2.cjs          # 描述清洗 + 变体生成脚本
├── enrich-products.cjs          # 产品数据充实脚本（SKU/Materials/Specs）
├── check.cjs                    # 质量检查脚本（12项）
├── audit2.cjs                   # 综合审计脚本（36项）
├── audit-variants.cjs           # 变体审计脚本
├── package.json / tsconfig.json / next.config.ts
├── postcss.config.mjs / eslint.config.mjs
└── SITE-PLAN.md
```

---

## 关键约束（17条）

1. 不使用 Unsplash 占位图 — 产品图全部 Shopify CDN
2. 不编造评价/评分/创始故事 — reviewCount === reviews.length
3. 退货窗口统一 7 天（config/site.ts 的 returnsWindowDays）
4. Footer 必须包含 "Do Not Sell My Info" + "Prop 65 Warning" 链接
5. Terms 必须包含仲裁条款（JAMS + FAA + 集体诉讼放弃）
6. 所有政策页必须有物理地址：500 Madison Ave, Suite 18, New York, NY 10022
7. 政策页之间必须有交叉引用链接
8. 品牌色：Dark Teal #0D3B3A + Amber #D4943A，字体：Newsreader + Manrope
9. Header 用 sticky 不用 fixed
10. CartDrawer 居中弹窗（不用右侧滑出）
11. CookieBanner necessary-only 单按钮
12. Checkout demo 禁用 — 明确声明 "no payment processed"
13. ProductCard h-full + flex-col + mt-auto
14. 变体默认选 find(v=>v.available)
15. **购物车和结账不需要登录** — 游客可完整流程
16. 不用 output: 'export'；必须有 postcss.config.mjs
17. 验证 localhost 用 node http.get（不用 PowerShell，有代理问题）

---

## 建站脚本清单

| 脚本 | 用途 |
|------|------|
| `fetch-real.cjs` | 从 necessaire.com 抓取真实洗护产品 |
| `fetch-more.cjs` | 从更多店铺补充抓取 |
| `clean-and-fetch.cjs` | 清洗非洗护产品 + 重新分类 |
| `fetch-final.cjs` | 最终抓取 + 智能再分配 |
| `redistribute.cjs` | 将超满分类产品分配到不足20的分类 |
| `fix-products-v2.cjs` | 清洗描述 + 生成变体 |
| `fix-variants-v2.cjs` | 分离 scent + size 变体 |
| `enrich-products.cjs` | 添加 SKU + Materials + Specs |
| `check.cjs` | 12项质量门禁 |
| `audit2.cjs` | 36项综合审计 |
| `audit-variants.cjs` | 变体分离审计 |

---

## 审计结果

### 综合审计（36项全PASS）
- 产品图片：0复用, 全Shopify CDN, 0占位图
- 评价：0编造, reviewCount === reviews.length
- 首页：真实产品图, 无编造评价, 无图标当产品图
- About：有真实产品图, 无编造创始故事
- 政策页：全部达标（条款数+地址+交叉引用+关键词）
- Footer：Do Not Sell + Prop65 + Cookie + Accessibility + Newsletter + SVG支付图标
- Header: sticky
- CartDrawer: 居中弹窗
- Checkout: demo禁用
- CookieBanner: necessary-only
- ProductCard: h-full+flex-col+mt-auto
- 技术: next/font/google, 无output:export, postcss.config.mjs

### 变体审计
- 125/125 产品 scent+size 分离
- 0 混合, 0 扁平

### 路由审计
- 33/33 HTTP 200

---

## 已知问题 & 待办

### 待优化（后续在 Codex 进行）
1. **公司资料补充** — 替换 config/site.ts 中的占位信息：
   - 公司名称：Terra Bath Co. → 实际公司名
   - 地址：500 Madison Ave, Suite 18, New York, NY 10022 → 实际地址
   - 电话：+1-800-555-0219 → 实际电话
   - 邮箱：support@terrabath.shop → 实际邮箱
   - 域名：terrabath.shop → 实际域名
2. **支付功能** — 当前为 demo 结账，需接入 Stripe/PayPal
3. **用户认证** — Mock API，需接入真实后端
4. **产品评价** — 数据结构已预留，但无实际评价数据
5. **AWS 部署** — 需提供 AWS 凭证 + 域名 + deploy-config.json
6. **产品图片优化** — next/image 配置
7. **Google Search Console** — 提交 sitemap

---

## Codex 新对话提示词

```
你正在接手 Site-009 Terra Bath 天然洗护独立站的后续开发和部署工作。

## 项目位置
D:\site-factory\sites\site-009-natural-body-care\nextjs\

## 框架
Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11

## 当前状态
- 33 路由全部 HTTP 200，构建通过
- 125 个真实洗护产品（6分类），全部 Shopify CDN 图片
- 每个产品含 SKU + Materials + Specs + 味道/规格分离变体
- 7天退货窗口（config/site.ts 的 returnsWindowDays）
- 美国市场，仅美国境内发货
- 政策页已对标头部 DTC 站（116条总计：Terms 32 / Privacy 19 / Shipping 12 / Returns 10 / Refund 10 / Warranty 10 / Cookie 8 / Prop65 8 / Accessibility 7）
- 仲裁/Prop65/CCPA/COPPA/CAN-SPAM 全部就位
- 设计：Dark Teal #0D3B3A + Amber #D4943A / Newsreader + Manrope / Grid Collage Hero
- 购物车和结账不需要登录（游客可完整流程）
- 登录/注册/账户页面完整（Mock auth store）
- 变体审计：125/125 scent+size 分离

## dev server
端口 3209。启动前先杀旧进程：
Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*next*3209*" -or $_.CommandLine -like "*site-009*" } | Stop-Process -Force
Remove-Item -LiteralPath "D:\site-factory\sites\site-009-natural-body-care\nextjs\.next" -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3209" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-009-natural-body-care\nextjs"
首次编译需 60-90 秒。验证用 node http.get（不用 PowerShell Invoke-WebRequest，有代理问题）。

## 关键约束
1. 不使用 Unsplash 占位图 — 产品图全部 Shopify CDN
2. 不编造评价/评分/创始故事 — reviewCount === reviews.length
3. 退货窗口统一 7 天（config/site.ts 的 returnsWindowDays）
4. Footer 必须包含 "Do Not Sell My Info" + "Prop 65 Warning" 链接
5. Terms 必须包含仲裁条款（JAMS + FAA + 集体诉讼放弃）
6. 所有政策页必须有物理地址
7. 政策页之间必须有交叉引用链接
8. 品牌色：Dark Teal #0D3B3A + Amber #D4943A，字体：Newsreader + Manrope
9. Header 用 sticky 不用 fixed
10. CartDrawer 居中弹窗（不用右侧滑出）
11. CookieBanner necessary-only 单按钮
12. Checkout demo 禁用 — 明确声明 "no payment processed"
13. ProductCard h-full + flex-col + mt-auto
14. 变体默认选 find(v=>v.available)
15. 购物车和结账不需要登录 — 游客可完整流程
16. 不用 output: 'export'；必须有 postcss.config.mjs
17. 验证 localhost 用 node http.get（不用 PowerShell，有代理问题）

## 交接文档
完整信息见 D:\site-factory\sites\site-009-natural-body-care\HANDOFF.md

## 待办优先级
1. 补充公司资料（名称/地址/电话/邮箱/域名）→ 修改 config/site.ts
2. 接入真实支付（Stripe/PayPal）
3. 接入真实用户认证后端
4. 产品评价系统
5. AWS 部署（需 deploy-config.json + AWS 凭证 + 域名）
6. Google Search Console 提交 sitemap
7. 产品图片 next/image 优化

## 工厂级文档
- D:\site-factory\FACTORY-HANDOFF.md — 工厂交接文档
- D:\site-factory\BUILD-STANDARDS.md — 建站标准
- D:\site-factory\AGENT-SYSTEM.md — Agent 架构
- D:\site-factory\ERROR-LOG.md — 68条错误教训
```

---

## 建站教训

| 问题 | 原因 | 解决 |
|------|------|------|
| Shopify 429 限速严重 | 多店铺连续请求 | 5-6s延迟 + 3次重试 + 30个备选店铺 |
| 多数洗护品牌429/403 | Shopify反爬严格 | 最终从 necessaire.com 获取102个产品 |
| 产品分类不匹配 | 关键词匹配不够精确 | 按洗护关键词精确匹配 + 智能再分配 |
| 非洗护产品混入 | 从手表/电子店抓取 | 清洗脚本过滤非body-care关键词 |
| 变体混合味道+规格 | 原始数据格式不统一 | 解析 "Cyprès / 500 ml" 分离为 scent + size 字段 |
| 描述截断 | 原始数据200字符限制 | 扩展至380字符 + 去除源品牌文本 |
| Header重复import | 编辑时误加 | 去重 |
| 端口冲突 | 旧进程未完全终止 | taskkill /F /IM node.exe |
| ESLint配置不兼容 | eslint-config-next版本问题 | npm install eslint-config-next@latest |
```