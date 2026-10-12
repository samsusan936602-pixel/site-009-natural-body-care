# johnvarelix.com DNS 配置

| 类型 | 名称 | 内容 | 优先级 | 代理 |
|---|---|---|---|---|
| A | johnvarelix.com | 47.253.4.131 | — | 开启 |
| CNAME | brevo1._domainkey.johnvarelix.com | b1.johnvarelix-com.dkim.brevo.com | — | 关闭 |
| CNAME | brevo2._domainkey.johnvarelix.com | b2.johnvarelix-com.dkim.brevo.com | — | 关闭 |
| CNAME | www.johnvarelix.com | johnvarelix.com | — | 开启 |
| MX | johnvarelix.com | route3.mx.cloudflare.net | 66 | 关闭 |
| MX | johnvarelix.com | route2.mx.cloudflare.net | 13 | 关闭 |
| MX | johnvarelix.com | route1.mx.cloudflare.net | 61 | 关闭 |
| TXT | cf2024-1._domainkey.johnvarelix.com | "v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAiweykoi+o48IOGuP7GR3X0MOExCUDY/BCRHoWBnh3rChl7WhdyCxW3jgq1daEjPPqoi7sJvdg5hEQVsgVRQP4DcnQDVjGMbASQtrY4WmB1VebF+RPJB2ECPsEDTpeiI5ZyUAwJaVX7r6bznU67g7LvFq35yIo4sdlmtZGV+i0H4cpYH9+3JJ78k" "m4KXwaf9xUJCWF6nxeD+qG6Fyruw1Qlbds2r85U9dkNDVAS3gioCvELryh1TxKGiVTkg4wqHTyHfWsp7KD3WQHYJn0RyfJJu6YEmL77zonn7p2SRMvTMP3ZEXibnC9gz3nnhR6wcYL8Q7zXypKTMD58bTixDSJwIDAQAB" | — | 关闭 |
| TXT | _dmarc.johnvarelix.com | v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com | — | 关闭 |
| TXT | johnvarelix.com | "v=spf1 include:_spf.mx.cloudflare.net ~all" | — | 关闭 |
| TXT | johnvarelix.com | brevo-code:bead669b6978a2c81438e9cf2cc07fcf | — | 关闭 |

网站 A / www CNAME 已开启 Cloudflare 代理；邮件记录始终仅 DNS。

只保留一条 SPF：Cloudflare Email Routing 使用 `_spf.mx.cloudflare.net`。当前 Brevo 共享发信服务未要求根域名 SPF include；其返回路径 SPF 由 Brevo 管理，域名对齐通过已经验证的 DKIM 完成。不得额外添加第二条 SPF。

DMARC 当前为观察策略 `p=none`；报告送往 Brevo 提供的地址。

参考：https://help.brevo.com/hc/en-us/articles/35852083084178-Domain-setup-for-better-email-deliverability
