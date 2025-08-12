# Class File Renamer Extension

A VS Code/Cursor extension that automatically renames TypeScript class names when you rename their files.

## Features

- 🔄 **Automatic Class Renaming**: When you rename a TypeScript file, the class name inside automatically updates to match
- 🛡️ **Smart Validation**: Only processes files that contain exactly one class declaration
- 🎯 **Naming Convention Support**: Converts kebab-case file names to PascalCase class names
- ⚡ **Real-time Detection**: Uses file system watchers to detect renames instantly

## Example

When you rename a file:

- **From**: `job-applicant-deleted.event.ts` (containing class `JobApplicantDeletedEvent`)
- **To**: `on-job-applicant-deleted.event.ts`
- **Result**: Class automatically renamed to `OnJobApplicantDeletedEvent`

## Installation

### Prerequisites

- Node.js and pnpm installed
- VS Code or Cursor editor

### Quick Install

1. Clone or download this extension folder
2. Open PowerShell in the extension directory
3. Run the installation script:
   ```powershell
   .\install.ps1
   ```

### Manual Installation

1. Install dependencies:

   ```powershell
   pnpm install
   ```

2. Compile the extension:

   ```powershell
   pnpm run compile
   ```

3. Package the extension:

   ```powershell
   pnpm install -g vsce
   vsce package
   ```

4. Install in your editor:

   **For VS Code:**

   ```powershell
   code --install-extension class-file-renamer-1.0.0.vsix
   ```

   **For Cursor:**

   - Open Cursor
   - Go to Extensions (Ctrl+Shift+X)
   - Click the "..." menu and select "Install from VSIX..."
   - Select the generated `.vsix` file

## Usage

The extension automatically activates when you open a TypeScript file. It will:

1. **Monitor file renames** in your workspace
2. **Validate files** to ensure they contain exactly one class
3. **Convert file names** from kebab-case to PascalCase
4. **Update class names** to match the new file name

### Commands

You can also control the extension manually:

- **Enable**: `Ctrl+Shift+P` → "Class File Renamer: Enable"
- **Disable**: `Ctrl+Shift+P` → "Class File Renamer: Disable"

## File Name to Class Name Conversion

The extension converts file names using these rules:

| File Name                        | Class Name                 |
| -------------------------------- | -------------------------- |
| `user-service.ts`                | `UserService`              |
| `job-applicant-deleted.event.ts` | `JobApplicantDeletedEvent` |
| `on-user-created.handler.ts`     | `OnUserCreatedHandler`     |
| `api-response.dto.ts`            | `ApiResponseDto`           |

## Validation Rules

The extension only processes files that:

- ✅ Are TypeScript files (`.ts` but not `.d.ts`)
- ✅ Contain exactly **one** class declaration
- ✅ The class name matches the expected name from the old file name

Files are skipped if they:

- ❌ Contain no classes
- ❌ Contain multiple classes
- ❌ Don't have the expected class name
- ❌ Have TypeScript parsing errors

## Troubleshooting

### Extension not working?

1. Check that it's enabled: Run "Class File Renamer: Enable" from Command Palette
2. Ensure you're working with `.ts` files (not `.js` or `.d.ts`)
3. Check the Output panel for any error messages

### Class not being renamed?

1. Verify the file contains exactly one class
2. Check that the class name matches the expected pattern from the old file name
3. Ensure the file doesn't have TypeScript syntax errors

### Performance issues?

The extension uses efficient file system watchers and only processes relevant TypeScript files. If you experience issues, you can disable it temporarily using the Command Palette.

## Development

To modify or extend this extension:

1. Make your changes to `src/extension.ts`
2. Compile: `pnpm run compile`
3. Test in a new VS Code window: Press F5 in VS Code
4. Package: `vsce package`

## License

MIT License - feel free to modify and distribute!
