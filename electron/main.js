const { app, BrowserWindow, dialog, ipcMain, nativeImage, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const isMac = process.platform === 'darwin';
const PROTOCOL = 'cookie-music';
const appIconPath = path.join(__dirname, '..', 'assets', 'app-icon.png');
const appIcon = nativeImage.createFromPath(appIconPath);

let mainWindow = null;
let pendingDeepLink = null;

const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
}

function focusMainWindow() {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function handleDeepLink(_url) {
  focusMainWindow();
}

function registerProtocol() {
  if (process.defaultApp) {
    if (process.argv.length >= 2) {
      app.setAsDefaultProtocolClient(PROTOCOL, process.execPath, [path.resolve(process.argv[1])]);
      return;
    }
  }
  app.setAsDefaultProtocolClient(PROTOCOL);
}

function createMainWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 980,
    minHeight: 680,
    title: 'Cookie Music',
    frame: !isMac,
    titleBarStyle: isMac ? 'hiddenInset' : 'default',
    trafficLightPosition: { x: 16, y: 16 },
    backgroundColor: '#08080a',
    icon: appIcon,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.once('ready-to-show', () => win.show());

  const devServerUrl = process.env.VITE_DEV_SERVER_URL;
  if (devServerUrl) {
    win.loadURL(devServerUrl);
    win.webContents.openDevTools({ mode: 'detach' });
  } else {
    win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  mainWindow = win;
  return win;
}

if (gotTheLock) {
  registerProtocol();

  app.on('second-instance', (_event, argv) => {
    const url = argv.find((arg) => arg.startsWith(`${PROTOCOL}://`));
    if (url) handleDeepLink(url);
    focusMainWindow();
  });

  if (isMac) {
    app.on('open-url', (event, url) => {
      event.preventDefault();
      if (app.isReady()) {
        handleDeepLink(url);
      } else {
        pendingDeepLink = url;
      }
    });
  }
}

app.whenReady().then(() => {
  if (isMac && !appIcon.isEmpty()) {
    app.dock.setIcon(appIcon);
  }

  ipcMain.handle('music:pick-local-files', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile', 'multiSelections'],
      filters: [
        { name: 'Audio', extensions: ['mp3', 'm4a', 'aac', 'wav', 'flac', 'ogg', 'opus'] },
      ],
    });
    return result.canceled ? [] : result.filePaths;
  });

  /** 把 /media/... 公共资源 URL 解析成磁盘绝对路径，并用系统默认播放器打开（支持 mkv） */
  ipcMain.handle('music:open-media', async (_event, mediaUrl) => {
    const rel = decodeURIComponent(String(mediaUrl || '').replace(/^\//, ''));
    const candidates = [
      path.join(__dirname, '..', 'public', rel),
      path.join(__dirname, '..', 'dist', rel),
    ];
    const filePath = candidates.find((p) => fs.existsSync(p));
    if (!filePath) {
      return { ok: false, error: `文件不存在: ${rel}` };
    }
    const err = await shell.openPath(filePath);
    return err ? { ok: false, error: err, path: filePath } : { ok: true, path: filePath };
  });

  createMainWindow();

  const startupUrl = process.argv.find((arg) => arg.startsWith(`${PROTOCOL}://`));
  if (startupUrl || pendingDeepLink) {
    handleDeepLink(startupUrl || pendingDeepLink);
    pendingDeepLink = null;
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on('window-all-closed', () => {
  if (!isMac) app.quit();
});
