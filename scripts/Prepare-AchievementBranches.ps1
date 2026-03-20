[CmdletBinding()]
param(
    [string]$DefaultBranch,
    [string]$CollaboratorName,
    [string]$CollaboratorEmail
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Invoke-Git {
    param(
        [Parameter(Mandatory = $true)]
        [string[]]$Arguments
    )

    & git @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "git $($Arguments -join ' ') failed."
    }
}

function Assert-GitRepo {
    & git rev-parse --is-inside-work-tree *> $null
    if ($LASTEXITCODE -ne 0) {
        throw "Run this script inside a Git repository."
    }
}

function Assert-CleanWorktree {
    $status = & git status --porcelain
    if ($LASTEXITCODE -ne 0) {
        throw "Could not read git status."
    }

    if ($status) {
        throw "Working tree is not clean. Commit or stash your changes before preparing achievement branches."
    }
}

function Get-ResolvedDefaultBranch {
    param(
        [string]$RequestedBranch
    )

    if ($RequestedBranch) {
        return $RequestedBranch
    }

    $branch = (& git branch --show-current).Trim()
    if ($LASTEXITCODE -ne 0 -or -not $branch) {
        throw "Could not determine the current branch. Pass -DefaultBranch explicitly."
    }

    return $branch
}

function Assert-HasInitialCommit {
    & git rev-parse --verify HEAD *> $null
    if ($LASTEXITCODE -ne 0) {
        throw "This repository does not have an initial commit yet. Commit the starter files first, then rerun this script."
    }
}

function Write-ContentFile {
    param(
        [Parameter(Mandatory = $true)]
        [string]$Path,
        [Parameter(Mandatory = $true)]
        [string[]]$Lines
    )

    $directory = Split-Path -Parent $Path
    if (-not (Test-Path -LiteralPath $directory)) {
        New-Item -ItemType Directory -Path $directory | Out-Null
    }

    Set-Content -LiteralPath $Path -Value $Lines -Encoding ascii
}

function New-AchievementCommit {
    param(
        [Parameter(Mandatory = $true)]
        [string]$BranchName,
        [Parameter(Mandatory = $true)]
        [string]$FilePath,
        [Parameter(Mandatory = $true)]
        [string[]]$Content,
        [Parameter(Mandatory = $true)]
        [string]$CommitMessage,
        [switch]$IncludeCoAuthor
    )

    Invoke-Git @("switch", $DefaultBranch)
    Invoke-Git @("switch", "-c", $BranchName)

    Write-ContentFile -Path $FilePath -Lines $Content
    Invoke-Git @("add", $FilePath)

    if ($IncludeCoAuthor) {
        if (-not $CollaboratorName -or -not $CollaboratorEmail) {
            throw "CollaboratorName and CollaboratorEmail are required for a co-authored commit."
        }

        $message = $CommitMessage + "`n`nCo-authored-by: $CollaboratorName <$CollaboratorEmail>"
        Invoke-Git @("commit", "-m", $message)
        return
    }

    Invoke-Git @("commit", "-m", $CommitMessage)
}

Assert-GitRepo
Assert-CleanWorktree
$DefaultBranch = Get-ResolvedDefaultBranch -RequestedBranch $DefaultBranch
Assert-HasInitialCommit

$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

Invoke-Git @("switch", $DefaultBranch)

New-AchievementCommit `
    -BranchName "achv/pull-shark-1" `
    -FilePath "achievement-notes/pull-shark-1.md" `
    -Content @(
        "# Pull Shark 1",
        "",
        "Prepared at $timestamp.",
        "",
        "This small content change exists purely to create a clean, mergeable PR."
    ) `
    -CommitMessage "Add first pull shark note"

New-AchievementCommit `
    -BranchName "achv/yolo-1" `
    -FilePath "achievement-notes/yolo-1.md" `
    -Content @(
        "# YOLO 1",
        "",
        "Prepared at $timestamp.",
        "",
        "This branch is intended for a self-merged PR without review."
    ) `
    -CommitMessage "Add yolo achievement note"

$pairContent = @(
    "# Pair Extraordinaire 1",
    "",
    "Prepared at $timestamp.",
    "",
    "This branch is intended for a co-authored commit."
)

New-AchievementCommit `
    -BranchName "achv/pair-extraordinaire-1" `
    -FilePath "achievement-notes/pair-extraordinaire-1.md" `
    -Content $pairContent `
    -CommitMessage "Add pair extraordinaire note" `
    -IncludeCoAuthor:([bool]($CollaboratorName -and $CollaboratorEmail))

Invoke-Git @("switch", $DefaultBranch)

Write-Host ""
Write-Host "Prepared branches:" -ForegroundColor Cyan
Write-Host "  achv/pull-shark-1"
Write-Host "  achv/yolo-1"
Write-Host "  achv/pair-extraordinaire-1"
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Push the default branch and the three achievement branches."
Write-Host "  2. Open a PR from achv/pull-shark-1 and merge it."
Write-Host "  3. Open a PR from achv/yolo-1 and merge it yourself without review."
Write-Host "  4. Open a PR from achv/pair-extraordinaire-1 and verify the co-author appears on GitHub before merging."
Write-Host "  5. Open and close a tiny issue within 5 minutes for Quickdraw."
Write-Host ""

if (-not $CollaboratorName -or -not $CollaboratorEmail) {
    Write-Host "Pair Extraordinaire note: rerun with -CollaboratorName and -CollaboratorEmail to create a co-authored commit trailer." -ForegroundColor Yellow
}
