# 圣诞桌面小伙伴 · Christmas Desktop Pals

**圣诞桌面小伙伴是一款免费开源的 Windows 10 / 11 桌面宠物软件（支持 64 位与 32 位）。** 它把圣诞场景搬到桌面上：六只可拖动的小动物、飘落的雪花、点击互动，而且在你正常工作时不会挡住鼠标。[English README](README.md)

[下载 Windows 安装包](../../releases) · [项目主页](https://56yg.github.io/Christmas-Desktop-Pals/) · [反馈问题](../../issues)

> **一句话介绍：** 圣诞桌面小伙伴是一款轻量 Electron 应用，在桌面上绘制透明置顶窗口，显示小猫、小狗、兔子、企鹅、驯鹿、小狐狸六只卡通动物。你可以随意拖动、点击抚摸、投喂它们。除宠物和控制台外，窗口鼠标完全穿透，不影响电脑正常使用。

---

## 怎样在 Windows 桌面上养一只桌面宠物？

1. 从 [Releases 页面](../../releases) 下载 Windows 安装包。单个安装包同时支持 64 位与 32 位系统。
2. 运行安装包，选择「为我安装」（无需管理员权限）或「为所有人安装」，会自动创建桌面与开始菜单快捷方式。
3. 启动 **圣诞桌面小伙伴**，屏幕底部出现控制台，系统托盘出现应用图标。
4. 点击控制台里的动物缩略图添加宠物，然后用鼠标把宠物拖到桌面任意位置。单击宠物即可抚摸：爱心上浮、表情变化，开启「声音」后还会播放轻柔提示音。

如果 Windows Defender SmartScreen 提示未知发布者，选择「更多信息 → 仍要运行」。本项目以开源形式发布，安装包未做代码签名，详见[下载与校验](#下载与校验)。

---

## 用桌面宠物可以做什么？

### 拖动六只小动物玩耍

内置六只手绘 SVG 动物：**小猫、小狗、兔子、企鹅、驯鹿、小狐狸**，每只都有轻微的待机摆动动画。拖动宠物后位置会自动保存。开启「散步」可以让它们缓慢地在屏幕上移动。

### 抚摸、投喂、收集爱心

单击（不拖动）宠物即可抚摸：眼睛变成开心表情、爱心上浮、爱心总数增加。「投喂」按钮会给随机一只宠物投下虚拟食物并让它开心。开启「声音」后，交互会通过 Web Audio API 实时合成提示音，无需任何音频文件。

### 自定义圣诞场景

开启「雪花」可在画布上渲染飘雪。场景还包含顶部彩灯、圣诞树与礼物盒。「置顶」让宠物始终显示在窗口之上，关闭后则位于窗口下方。

### 托盘与控制台双重控制

所有操作都能在底部控制台和系统托盘菜单中完成，隐藏控制台后依然可以添加宠物、暂停雪花或退出程序。

| 控制项 | 作用 |
| --- | --- |
| 动物缩略图 | 添加对应动物到桌面 |
| 雪花 | 显示 / 隐藏飘雪 |
| 散步 | 让宠物缓慢移动 |
| 声音 | 开启 / 关闭交互音效 |
| 置顶 | 让窗口保持在最前 |
| 投喂 | 给随机一只宠物投食 |
| 复位 | 把所有宠物移回默认位置 |
| 双击托盘图标 | 展开 / 收起控制台 |
| 托盘菜单 → 退出 | 退出应用 |

---

## 常见问题

**圣诞桌面小伙伴能离线使用吗？数据保存在哪里？**

可以完全离线使用。图形全部是内联 SVG，音效由浏览器实时合成。设置、宠物位置和爱心数保存在 Electron 应用的浏览器 `localStorage` 中，下次启动自动恢复。无需账号、网络或云服务。

**会影响我的工作或游戏吗？**

不会。透明窗口除宠物和控制台外均忽略鼠标事件，点击和按键会穿透到下方应用。你也可以暂停雪花、隐藏控制台，或从托盘菜单隐藏整个窗口。

**支持 32 位 Windows 吗？**

支持。NSIS 安装包同时打包 x64 与 ia32 两套 Electron 运行时，安装时自动选择。目标系统为 Windows 10 与 Windows 11。

**如何添加自己的动物？**

在 `src/renderer/app.js` 的 `PET_TYPES` 中新增一项 `{ name, svg }`，并在 `src/main/main.js` 的 `PET_LABELS` 中同步添加托盘名称。控制台和托盘菜单会根据注册表自动生成按钮。

**为什么 Windows 提示未知发布者？**

开源项目通常没有购买代码签名证书，未签名安装包会触发 SmartScreen 提示。运行前请对照[下载与校验](#下载与校验)中的 SHA-256 校验值确认文件完整性。

---

## 项目结构与各文件用途

```
desktop-pets/
├── package.json              # 项目元数据、npm 脚本、开发依赖
├── electron-builder.yml      # Windows NSIS 安装包打包配置
├── README.md                 # 英文项目说明（面向国际用户与搜索引擎）
├── README.zh-CN.md           # 中文项目说明
├── docs/index.html           # GitHub Pages 项目主页（含结构化数据）
├── .gitignore                # Git 忽略 node_modules 与 dist
├── LICENSE                   # MIT 许可证
├── scripts/
│   └── build.js              # 构建包装脚本，默认走国内镜像
├── build/
│   ├── make_icon.py          # 用 Pillow 生成图标的脚本
│   ├── icon.png              # PNG 图标
│   └── icon.ico              # Windows 应用 / 托盘 / 安装程序图标
└── src/
    ├── main/
    │   ├── main.js           # 主进程：窗口、托盘菜单、IPC、生命周期
    │   └── preload.js        # 预加载脚本：安全桥接渲染进程与主进程 API
    └── renderer/
        ├── index.html        # 界面结构
        ├── styles.css        # 样式、动画、圣诞主题
        └── app.js            # 宠物注册表、拖拽、互动、雪花、持久化
```

打包后生成 `dist/`（不纳入版本管理），包含一个同时支持 x64 / ia32 的 NSIS 安装包，以及两个免安装绿色目录。

---

## 环境要求

| 项目 | 要求 |
| --- | --- |
| 操作系统 | Windows 10 或更高版本（x64 / x86 均可） |
| Node.js | 18+（推荐 20/22 LTS，仅构建时需要） |
| Python | 3.x + Pillow（仅重新生成图标时需要） |
| 运行时依赖 | 无。Electron 运行时已随安装包一起分发 |

目标机器**无需**安装 Node.js、Python 或 .NET，安装包已包含全部运行所需资源与依赖。

## 本地运行

```bash
cd desktop-pets
npm install          # 首次执行：安装 Electron 与打包工具
npm start            # 启动应用（或 npm run dev 查看日志）
```

启动后桌面底部出现控制台，任务栏托盘出现图标。找不到控制台时，双击托盘图标可展开 / 收起。

## 从源码构建

```bash
npm run build:cn     # 推荐：走国内镜像，生成同时支持 x64 / ia32 的单个安装包
```

其他命令：`npm run build:all`（直连官方源）、`npm run build:x64`、`npm run build:ia32`、`npm run dist`、`npm run icon`。

产物位于 `dist/` 目录。`electron-builder.yml` 的 `files` 字段确保 `src/` 全部代码被打入安装包；`scripts/build.js` 默认设置 `ELECTRON_MIRROR` 与 `ELECTRON_BUILDER_BINARIES_MIRROR`，可用同名环境变量覆盖。

## 下载与校验

安装包未签名，请先校验完整性：

```powershell
Get-FileHash .\ChristmasDesktopPals-Setup-1.0.0.exe -Algorithm SHA256
```

将结果与 [Releases 页面](../../releases) 的校验值对比。正式分发建议购买代码签名证书后重新打包。

## 扩展指南

应用按「主进程 / 预加载桥 / 渲染层」分层：

- **新增动物**：在 `src/renderer/app.js` 的 `PET_TYPES` 中新增 `{ name, svg }`，并在 `src/main/main.js` 的 `PET_LABELS` 中同步托盘名称。
- **新增互动**：在 `Pet` 类中新增方法并绑定按钮；需要主进程能力时在 `preload.js` 暴露方法、在 `main.js` 注册 IPC。
- **新增界面元素**：在 `index.html` 添加元素、在 `styles.css` 添加样式；需要接收鼠标事件的元素必须带 `class="interactive"`。

## 技术说明

- Electron 31.7.7（同时提供 x64 / ia32 构建）。窗口使用 `transparent + frame:false + focusable:false + alwaysOnTop`，默认 `setIgnoreMouseEvents(true, {forward:true})`，通过 `mousemove` + `document.elementFromPoint` 命中 `.interactive` 元素时切换为可交互，实现「桌面穿透 + 宠物可点击」。
- 动物图形为内联 SVG，音效由 Web Audio API 生成，不依赖外部图片 / 音频资源，安装包完全自包含。
- 单实例锁避免重复启动；显示器参数变化时自动重设窗口边界。

## 许可证

基于 [MIT License](LICENSE) 发布，可自由使用、修改与分发，包括商业用途，只需保留许可证声明。
