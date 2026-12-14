---
title: "Revenant"
description: "Finds the dead packages in a codebase, the deprecated, archived and abandoned dependencies that vulnerability scanners never flag, then has an AI agent migrate the code off them one package at a time, with tests run before and after."
techStack: ["TypeScript", "Next.js", "MCP", "Kiro", "Vitest"]
githubUrl: "https://github.com/asgerami/revenant"
demoUrl: "https://revenant-jet.vercel.app"
featured: true
order: 0.5
year: "2026"
image: "../../assets/projects/revenant.webp"
---

Nearly half of production dependencies are stalled or end-of-life, and most of them have no CVE, so `npm audit` never says a word. Tools that detect dead packages already exist. None of them do the hard part: moving your code off them. Revenant does both.

## How it works

- **Classify.** Every direct dependency is sorted into one of five states from public evidence (npm, GitHub, OSV, e18e): alive, dormant, dying, dead, or zombie, which is dead but still pulled in at least 100,000 times a week. The classifier is a pure function of the signals and the date, so the same evidence always gives the same verdict, and age alone never makes a package a problem.
- **Prescribe.** Each dead package gets the replacement the community already moved to, a 0 to 100 health score and the reasons behind its verdict.
- **Resurrect.** Through its MCP server and a Kiro power, an agent migrates one package per branch: run the tests for a baseline, swap the dependency, run them again, document the proof and ask before pushing.

## Three ways to use it

- **Web:** paste any public GitHub repo and watch a graveyard fill in as each package resolves. Every grave opens to its raw signals and sources, and every result page has a README badge.
- **MCP server:** `revenant-mcp` on npm, for any MCP client.
- **Kiro power:** the safe migration procedure, packaged so the agent follows it.

## Safe by default

A red baseline stops the migration. One package per branch, no unknown install scripts without approval, three failed fixes trigger a revert, and nothing is pushed without confirmation.

## Proof

747 passing tests, including 29 property-based test files with fast-check. The recorded rehearsal replaced `request` with native `fetch` and passed the same 9 tests before and after.
