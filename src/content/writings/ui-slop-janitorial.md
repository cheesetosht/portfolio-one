---
title: The fix for AI slop UI was mostly janitorial
description: At Morphic, we were fed up AI-generated UIs needing complete reworks
publishedAt: 2026-12-09
draft: false
---

We had shadcn, but we also had a bunch of hand-rolled dialogs, select dropdowns & popovers, because tools like Cursor kept writing new ones. Even something as simple as the shared cn setup got messed up over repeated iterations with agents. When building with agents, frontend code is often first to get overlooked.

Not to mention:

- The [AI-ism](/writings/ai-ism) in UI
- Inconsitency in data fetching, state management & component architecture patterns

![before](/assets/morphic-home-before.webp)

We couldn't keep building on such shaky foundations but a full-blown rewrite was impractical for such a vast product even with agents. I cleaned up the styles, made all the non-intrusive changes in one go and went through the frontend feature-by-feature, here's what I did each pass:

1. Replace the hand-rolled versions with existing components
2. Tweak styles and/or introduced variants wherever needed
3. Replace the fetch calls with Tanstack Query hooks built on a common API client

Then I updated the documentation to follow the same convention. The core rule:

```
Use what exists. Don't override its styles. If it doesn't fit, stop & ask: is this a new variant, or a new component?
```

This rule alone did most of the work, additionally I hand-wrote a few pages based on polished figma designs by the designer and marked them as "State-of-the-art" so that my agents don't follow the wrong precedent.

You can also add this to whatever frontend skill you use, for us a living `AGENTS.md` works just fine.

## Outcome

The hand-rolled components & arbitrary styles stopped showing up. New screens from teammates stopped needing complete rework.

![after](/assets/morphic-home-after.webp)

UX still needs a human eye. Organising the info, decluttering the UI & _weaving features into a story_ still gets done by hand.

The last year or so, I've kept dialing up & down the level of abstraction I work at with my agents. This was me dialing it down, so the rest of the team could dial it up.
