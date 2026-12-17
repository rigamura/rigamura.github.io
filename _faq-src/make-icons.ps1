# Gera as cópias pequenas dos ícones do FAQ (img/<nome>.png, 96x96, proporção mantida, fundo transparente) a partir de icons.json (só ícones da HUD do jogo).
# Uso (nesta pasta): powershell -ExecutionPolicy Bypass -File make-icons.ps1 [-Assets C:\caminho\SlimeFarm\Assets]
param([string]$Assets = "C:\Users\David\SlimeFarm\Assets")
Add-Type -AssemblyName System.Drawing
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$assets = $Assets
$out = Join-Path $here "..\slime-story\faq\img"
New-Item -ItemType Directory -Force $out | Out-Null
$map = Get-Content (Join-Path $here "icons.json") -Raw -Encoding UTF8 | ConvertFrom-Json
$size = 96
foreach ($p in $map.icons.PSObject.Properties) {
    $src = Join-Path $assets $p.Value.src
    if (-not (Test-Path $src)) { Write-Warning "falta: $src"; continue }
    $img = [System.Drawing.Image]::FromFile($src)
    $scale = [Math]::Min($size / $img.Width, $size / $img.Height)
    $w = [int][Math]::Round($img.Width * $scale); $h = [int][Math]::Round($img.Height * $scale)
    $bmp = New-Object System.Drawing.Bitmap $size, $size, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.Clear([System.Drawing.Color]::Transparent)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.DrawImage($img, [int](($size - $w) / 2), [int](($size - $h) / 2), $w, $h)
    $bmp.Save((Join-Path $out ($p.Name + ".png")), [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose(); $img.Dispose()
}
Write-Output ("ok: " + (Get-ChildItem $out -Filter *.png).Count + " icones em " + $out)
