---
name: Loom
title: Coding agents I can manage from anywhere
summary: I use Electron, React and React Native to start coding tasks on my Mac, switch between AI providers and review changes from my phone or browser.
overview: Loom lets me start a coding task at my desk, answer the agent’s questions from my phone and review the changes in a browser. The agent keeps working on my Mac, where my repositories and provider logins already live.
tech: I built Loom in TypeScript. The TanStack Start web app and Electron desktop app share React components, while the mobile app uses Expo and React Native. A NestJS API uses Prisma and PostgreSQL to keep chats and jobs in sync. An Electron worker on my Mac picks up jobs and sends progress back.
diagram:
  groups:
    - title: From chat to worktree
      description: Cloudflare serves the web client. Clerk authenticates users. Webhooks and device requests reach NestJS, which stores jobs in PostgreSQL. Electron claims work and reports progress.
      rows:
        - nodes:
            - ["cloud", "Cloudflare Workers", "Static web assets"]
            - ["cloud", "Clerk", "Identity provider"]
        - nodes:
            - ["app", "Loom clients", "React web app · Expo mobile app · Electron"]
          links: [["TanStack Start"], ["Sign-in and tokens", "both"]]
        - nodes:
            - ["cloud", "NestJS on Cloud Run", "Job queue · GitHub and Linear webhook triggers"]
          links: [["HTTPS · device JWT, chats and diffs", "both"]]
        - nodes:
            - ["data", "Cloud SQL", "PostgreSQL 16"]
            - ["terminal", "Mac worker", "Electron · worktrees"]
          links: [["Prisma · SQL", "both"], ["Claim jobs · report", "both"]]
    - title: Local agent processes
      description: The Electron worker uses the Codex app-server protocol, ACP for Claude Code and Google agents, and the embedded Pi SDK for other model providers.
      rows:
        - nodes:
            - ["chip", "OpenAI", "Codex"]
            - ["chip", "Anthropic", "Claude Code"]
        - nodes:
            - ["terminal", "Electron worker on macOS", "Local Git worktrees · Agent Client Protocol (ACP)"]
          links: [["App-server", "both"], ["ACP", "both"]]
        - nodes:
            - ["chip", "Google", "Gemini CLI · Antigravity"]
            - ["chip", "Model APIs", "API key or OAuth"]
          links: [["ACP", "both"], ["Pi SDK", "both"]]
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
