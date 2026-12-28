param(
    [Parameter(Mandatory = $true)][string]$Worker,
    [Parameter(Mandatory = $true)][string]$TaskFile,
    [int]$TimeoutSeconds = 150,
    [string]$Model = "llama-cpp/qwen3.5-4b-super-coder"
)

New-Item -ItemType Directory -Force logs | Out-Null
$logPath = Join-Path (Get-Location) "logs\$Worker.log"
$activePath = Join-Path (Get-Location) "logs\active_worker.txt"
$startedAt = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
Set-Content -Path $activePath -Value "RUNNING | Worker: $Worker | Task: $TaskFile | Model: $Model | Started: $startedAt | Log: logs\$Worker.log"

$msg = "Read $TaskFile and do exactly that task. Follow AGENTS.md and CONTRACT.md. Run the check command ONCE, then stop immediately."

$psi = New-Object System.Diagnostics.ProcessStartInfo
$psi.FileName = "cmd.exe"
$psi.Arguments = "/c opencode run -m $Model `"$msg`" < NUL > `"$logPath`" 2>&1"
$psi.WorkingDirectory = (Get-Location).Path
$psi.UseShellExecute = $false
$psi.CreateNoWindow = $true

$proc = [System.Diagnostics.Process]::Start($psi)
$finished = $proc.WaitForExit($TimeoutSeconds * 1000)

if (-not $finished) {
    try {
        # Kill process tree so opencode/bun child processes do not linger
        cmd.exe /c "taskkill /PID $($proc.Id) /T /F" | Out-Null
    } catch {}
    Add-Content -Path $logPath -Value "`n[delegate.ps1] TIMEOUT after ${TimeoutSeconds}s - worker terminated."
    Set-Content -Path $activePath -Value "IDLE | Last: $Worker ($TaskFile) -> TIMEOUT after ${TimeoutSeconds}s"
    Write-Output "TIMEOUT: $Worker exceeded ${TimeoutSeconds}s. Check $logPath"
    exit 124
}

Set-Content -Path $activePath -Value "IDLE | Last: $Worker ($TaskFile) -> EXIT $($proc.ExitCode)"
Write-Output "DONE ($($proc.ExitCode)): $Worker finished. Log: $logPath"
exit $proc.ExitCode
