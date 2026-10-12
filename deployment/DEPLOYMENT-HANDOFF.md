# JOHN VARELIX LLC 部署与邮件交接

更新日期：2026-09-21；首次部署：2026-09-20。

## 网站与公司资料

- 正式域名：https://johnvarelix.com
- www 与 HTTP 自动跳转到主域名 HTTPS。
- 公司：JOHN VARELIX LLC。
- 法人／公司代表：JOHN JAMES BRUNT。
- 地址：489 S JORDAN PKWY STE 371, SOUTH JORDAN, UT 84095, USA。
- 客服：support@johnvarelix.com。
- SSN、出生日期、EIN、SSH 私钥、Cloudflare/Brevo API 凭证未加入网站代码或发布包。

## 商店功能

- 全部 125 个产品保留上架；现有 268 个规格均可加入购物车。
- 保留支付品牌标识、购物车、联系人、配送地址、订单核对步骤。
- 支付尚未接入，付款按钮明确显示 Payment coming soon；不会收集银行卡信息、提交订单或显示付款成功。
- 原有模拟账号改为真实本地账号：注册、密码登录、会话恢复、退出均使用服务器数据库。
- 密码采用独立随机盐和 scrypt 哈希；会话 token 仅以哈希存入数据库，浏览器使用 HttpOnly / Secure / SameSite=Lax Cookie，7 天有效。
- 注册／登录带请求来源检查和尝试次数限制。账号信息不通过 localStorage 作为登录凭据。
- 当前没有自助密码重置和邮箱所有权验证功能。客户忘记密码时先联系 support；不得直接提供他人账号访问权限。
- 联系方式使用真实 mailto 链接；移除了不实际发送邮件的表单和虚假订阅成功提示。
- 本次未增加任何真实订单、客户或营销订阅。部署测试账号已清理。

## 商品数据核对

旧工程曾通过分类模板生成成分、重量、香型和尺寸，且存在类别误分。本次删除这些无法核实的字段，并按商品类型整理为：清洁、头发与头皮、香氛与配件、套装、除臭、皮肤与身体护理。

122 个商品已通过原始品牌公开商品接口匹配，并恢复原始规格与价格；无额外扩充商品。此核对不代表品牌授权、供货合同或实际库存证明；上架开关按用户指示开启。

以下 3 个原始页面已无法读取，保留旧目录名称、价格及一个不含虚构尺寸／香型的 Standard 选项。正式收款前需要补齐其准确商品选项：

1. Rosemary Hair Duo | Multi-Protein | Travel — 7507831783537。
2. The Body Essentials Mini — 7445692678257。
3. Kristin's Favorite Travel Duo — 8664527372311。

核对结果见 `catalog-verification.json`。原始采集快照仅在本地交接目录，不在公开网站中。

## 服务器隔离

服务器：47.253.4.131，Alibaba Cloud Linux 3，2 核 / 2 GiB。

| 项目 | 位置／设置 |
|---|---|
| 网站运行用户 | johnvarelix（不可交互登录） |
| Node.js | /opt/johnvarelix/node/bin/node，24.16.0 |
| 当前发布链接 | /var/www/johnvarelix.com/current |
| 发布目录 | /var/www/johnvarelix.com/releases/ |
| 当前版本 | /var/www/johnvarelix.com/releases/20260921-01 |
| 应用服务 | johnvarelix.service |
| 应用端口 | 127.0.0.1:3209，仅本机 |
| 客户数据库 | /var/lib/johnvarelix/customers.sqlite |
| 数据目录权限 | 700，数据库 600 |
| Nginx 配置 | /etc/nginx/conf.d/johnvarelix.com.conf |
| 日志 | /var/log/nginx/johnvarelix.com.access.log、journalctl -u johnvarelix |
| HTTPS 证书 | /etc/letsencrypt/live/johnvarelix.com/ |
| 数据库备份 | /var/backups/johnvarelix/，最近 14 份 |
| 每日备份 | johnvarelix-backup.timer |
| 证书续期 | johnvarelix-cert-renew.timer，每日检查两次 |

服务使用非 root 用户、文件系统写入限制，Node 堆上限 384 MiB，服务内存上限 768 MiB。数据库与发布文件分离，不随替换发布目录而删除。

备份使用 `/opt/certbot/bin/python` 的 SQLite 在线备份接口，并执行完整性检查。备份与原数据在同一服务器；当前没有异地备份。

2026-09-21 实测证书续期 dry-run 成功。定时备份已在次日实际运行，备份数据库完整性为 ok，部署测试账号数量为 0。

服务器已有 zorvantrading.com。本次保留其 Nginx 配置和全局 nginx.conf，修改前后文件哈希一致。后续站点应使用其他本地端口、独立目录、系统用户、数据目录和 server_name；不要覆盖 80/443 的共享 Nginx 服务。部署更多动态站点前需结合 2 GiB 实际可用内存规划容量。

常用命令：

```bash
systemctl status johnvarelix --no-pager
journalctl -u johnvarelix -n 100 --no-pager
systemctl restart johnvarelix
systemctl start johnvarelix-backup.service
systemctl list-timers 'johnvarelix-*' --no-pager
nginx -t
```

更新流程：本地完成构建与验证，打包 standalone 的 server.js / .next 及 static、package.json 和锁文件；在新 release 目录解压，使用该站 Node 执行 `npm ci --omit=dev --ignore-scripts` 安装 Linux 运行依赖，再切换 current 并重启 johnvarelix。不要上传 Windows node_modules，不要把客户数据库放入发布包。`deploy-bootstrap.sh` 仅用于首次引导，不应在运行中的站点重复执行。

## Cloudflare 与 DNS

完整记录及优先级见 `DNS-CONFIG.md` 和 `dns-records.json`。

- 网站根域名和 www 开启代理。
- SSL/TLS 为 Full (strict)，最低 TLS 1.2，强制 HTTPS。
- Bot Fight Mode、AI Bots Protection、Content Bots Protection、AI Training/Search/User 限制均为 disabled。
- 托管 robots.txt 关闭，Browser Integrity Check 关闭，没有新增站点爬虫拦截规则。
- 站点 robots.txt 允许抓取，sitemap 使用正式域名，并包括全部产品；账号、购物车等页面不放入 sitemap。
- 基础 DDoS／通用安全防护保留。允许抓取不等于搜索引擎一定收录。

## 收信

唯一收信规则：

`support@johnvarelix.com → Cloudflare Email Routing → lisahdhgdhdh5363627@gmail.com`

目标 Gmail 已验证，规则 enabled，Email Routing 状态 ready。Catch-all 未开启，未新增其他前缀。

仅使用 Cloudflare 提供的 3 条 MX，没有与其他收信服务 MX 混用。Cloudflare 的 SPF 和 DKIM 记录由 Email Routing 配置。

## 发信与 Gmail 设置

Brevo 域名 johnvarelix.com 已 verified / authenticated；两个 DKIM CNAME、所有权验证和 DMARC 均显示通过。support 发件身份 active，SMTP relay enabled。

| Gmail SMTP 字段 | 填写值 |
|---|---|
| 显示名称 | JOHN VARELIX LLC |
| 发件邮箱 | support@johnvarelix.com |
| SMTP 服务器 | smtp-relay.brevo.com |
| 端口 | 587 |
| 加密 | TLS / STARTTLS |
| 用户名 | ba30a0001@smtp-brevo.com |
| 密码 | Brevo 的 SMTP Key，由你在 Brevo 后台生成并填写 |

SMTP Key 与 API Key、Gmail 密码、Brevo 账号密码都不同。当前部署不需要把 SMTP Key 放在网站服务器上。

1. 登录 Brevo，进入 Settings → SMTP & API → SMTP，找到 SMTP login，创建一个专用于 Gmail 的 SMTP Key 并妥善保存。
2. 登录 lisahdhgdhdh5363627@gmail.com，打开 Gmail 设置 → 查看所有设置 → 账号和导入。
3. 在“用这个地址发送邮件 / Send mail as”中点击“添加其他电子邮件地址”。
4. 输入显示名称与 support@johnvarelix.com；这属于你的同一业务身份，可保持“视为别名”。
5. 按上表填写 SMTP 服务器、端口、用户名、SMTP Key，选择安全连接 TLS。
6. 完成 Gmail 发往 support 的确认邮件；邮件应由 Cloudflare 转寄到上述 Gmail。
7. 可设置 support 为默认发件地址，并选择“回复邮件时，使用收到邮件的地址回复”。
8. 使用其他邮箱给 support 发信，然后从 Gmail 选择 support 回复。在收件方“显示原始邮件”中检查 SPF、DKIM、DMARC 的实际结果及 From 域名。

本次已确认 SMTP 587 可建立 TLS 1.3 并提供认证机制，但没有使用 SMTP Key 登录，也没有代你完成 Gmail 配置或发送测试邮件。完整双向收发、实际邮件头评级和收件箱投递结果需在你完成 Gmail 设置后验证。

当前 Brevo 共享发送使用其返回路径进行 SPF 校验；账号返回的域名认证记录并不要求增加根域名 Brevo SPF include。因此根域名保持唯一的 Cloudflare SPF，依靠 Brevo DKIM 实现 DMARC 对齐。不要添加重复 SPF。

DMARC 当前 `p=none` 用于观察，报告发送至 Brevo 指定地址；不是 quarantine/reject 强制策略。

参考：[Brevo 域名认证](https://developers.brevo.com/docs/domain-authentication-and-verification)、[Brevo 域名与 SPF 架构](https://help.brevo.com/hc/en-us/articles/35852083084178-Domain-setup-for-better-email-deliverability)、[SMTP 登录与密钥说明](https://help.brevo.com/hc/en-us/articles/115000188150-Troubleshooting-Issues-with-Brevo-SMTP)。
