# Skip Interstitial

在浏览器中打开 QQ、微信、豆包或抖音的外链时，Skip Interstitial 会从支持的中间页读取目标网址，并在当前标签页打开。提供 Chrome / Edge 扩展和 Tampermonkey 用户脚本。

## 安装

| 使用环境 | 安装方式 |
| --- | --- |
| 桌面 Chrome / Edge 111+ | 从 [最新发布](https://github.com/yizheGao/skip-interstitial/releases/latest) 下载 `skip-interstitial-<版本>.zip`，解压后在扩展管理页选择「加载已解压的扩展程序」。 |
| 已安装 Tampermonkey 的浏览器 | 点击[安装用户脚本](https://raw.githubusercontent.com/yizheGao/skip-interstitial/main/userscript/tencent-bypass.user.js)，在脚本管理器中确认安装。 |

同一浏览器选择一种安装方式即可。QQ、微信等手机 App 的内置浏览器无法加载桌面扩展。[安装、更新与卸载](docs/INSTALL-zh.md)

## 适用范围

| 遇到的页面 | 行为 |
| --- | --- |
| QQ 外链确认页 | 从 `pfurl` 等参数读取目标，保留目标网址自己的查询参数。 |
| 微信外链提示页 | 尝试从地址参数或页面提供的数据中识别目标。页面没有可识别的网址时，保留原页供手动处理。 |
| 豆包、抖音、头条的 `link.wtturl.cn` 中转链接 | 读取 `target`。遇到嵌套中间页时，最多解析五层。 |

链接在本地解析。扩展会自动打开目标网址，目标网站的可信度仍需自行判断。匹配范围按主机名和路径限定，普通微信文章可以照常阅读。

## 开发

安装 Node.js 18 或更高版本。在仓库根目录运行以下命令，无需安装 npm 依赖。

```sh
npm test       # 运行行为测试
npm run check  # 检查脚本语法、扩展配置、版本和行为测试
npm run pack   # 生成 dist/skip-interstitial-<版本>.zip 并输出 SHA-256
```

扩展源码在 [extension/](extension/)，可直接加载该目录调试。用户脚本在 [userscript/](userscript/)，可独立安装。测试使用 Node.js 的虚拟机模拟页面和导航事件，可离线运行。

支持的页面和参数集中在 [rules.json](rules.json)。修改后运行 `npm run sync:rules`，将规则和同步生成的文件一起提交。`npm run check` 会检查两个安装版本是否都已同步。

[报告问题](https://github.com/yizheGao/skip-interstitial/issues/new/choose) · [排障指南](docs/DEBUG-zh.md) · [更新记录](CHANGELOG.md) · [MIT 许可证](LICENSE)
