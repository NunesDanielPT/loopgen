const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  init: () => ipcRenderer.invoke('init'),
  update: cmd => ipcRenderer.invoke('update', cmd),
  on: (ch, fn) => ipcRenderer.on(ch, (e, d) => fn(d)),
});
