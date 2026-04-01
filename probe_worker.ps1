$ErrorActionPreference = "Stop"

$url = "https://jiangyongchen.workers.dev"
$body = @{
  model = "deepseek-chat"
  messages = @(
    @{
      role = "user"
      content = "你好"
    }
  )
} | ConvertTo-Json -Depth 10

try {
  $resp = Invoke-WebRequest -Uri $url -Method POST -ContentType "application/json" -Body $body -TimeoutSec 15
  Write-Host ("StatusCode=" + $resp.StatusCode)
  Write-Host ("BodyPreview=" + ($resp.Content.Substring(0, [Math]::Min(400, $resp.Content.Length))))
} catch {
  Write-Host ("ERR=" + $_.Exception.Message)
  if ($_.Exception.Response) {
    try {
      $stream = $_.Exception.Response.GetResponseStream()
      $reader = New-Object System.IO.StreamReader($stream)
      $txt = $reader.ReadToEnd()
      Write-Host ("ERRBodyPreview=" + ($txt.Substring(0, [Math]::Min(400, $txt.Length))))
    } catch {}
  }
}

