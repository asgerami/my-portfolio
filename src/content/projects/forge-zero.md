---
title: "Forge Zero"
description: "A local sandbox where AI agents can run code safely, and where code that runs often gets compiled for speed, but only after a test proves the compiled version gives the same answers. One Rust binary, usable from the command line or as an MCP server."
techStack: ["Rust", "WebAssembly", "MCP", "Compilers"]
githubUrl: "https://github.com/asgerami/forge-zero"
featured: true
order: 2.5
year: "2026"
image: "../../assets/projects/forge-zero.webp"
---

One binary (`forge`), no cloud and no account. Plug it into Claude Code, Claude Desktop or any other MCP client, and an agent can write, test and run code with it.

## What it gives an agent

- **A WASM sandbox.** Run a program you don't trust with a fuel limit, so an infinite loop is stopped rather than left hanging, and a 16 MiB memory limit. It cannot touch files, the network or environment variables unless you grant them.
- **ForgeLang, a small language for agents.** An agent writes a function, runs it against test cases, and gets back pass or fail per case, or an error with a line, a column and a hint for fixing it. Every call has limits on steps, recursion depth, time and memory.
- **Compilation with a proof.** When a function gets hot, Forge translates it to Rust and compiles it, then runs the compiled and interpreted versions side by side on the test cases plus 1,000 generated inputs. Only if every answer matches does the compiled version take over.

## Why a proof

A faster function that gives a different answer is a bug, not an optimisation, and an agent will not notice the difference. In the walkthrough, a word counter passes its tests, 1,011 inputs agree in both engines, and the compiled version runs 56 times faster than the interpreter.

## Tools

`forge_eval` to define, test and run functions; `forge_profile` and `forge_optimize` to see and compile the hot ones; `forge_run` for WASM guests alone, several at once or against cases; a small persistent key-value store; and a built-in benchmark of interpreted against compiled against hand-written Rust.
