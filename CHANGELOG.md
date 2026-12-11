# Changelog

## 1.0.1（待发布）

- 修复普通微信文章、QQ 非确认页带有 `url` 等参数时可能误跳的问题。两个安装版本都只处理顶层标签页内的 11 个已知路径，通用的「继续」「确定」按钮交由用户操作。
- 收窄原有的整站匹配。字节系仅匹配 `link.wtturl.cn/`，微信停止页仅匹配已知确认路径。`c.q.qq.com`、`pingtas.qq.com`、`cgi.connect.qq.com` 等尚无对应路径用例的站点保留原页。完整列表见 [rules.json](rules.json)。
- 失败诊断只记录主机名和字段概况，移除地址片段、页面字段名称和值。
- 扩展和用户脚本由同一份配置生成匹配规则。打包支持 Windows、Linux 和 macOS，CI 在 Windows 和 Linux 上校验 ZIP 内容。

## 1.0.0 — 2026-11-13（首个公开版本）

**支持面**

- QQ 中间页 `c.pc.qq.com/{middlect,middlem,middleb,index,ios,pc,android}.html`：`pfurl` 参数提取
- 微信停止页三种形态：`cgiData.url`（确认页）、`cgiData.links` 里的 base64 申诉链接（完全拉黑）、`cgiData.type=empty` 的 `desc`（实体编码）
- 字节 `link.wtturl.cn/?app_id=…&target=…`
- 腾讯页 ↔ 字节页互相套娃，递归解包上限 5 层
- `kf.qq.com` / `urlsec.qq.com` 白名单排除，避免误跳客服页

**实现要点**

- HTML 实体解码（`&#x2f;`、`&amp;`）先于正则匹配
- 参数多级解码，解出 `http(s)` 即停，避免二次解码污染目标自身的 query
- 地址栏参数、`cgiData` 三种形态、DOM 文本三层兜底，`inject` / `content` / `background` 按触发时机从早到晚
- `cgiData` 提取不挑字段名，递归扫描全部字符串值（字段改名仍可用）
- 提取失败时输出一行诊断日志，查询参数已剔除，不含 `bancode/bankey`

**工程**

- 83 条用例（66 条基础 + 17 条补充），Node `vm` mock，不联网
- CI 校验：语法/JSON、四份脚本常量表一致、版本号四处同步、真实票据扫描、全部用例
