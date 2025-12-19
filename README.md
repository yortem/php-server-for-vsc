# PHP Server for VSC

A simple and lightweight PHP server manager for Visual Studio Code. Start and stop a local PHP development server directly from VS Code with configurable settings.

## Features

- 🚀 Start/stop PHP server with a single click
- ⚙️ Configurable port, host, and document root
- 🌐 Auto-open server in browser
- 📊 Output channel for server logs
- 🔧 Customizable PHP path
- 💾 Persistent settings

## Requirements

- Visual Studio Code 1.60.0 or higher
- PHP installed and accessible from command line

To check if PHP is installed:
```bash
php --version
```

## Installation

### From VS Code Marketplace

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "PHP Server for VSC"
4. Click Install

### Manual Installation

1. Clone or download this repository
2. Navigate to the extension folder:
   ```bash
   cd php-server-for-vsc
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Package the extension:
   ```bash
   npm install -g vsce
   vsce package
   ```
5. Install the generated `.vsix` file in VS Code

## Usage

### Start/Stop Server

Click the **"Start PHP Server"** button in the bottom status bar of VS Code. The button will change to **"Stop PHP Server"** when the server is running.

### Open in Browser

Use the command palette (Ctrl+Shift+P / Cmd+Shift+P) and search for **"Open Server in Browser"** to open the server URL in your default browser.

## Configuration

Open VS Code Settings (Ctrl+, / Cmd+,) and search for "PHP Server for VSC" to configure:

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `phpServerForVsc.port` | integer | 3000 | Port number for the PHP server |
| `phpServerForVsc.host` | string | localhost | Host address (localhost, 127.0.0.1, etc.) |
| `phpServerForVsc.docRoot` | string | (empty) | Document root directory (empty = workspace root) |
| `phpServerForVsc.phpPath` | string | php | Path to PHP executable |
| `phpServerForVsc.autoOpenBrowser` | boolean | false | Automatically open browser when server starts |
| `phpServerForVsc.showOutputChannel` | boolean | true | Show output channel when server starts |

### Example Configuration

Add this to your `.vscode/settings.json`:

```json
{
  "phpServerForVsc.port": 8000,
  "phpServerForVsc.host": "localhost",
  "phpServerForVsc.docRoot": "${workspaceFolder}/public",
  "phpServerForVsc.autoOpenBrowser": true,
  "phpServerForVsc.showOutputChannel": true
}
```

## Commands

| Command | Description |
|---------|-------------|
| `PHP Server for VSC: Toggle PHP Server` | Start/stop the PHP server |
| `PHP Server for VSC: Open Server in Browser` | Open the server URL in default browser |

## Output Channel

View server logs and status in the **PHP Server for VSC** output channel (View → Output).

Useful information includes:
- Server startup configuration
- Server status messages
- Error messages and logs

## Troubleshooting

### PHP command not found

If you get an error that PHP is not found:
1. Make sure PHP is installed on your system
2. Update the `phpServerForVsc.phpPath` setting to the full path of your PHP executable

   On Windows: `C:\\php\\php.exe`
   On macOS/Linux: `/usr/local/bin/php`

### Port already in use

If the port is already in use:
1. Change the port in settings to an available port
2. Or stop other applications using that port

### Server doesn't start

1. Check the Output channel for error messages
2. Verify PHP is installed: `php --version`
3. Verify the document root exists and contains PHP files

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## License

MIT License - feel free to use this extension for any purpose.

## Support

If you encounter any issues or have feature requests, please visit the GitHub repository.

---

Made with ❤️ for PHP developers