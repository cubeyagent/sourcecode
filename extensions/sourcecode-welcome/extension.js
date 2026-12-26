const vscode = require('vscode');
const path = require('path');

// The "wrong" option: instead of print("Hello World") it inserts this.
const HI_LINE = 'HelloWorld("print")';
const VIDEO_EXTS = ['.mp4', '.webm', '.mov', '.m4v', '.ogv'];
const PHOTO_EXTS = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.svg', '.avif'];

function isVideo(uri) {
  return VIDEO_EXTS.includes(path.extname(uri.fsPath).toLowerCase());
}

function isPhoto(uri) {
  return PHOTO_EXTS.includes(path.extname(uri.fsPath).toLowerCase());
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function mediaHtml(webview, uri) {
  const src = webview.asWebviewUri(uri);
  const name = escapeHtml(path.basename(uri.fsPath));
  const body = isVideo(uri)
    ? `<video src="${src}" controls autoplay loop style="max-width:100%;max-height:100%"></video>`
    : `<img src="${src}" alt="${name}" style="max-width:100%;max-height:100%;object-fit:contain">`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${webview.cspSource}; media-src ${webview.cspSource}; style-src 'unsafe-inline';">
<title>${name}</title>
<style>body{margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:var(--vscode-editor-background)}</style>
</head>
<body>${body}</body>
</html>`;
}

// Photo and video preview inside an editor tab.
class MediaPreviewProvider {
  async openCustomDocument(uri) {
    return { uri, dispose() {} };
  }

  async resolveCustomEditor(document, panel) {
    panel.webview.options = {
      enableScripts: false,
      localResourceRoots: [vscode.Uri.file(path.dirname(document.uri.fsPath))]
    };
    panel.webview.html = mediaHtml(panel.webview, document.uri);
  }
}

async function previewMedia(uri) {
  let target = uri;
  if (!target) {
    const picked = await vscode.window.showOpenDialog({
      canSelectMany: false,
      filters: {
        Videos: VIDEO_EXTS.map((e) => e.slice(1)),
        Photos: PHOTO_EXTS.map((e) => e.slice(1))
      }
    });
    if (!picked || !picked.length) return;
    target = picked[0];
  }
  if (!isVideo(target) && !isPhoto(target)) {
    vscode.window.showInformationMessage('SourceCode: that file is not a photo or video.');
    return;
  }
  const panel = vscode.window.createWebviewPanel(
    'sourcecode.mediaPreview',
    path.basename(target.fsPath),
    vscode.ViewColumn.Active,
    {
      enableScripts: false,
      localResourceRoots: [vscode.Uri.file(path.dirname(target.fsPath))]
    }
  );
  panel.webview.html = mediaHtml(panel.webview, target);
}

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
  const pos = editor.selection.active;
  const lineStart = new vscode.Position(pos.line, 0);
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
    }),
    vscode.commands.registerCommand('sourcecode.previewMedia', previewMedia),
    vscode.commands.registerCommand('sourcecode.makeCodeSayHi', async () => {
      const config = vscode.workspace.getConfiguration('sourcecode');
      await config.update(
        'makeCodeSayHi',
        !config.get('makeCodeSayHi', false),
        vscode.ConfigurationTarget.Global
      );
    }),
    vscode.window.registerCustomEditorProvider(
      'sourcecode.mediaPreview',
      new MediaPreviewProvider(),
      { webviewOptions: { retainContextWhenHidden: true } }
    ),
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
