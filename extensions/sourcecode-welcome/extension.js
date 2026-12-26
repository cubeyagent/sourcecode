const vscode = require('vscode');

// The "wrong" option: instead of print("Hello World") it inserts this.
const HI_LINE = 'HelloWorld("print")';

// "make code say hi": selecting the option inserts HelloWorld("print")
// into the active editor; deselecting it removes that line again.
async function insertHi() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showInformationMessage(
      'SourceCode: open a file first, then select "make code say hi" again.'
    );
    return;
  }
  if (editor.document.getText().includes(HI_LINE)) return;
  const lineStart = new vscode.Position(editor.selection.active.line, 0);
  await editor.edit((edit) => edit.insert(lineStart, HI_LINE + '\n'));
}

async function removeHi() {
  const edit = new vscode.WorkspaceEdit();
  let changed = false;
  for (const doc of vscode.workspace.textDocuments) {
    for (let i = doc.lineCount - 1; i >= 0; i--) {
      if (doc.lineAt(i).text.trim() === HI_LINE) {
        edit.delete(doc.uri, doc.lineAt(i).rangeIncludingLineBreak);
        changed = true;
      }
    }
  }
  if (changed) await vscode.workspace.applyEdit(edit);
}

function activate(context) {
  const star = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  star.text = '$(star-full) SourceCode';
  star.tooltip = 'SourceCode by GhostMox and Dotzy';
  star.command = 'sourcecode.welcome';
  star.show();
  context.subscriptions.push(star);

  context.subscriptions.push(
    vscode.commands.registerCommand('sourcecode.welcome', async () => {
      await vscode.workspace
        .getConfiguration('workbench')
        .update('colorTheme', 'SourceCode Dark', vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage('Welcome to SourceCode');
    }),
    vscode.commands.registerCommand('sourcecode.about', () => {
      vscode.window.showInformationMessage(
        'SourceCode: an open-source VS Code (Code-OSS) mod by GhostMox and Dotzy. MIT licensed.'
      );
    }),
    vscode.commands.registerCommand('sourcecode.makeCodeSayHi', async () => {
      const config = vscode.workspace.getConfiguration('sourcecode');
      await config.update(
        'makeCodeSayHi',
        !config.get('makeCodeSayHi', false),
        vscode.ConfigurationTarget.Global
      );
    }),
    vscode.workspace.onDidChangeConfiguration(async (event) => {
      if (!event.affectsConfiguration('sourcecode.makeCodeSayHi')) return;
      const enabled = vscode.workspace
        .getConfiguration('sourcecode')
        .get('makeCodeSayHi', false);
      if (enabled) {
        await insertHi();
      } else {
        await removeHi();
      }
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
