param(
  [Parameter(Mandatory=$true)][string]$In,
  [Parameter(Mandatory=$true)][string]$Out,
  [Parameter(Mandatory=$true)][int]$X,
  [Parameter(Mandatory=$true)][int]$Y,
  [Parameter(Mandatory=$true)][int]$W,
  [Parameter(Mandatory=$true)][int]$H
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$inAbs = [System.IO.Path]::GetFullPath((Join-Path (Get-Location) $In))
$outAbs = [System.IO.Path]::GetFullPath((Join-Path (Get-Location) $Out))
$outDir = Split-Path -Parent $outAbs
if ($outDir -and -not (Test-Path $outDir)) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }
$src = [System.Drawing.Image]::FromFile($inAbs)
try {
  $bw = [Math]::Min($W, $src.Width - $X)
  $bh = [Math]::Min($H, $src.Height - $Y)
  if ($X -lt 0 -or $Y -lt 0 -or $bw -le 0 -or $bh -le 0) { throw "Invalid crop rect X=$X Y=$Y W=$W H=$H for $($src.Width)x$($src.Height)" }
  $bmp = New-Object System.Drawing.Bitmap($bw, $bh)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($src, (New-Object System.Drawing.Rectangle(0,0,$bw,$bh)), (New-Object System.Drawing.Rectangle($X,$Y,$bw,$bh)), [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()
  $bmp.Save($outAbs, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  Write-Output "WROTE $outAbs ($bw x $bh)"
} finally { $src.Dispose() }
