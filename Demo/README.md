# 官方演示插件

本目录用于开发者拉取 KaPlugin 的官方演示插件。八个示例均为 **v2.0.0**，面向 **Editor 0.3.x / EXT 2.0**。演示源与[正式扩展目录](../README.md)分开，便于按需安装。

[SDK 快速入门](https://github.com/Linkangyis/KaPlugin/blob/v0.3.0/sdk/README.md) · [完整源码](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions) · [清单与摘要](index.json) · [EXT 2.0 迁移](https://github.com/Linkangyis/KaPlugin/blob/v0.3.0/docs/extensions/execution.md)

## 添加演示源

在 [KaPlugin Editor v0.3.0](https://github.com/Linkangyis/KaPlugin/releases/tag/v0.3.0) 按 **Ctrl+Shift+X → 设置 → 扩展源**。保留已有源，另起一行粘贴下面的地址。点击 **应用 → 浏览 → 刷新**，搜索 `examples.`。也可以从表中下载签名包，选择 **从文件安装**。

```text
https://raw.githubusercontent.com/Linkangyis/KaPluginExtensionRegistry/main/Demo/index.json
```

## 按功能选示例

| 签名安装包 | 建议先试的操作 | 源码 |
| --- | --- | --- |
| [参数化底板](examples.board.kaext) | 创建底板，调整宽度再重新生成，观察撤销与工程配方 | [board](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions/board) |
| [最小板厚检查](examples.check.kaext) | 检查小于 2 mm 的板件，选板补印后查看 `extensions/examples.check/inventory/parts.txt` | [check](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions/check) |
| [二维网格绘制](examples.draw.kaext) | 在刀模中拖出矩形并观察毫米网格吸附 | [draw](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions/draw) |
| [纸构手册](examples.fieldguide.kaext) | 选择 180 × 180 mm 方形纸，预览封面、模块与步骤，切换配色 | [fieldguide](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions/fieldguide) |
| [AI 板件统计](examples.mcp.kaext) | 通过 MCP 查询当前工程的板件总数，再按最小厚度筛选 | [mcp](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions/mcp) |
| [三维测距](examples.measure.kaext) | 连续点选两个表面位置，查看毫米距离 | [measure](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions/measure) |
| [菜单与工具窗](examples.menu.kaext) | 从嵌套菜单打开窗口，通过消息更新状态栏 | [menu](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions/menu) |
| [五舌投影](examples.projection.kaext) | 试调间隙，看三维标注如何对应刀模，再批量开孔 | [projection](https://github.com/Linkangyis/KaPlugin/tree/v0.3.0/examples/extensions/projection) |

安装前核对权限与发布者。示例签名公钥的 SHA-256 指纹为 `b13fabd1531bce989d67385484a35934374fc8f49d7832ef9b97f6706299b5d0`。各安装包的 SHA-256 见 [index.json](index.json)。可在[编辑器 SDK 文档](https://github.com/Linkangyis/KaPlugin/blob/v0.3.0/sdk/README.md#获取八个官方演示插件)交叉核对发布者。

使用 v0.2.3 编辑器时请改用[历史示例](https://github.com/Linkangyis/KaPluginExtensionRegistry/tree/602dcf80241fdf116cd860364d596be33f4fb4fc/Demo)。示例和文档自有代码采用 [MIT](../LICENSE)。发布自己的版本前请更换 ID、发布者与签名密钥。
