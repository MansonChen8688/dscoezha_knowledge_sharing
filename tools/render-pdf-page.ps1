param(
  [Parameter(Mandatory=$true)][string]$Pdf,
  [Parameter(Mandatory=$true)][int]$Page,
  [Parameter(Mandatory=$true)][string]$Out,
  [int]$Dpi = 200
)
$ErrorActionPreference = 'Stop'
$gs = 'C:\Program Files\PDF24\gs\bin\gswin64c.exe'
$outDir = Split-Path -Parent $Out
if ($outDir -and -not (Test-Path $outDir)) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }
$outAbs = [System.IO.Path]::GetFullPath((Join-Path (Get-Location) $Out))
$pdfAbs = [System.IO.Path]::GetFullPath((Join-Path (Get-Location) $Pdf))
& $gs -q -dNOPAUSE -dBATCH -sDEVICE=png16m "-r$Dpi" "-dFirstPage=$Page" "-dLastPage=$Page" "-sOutputFile=$outAbs" $pdfAbs
if ($LASTEXITCODE -ne 0) { throw "Ghostscript failed with exit code $LASTEXITCODE" }
Write-Output "WROTE $outAbs"
