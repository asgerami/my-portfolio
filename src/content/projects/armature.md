---
title: "Armature"
description: "Natural-language control of a simulated robot arm, with a reproducible benchmark attached. An LLM turns \"stack the red cube on the blue one\" into a program, the program runs in a deterministic MuJoCo simulation, and a predicate checks the result."
techStack: ["TypeScript", "MuJoCo", "Three.js", "Fastify", "Next.js"]
year: "2026"
---

Type "stack the red cube on the blue one". An LLM writes a program in a constrained DSL, the program runs against a deterministic MuJoCo simulation, and a predicate checks the final state of the world. On failure, the error feeds back and the model tries again.

## Built to fail honestly

The gripper holds objects by friction, so a sloppy plan fails the way it would on hardware. The simulation takes a seed and never calls `Math.random`, so the same scene and program always give the same result, which is what makes a pass rate worth reporting.

## What's in it

- **Protocol:** the DSL and shared schemas, validated with zod
- **Simulation:** a MuJoCo world with Jacobian inverse kinematics and friction grasping that runs headless in Node and unchanged in the browser
- **Server:** Fastify and WebSockets, the agent loop, the task suite and run storage
- **Workbench:** a Next.js app with a live 3D viewport

## The benchmark, red where it should be

Two of the eight tasks have no hand-written program that satisfies them yet, because a marginal grasp can close on a corner or on air while every command still reports success. Those tests are left failing on purpose: weakening them to get a green run would remove the only check that a task is achievable at all.
