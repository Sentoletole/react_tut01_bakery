# How to Upgrade Node.js on Windows

You're currently running **Node.js v20.18.0**. Here are the best ways to upgrade:

## Option 1: Download from Official Website (Easiest)
1. Go to https://nodejs.org/
2. Download the latest LTS version (recommended) or Current version
3. Run the installer - it will automatically replace your current version
4. Restart your terminal/PowerShell
5. Verify: `node --version`

## Option 2: Using NVM for Windows (Best for Managing Multiple Versions)
NVM (Node Version Manager) lets you easily switch between Node.js versions.

1. **Download NVM for Windows:**
   - Go to: https://github.com/coreybutler/nvm-windows/releases
   - Download `nvm-setup.exe` (the installer)

2. **Install NVM:**
   - Run the installer
   - Restart your terminal/PowerShell

3. **Install latest Node.js:**
   ```powershell
   nvm install latest
   nvm use latest
   ```

4. **Or install specific LTS version:**
   ```powershell
   nvm install lts
   nvm use lts
   ```

5. **List installed versions:**
   ```powershell
   nvm list
   ```

6. **Switch between versions:**
   ```powershell
   nvm use 20.18.0
   nvm use 22.0.0
   ```

## Option 3: Using Chocolatey (If you have it installed)
```powershell
choco upgrade nodejs
```

## Verify Your Installation
After upgrading, verify it worked:
```powershell
node --version
npm --version
```

## Recommended Version
- **LTS (Long Term Support)**: Best for production/stability (currently v20.x or v22.x)
- **Current**: Latest features but may be less stable

For React development, any Node.js version 18+ works great!
