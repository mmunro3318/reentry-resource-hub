---
name: spec-kit
description: Generate atomic Spec Kit prompts for a feature, broken into small sequential specs with clear scope and acceptance criteria. Use this skill when the user mentions spec kit for a new feature or phase.
disable-model-invocation: true
argument-hint: <feature-name-or-description>
---

# Spec Kit Prompt Generator

Generate a set of atomic, sequential Spec Kit prompts for the given feature or phase. Each spec produces two prompts aligned with the Spec Kit workflow: a **Specify** prompt (high-level WHAT) and a **Plan** prompt (technical HOW).

## Input

`$ARGUMENTS` — a feature name, phase name, or brief description of what to build. If no argument is given, ask the user what feature they want to spec out.

## Process

1. **Read project context.** Before generating any specs, read _feature-relevant_ docs:
   - `CLAUDE.md` (tech stack, code style, project structure, API design, gotchas)
   - `docs/pdd.md` (features, phases, acceptance criteria)
   - `docs/schema-design-doc.md` (database tables, relationships, query patterns)
   - `docs/n8n-design-doc.md` (if the feature involves automation)
   - Any existing code relevant to the feature (use Glob/Grep to find it)

2. **Identify scope.** Determine exactly which PDD feature(s) and phase tasks the argument maps to. If ambiguous, ask the user to clarify.

3. **Break into atomic specs.** Decompose the feature into the smallest meaningful units. Each spec should:
   - Touch no more than 3-5 files
   - Be completable in a single Spec Kit session
   - Have a clear, testable outcome
   - Build on the previous spec (sequential dependency)

4. **Write each spec** with both a Specify prompt and a Plan prompt using the templates below.

5. **Output to file.** Write the complete set of specs to `prep-prompts.md` (overwrite if it exists, or append a new section if the user requests).

## Spec Template

Every spec MUST produce two prompts — one for each Spec Kit phase:

````
## Spec N: <Short Title>

### Specify Prompt (WHAT to build)

Feed this to `/speckit.specify`:

```
## Feature: <Title>

### User Story
As a <role>, I want to <action> so that <outcome>.

### Description
<2-4 sentences describing what this delivers from the user/system perspective. No implementation details — focus on behavior and outcomes.>

### Acceptance Criteria
- [ ] <Testable assertion in plain language — what a user or developer can verify>
- [ ] <Another testable assertion>
- [ ] <...>

### Out of Scope
<Bulleted list of things this spec explicitly does NOT cover, to prevent drift.>
```

### Plan Prompt (HOW to build it)

Feed this to `/speckit.plan`:

```
## Plan: <Title>

### Technical Context
<2-4 bullets of relevant background: existing files, patterns, dependencies, prior specs this builds on.>

### Implementation Constraints
- **Stack:** <Relevant subset of tech stack for this spec (e.g., "better-sqlite3, raw SQL, ES modules")>
- **Conventions:** <Key conventions that apply (e.g., "Zod validation co-located with route handler", "junction tables for multi-value fields")>
- **Reference:** <Point to specific doc sections (e.g., "`docs/schema-design-doc.md` §4 for DDL")>

### Files to create or modify
<Bulleted list of exact file paths.>

### Files NOT to modify
<Bulleted list — scope guard to prevent drift.>

### Technical Requirements
<Numbered list of concrete, implementable tasks. Be specific about function names, file paths, data shapes, and behavior.>

### Verification
<Bulleted list of concrete checks: "X table has Y rows", "endpoint returns Z shape", "npm run dev starts without errors".>
```
````

## Rules

- **Specify = WHAT, Plan = HOW.** The Specify prompt describes behavior, outcomes, and user-facing value. The Plan prompt describes files, functions, constraints, and implementation steps. Never mix them.
- **One concern per spec.** Database work, API work, and UI work should be separate specs unless they are trivially small.
- **Explicit file scope.** Every Plan prompt lists files to touch AND files to leave alone.
- **No vague criteria.** "Works correctly" is not an acceptance criterion. "GET /api/resources returns a JSON array with pagination metadata" is.
- **Match existing conventions.** Use the tech stack from CLAUDE.md — pure JS, ES modules, Tailwind v4, shadcn/ui, better-sqlite3, Zod, SWR. Never introduce TypeScript, ORMs, or unlisted dependencies.
- **Reference the schema doc.** When a spec involves database tables, reference `docs/schema-design-doc.md` as the source of truth for DDL and query patterns.
- **Keep specs small.** If a Plan prompt has more than 8 technical requirements, split the spec. If it touches more than 5 files, split it.
- **Include feeding order.** End with a summary table and notes on sequence, verification steps between specs, and what comes after.

## Output Format

The final output should be a markdown document with:

1. A header section (feature name, why it's being built, strategy)
2. All specs in order, each containing both a Specify and Plan prompt
3. A "Feeding Order & Notes" section with:
   - Sequence table
   - Workflow reminder: for each spec, run `specify` → review → `plan` → review → `tasks` → `implement`
   - Tips (verify between specs, commit after each, use `/speckit.clarify` if agent drifts)
   - What comes next after this feature
