[CmdletBinding()]
param()

$items = @(
    "Create a new PUBLIC GitHub repository for this project.",
    "Push the default branch to GitHub.",
    "Run .\\scripts\\Prepare-AchievementBranches.ps1.",
    "Push all generated achievement branches.",
    "Open and merge achv/pull-shark-1.",
    "Open and merge achv/yolo-1 yourself without code review.",
    "Open and merge achv/pair-extraordinaire-1 after verifying the co-author trailer appears on GitHub.",
    "Open a tiny issue using templates\\quickdraw-issue.md and close it within 5 minutes.",
    "Ask a few real friends or collaborators to star the repo if they genuinely want to."
)

Write-Host ""
Write-Host "GitHub Achievement Checklist" -ForegroundColor Cyan
Write-Host ""

for ($i = 0; $i -lt $items.Count; $i++) {
    Write-Host ("{0}. {1}" -f ($i + 1), $items[$i])
}

Write-Host ""
Write-Host "Targets covered: Quickdraw, Pull Shark, YOLO, Pair Extraordinaire, Starstruck" -ForegroundColor Green
