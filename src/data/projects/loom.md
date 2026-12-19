---
name: Loom
title: Coding agents I can manage from anywhere
summary: I use Electron, React and React Native to start coding tasks on my Mac, switch between AI providers and review changes from my phone or browser.
overview: Loom lets me start a coding task at my desk, answer the agent’s questions from my phone and review the changes in a browser. The agent keeps working on my Mac, where my repositories and provider logins already live.
tech: I built Loom in TypeScript. The TanStack Start web app and Electron desktop app share React components, while the mobile app uses Expo and React Native. A NestJS API uses Prisma and PostgreSQL to keep chats and jobs in sync. An Electron worker on my Mac picks up jobs and sends progress back.
diagram:
  twoWay: true
  description: Web and mobile clients exchange messages with the NestJS API. The Mac worker claims jobs through the API and reports results back to the clients.
  nodes:
    - { icon: devices, title: Web & mobile, detail: React · Expo }
    - { icon: database, title: Chats & jobs, detail: NestJS · PostgreSQL }
    - { icon: terminal, title: Mac worker, detail: Electron · Git }
---

### Run tasks in parallel

Each project chat gets its own Git branch and worktree. I can leave one agent implementing a feature while another investigates a bug in the same repository. For a quick question that needs no code, a general chat runs in a temporary folder.

### Choose an agent

I can run Codex, Claude Code, Gemini CLI, Antigravity or the Pi SDK. Loom translates their different streams of events into one transcript, so I can compare tool calls and usage across providers. If I’m waiting for a quota to reset, I can queue a prompt and choose the model when I’m ready to start.

### Start work from an issue

I can set a trigger for an event such as a Linear issue being assigned to me or a comment on a GitHub issue. The trigger can queue a chat for review or start an agent straight away.

### Delegate part of a task

An agent can open child chats for independent pieces of work. I can see each child’s progress, answer its questions and resume an interrupted run. The parent collects the results in the original conversation.

### Review changes away from my desk

I can reply to several questions together, inspect screenshots and GIFs, and leave comments on specific lines of a diff. If my Mac loses its connection, it saves progress to disk and sends the updates in order when it reconnects.
