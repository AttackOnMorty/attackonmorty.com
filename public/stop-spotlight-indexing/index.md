---
title: Stop Spotlight From Indexing Your AI Agents' Files
date: '2026-12-13'
spoiler: "Spotlight uses extra CPU indexing the files your AI agents write. Adding code folders to its Search Privacy list cut that by 96% in my test."
---

> Spotlight uses extra CPU indexing the files your AI agents write. Adding code folders to its Search Privacy list cut that by 96% in my test.

## The problem

When I run coding agents, my MacBook Pro heats up and the fans get loud. Part of it is Spotlight.

Spotlight indexes files when they're created or changed. Coding agents create a lot of files. For example, a task can create a <Term word="git worktree">A second working copy of the same repo in its own folder. Several agents can each work on their own branch at the same time.</Term>, install dependencies and build. That's thousands of files. To test this, I ran these steps four times in parallel on the vuejs/core repo, like four agents would. Spotlight added about 30% on top of the CPU these steps used.

## The fix

<Highlight tone="green" seed="fix">Go to **System Settings → Spotlight → Search Privacy** and add your code folders.</Highlight> Spotlight stops indexing anything inside them. If your agents create worktrees somewhere else, add that folder too.

Hidden folders that start with a dot, like `~/.claude` or `~/.codex`, are already skipped. I checked this too. So you don't need to add those.

In my test, Search Privacy cut Spotlight's CPU by 96%, from about 30% extra to about 1%. The downside is that files in those folders won't show up in Spotlight search, or in apps that use it, like Raycast.

## The experiment

### Setup

| Item | Detail |
| --- | --- |
| Machine | MacBook Pro, M3 Pro (11 cores), 18 GB, macOS 27.3, other apps closed |
| Repo | [vuejs/core](https://github.com/vuejs/core) at commit `c38f697`, a pnpm monorepo |
| One task | `git worktree add` → `pnpm install --offline` → `pnpm build` twice → wait 2 minutes → delete the worktree |
| One run | A script runs four tasks in parallel, like four agents. About 65,000 files. |
| Settings | A plain folder, and a folder in Search Privacy |
| Repeats | 3 runs per setting, in alternating order |
| Measuring | CPU time of Spotlight's processes (`mds`, `mds_stores`, `mdworker_shared`), sampled every second, and the tasks' CPU time in the same runs |

Before each run, I waited until Spotlight was idle. With nothing running, it used 0.5 <Term word="CPU-seconds">One CPU core busy for one second. 87 CPU-seconds is one core busy for 87 seconds, or four cores for about 22.</Term> in 3 minutes. That's tiny next to the 87 in a plain folder run.

### How much CPU Spotlight adds

<CpuBreakdown />

Each bar is one setting, averaged over 3 runs. The orange part is the tasks' own CPU, about 290 CPU-seconds in both. The blue part on top is Spotlight. It adds 87 in a plain folder and almost nothing with Search Privacy.

### When Spotlight works

<SpotlightTimeline />

Each line is Spotlight's CPU, second by second, in one run. 100% means one core fully busy. In the plain folder (orange), Spotlight jumps to almost 600% right after the builds. About 15 seconds later it drops to zero. With Search Privacy (blue), it stays near zero. So Spotlight is busy when lots of files are written.

### Every run

| Setting | Run | Tasks (CPU-s) | Spotlight (CPU-s) | Time (s) |
| --- | --- | --- | --- | --- |
| Plain folder | 1 | 289.9 | 89.2 | 32.1 |
| Plain folder | 2 | 289.8 | 85.8 | 30.8 |
| Plain folder | 3 | 288.9 | 86.9 | 31.1 |
| Search Privacy | 1 | 290.1 | 4.2 | 30.4 |
| Search Privacy | 2 | 293.2 | 3.5 | 31.3 |
| Search Privacy | 3 | 294.8 | 3.7 | 30.7 |

Each row is one run. The three runs of each setting are close, so the result isn't luck. "Time" is how long all four tasks took. It's about the same in both settings, so the fix doesn't speed anything up. I think that's because Spotlight used spare cores.

### Try it yourself

This test covers one Mac, one repo, and only the busiest part of a task. So over a whole day, Spotlight adds less than 30%.

Script and data: [bench.py](/stop-spotlight-indexing/bench.py), [results.jsonl](/stop-spotlight-indexing/results.jsonl), and [results-dot-folder.jsonl](/stop-spotlight-indexing/results-dot-folder.jsonl) for the hidden folder check. You need git, pnpm and Python 3. If you run it on your Mac, I'd like to see your numbers.
