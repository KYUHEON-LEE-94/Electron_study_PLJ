const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 400,
    height: 600,
    frame: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,  // 반드시 true여야 합니다.
      nodeIntegration: false, // 보안을 위해 false로 두는 것이 표준입니다.
    },
  });

  const isDev = !app.isPackaged;
  if (isDev) {
    win.loadURL('http://localhost:3000');
  } else {
    win.loadFile(path.join(__dirname, 'out', 'index.html'));
  }
}

// 최소화 신호가 오면 실행
ipcMain.on('minimize-app', (event) => {
  const webContents = event.sender;
  const win = BrowserWindow.fromWebContents(webContents);
  if (win) win.minimize();
});

ipcMain.on('close-app', () => {
  app.quit();
});

app.whenReady().then(createWindow);