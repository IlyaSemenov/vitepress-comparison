# vitepress-comparison Agent Guide

## Overview

Feature comparison matrix component for VitePress sites.

Before changing the public API, package behavior, supported runtimes, or user documentation, read the pages of the user documentation in [docs/](docs/) that the change affects.

Read the relevant guide in [development/](development/README.md) before starting:

- [user-documentation.md](development/user-documentation.md) before changing user documentation.
- [publishing-docs.md](development/publishing-docs.md) before publishing the documentation site or changing its workflow.

Extend this guide only with stable, non-obvious conventions, architecture, contracts, workflows, and gotchas that most changes need; put those of one topic in a guide in development/, and list the guide in its index and above with the task that needs it.
Do not catalog files or restate information evident from their names and locations.

## Scope

- Keep production code in `src/`.
- Ship the sources: the package exports `src/index.ts`, which the Vite of the consuming VitePress site compiles with its components, styles, and `?raw` SVG imports, and the build only emits declarations.
  A compiled entry would break the site build: Vite externalizes it in server-side rendering, where `vitepress` does not export the client API that the components import.
- Use only what a VitePress site resolves without configuration: Vue components, CSS, Vite query imports such as `?raw`, and the VitePress client API.
- Emit declarations with Vize and bundle them with tsdown.
  The TypeScript content mapper supports type checking, but its declaration output can reference Vize helpers without importing them.
- Name a directory of one concept in the singular, such as `parser/`, and a directory of like items in the plural, such as `rules/`.
- Keep focused module tests beside their source: `foo.test.ts` and `foo.type-test.ts` test `foo.ts`.
- Test each behavior at the lowest level that can check it: a helper directly, a module that combines helpers by its own unit tests.
- Keep a test of how several modules work together beside the module that combines them, or beside the modules it covers until such a module exists.
- Keep a test helper that builds or reads internals beside them in `src/<module>/testing.ts`, so that nothing outside `src/` imports from `src/`.
- Keep integration and package-boundary tests in `tests/`, importing the package by name: they see only the public API.
- Render a new feature of the matrix in the demo of `docs/demo-matrix.ts`, and a way to extend the matrix, such as custom statuses, in a matrix of its own on its documentation page: their build in CI renders the package by its name.
- Name runtime tests `*.test.ts` and compile-only type tests `*.type-test.ts`.
- Name an event handler of a component `handle<Event>`, such as `handleClick`: the `on` prefix names a listener, such as the `onClick` prop.
- Keep `src/index.ts` limited to explicit public exports.
- Export from `src/index.ts` every type that the inferred types of public values reference, so that the declarations of a consumer module can name them.
- Treat `package.json` exports and supported runtimes as public contracts.

## Design

- With every change, look for refactorings that reduce the complexity of the code it touches, such as duplicated logic or a concept spread over several modules.
  Make those that ease the change, and propose the others in the final report, listed apart from its fixes.
- Give a domain rule or contract a function of its own at its first use, such as how a cache key is built or which values an option accepts, so that the next use finds it; move such a function to a module of its own when several modules use it.
  Do not extract code that only looks alike.
- Split a module when it holds several distinct concepts that read better apart.
- Before adding a helper, search for an existing one that does the same.
- Do not guard lookups by the ids of projects, features, and statuses against inherited object keys, such as `toString` or `constructor`.

## Refactoring

- When moving or splitting code, move its tests to follow it.

## Documentation

- Update the affected site pages together with a change to the public API or behavior.
- Write public documentation and JSDoc text for package users who do not know the implementation.
- When a change makes an existing statement false, fix that statement rather than add an explanation next to it.
- Add JSDoc to every exported declaration and to internal helpers whose contract, inputs, output, or failure behavior is not obvious.
- Add inline comments beside every non-obvious invariant, algorithmic choice, safety constraint, and intentionally limited behavior.
- Update nearby JSDoc and inline comments whenever the documented code changes, and remove comments that no longer apply.
- Do not narrate self-evident syntax or restate what a name already communicates.
- Describe a default only when readers need it to make a decision or avoid surprising behavior.
- Use One Sentence Per Line for connected prose, including JSDoc and code comments: do not wrap a sentence across lines.
- Keep semantically connected explanations as prose paragraphs, and use lists for separate assertions.
- Link a file of another repository by a tag or a commit, such as of the version you checked, never by a branch such as `main`, whose file changes.

## Changesets

- Add changesets as [.changeset/README.md](.changeset/README.md) describes.

## Tests

- Add a `describe` block where the file gives a reason for it: several APIs or behaviors in one file, or a fixture that belongs to some cases but not all.
  Name such a block after what it covers and keep its fixtures inside it.
- Distinguish several same-kind values by role rather than by order.
  When values differ only by order, number them with digits instead of ordinal words.
- Keep tests deterministic so a failure repeats on every run.
  Generate random inputs from an explicit seed and print the seed in failure messages so the failing input can be replayed.

## Checks

- Run the `types` script when types, components, or TypeScript configuration change.
- Run the `build` script when package exports, declarations, or supported runtimes change.
- Run the `docs:build` script when components, site pages, or the VitePress configuration change.
