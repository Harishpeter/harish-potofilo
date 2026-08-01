param($video, $outDir)
Add-Type -AssemblyName PresentationCore,WindowsBase
$player = New-Object System.Windows.Media.MediaPlayer
$opened = $false
$failed = $false
$player.add_MediaOpened({ $script:opened = $true })
$player.add_MediaFailed({ $script:failed = $true })
$player.Open([Uri]::new($video))
$start = Get-Date
while (-not $opened -and -not $failed -and ((Get-Date) - $start).TotalSeconds -lt 8) {
  [System.Windows.Threading.Dispatcher]::CurrentDispatcher.Invoke([Action]{}, [System.Windows.Threading.DispatcherPriority]::Background)
  Start-Sleep -Milliseconds 100
}
if ($failed -or -not $opened) { throw "Could not open media" }
$width = [Math]::Max(1, $player.NaturalVideoWidth)
$height = [Math]::Max(1, $player.NaturalVideoHeight)
$duration = $player.NaturalDuration.TimeSpan.TotalSeconds
$times = @(0.15, [Math]::Max(0.2, $duration * 0.35), [Math]::Max(0.3, $duration * 0.7))
for ($i = 0; $i -lt $times.Count; $i++) {
  $player.Position = [TimeSpan]::FromSeconds($times[$i])
  $player.Play(); Start-Sleep -Milliseconds 250; $player.Pause(); Start-Sleep -Milliseconds 400
  $visual = New-Object System.Windows.Media.DrawingVisual
  $dc = $visual.RenderOpen()
  $dc.DrawVideo($player, [System.Windows.Rect]::new(0, 0, $width, $height))
  $dc.Close()
  $bmp = New-Object System.Windows.Media.Imaging.RenderTargetBitmap($width, $height, 96, 96, [System.Windows.Media.PixelFormats]::Pbgra32)
  $bmp.Render($visual)
  $encoder = New-Object System.Windows.Media.Imaging.PngBitmapEncoder
  $encoder.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($bmp))
  $fs = [System.IO.File]::Create((Join-Path $outDir ("frame-$i.png")))
  $encoder.Save($fs)
  $fs.Close()
}
$player.Close()
"duration=$duration width=$width height=$height"
