const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('GuoMusicClient', {
  pickLocalFiles: () => ipcRenderer.invoke('music:pick-local-files'),
  platform: process.platform,
});
