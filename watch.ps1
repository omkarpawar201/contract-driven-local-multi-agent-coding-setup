$activePath = Join-Path (Get-Location) "logs\active_worker.txt"
if (Test-Path $activePath) {
    $status = Get-Content $activePath -Raw
    Write-Output $status.Trim()
    if ($status -match "Log:\s*(\S+)") {
        $logFile = $Matches[1]
        if (Test-Path $logFile) {
            Write-Output "--- Live log ($logFile) [Ctrl+C to stop watching] ---"
            Get-Content $logFile -Wait -Tail 25
        }
    }
} else {
    Write-Output "No worker has run yet (logs\active_worker.txt not found)."
}
