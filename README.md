# KaPlugin Extension Registry

[KaPlugin Editor](https://github.com/Linkangyis/KaPlugin) 的公开扩展目录，供 **扩展中心 → 浏览** 使用。正式扩展的安装包、源码和授权说明由各自的仓库发布。**[Demo 目录](Demo/README.md) 用于开发者拉取官方演示插件**，包含独立 JSON 源和八个签名安装包。

## 添加目录

KaPlugin Editor v0.2.0 已预设此地址。首次使用请按 **Ctrl+Shift+X → 浏览 → 刷新**。若修改过扩展源，进入 **设置 → 扩展源**，将下列地址单独填入一行，点 **应用** 后再刷新。

```text
https://raw.githubusercontent.com/Linkangyis/KaPluginExtensionRegistry/main/index.json
```

## 开发者演示源

在「扩展源」列表另起一行添加以下地址。示例独立维护，默认源只列正式扩展。

```text
https://raw.githubusercontent.com/Linkangyis/KaPluginExtensionRegistry/main/Demo/index.json
```

[示例和安装包](Demo/README.md) · [索引](Demo/index.json) · [SDK 快速入门](https://github.com/Linkangyis/KaPlugin/blob/v0.2.3/sdk/README.md)

## 扩展清单

| 扩展 | 版本 | 用途 | 许可证 |
| --- | --- | --- | --- |
| [KaPluginStudio 高清渲染](https://github.com/Linkangyis/KaPluginStudio) | [1.0.0](https://github.com/Linkangyis/KaPluginStudio/releases/tag/v1.0.0) | Windows 多线程渲染、实时预览、保存与 MCP，需编辑器 v0.2.3 和 native.run | [MIT](https://github.com/Linkangyis/KaPluginStudio/blob/main/LICENSE) · [工具链声明](https://github.com/Linkangyis/KaPluginStudio/tree/main/licenses) |
| [CMYK 印刷导出](https://github.com/Linkangyis/KaPluginCMYK) | [1.1.0](https://github.com/Linkangyis/KaPluginCMYK/releases/tag/v1.1.0) | 保留 RGB 并按板材附加双面 CMYK PDF 和 TIFF，内置 ICC 可替换 | [MIT](https://github.com/Linkangyis/KaPluginCMYK/blob/v1.1.0/LICENSE) · [配置条款](https://github.com/Linkangyis/KaPluginCMYK/blob/v1.1.0/profiles/NOTICE.txt) |
| [CorelDRAW Exporter](https://github.com/Linkangyis/KaPluginCorelDRAW) | [1.1.0](https://github.com/Linkangyis/KaPluginCorelDRAW/releases/tag/v1.1.0) | 独立转换与校验，单板和生产包 CDRX 兼容刀线，无 EXE | [AGPL-3.0-or-later](https://github.com/Linkangyis/KaPluginCorelDRAW/blob/v1.1.0/LICENSE) |

**兼容版本**　CMYK 与 CorelDRAW 的 v1.1.0 需要 [KaPlugin Editor v0.2.1](https://github.com/Linkangyis/KaPlugin/releases/tag/v0.2.1) 或支持 EXT 1.3 的兼容版本。[ICC 设置与取件说明](https://github.com/Linkangyis/KaPlugin/blob/main/docs/cmyk-export.md)。仍使用 v0.2.0 时可安装 [CorelDRAW Exporter v1.0.0](https://github.com/Linkangyis/KaPluginCorelDRAW/releases/tag/v1.0.0)。三款可在 v0.2.3 同时启用。

**离线安装**　从扩展发布页下载 `.kaext` 和同名校验文件。在扩展中心选择 **从文件安装**。确认发布者、文件摘要与请求权限后再授权。扩展脚本会在应用内直接执行，只安装可信来源的扩展。

**公钥指纹**　KaPluginStudio 的 Ed25519 公钥 SHA-256 为 `84415eeb9169dbb4f5ad041262ab9b262d3ac84b468477f61080b7f517c8e90c`，请与[独立发布说明](https://github.com/Linkangyis/KaPluginStudio/releases/tag/v1.0.0)核对。该扩展随附本地 EXE，以当前 Windows 用户权限执行。

CMYK 印刷导出的 Ed25519 公钥 SHA-256 为 `454986e84e197466751b893811adad0627d73e8a25ca5ab99c4e86db69135dda`，见[独立发布说明](https://github.com/Linkangyis/KaPluginCMYK/releases/tag/v1.1.0)。

CorelDRAW Exporter 的 Ed25519 公钥 SHA-256 为 `121d9caa6b0fc1ea1c8376e5dbd575f4b0278486f16c1fd17a6e900a99acfc75`。请与[发布者说明](https://github.com/Linkangyis/KaPluginCorelDRAW/tree/v1.1.0)独立核对。每版文件摘要见 [index.json](index.json)。

## 维护目录

每条记录包含 ID、版本、名称、发布者、分类、用途、许可证、固定版本附件地址、`sha256` 和 `signer`。先发布签名包与源码，再更新索引。请勿提交私钥、未签名原生程序或临时下载地址。详见[签名和权限约定](https://github.com/Linkangyis/KaPlugin/blob/main/docs/extensions/distribution.md)。

本地调试时，将已下载的 `kaplugin.coreldraw.kaext`、`kaplugin.cmyk.kaext` 和 `kaplugin.studio.kaext` 放入 `packages/`，在此目录运行 `node serve.mjs`，并使用 `http://127.0.0.1:47638/index.json`。本地演示源使用 `http://127.0.0.1:47638/Demo/index.json`。本地服务仅向回环地址提供清单中列出的文件，不会更改公开目录。

目录自有元数据、脚本及文档使用 [MIT](LICENSE)。收录的扩展各自适用其发布者声明的许可。
