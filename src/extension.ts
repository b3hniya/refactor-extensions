import * as vscode from "vscode";
import * as path from "path";

let isActive = false;

export function activate(context: vscode.ExtensionContext) {
  console.log("🚀 CURSOR Class File Renamer - Starting activation...");

  isActive = true;

  vscode.window.showInformationMessage(
    "🚀 Class File Renamer for Cursor is starting up!"
  );

  console.log("🔧 Registering commands...");

  const testCmd = vscode.commands.registerCommand(
    "classFileRenamer.test",
    () => {
      console.log("✅ TEST COMMAND EXECUTED");
      vscode.window.showInformationMessage(
        "✅ SUCCESS: Extension is working in Cursor!"
      );
    }
  );

  const enableCmd = vscode.commands.registerCommand(
    "classFileRenamer.enable",
    () => {
      console.log("📝 ENABLE COMMAND CALLED");
      isActive = true;
      setupFileWatcher(context);
      vscode.window.showInformationMessage(
        "✅ Class File Renamer ENABLED in Cursor"
      );
    }
  );

  const disableCmd = vscode.commands.registerCommand(
    "classFileRenamer.disable",
    () => {
      console.log("📝 DISABLE COMMAND CALLED");
      isActive = false;
      vscode.window.showInformationMessage(
        "❌ Class File Renamer DISABLED in Cursor"
      );
    }
  );

  context.subscriptions.push(testCmd, enableCmd, disableCmd);

  setupFileWatcher(context);

  console.log("✅ CURSOR Class File Renamer - Activation complete!");
  vscode.window.showInformationMessage(
    "✅ Class File Renamer for Cursor is READY!"
  );
}

function setupFileWatcher(context: vscode.ExtensionContext) {
  console.log("🔧 Setting up file watcher for Cursor...");

  const renameWatcher = vscode.workspace.onDidRenameFiles(async (event) => {
    if (!isActive) {
      console.log("Extension disabled, ignoring rename");
      return;
    }

    console.log(`🔄 CURSOR: File rename detected! ${event.files.length} files`);

    for (const file of event.files) {
      console.log(`🔄 Rename: ${file.oldUri.fsPath} -> ${file.newUri.fsPath}`);
      await handleCursorFileRename(file.oldUri, file.newUri);
    }
  });

  context.subscriptions.push(renameWatcher);
  console.log("✅ File watcher setup complete for Cursor");
}

async function handleCursorFileRename(oldUri: vscode.Uri, newUri: vscode.Uri) {
  try {
    console.log(
      `🔄 CURSOR: Processing rename ${oldUri.fsPath} -> ${newUri.fsPath}`
    );

    if (!newUri.fsPath.endsWith(".ts") || newUri.fsPath.endsWith(".d.ts")) {
      console.log("❌ Not a TypeScript file, skipping");
      return;
    }

    const oldName = path.basename(oldUri.fsPath, ".ts");
    const newName = path.basename(newUri.fsPath, ".ts");

    console.log(`📝 Converting: ${oldName} -> ${newName}`);

    if (oldName === newName) {
      console.log("❌ Names are the same, skipping");
      return;
    }

    const document = await vscode.workspace.openTextDocument(newUri);
    const content = document.getText();

    console.log(`📖 Read file content (${content.length} chars)`);

    const classMatch = content.match(/class\s+([A-Za-z_$][A-Za-z0-9_$]*)/);

    if (!classMatch) {
      console.log("❌ No class found in file");
      return;
    }

    const actualClassName = classMatch[1];
    const newClassName = toClassName(newName);

    console.log(
      `🏷️ Found actual class: ${actualClassName} -> will rename to: ${newClassName}`
    );

    if (actualClassName === newClassName) {
      console.log("❌ Class names are already the same, skipping");
      return;
    }

    let updatedContent = content;
    let changesMade = false;

    const classPattern = new RegExp(`\\bclass\\s+${actualClassName}\\b`, "g");
    if (classPattern.test(content)) {
      updatedContent = updatedContent.replace(
        classPattern,
        `class ${newClassName}`
      );
      changesMade = true;
      console.log(
        `✅ Replaced class declaration: ${actualClassName} -> ${newClassName}`
      );
    }

    const constructorPattern = new RegExp(
      `\\bnew\\s+${actualClassName}\\b`,
      "g"
    );
    if (constructorPattern.test(updatedContent)) {
      updatedContent = updatedContent.replace(
        constructorPattern,
        `new ${newClassName}`
      );
      changesMade = true;
      console.log(
        `✅ Replaced constructor calls: ${actualClassName} -> ${newClassName}`
      );
    }

    const referencePattern = new RegExp(`\\b${actualClassName}\\b`, "g");
    const tempContent = updatedContent.replace(referencePattern, newClassName);
    if (tempContent !== updatedContent) {
      updatedContent = tempContent;
      changesMade = true;
      console.log(
        `✅ Replaced other references: ${actualClassName} -> ${newClassName}`
      );
    }

    if (changesMade) {
      const edit = new vscode.WorkspaceEdit();
      const fullRange = new vscode.Range(
        document.positionAt(0),
        document.positionAt(content.length)
      );

      edit.replace(newUri, fullRange, updatedContent);

      const success = await vscode.workspace.applyEdit(edit);

      if (success) {
        console.log(
          `✅ CURSOR: Successfully renamed class ${actualClassName} -> ${newClassName}`
        );
        vscode.window.showInformationMessage(
          `✅ CURSOR: Renamed class ${actualClassName} → ${newClassName} in ${path.basename(
            newUri.fsPath
          )}`
        );
      } else {
        console.log(`❌ CURSOR: Failed to apply edit`);
        vscode.window.showErrorMessage(
          `❌ Failed to rename class in ${path.basename(newUri.fsPath)}`
        );
      }
    } else {
      console.log(`ℹ️ No changes made to ${path.basename(newUri.fsPath)}`);
    }
  } catch (error) {
    console.error("❌ CURSOR: Error in handleCursorFileRename:", error);
    vscode.window.showErrorMessage(`❌ CURSOR: Error renaming class: ${error}`);
  }
}

function toClassName(fileName: string): string {
  const beforeFirstDot = fileName.split(".")[0];

  return beforeFirstDot
    .split("-")
    .filter((part) => part.length > 0)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");
}

export function deactivate() {
  console.log("🛑 CURSOR Class File Renamer deactivated");
  isActive = false;
}
