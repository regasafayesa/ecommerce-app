# 🔧 Fix: Wrong Directory Issue

## Problem
You're trying to run `npm run dev` from:
```
C:\Users\regas\backend
```

But the project is actually located at:
```
C:\Users\regas\Saved Games\backend
```

## Solution

### Option 1: Navigate to Correct Directory

In PowerShell, run:
```powershell
cd "C:\Users\regas\Saved Games\backend"
npm run dev
```

### Option 2: Use the Batch Script

Double-click `start-backend.bat` from the project root folder.

### Option 3: Quick Command

```powershell
cd "C:\Users\regas\Saved Games"
cd backend
npm run dev
```

## Verify You're in the Right Place

Before running `npm run dev`, check:
```powershell
Get-Location
```

Should show: `C:\Users\regas\Saved Games\backend`

Also verify package.json exists:
```powershell
Test-Path package.json
```

Should return: `True`

## If package.json is Missing

If you're in the right directory but package.json is missing:

1. Make sure you're in: `C:\Users\regas\Saved Games\backend`
2. Check if package.json exists: `dir package.json`
3. If missing, the file should be there - check the file structure

## Quick Fix Command

Run this in PowerShell:
```powershell
cd "C:\Users\regas\Saved Games\backend"; npm run dev
```

This will:
1. Navigate to the correct directory
2. Start the development server
