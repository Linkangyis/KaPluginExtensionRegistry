# KaPlugin 官方扩展目录

[KaPlugin Editor v0.3.0](https://github.com/Linkangyis/KaPlugin/releases/tag/v0.3.0) · [正式目录 JSON](index.json) · [开发者演示源](Demo/README.md) · [EXT 2.0 SDK](https://github.com/Linkangyis/KaPlugin/blob/v0.3.0/sdk/README.md)

这里是编辑器 **扩展中心 → 浏览** 的默认来源，提供三款独立发布的扩展。当前目录适用于 **Editor 0.3.x / EXT 2.0**。从旧版升级请先更新编辑器，再安装对应插件。

## 选择扩展

| 扩展 | 安装后可以做什么 | 版本与许可 |
| --- | --- | --- |
| [KaPluginStudio](https://github.com/Linkangyis/KaPluginStudio) | 从导出菜单启动本机多线程渲染，预览进度，保存 PNG、JPEG 或 WebP。随包 EXE 需要 `native.run` 权限 | [v2.0.0](https://github.com/Linkangyis/KaPluginStudio/releases/tag/v2.0.0) · [MIT 与工具链声明](https://github.com/Linkangyis/KaPluginStudio/tree/v2.0.0/licenses) |
| [CMYK 印刷导出](https://github.com/Linkangyis/KaPluginCMYK) | 选择内置或印厂 ICC，按板材补充正反面 CMYK PDF 和 TIFF，可同时保留 RGB | [v2.0.0](https://github.com/Linkangyis/KaPluginCMYK/releases/tag/v2.0.0) · [MIT 与 ICC 声明](https://github.com/Linkangyis/KaPluginCMYK/blob/v2.0.0/profiles/NOTICE.txt) |
| [CorelDRAW Exporter](https://github.com/Linkangyis/KaPluginCorelDRAW) | 按全局板号导出 CDRX 兼容刀线，支持单板和生产 ZIP。扩展内含转换器与对应源码 | [v2.0.0](https://github.com/Linkangyis/KaPluginCorelDRAW/releases/tag/v2.0.0) · [AGPL-3.0-or-later](https://github.com/Linkangyis/KaPluginCorelDRAW/blob/v2.0.0/LICENSE) |

## 安装与升级

1. 打开编辑器，按 **Ctrl+Shift+X → 浏览 → 刷新**。如果曾删除官方目录，在 **设置 → 扩展源** 中单独添加下面第一行。
2. 选择扩展，核对版本、发布者指纹与权限。离线用户可从上表的版本链接下载 `.kaext`，再选择 **从文件安装**。
3. 使用 MCP 时重新连接客户端。需要分色或 CDR 时，用 `kap_export_formats` 核对格式，再用 `kap_production_plan` 核对生产包路径。

**默认源** 只列正式扩展。

```text
https://raw.githubusercontent.com/Linkangyis/KaPluginExtensionRegistry/main/index.json
```

**开发者演示源** 单独提供[八个签名示例](Demo/README.md)。学习画布工具、多级菜单、说明书模板或生产注册时，再添加这个地址。

```text
https://raw.githubusercontent.com/Linkangyis/KaPluginExtensionRegistry/main/Demo/index.json
```

<details>
<summary>仍在使用 Editor v0.2.3</summary>

请使用 [Studio v1.0.0](https://github.com/Linkangyis/KaPluginStudio/releases/tag/v1.0.0)、[CMYK v1.1.0](https://github.com/Linkangyis/KaPluginCMYK/releases/tag/v1.1.0) 和 [CorelDRAW v1.1.0](https://github.com/Linkangyis/KaPluginCorelDRAW/releases/tag/v1.1.0)。也可将默认地址替换为下面的固定历史源。升级编辑器后再切回当前源。

```text
https://raw.githubusercontent.com/Linkangyis/KaPluginExtensionRegistry/602dcf80241fdf116cd860364d596be33f4fb4fc/index.json
```

[旧版 Demo 目录](https://github.com/Linkangyis/KaPluginExtensionRegistry/tree/602dcf80241fdf116cd860364d596be33f4fb4fc/Demo)

</details>

<details>
<summary>核对来源与维护目录</summary>

扩展脚本在编辑器中直接执行。Studio 的本地程序以当前 Windows 账户权限运行。只安装可信软件，安装前从独立发布页核对 Ed25519 公钥的 SHA-256 指纹。

| 扩展 ID | 签名公钥指纹 |
| --- | --- |
| `kaplugin.studio` | `84415eeb9169dbb4f5ad041262ab9b262d3ac84b468477f61080b7f517c8e90c` |
| `kaplugin.cmyk` | `454986e84e197466751b893811adad0627d73e8a25ca5ab99c4e86db69135dda` |
| `kaplugin.coreldraw` | `121d9caa6b0fc1ea1c8376e5dbd575f4b0278486f16c1fd17a6e900a99acfc75` |

[索引](index.json)的 `signer` 指向发布者公钥指纹，`sha256` 指向对应版本的安装包摘要。先发布签名包与源码，核对下载内容后再更新索引。[签名和分发约定](https://github.com/Linkangyis/KaPlugin/blob/v0.3.0/docs/extensions/distribution.md)

本地调试时，将三个正式安装包放到 `packages/`，从仓库根目录运行 `node serve.mjs`。本地源为 `http://127.0.0.1:47638/index.json` 和 `http://127.0.0.1:47638/Demo/index.json`。

</details>

目录自有元数据、脚本与文档使用 [MIT](LICENSE)。各扩展保留各自的许可与声明。
