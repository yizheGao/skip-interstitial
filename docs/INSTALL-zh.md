# 安装与更新

## Chrome / Edge 扩展

1. 在 [Releases](https://github.com/yizheGao/skip-interstitial/releases/latest) 页面的 Assets 中下载 `skip-interstitial-<版本>.zip`。
2. 将 ZIP 解压到准备长期保留的文件夹。
3. 在 Chrome 打开 `chrome://extensions/`，或在 Edge 打开 `edge://extensions/`，开启「开发者模式」。
4. 点击「加载已解压的扩展程序」，选择**直接包含 `manifest.json` 的文件夹**。安装成功后，扩展列表会显示名称、版本和启用开关。

支持 Chrome / Edge 111 及以上版本。从源码安装时，选择仓库内的 `extension/` 目录。下载 Release 中的扩展 ZIP 时，`manifest.json` 就在解压后的根目录。

**更新**时，将新包解压并替换原安装目录里的文件，然后在扩展管理页点击「重新加载」。要暂停扩展，关闭启用开关即可。要卸载，点击「移除」。

## Tampermonkey 用户脚本

1. 在使用的浏览器中安装并启用 Tampermonkey。
2. 打开[用户脚本安装链接](https://raw.githubusercontent.com/yizheGao/skip-interstitial/main/userscript/tencent-bypass.user.js)，在弹出的 Tampermonkey 页面确认安装。
3. 在 Tampermonkey 管理面板查看脚本是否已启用。若浏览器提示需要允许用户脚本，请在 Tampermonkey 的扩展详情中开启相应权限。

使用安装链接获取的是仓库 `main` 分支的脚本。再次打开同一链接可检查版本并更新，也可以从管理面板停用或删除。

## 验证安装

在安装了扩展或脚本的浏览器中打开下面的示例。它使用 QQ 确认页包装公开的示例域名，预期目标是 `https://example.org/`。

```text
https://c.pc.qq.com/middlect.html?pfurl=https%3A%2F%2Fexample.org%2F
```

若仍停留在确认页，可先检查扩展或脚本是否启用、当前标签页是否有站点访问权限，再刷新页面。更多步骤见[排障指南](DEBUG-zh.md)。
