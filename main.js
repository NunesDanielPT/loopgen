// LOOPGEN — processo principal Electron: janela, downloads e atualizações.
const { app, BrowserWindow, Menu, shell, ipcMain } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');
const VERSION = require('./package.json').version;

// A exportação grava em tempo real: o Chromium não pode abrandar a janela em segundo plano.
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-backgrounding-occluded-windows');

if (!app.requestSingleInstanceLock()) app.quit();

let win = null;
const send = (ch, d) => { if (win && !win.isDestroyed()) win.webContents.send(ch, d); };

function createWindow() {
  win = new BrowserWindow({
    width: 1480, height: 960, minWidth: 900, minHeight: 640,
    title: 'LOOPGEN', backgroundColor: '#0b0c0f', autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.ico'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, backgroundThrottling: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // Links externos abrem no browser; a janela nunca sai da app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file:')) { e.preventDefault(); if (url.startsWith('https://')) shell.openExternal(url); }
  });
  // Vídeo, PNG e presets abrem o "Guardar como" do Windows, na pasta Vídeos.
  win.webContents.session.on('will-download', (e, item) => {
    item.setSaveDialogOptions({ title: 'Guardar', defaultPath: path.join(app.getPath('videos'), item.getFilename()) });
  });
}

/* ---------------- atualizações (GitHub Releases) ----------------
   Procura ao arrancar e de 6 em 6 horas e avisa. Só descarrega e instala
   quando o utilizador carrega no botão (uma exportação pode estar a correr). */
const upd = { state: 'idle', version: null, percent: 0, error: '', current: VERSION };
const setUpd = p => { Object.assign(upd, p); send('update', upd); };
autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = false;
autoUpdater.on('checking-for-update', () => setUpd({ state: 'checking', error: '' }));
autoUpdater.on('update-available', i => setUpd({ state: 'available', version: i.version }));
autoUpdater.on('update-not-available', () => setUpd({ state: 'latest', version: null }));
autoUpdater.on('download-progress', p => setUpd({ state: 'downloading', percent: Math.round(p.percent || 0) }));
autoUpdater.on('update-downloaded', i => setUpd({ state: 'ready', version: i.version, percent: 100 }));
autoUpdater.on('error', e => setUpd({ state: 'error', error: String((e && e.message) || e).split('\n')[0].slice(0, 160) }));
function checkUpdates() {
  if (!app.isPackaged) { setUpd({ state: 'dev' }); return; }
  if (upd.state === 'downloading' || upd.state === 'ready') return;
  autoUpdater.checkForUpdates().catch(() => { });
}
ipcMain.handle('update', (e, cmd) => {
  if (cmd === 'check') checkUpdates();
  else if (cmd === 'download' && upd.state === 'available') autoUpdater.downloadUpdate().catch(() => { });
  else if (cmd === 'install' && upd.state === 'ready') setImmediate(() => autoUpdater.quitAndInstall(true, true));
  return upd;
});
ipcMain.handle('init', () => ({ version: VERSION, update: upd }));

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();
  setTimeout(checkUpdates, 5000);
  setInterval(checkUpdates, 6 * 3600 * 1000);
});
app.on('window-all-closed', () => app.quit());
