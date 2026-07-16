const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('GuoMusicClient', {
  pickLocalFiles: () => ipcRenderer.invoke('music:pick-local-files'),
  openMedia: (mediaUrl) => ipcRenderer.invoke('music:open-media', mediaUrl),
  platform: process.platform,
  isElectron: true,
});
