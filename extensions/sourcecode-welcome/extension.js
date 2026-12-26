const vscode = require('vscode');

function activate(context) {
  const star = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  star.text = '$(star-full) SourceCode';
  star.tooltip = 'SourceCode by GhostMox and Dotzy';
  star.command = 'sourcecode.welcome';
  star.show();
  context.subscriptions.push(star);

  context.subscriptions.push(
    vscode.commands.registerCommand('sourcecode.welcome', async () => {
      const pick = await vscode.window.showInformationMessage(
        'Welcome to SourceCode',
        'SourceCode Dark',
        'SourceCode Light'
      );
      if (pick) {
        await vscode.workspace
          .getConfiguration('workbench')
          .update('colorTheme', pick, vscode.ConfigurationTarget.Global);
      }
    }),
    vscode.commands.registerCommand('sourcecode.about', () => {
      vscode.window.showInformationMessage(
        'SourceCode: an open-source VS Code (Code-OSS) mod by GhostMox and Dotzy. MIT licensed.'
      );
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
