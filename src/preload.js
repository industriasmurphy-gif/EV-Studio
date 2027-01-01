const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", Object.freeze({
    isElectron: true,
    loadDatabase: () => ipcRenderer.invoke("database:load"),
    saveDatabase: content => ipcRenderer.invoke("database:save", content)
}));
