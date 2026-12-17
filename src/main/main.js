/**
 * 主进程：窗口、托盘、IPC 与生命周期管理。
 * 窗口为覆盖主显示器工作区的透明置顶层；默认鼠标穿透，
 * 仅当鼠标位于宠物或控制面板上方时才接收鼠标事件。
 */
const { app, BrowserWindow, Tray, Menu, ipcMain, screen, nativeImage, dialog } = require('electron');
const path = require('path');

const ICON_PATH = path.join(__dirname, '..', '..', 'build', 'icon.ico');
const HTML_PATH = path.join(__dirname, '..', 'renderer', 'index.html');

const PET_LABELS = {
  cat: '小猫',
  dog: '小狗',
  rabbit: '兔子',
  penguin: '企鹅',
  reindeer: '驯鹿',
  fox: '小狐狸',
};

let mainWindow = null;
let tray = null;
let isQuitting = false;

function sendToRenderer(channel, payload) {
  if (mainWindow && !mainWindow.webContents.isDestroyed()) {
    mainWindow.webContents.send(channel, payload);
  }
}

function getWorkArea() {
  return screen.getPrimaryDisplay().workArea;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    ...getWorkArea(),
    transparent: true,
    frame: false,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    focusable: false,
    alwaysOnTop: true,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  // 默认穿透鼠标事件，forward 让页面仍能收到 mousemove 用于命中检测
  mainWindow.setIgnoreMouseEvents(true, { forward: true });
  mainWindow.setAlwaysOnTop(true);
  mainWindow.loadFile(HTML_PATH);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function showAbout() {
  dialog.showMessageBox({
    type: 'info',
    title: '关于',
    message: '圣诞桌面小伙伴 v1.0.0',
    detail: '拖动小动物一起玩耍，点击可以抚摸它们。\n通过托盘菜单或底部控制台添加、移除宠物。',
    buttons: ['好的'],
    noLink: true,
  }).catch(() => {});
}

function buildTrayMenu() {
  const addSubmenu = Object.entries(PET_LABELS).map(([type, label]) => ({
    label: `添加${label}`,
    click: () => sendToRenderer('command:add-pet', type),
  }));

  return Menu.buildFromTemplate([
    { label: '圣诞桌面小伙伴', enabled: false },
    { type: 'separator' },
    {
      label: '显示 / 隐藏全部',
      click: () => {
        if (!mainWindow) return createWindow();
        if (mainWindow.isVisible()) mainWindow.hide();
        else mainWindow.show();
      },
    },
    { label: '添加小伙伴', submenu: addSubmenu },
    { type: 'separator' },
    { label: '切换雪花', click: () => sendToRenderer('command:toggle-snow') },
    { label: '自动散步', click: () => sendToRenderer('command:toggle-wander') },
    { label: '声音开关', click: () => sendToRenderer('command:toggle-sound') },
    { label: '置顶开关', click: () => sendToRenderer('command:toggle-ontop') },
    { label: '位置复位', click: () => sendToRenderer('command:reset-pets') },
    { label: '显示 / 隐藏控制台', click: () => sendToRenderer('command:toggle-panel') },
    { type: 'separator' },
    { label: '关于', click: showAbout },
    { label: '退出', click: () => { isQuitting = true; app.quit(); } },
  ]);
}

function createTray() {
  let icon = nativeImage.createFromPath(ICON_PATH);
  if (icon.isEmpty()) icon = nativeImage.createEmpty();
  else icon = icon.resize({ width: 16, height: 16 });

  tray = new Tray(icon);
  tray.setToolTip('圣诞桌面小伙伴');
  tray.setContextMenu(buildTrayMenu());
  tray.on('double-click', () => sendToRenderer('command:toggle-panel'));
}

function handleDisplayChange() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  mainWindow.setBounds(getWorkArea());
  sendToRenderer('command:viewport-changed');
}

// ---------- IPC ----------
ipcMain.on('app:set-interactive', (_event, interactive) => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.setIgnoreMouseEvents(!interactive, { forward: true });
  }
});

ipcMain.on('app:set-always-on-top', (_event, value) => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.setAlwaysOnTop(!!value);
});

ipcMain.on('app:hide-window', () => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.hide();
});

ipcMain.on('app:quit', () => {
  isQuitting = true;
  app.quit();
});

// ---------- 生命周期 ----------
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      mainWindow.show();
      sendToRenderer('command:toggle-panel');
    }
  });

  app.whenReady().then(() => {
    createWindow();
    createTray();
    screen.on('display-metrics-changed', handleDisplayChange);
    screen.on('display-added', handleDisplayChange);
    screen.on('display-removed', handleDisplayChange);
  });
}

app.on('window-all-closed', (event) => {
  // 关闭窗口仅隐藏到托盘，由托盘菜单退出
  event.preventDefault();
});

app.on('activate', () => {
  if (!mainWindow) createWindow();
  else mainWindow.show();
});

app.on('before-quit', () => {
  isQuitting = true;
});
