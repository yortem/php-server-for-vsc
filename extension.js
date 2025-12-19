const vscode = require('vscode');
const { spawn } = require('child_process');

let serverProcess = null;
let statusBarItem;
let outputChannel;

function activate(context) {
  // יצירת output channel
  outputChannel = vscode.window.createOutputChannel('PHP Server for VSC');

  // יצירת כפתור בחלק התחתון
  statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    100
  );
  statusBarItem.command = 'phpServerForVsc.toggleServer';
  statusBarItem.text = '$(play) Start PHP Server';
  statusBarItem.tooltip = 'Click to start/stop PHP server';
  statusBarItem.show();

  // רישום הפקודות
  let toggleDisposable = vscode.commands.registerCommand(
    'phpServerForVsc.toggleServer',
    toggleServer
  );

  let openBrowserDisposable = vscode.commands.registerCommand(
    'phpServerForVsc.openInBrowser',
    openInBrowser
  );

  context.subscriptions.push(toggleDisposable);
  context.subscriptions.push(openBrowserDisposable);
  context.subscriptions.push(statusBarItem);
  context.subscriptions.push(outputChannel);
}

function getConfig() {
  const config = vscode.workspace.getConfiguration('phpServerForVsc');
  return {
    port: config.get('port', 3000),
    host: config.get('host', 'localhost'),
    docRoot: config.get('docRoot', ''),
    phpPath: config.get('phpPath', 'php'),
    autoOpenBrowser: config.get('autoOpenBrowser', true),
    showOutputChannel: config.get('showOutputChannel', true)
  };
}

function toggleServer() {
  if (serverProcess) {
    stopServer();
  } else {
    startServer();
  }
}

function startServer() {
  const config = getConfig();
  const workspacePath = vscode.workspace.workspaceFolders?.[0]?.uri?.fsPath || process.cwd();
  const docRoot = config.docRoot || workspacePath;

  try {
    const args = [
      '-S',
      `${config.host}:${config.port}`,
      '-t',
      docRoot
    ];

    log(`Starting PHP server...`);
    log(`Host: ${config.host}`);
    log(`Port: ${config.port}`);
    log(`Document Root: ${docRoot}`);
    log(`PHP Path: ${config.phpPath}`);
    log('-----------------------------------');

    serverProcess = spawn(config.phpPath, args, {
      stdio: 'pipe',
      detached: false
    });

    statusBarItem.text = `$(stop-circle) Stop PHP Server (${config.port})`;
    
    if (config.showOutputChannel) {
      outputChannel.show(true);
    }

    serverProcess.stdout.on('data', (data) => {
      log(data.toString().trim());
    });

    serverProcess.stderr.on('data', (data) => {
      log(`[ERROR] ${data.toString().trim()}`);
    });

    serverProcess.on('close', (code) => {
      serverProcess = null;
      statusBarItem.text = '$(play) Start PHP Server';
      log(`Server stopped (exit code: ${code})`);
      log('-----------------------------------');
      vscode.window.showInformationMessage('PHP Server stopped');
    });

    serverProcess.on('error', (error) => {
      log(`[ERROR] Failed to start server: ${error.message}`);
      vscode.window.showErrorMessage(`Failed to start PHP server: ${error.message}`);
      serverProcess = null;
      statusBarItem.text = '$(play) Start PHP Server';
    });

    vscode.window.showInformationMessage(
      `PHP Server started on ${config.host}:${config.port}`
    );

    if (config.autoOpenBrowser) {
      setTimeout(() => openInBrowser(), 1000);
    }

  } catch (error) {
    log(`[ERROR] ${error.message}`);
    vscode.window.showErrorMessage(`Failed to start PHP server: ${error.message}`);
    serverProcess = null;
  }
}

function stopServer() {
  if (serverProcess) {
    log('Stopping PHP server...');
    serverProcess.kill();
    serverProcess = null;
    statusBarItem.text = '$(play) Start PHP Server';
  }
}

async function openInBrowser() {
  const config = getConfig();
  const url = `http://${config.host}:${config.port}`;
  
  try {
    await vscode.env.openExternal(vscode.Uri.parse(url));
    log(`Opened ${url} in browser`);
  } catch (error) {
    vscode.window.showErrorMessage(`Failed to open browser: ${error.message}`);
    log(`[ERROR] Failed to open browser: ${error.message}`);
  }
}

function log(message) {
  outputChannel.appendLine(message);
}

function deactivate() {
  if (serverProcess) {
    serverProcess.kill();
  }
}

module.exports = {
  activate,
  deactivate
};