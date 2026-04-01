$ErrorActionPreference = "Stop"

$ts = Get-Date -Format "yyyyMMdd_HHmmss"
$backupDirName = "vibe-backup_" + $ts
$backupDir = Join-Path $PWD $backupDirName
$zipPath = Join-Path $PWD ("vibe-backup_" + $ts + ".zip")

New-Item -ItemType Directory -Path $backupDir -Force | Out-Null

$files = @(
  "index.html",
  "styles.css",
  "app.js",
  "cloudflare-worker.js",
  "wrangler.toml.example",
  "DEPLOY_CLOUDFLARE_WORKER.md"
)

foreach ($f in $files) {
  $src = Join-Path $PWD $f
  $dst = Join-Path $backupDir $f
  Copy-Item -LiteralPath $src -Destination $dst -Force
}

# 压缩备份目录
Compress-Archive -Path (Join-Path $backupDir "*") -DestinationPath $zipPath -Force

Write-Host ("Backup created: " + $zipPath)

