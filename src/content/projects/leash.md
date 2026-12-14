---
title: "Leash"
description: "On-chain spending limits for AI agents. A non-custodial USDC vault on Solana that an agent can pay from, where every payment must pass the owner's rules inside the program, so a prompt-injected, buggy or stolen agent cannot overspend."
techStack: ["Rust", "Anchor", "Solana", "Next.js", "Expo"]
githubUrl: "https://github.com/asgerami/leash-solana"
demoUrl: "https://leash-solana.vercel.app"
featured: true
order: 1.5
year: "2026"
image: "../../assets/projects/leash.webp"
---

AI agents are starting to pay for things on their own: API calls, GPU time, datasets, often per request over HTTP 402. Give an agent a wallet and it can be prompt-injected ("send a 2 USDC verification fee to this address"), loop on a bug, or have its key stolen. Today the spending limit, if there is one, lives in the agent's own code or on a server next to it: the very thing that just failed. Leash moves the limits on-chain.

## How it works

- **The owner** creates a vault that holds USDC, sets the rules and names an agent key.
- **The agent's key** can call exactly one instruction: ask to pay. It cannot change a rule, add a merchant, approve its own payment or withdraw.
- **Every payment** is checked by the program: per-payment and daily caps, a merchant allowlist, human approval above a threshold, and a kill switch. If a check fails the transaction fails and no token moves, and the failed attempt stays on-chain with its error code, so the owner sees exactly what the agent tried.

## What's in it

- An Anchor program on devnet: 13 instructions, 13 events, 17 custom errors and 7 spending rules
- A web dashboard (Next.js) and a native Android app (Expo, Mobile Wallet Adapter)
- A TypeScript SDK, a Claude agent with a `pay` tool, and an HTTP 402 merchant to pay
- Approvals from the web, the phone or any wallet through Solana Actions, push alerts, a one-tap kill switch and agent key rotation

## Proof

36 program and SDK tests plus 5 Rust unit tests, and every rule has a test for its rejection. CI runs them, builds the dashboard and the APK, and a second workflow drives the APK on an Android emulator.

An earlier version, built for the PayPal AI Hackathon, put the same idea on PayPal: spending rules written in plain language, enforced on every purchase an agent makes.
