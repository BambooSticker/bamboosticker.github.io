// Used by write-blog, which installs it and calls it with
//   code --open-url "vscode://local.gallery-preview/open?page=<abs path of .md>&root=<site folder>&url=<preview url>"
// It opens the text on the left, starts bin/preview in a terminal if the preview server is not running,
// and shows the page in VS Code's integrated browser on the right (reusing that tab if it is already open).
const vscode = require("vscode");
const http = require("http");

function answers(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode < 400);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function waitFor(url, ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (await answers(url)) return true;
    await new Promise((r) => setTimeout(r, 700));
  }
  return false;
}

async function showText(page) {
  const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(page));
  await vscode.window.showTextDocument(doc, { viewColumn: vscode.ViewColumn.One, preview: false });
}

async function open(q) {
  const page = q.get("page");
  const root = q.get("root");
  const url = q.get("url");
  if (!page || !root || !url) return;

  await showText(page);

  if (!(await answers(url))) {
    let term = vscode.window.terminals.find((t) => t.name === "Gallery preview");
    if (!term) {
      term = vscode.window.createTerminal({ name: "Gallery preview", cwd: root });
      term.sendText("bin/preview");
    }
    term.show(true);
    const ok = await vscode.window.withProgress(
      { location: vscode.ProgressLocation.Notification, title: "Starting the gallery preview…" },
      () => waitFor(url, 180000),
    );
    if (!ok) {
      vscode.window.showWarningMessage(`The preview did not answer at ${url}. See the "Gallery preview" terminal.`);
      return;
    }
  }

  // VS Code 1.137+ has an integrated browser; older versions only have Simple Browser
  if ((await vscode.commands.getCommands(true)).includes("workbench.action.browser.open")) {
    await vscode.commands.executeCommand("workbench.action.browser.open", { url, openToSide: true, reuseUrlFilter: url });
  } else {
    await vscode.commands.executeCommand("simpleBrowser.api.open", vscode.Uri.parse(url), { viewColumn: vscode.ViewColumn.Two });
  }
  await showText(page);
}

function activate(context) {
  context.subscriptions.push(
    vscode.window.registerUriHandler({
      handleUri(uri) {
        if (uri.path === "/open") return open(new URLSearchParams(uri.query));
      },
    }),
  );
}

module.exports = { activate };
