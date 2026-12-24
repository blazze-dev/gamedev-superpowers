# Writing lessons

How lesson text is written. `CONTRIBUTING.md` covers the workflow; this file covers the words.

## Two readers, two sets of fields

Every lesson serves a person learning on the website and a coding agent working in someone's project. They need different things, so they live in different fields. Never mix them.

| Reader | Fields | Voice |
| --- | --- | --- |
| Person on the website | `tagline`, `text`, the sections `Implementation example`, `Why it matters today`, `Timeline`, `Common myths`, `Practice` and `With an artist’s eye`, `data/lessons/<slug>.md`, `data/questions.json` | A teacher next to you: show the problem, then the idea, then the cost. Second person, concrete, short sentences. |
| Both | the sections `When to use it` and `Common mistakes`, `data/cases.json` | Plain and concrete; the agent skills show these too. |
| Coding agent | `prompt` (implementation spec), refs `avoid`, `verify`, `engines`, `symptoms`, `levers`, `bar`, any other section, `data/gamedev/*.md`, `data/translator.json`, `data/symptoms.json`, `data/verify/*.md` | Imperative and checkable: what to build, what to measure, when not to. No storytelling. |

`text` must not read like a spec ("Integrate the ball every step…"), and `prompt` must not read like a lesson ("Imagine you are…").

## Highlight key terms

Wrap the one to three terms a reader must leave the paragraph knowing in `==double equals==`. The website shows them with a color cue; the agent outputs strip the marks.

- Mark a term at its first real use in a lesson, not every time.
- Mark terms, not sentences: `==coyote time==`, `==fixed timestep==`, `==16.6 ms==`.
- Do not mark inside code blocks, headings, links or agent fields.

## A chapter is a climb

Each lesson has a `level`:

| `level` | Reader | Lesson shape |
| --- | --- | --- |
| `intro` | Has played games, may not have shipped code | What you see and feel, one idea, one demo you can touch. No math beyond arithmetic. |
| `core` | Can write a game loop | The standard technique, its cost, the common mistakes, engine notes. |
| `deep` | Wants the internals | Hardware numbers, papers, full code, failure modes. Usually has `data/lessons/<slug>.md`. |

Order lessons in `data/chapters.json` so every chapter starts with `intro` lessons and climbs. A chapter should never open on a `deep` lesson.

## Sources

Every claim needs a source a reader can open. Prefer the original over a summary, in this order:

1. The paper or talk itself: SIGGRAPH and its *Advances in Real-Time Rendering* course, I3D, HPG, EGSR, JCGT, GDC Vault, Digital Dragons, Eurographics.
2. Vendor research and developer docs: NVIDIA (research papers, *GPU Gems 1–3*, developer blog), AMD GPUOpen, Intel, Apple, Khronos and W3C specs.
3. Shipped source code: id Software's GPL releases, engine source on GitHub, Godot docs.
4. Postmortems and interviews with the people who built it.
5. Books, by chapter (`data/library.json`).

A source that another lesson already cites goes in `data/sources.json` once and is cited by id ([`AGENTS.md`](../AGENTS.md)).

Run `python tools/check_refs.py --new` after adding a source. Never invent a URL, a page number or a quote.

## Voice

- Idea first, jargon second. Name the thing after the reader has seen it.
- Real numbers: frames, milliseconds, bytes, cycles. "Fast" means nothing; "0.3 ms on a Steam Deck" means something.
- Your own words. A short quoted line with attribution is the limit.
- No filler ("In this lesson we will…", "It is important to note…").
