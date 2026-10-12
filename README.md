# JOHN VARELIX / Site 009

2026-10-12 本地项目归档备份。此仓库为可维护源码；当前品牌和部署信息以 `deployment/DEPLOYMENT-HANDOFF.md` 为准，旧 `SITE-PLAN.md` 和 `deployment/HANDOFF.md` 记录早期 Terra Bath 开发情况。

## 恢复开发

```powershell
git clone https://github.com/samsusan936602-pixel/site-009-natural-body-care.git
Set-Location site-009-natural-body-care
npm ci
npm run dev
```

开发端口为 3209。可执行 `node --test tests/auth.test.cjs` 验证账号存储，执行 `npm run build` 构建。客户数据库通过 `SITE_DATA_DIR` 指定，默认本地 `.data`；数据库和密钥不进入 Git。

## 服务器与更新

- 域名：johnvarelix.com；服务器：47.253.4.131。
- 运行版本：`/var/www/johnvarelix.com/current`，发布目录：`/var/www/johnvarelix.com/releases/`。
- 服务：`johnvarelix`；Node：`/opt/johnvarelix/node/bin/node`；端口：127.0.0.1:3209。
- 客户数据库：`/var/lib/johnvarelix/customers.sqlite`；备份：`/var/backups/johnvarelix/`。
- SSH 私钥只保存在本地凭据目录，不在仓库中。

GitHub 提交不会自动更新服务器，本仓库未配置自动部署。修改源码后必须先验证并构建，将 standalone 发布内容上传到新的 release 目录，按 `deployment/DEPLOYMENT-HANDOFF.md` 执行依赖安装、切换 current 和重启服务。保留客户数据库、证书及其他站点配置。`deploy-bootstrap.sh` 只用于首次部署。

也可通过 SSH 调整服务器配置或维护当前发布文件；当前服务器保存的是 standalone 构建产物，不应当作完整源码开发目录。修改网页功能优先在此仓库源码中进行；任何直接服务器修改也应记录并同步到仓库，避免下次部署覆盖。

## 备份范围

包含全部可维护源码、依赖锁文件、测试、商品及供应商数据、部署脚本、DNS/交接资料和三个历史发布压缩包。`deployment/backup-manifest-20261012.json` 记录原文件路径、仓库路径及 SHA-256。

未归档可重新生成的 node_modules、.next、浏览器测试输出、日志、TypeScript 缓存与 next-env.d.ts。本地账号数据库在清理前确认 users/sessions/attempts 均为 0；生产数据库继续保留在服务器，未上传 GitHub。
