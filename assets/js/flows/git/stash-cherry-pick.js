FLOWS["git/stash-cherry-pick"] = {
  "title": "Hotfix interruption with stash, backport with cherry-pick, bug hunt with bisect",
  "nodes": [
    {
      "id": "wip",
      "label": "Working dir",
      "sub": "half-done UPI form",
      "icon": "📝",
      "w": 170,
      "x": 120,
      "y": 90
    },
    {
      "id": "stash",
      "label": "Stash",
      "sub": "stash@{0}",
      "icon": "📦",
      "x": 120,
      "y": 300
    },
    {
      "id": "hotfix",
      "label": "hotfix commit",
      "sub": "7d3e10 on main",
      "icon": "🩹",
      "w": 170,
      "x": 430,
      "y": 90
    },
    {
      "id": "release",
      "label": "release/2.8",
      "sub": "branch",
      "icon": "🚢",
      "w": 160,
      "x": 430,
      "y": 300
    },
    {
      "id": "good",
      "label": "v2.6.0",
      "sub": "good",
      "icon": "✅",
      "x": 760,
      "y": 90
    },
    {
      "id": "mid",
      "label": "midpoint",
      "sub": "test it",
      "icon": "🎯",
      "x": 760,
      "y": 250
    },
    {
      "id": "bad",
      "label": "HEAD",
      "sub": "bad",
      "icon": "❌",
      "x": 760,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Stash",
      "steps": [
        {
          "from": "wip",
          "to": "stash",
          "label": "git stash push",
          "note": "Unfinished changes are saved; the working directory is clean."
        },
        {
          "from": "wip",
          "to": "hotfix",
          "label": "switch main, fix bug, commit",
          "kind": "ok",
          "note": "Urgent work done on a clean tree."
        },
        {
          "from": "stash",
          "to": "wip",
          "label": "git stash pop",
          "kind": "ok",
          "note": "Back to where you were.",
          "vars": {
            "WIP": "restored"
          }
        }
      ]
    },
    {
      "name": "Bisect",
      "steps": [
        {
          "from": "bad",
          "to": "good",
          "label": "bisect start: bad=HEAD good=v2.6.0",
          "note": "512 commits in between."
        },
        {
          "from": "mid",
          "to": "bad",
          "label": "test midpoint → bad",
          "kind": "err",
          "note": "The bug is in the older half."
        },
        {
          "from": "mid",
          "to": "good",
          "label": "next midpoint → good",
          "kind": "ok",
          "note": "Narrowing down each step."
        },
        {
          "at": "mid",
          "label": "first bad commit: 4c1e2a9 (9 steps)",
          "kind": "ok",
          "note": "Log2(512) = 9 tests instead of 512.",
          "vars": {
            "Bad_commit": "4c1e2a9",
            "Tests_run": "9"
          }
        }
      ]
    },
    {
      "name": "Cherry-pick",
      "steps": [
        {
          "from": "release",
          "to": "hotfix",
          "label": "git cherry-pick -x 7d3e10",
          "note": "Copy just the fix onto the release branch."
        },
        {
          "at": "release",
          "label": "new commit, same change",
          "kind": "ok",
          "note": "Customers on 2.8 get the fix without unreleased features.",
          "vars": {
            "Release_2_8": "fixed"
          }
        }
      ]
    }
  ]
};
