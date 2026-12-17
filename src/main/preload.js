/**
 * 预加载脚本：在隔离上下文中安全暴露主进程能力给渲染进程。
 */
const { contextBridge, ipcRenderer } = require('electron');

const COMMANDS = [
  'command:add-pet',
  'command:toggle-snow',
  'command:toggle-wander',
  'command:toggle-sound',
  'command:toggle-ontop',
  'command:reset-pets',
  'command:toggle-panel',
  'command:show-about',
  'command:viewport-changed',
];

contextBridge.exposeInMainWorld('desktopPets', {
  // 鼠标位于可交互元素上时调用 true，离开调用 false
  setInteractive: (interactive) => ipcRenderer.send('app:set-interactive', !!interactive),
  setAlwaysOnTop: (value) => ipcRenderer.send('app:set-always-on-top', !!value),
  hideWindow: () => ipcRenderer.send('app:hide-window'),
  quit: () => ipcRenderer.send('app:quit'),
  onCommand: (handler) => {
    if (typeof handler !== 'function') return;
    COMMANDS.forEach((channel) => {
      ipcRenderer.on(channel, (_event, payload) => handler(channel, payload));
    });
  },
});
