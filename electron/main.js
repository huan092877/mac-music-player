const { app, BrowserWindow, dialog, ipcMain, nativeImage, net, protocol, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const { startApiServer } = require('../server');

const isMac = process.platform === 'darwin';
const PROTOCOL = 'cookie-music';
const MEDIA_PROTOCOL = 'cookie-media';
const appIconPath = path.join(__dirname, '..', 'assets', 'app-icon.png');
const appIcon = nativeImage.createFromPath(appIconPath);

let mainWindow = null;
let pendingDeepLink = null;
let apiServerHandle = null;

protocol.registerSchemesAsPrivileged([
  {
    scheme: MEDIA_PROTOCOL,
    privileges: {
      standard: true,
      secure: true,
      stream: true,
      supportFetchAPI: true,
    },
  },
]);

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

function mediaRoots() {
  const roots = [
    path.join(__dirname, '..', 'public', 'media'),
    path.join(__dirname, '..', 'dist', 'media'),
  ];
  if (process.resourcesPath) {
    roots.unshift(path.join(process.resourcesPath, 'media'));
  }
  return roots;
}

function safeJoin(root, relativePath) {
  const normalized = path.normalize(relativePath).replace(/^(\.\.(\/|\\|$))+/, '');
  const filePath = path.join(root, normalized);
  const relative = path.relative(root, filePath);
  if (relative.startsWith('..') || path.isAbsolute(relative)) return null;
  return filePath;
}

function findMediaFile(mediaUrl) {
  const raw = String(mediaUrl || '');
  let relativePath = raw.replace(/^[a-z][a-z0-9+.-]*:\/\/media\/?/i, '').replace(/^\/?media\/?/i, '');
  relativePath = decodeURIComponent(relativePath.split(/[?#]/)[0] || '');
  if (!relativePath) return null;

  return mediaRoots()
    .map((root) => safeJoin(root, relativePath))
    .filter(Boolean)
    .find((filePath) => fs.existsSync(filePath));
}

function registerMediaProtocol() {
  protocol.handle(MEDIA_PROTOCOL, async (request) => {
    const filePath = findMediaFile(request.url);
    if (!filePath) {
      return new Response('Media file not found', { status: 404 });
    }
    return net.fetch(pathToFileURL(filePath).toString());
  });
}

async function startEmbeddedApiServer() {
  if (apiServerHandle || process.env.COOKIE_MUSIC_EXTERNAL_API === 'true') return;
  try {
    apiServerHandle = await startApiServer({ host: '127.0.0.1', port: process.env.PORT || 3001 });
  } catch (error) {
    console.error('内置 API 中间层启动失败:', error);
  }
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
  registerMediaProtocol();
  startEmbeddedApiServer();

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
    const filePath = findMediaFile(mediaUrl);
    if (!filePath) {
      return { ok: false, error: `文件不存在: ${mediaUrl}` };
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

app.on('before-quit', () => {
  apiServerHandle?.server?.close();
  apiServerHandle = null;
});
