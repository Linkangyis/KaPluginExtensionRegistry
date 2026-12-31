# 官方演示插件 · 开发者专用源

这里是供开发者拉取 KaPlugin 官方演示插件的独立目录。包含 **8 个已编译、已签名的 .kaext 文件**。可在编辑器中试用，再对照源码实现自己的扩展。日常使用的[正式插件目录](../README.md)不会自动加入这些示例。

[SDK 快速入门](https://github.com/Linkangyis/KaPlugin/blob/v0.2.3/sdk/README.md) · [完整代码](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions) · [查看索引](index.json)

## 添加到扩展中心

1. 在 [KaPlugin Editor v0.2.3](https://github.com/Linkangyis/KaPlugin/releases/tag/v0.2.3) 按 **Ctrl+Shift+X**，打开 **设置 → 扩展源**。
2. 保留已有地址，另起一行粘贴下面的地址。点 **应用**，再切到 **浏览 → 刷新**。
3. 搜索 `examples.`，选择需要的示例，核对发布者、指纹和权限后安装。也可直接下载下表中的文件，通过 **从文件安装** 离线使用。

```text
https://raw.githubusercontent.com/Linkangyis/KaPluginExtensionRegistry/main/Demo/index.json
```

## 示例和源码

| 安装包 | 版本 | 演示内容 | 代码 |
| --- | --- | --- | --- |
| [参数化底板](examples.board.kaext) | 1.0.0 | 按毫米生成可编辑的矩形底板。可在设置中调整宽度，板件和配方会随工程保存。 | [examples.board](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions/board) |
| [最小板厚检查](examples.check.kaext) | 1.0.0 | 检查薄于 2 mm 的板件。可在功能页将它设为当前工程的必检项。 | [examples.check](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions/check) |
| [二维网格绘制](examples.draw.kaext) | 1.0.0 | 在二维刀模中拖动绘制矩形，自动对齐毫米网格。按 Esc 退出。 | [examples.draw](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions/draw) |
| [纸构手册 · 复古拼装说明书](examples.fieldguide.kaext) | 1.0.0 | 米白纸面、双色分章和可点击页签。按工程生成成品图、模块清单、插接定位与分步图解。 | [examples.fieldguide](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions/fieldguide) |
| [AI 板件统计](examples.mcp.kaext) | 1.0.0 | 统计当前工程的板件总数，支持按最小厚度筛选。AI 可调用此工具读取统计结果。 | [examples.mcp](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions/mcp) |
| [三维测距](examples.measure.kaext) | 1.0.0 | 在三维装配中依次点取两个表面位置，查看毫米距离。按 Esc 退出。 | [examples.measure](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions/measure) |
| [菜单与工具窗](examples.menu.kaext) | 1.0.1 | 打开独立工具窗，通过消息通道更新状态栏。 | [examples.menu](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions/menu) |
| [插接助手 · 五舌练习](examples.projection.kaext) | 1.0.0 | 使用原生截面引擎计算孔槽，提供试插间隙、定位、预览标注和可撤销的批量开孔。 | [examples.projection](https://github.com/Linkangyis/KaPlugin/tree/v0.2.3/examples/extensions/projection) |

每个包的 SHA-256 和发布者指纹记录在 [index.json](index.json)。该索引的下载地址相对于索引自身解析。演示包的 Ed25519 公钥指纹为 `b13fabd1531bce989d67385484a35934374fc8f49d7832ef9b97f6706299b5d0`。[编辑器仓库中的核对信息](https://github.com/Linkangyis/KaPlugin/blob/v0.2.3/sdk/README.md#获取八个官方演示插件)。

这些示例和文档的自有代码采用 [MIT](../LICENSE)。制作自己的版本时请替换清单 ID 和发布者，使用自己的签名密钥。
