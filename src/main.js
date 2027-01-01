const { app, BrowserWindow, Menu, ipcMain } = require("electron");
const fs = require("node:fs/promises");
const path = require("node:path");

function getDatabasePath() {
    const databaseDirectory = app.isPackaged
        ? path.join(app.getPath("userData"), "db")
        : path.join(__dirname, "..", "db");
    return path.join(databaseDirectory, "pokemon-evs.json");
}

async function loadDatabase() {
    const databasePath = getDatabasePath();
    await fs.mkdir(path.dirname(databasePath), { recursive: true });

    try {
        const content = await fs.readFile(databasePath, "utf8");
        return { database: JSON.parse(content), isNew: false };
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
    }

    const seedPath = path.join(__dirname, "..", "db", "pokemon-evs.json");
    const seed = await fs.readFile(seedPath, "utf8");
    return { database: JSON.parse(seed), isNew: true };
}

async function saveDatabase(content) {
    if (typeof content !== "string") {
        throw new TypeError("El contenido de la base de datos debe ser texto JSON.");
    }

    JSON.parse(content);
    const databasePath = getDatabasePath();
    const temporaryPath = `${databasePath}.tmp`;
    await fs.mkdir(path.dirname(databasePath), { recursive: true });
    await fs.writeFile(temporaryPath, content, "utf8");
    await fs.rename(temporaryPath, databasePath);
}

ipcMain.handle("database:load", loadDatabase);
ipcMain.handle("database:save", (_event, content) => saveDatabase(content));

function createWindow() {
    const window = new BrowserWindow({
        width: 1280,
        height: 900,
        minWidth: 360,
        minHeight: 600,
        backgroundColor: "#f5f7f2",
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
            devTools: true
        }
    });

    window.webContents.on("context-menu", (_event, params) => {
        const menu = Menu.buildFromTemplate([{
            label: "Inspeccionar elemento",
            click: () => window.webContents.inspectElement(params.x, params.y)
        }]);
        menu.popup({ window });
    });

    window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    window.webContents.on("will-navigate", event => event.preventDefault());
    window.loadFile(path.join(__dirname, "renderer", "index.html"));
}

app.whenReady().then(() => {
    Menu.setApplicationMenu(Menu.buildFromTemplate([{
        label: "Ver",
        submenu: [
            {
                label: "Inspeccionar",
                accelerator: "F12",
                click: (_item, window) => window?.webContents.toggleDevTools()
            },
            {
                label: "Herramientas de desarrollador",
                accelerator: "Ctrl+Shift+I",
                click: (_item, window) => window?.webContents.toggleDevTools()
            }
        ]
    }]));
    createWindow();
    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});
