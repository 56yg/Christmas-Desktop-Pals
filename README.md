# Christmas Desktop Pals · 圣诞桌面小伙伴

**Christmas Desktop Pals is a free, open-source desktop pet app for Windows 10 and 11 (x64 and 32-bit).** It places a Christmas scene on your desktop with six draggable animals, falling snow, and click-to-pet interactions — all without blocking your mouse when you are working.

**圣诞桌面小伙伴**是一款开源 Windows 桌面宠物软件，支持桌面飘雪、可拖动小动物、点击互动与系统托盘控制。[阅读中文指南](README.zh-CN.md)

[Download for Windows](../../releases) · [Project website](https://56yg.github.io/Christmas-Desktop-Pals/) · [Report a bug](../../issues)

> **Short answer:** Christmas Desktop Pals is a lightweight Electron app that draws a transparent, always-on-top overlay on your desktop. It shows six cartoon animals (cat, dog, rabbit, penguin, reindeer, fox) that you can drag anywhere, click to pet, and feed. The overlay is click-through except over the pets and the control panel, so it does not interfere with normal Windows use.

---

## How do I get desktop pets on my Windows desktop?

1. Download the Windows installer from the [Releases page](../../releases). A single installer supports both 64-bit and 32-bit Windows.
2. Run the installer and choose **Install for me** (no administrator rights required) or **Install for everyone**. Desktop and Start-menu shortcuts are created automatically.
3. Start **Christmas Desktop Pals**. The control panel appears at the bottom of the screen and the app icon appears in the system tray.
4. Click an animal thumbnail in the panel to add a pet, then drag the pet anywhere on the desktop. Click a pet to pet it — hearts float up and a soft tone plays (enable **Sound** in the panel first).

If Windows Defender SmartScreen warns about an unknown publisher, choose **More info → Run anyway**. The installer is unsigned because the project is distributed as open source; see [Downloads and verification](#downloads-and-verification).

---

## What can I do with the desktop pets?

### Drag and play with six animals

The app ships with six hand-drawn SVG animals: **cat, dog, rabbit, penguin, reindeer and fox**. Each is animated with a gentle idle bounce. Drag any pet to a new position; its location is saved automatically. Toggle **Walk** to let them wander slowly around the screen.

### Pet, feed and collect hearts

Click a pet (without dragging) to pet it: its eyes change to a happy expression, hearts float upward, and your total heart count increases. The **Feed** button drops virtual crumbs on a random pet and makes it happy. Enable **Sound** for a short synthesized chirp generated with the Web Audio API — no audio files required.

### Customize the Christmas scene

Toggle **Snow** for falling snowflakes rendered on a canvas. The scene also includes a top light garland, a Christmas tree and gift boxes. **Always on top** keeps the pets above your windows; turn it off when you want them behind.

### Control it from the tray or the panel

Every action is available from both the bottom control panel and the system-tray menu, so you can hide the panel and still add pets, pause snow, or exit.

| Control | Action |
| --- | --- |
| Animal thumbnails | Add that animal to the desktop |
| Snow | Show or hide falling snow |
| Walk | Let pets wander slowly |
| Sound | Enable or disable interaction tones |
| Always on top | Keep the overlay above other windows |
| Feed | Give a treat to a random pet |
| Reset | Move all pets back to default positions |
| Tray icon (double-click) | Expand or collapse the panel |
| Tray menu → Exit | Quit the application |

---

## Frequently asked questions

**Does Christmas Desktop Pals work offline? Where does it save my data?**

Yes, it works fully offline. All graphics are inline SVG and sounds are generated in the browser. Settings, pet positions and heart counts are stored in the browser `localStorage` of the Electron app and restored on next launch. No account, network connection or cloud service is required.

**Will it interfere with my work or games?**

No. The transparent overlay ignores mouse events everywhere except over a pet or the control panel, so clicks and keystrokes pass through to the application underneath. You can also pause snow, hide the panel, or hide the whole overlay from the tray menu.

**Does it support 32-bit Windows?**

Yes. The NSIS installer bundles both x64 and ia32 Electron runtimes and picks the right one at install time. It targets Windows 10 and Windows 11.

**How do I add my own animal?**

Register a new `{ name, svg }` entry in `PET_TYPES` inside `src/renderer/app.js`, and add the matching label to `PET_LABELS` in `src/main/main.js`. The control panel and tray menu are generated from these registries automatically.

**Why does Windows show an unknown-publisher warning?**

The installer is not code-signed. This is normal for an open-source project without a purchased code-signing certificate. Verify the SHA-256 checksum of the installer against the value published in the release notes before running it.

---

## Downloads and verification

The Windows installer is **unsigned**. To verify a downloaded file, run this in PowerShell from the download folder and compare the result with the checksum published on the release page:

```powershell
Get-FileHash .\ChristmasDesktopPals-Setup-1.0.0.exe -Algorithm SHA256
```

[All releases and downloads](../../releases)

---

## Build from source

Requires Windows 10+, Node.js 18+ (20/22 LTS recommended) and npm. The first build downloads Electron and electron-builder binaries.

```bash
git clone https://github.com/56yg/Christmas-Desktop-Pals.git
cd Christmas-Desktop-Pals
npm install
npm start
```

To produce the installer:

```bash
npm run build:cn     # recommended: uses domestic mirrors for binaries
# or
npm run build:all    # direct connection to the default sources
```

The installer is written to `dist/`. `npm run build:cn` runs `scripts/build.js`, which sets `ELECTRON_MIRROR` and `ELECTRON_BUILDER_BINARIES_MIRROR` to reachable mirrors by default; both can be overridden with environment variables.

- [Main process](src/main) — window, tray, IPC and lifecycle
- [Renderer](src/renderer) — UI, SVG animals, drag interactions and snowfall
- [Build assets](build) — icon generator, PNG and ICO icons
- [Build scripts](scripts) — mirror-aware packaging wrapper

The target machine does **not** need Node.js, Python or .NET installed; the installer contains the complete Electron runtime and all resources.

---

## Project structure

```text
Christmas-Desktop-Pals/
├── package.json              # metadata, npm scripts, dev dependencies
├── electron-builder.yml      # Windows NSIS packaging configuration
├── README.md                 # English documentation (this file)
├── README.zh-CN.md           # 中文文档
├── docs/
│   └── index.html            # GitHub Pages landing page with structured metadata
├── scripts/build.js          # mirror-aware build wrapper
├── build/                    # icon source and generated ICO/PNG
│   ├── make_icon.py
│   ├── icon.png
│   └── icon.ico
└── src/
    ├── main/                 # Electron main process and preload bridge
    └── renderer/             # HTML, CSS, SVG animals and interaction logic
```

---

## License

Released under the [MIT License](LICENSE). You are free to use, modify and distribute it, including commercially, as long as the license notice is retained.

### Keywords

desktop pet, desktop pets, Windows desktop pet, desktop pets Windows 10, desktop pet app, desktop pet software, Christmas desktop app, desktop snow, snowfall overlay, draggable desktop animals, Electron desktop pet, Windows 10 desktop customization, Windows 11 desktop widget, desktop pet open source, Christmas desktop customization, transparent desktop overlay, NSIS installer, Windows desktop companion.

