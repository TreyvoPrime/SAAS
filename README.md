# GitHub Achievement Sprint Kit

This repo is a small toolkit for earning as many realistic GitHub profile achievements as possible, as quickly as possible.

## Best Targets

These are the practical achievements this kit is designed to help with:

- `Quickdraw`
- `Pull Shark`
- `Pair Extraordinaire`
- `YOLO`
- `Starstruck`

These usually require activity on GitHub itself, so the local repo prepares the branch, commit, and content side of the work and then tells you exactly what to do in the browser.

## Fastest Path

1. Create a new public repository on GitHub and push this repo there.
2. Make an initial commit for the starter files in this repo.
3. Run `.\scripts\Prepare-AchievementBranches.ps1`.
4. Push the generated branches.
5. Open and merge the prepared pull requests in the order shown by the script.
6. Use the issue/PR templates in [templates](C:\Users\trey2\Documents\New project\templates) for `Quickdraw`.
7. Polish the repo description and README to improve your odds of `Starstruck`.

## What This Creates

- A polished public-facing README
- A simple landing page in `docs/` so the repo looks more intentional
- Issue and PR templates for fast GitHub actions
- A script that creates three low-effort branches:
  - one for `Pull Shark`
  - one for `YOLO`
  - one for `Pair Extraordinaire`

## Achievement Notes

### `Quickdraw`

Open a very small issue or PR and close it within five minutes. This kit includes templates to make that easy.

### `Pull Shark`

Merge at least two pull requests. The branch prep script gives you two ready-made PR branches.

### `YOLO`

Merge your own pull request without a code review. One prepared branch is intended for that.

### `Pair Extraordinaire`

Create a merged PR containing a co-authored commit. Use the script's collaborator parameters so the generated commit includes a valid `Co-authored-by:` trailer.

### `Starstruck`

This is the hardest one to force. The best ethical play is to make the repo look polished, useful, and shareable. This kit gives you a decent public presentation, but stars still have to come from real people.

## Usage

From the repo root:

```powershell
git add .
git commit -m "Initial commit"
.\scripts\Prepare-AchievementBranches.ps1
```

For a co-authored branch:

```powershell
.\scripts\Prepare-AchievementBranches.ps1 `
  -CollaboratorName "Teammate Name" `
  -CollaboratorEmail "teammate@example.com"
```

Optional: print a browser checklist after prep:

```powershell
.\scripts\Show-AchievementChecklist.ps1
```

## Suggested GitHub Flow

After pushing the repo and branches:

1. Open PR for `achv/pull-shark-1` and merge it.
2. Open PR for `achv/yolo-1` and merge it yourself without requesting review.
3. Open PR for `achv/pair-extraordinaire-1` and merge it after confirming the commit shows the co-author.
4. Open a tiny test issue and close it inside five minutes for `Quickdraw`.

## Files

- [scripts/Prepare-AchievementBranches.ps1](C:\Users\trey2\Documents\New project\scripts\Prepare-AchievementBranches.ps1)
- [scripts/Show-AchievementChecklist.ps1](C:\Users\trey2\Documents\New project\scripts\Show-AchievementChecklist.ps1)
- [templates/quickdraw-issue.md](C:\Users\trey2\Documents\New project\templates\quickdraw-issue.md)
- [templates/quickdraw-pr.md](C:\Users\trey2\Documents\New project\templates\quickdraw-pr.md)
- [docs/index.md](C:\Users\trey2\Documents\New project\docs\index.md)
