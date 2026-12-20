param(
  [string]$Message = "Update Priya & Akash wedding invite",
  [string]$RemoteUrl = ""
)

$ErrorActionPreference = "Stop"

# Run from script directory (project root)
Set-Location $PSScriptRoot

if (-not (Test-Path ".git")) {
  Write-Host "Initializing git repository on branch main..." -ForegroundColor Cyan
  git init -b main
}

if ($RemoteUrl -ne "") {
  $existing = git remote get-url origin 2>$null
  if ($LASTEXITCODE -eq 0 -and $existing) {
    git remote set-url origin $RemoteUrl
  } else {
    git remote add origin $RemoteUrl
  }
}

$origin = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0 -or -not $origin) {
  Write-Host ""
  Write-Host "No Git remote 'origin' configured yet!" -ForegroundColor Yellow
  Write-Host "First create an empty repo on GitHub (e.g. priya-akash-wedding), then run:" -ForegroundColor White
  Write-Host "  .\deploy.ps1 -RemoteUrl https://github.com/<USERNAME>/<REPO>.git" -ForegroundColor Cyan
  exit 1
}

Write-Host "Building production bundle..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "Build failed." }

Write-Host "Staging & committing changes..." -ForegroundColor Cyan
git add -A
$status = git status --porcelain
if ($status) {
  git commit -m $Message
  if ($LASTEXITCODE -ne 0) { throw "Git commit failed." }
} else {
  Write-Host "No new file changes to commit — pushing current main." -ForegroundColor DarkGray
}

Write-Host "Pushing to origin main (triggers GitHub Pages deploy)..." -ForegroundColor Cyan
git push -u origin main
if ($LASTEXITCODE -ne 0) { throw "Git push failed. Check your GitHub credentials/repo URL." }

Write-Host ""
Write-Host "Done! GitHub Actions is deploying your site." -ForegroundColor Green
if ($origin -match "github\.com[:/]([^/]+)/([^/.]+)") {
  $owner = $Matches[1]
  $repo = $Matches[2]
  Write-Host "Actions status : https://github.com/$owner/$repo/actions" -ForegroundColor Cyan
  Write-Host "Pages settings : https://github.com/$owner/$repo/settings/pages  (set Source -> GitHub Actions once)" -ForegroundColor Yellow
  Write-Host "Live site URL  : https://$owner.github.io/$repo/" -ForegroundColor Green
}
