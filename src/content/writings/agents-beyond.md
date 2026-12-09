---
title: 'Agents for teams: beyond the harness, model & connectors'
description: Connectors, memory and permissions are what make an agent useful to a team
publishedAt: 2026-12-09
draft: false
type: 'blog'
---

Couple of months back if you'd ask me what it takes to build a scalable agent that works for teams, I'd say:

1. Connectors
2. Some form of memory
3. A harness with a decent model

This is the exact hypothesis we started with while building Morphic. We forked hermes, built a web chat relay around it and kept on patching this as per our needs. We had a solid foundation with our connectors & ingestion pipeline. With the right model, demos looked flawless. As I went deeper into testing & user feedbacks, we found that lot of our clients prefer using Morphic MCP with claude for better results. That's when I realised that hermes might not be the best choice for us given the amount of time we need to spend maintaining the reliability of standalone hermes processes for each onboarded workspace. Still a complete migration wasn't making sense yet. However, when we ended up writing 7.8k lines of code aiding the hermes setup we thought it was time to reconsider.

## The Missing Pieces

The decision to ditch hermes got us statelessness, reliability, lower infra cost and more control. But most importantly it cut out the noise I helped me notice some crucial parts of the system that were going unnamed so far.

1. **Turns**: I was able to force my team to think of & design around the smallest unit of work for an agent.
2. **Identity and permissions**: Whose authority does it use & what all can it access?
3. **Routines**: Autonomous actions & their triggers.
4. **Channels**: Where the output lands

We had Routines & Channels with hermes as well but we never got a chance to consider canonical architectures for these as we were too busy navigating hermes' architecture.

> "Don't reinvent the wheel...but know how to build one"

## The Architecture

![architecture diagram](/assets/agent-architecture.webp)

Context comes in at the top, a turn goes through the agent in the middle, and identity applies underneath all of it.

### Connectors and ingestion

You can reach an external system in 2 ways:

1. Live calls through tools: Prone to rate-limits or failures, also costs extra round-trip
2. API or Webhook integrations: Background ingestion runs pull or receive changes. The new data gets resolved, filtered & organised into DB while extracting crucial facts into the working memory document for instant retrieval.

### Memory

1. Working memory: distilled facts, kept as markdown (or a graph, as scale demands) and read straight into context for fast recall. Written at ingestion and by the agent during a turn.
2. Long-term memory: the database and filesystem. Full records, app data, profiles, skills and routine definitions.

Every item carries who may read it, inherited from its source, so recall can be filtered by the same permission check as everything else. Start with markdown files. Add a vector index or a graph only after you've measured retrieval misses [source].

### The turn

A turn is a record: actor, scope, input, history, destination.

1. Stateless workers claim turns from a shared queue with a lease. If a worker dies, the lease expires and another one takes the turn.
2. Every model and tool call carries a short-lived signed assertion naming the actor and the turn, so metering and authorisation happen outside the worker.
3. Retries can run a turn twice, so tools with side effects need idempotency keys or an approval step.

The loop is a model client, MCP tools and event streaming. I picked Pydantic AI for it.

### Identity and permissions

1. Effective access is the overlap of what the agent may reach and what the asker may see.
2. Unattended runs use the agent's identity. Output goes only to destinations whose readers may all read every source the run used.
3. Checks live in the tool and retrieval layers, not the prompt.
4. Anything that changes external state goes through one approval path.

### Routines

1. A routine is a stored turn: trigger, instruction, identity, destination.
2. Triggers are a schedule, an event or a manual run. A firing routine creates an ordinary turn.
3. Events arrive at least once, so dedupe on event id.
4. A routine the agent creates can't exceed its requester's effective access.
5. Each run gets a run id for tracing.

### Channels

A channel is a destination plus an adapter that does three things: maps the external user to an actor, converts messages into turns, and renders replies. Unmapped users get no access. Adapters hold no agent logic or session state.

### Observability

One trace per turn or run: actor, model and tool calls, output, cost.

We are releasing the new version of Morphic Agent this week, hoping for more learning with this one too :)
