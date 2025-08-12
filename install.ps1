Write-Host "Setting up Class File Renamer Extension..." -ForegroundColor Green

Write-Host "Installing dependencies with pnpm..." -ForegroundColor Yellow
pnpm install


Write-Host "Compiling TypeScript..." -ForegroundColor Yellow
pnpm run compile


Write-Host "Creating VSIX package..." -ForegroundColor Yellow
pnpm run package


$vsixFile = Get-ChildItem -Path . -Filter "*.vsix" | Select-Object -First 1

if ($vsixFile) {
    Write-Host "Extension package created: $($vsixFile.Name)" -ForegroundColor Green
    
    
    Write-Host "Installing in VS Code..." -ForegroundColor Yellow
    code --install-extension $vsixFile.FullName
    
    
    if (Get-Command cursor -ErrorAction SilentlyContinue) {
        Write-Host "Installing in Cursor..." -ForegroundColor Yellow
        cursor --install-extension $vsixFile.FullName
    } else {
        Write-Host "Cursor not found in PATH. Manual installation required." -ForegroundColor Red
        Write-Host "To install in Cursor manually:" -ForegroundColor Yellow
        Write-Host "1. Open Cursor" -ForegroundColor White
        Write-Host "2. Go to Extensions (Ctrl+Shift+X)" -ForegroundColor White
        Write-Host "3. Click the '...' menu and select 'Install from VSIX...'" -ForegroundColor White
        Write-Host "4. Select the file: $($vsixFile.FullName)" -ForegroundColor White
    }
    
    Write-Host ""
    Write-Host "Installation complete!" -ForegroundColor Green
    Write-Host "The extension will automatically start when you open a TypeScript file." -ForegroundColor Cyan
    Write-Host "You can also run 'Class File Renamer: Enable' from the Command Palette (Ctrl+Shift+P)" -ForegroundColor Cyan
} else {
    Write-Host "Failed to create VSIX package!" -ForegroundColor Red
    exit 1
}
