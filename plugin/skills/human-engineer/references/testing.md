# Testing (when the user asks for tests)

Contents: Default policy | When asked | What to test | Writing a good test | Regression test | Flaky tests | Reporting

## Default policy
Tests run only when the user asks. Static checks (syntax, typecheck, lint on touched files) are always fine. When a test would clearly help, suggest it in one line and wait. Never run the full suite unprompted.

## When asked: choose the cheapest test that proves the change
1. **Targeted:** the test file for the code you changed, or one test by name (`-k name`, `-t "name"`, `path/to/file.test.ts`).
2. **Related:** tests of direct callers, only if the change touched a shared function.
3. **Full suite:** only on explicit request ("run all tests"). Say how long it may take.
Find the real commands in `.claude/checks.json`, `package.json`, `Makefile` or `pyproject.toml` (or run `/he-verify`).

## What to test (risk first)
Behavior users and callers rely on; edge cases (empty, one, many, boundary, invalid, large, unicode, time zones); failure paths (what happens when the network, disk or input is bad); security-relevant branches (auth, validation). Skip trivial getters and framework behavior.

## Writing a good test
- One behavior per test, named as a sentence: `rejects an expired token`.
- Arrange, act, assert. Few assertions, each meaningful.
- Test through the public interface, not private details, so refactors do not break it.
- Deterministic: fix clocks, seeds, ordering; no real network; no shared state between tests.
- Small, realistic fixtures. No secrets or real personal data.
- Use the project's existing test style, helpers and folder layout.

## Regression test for a bug
Write the test first, watch it fail for the right reason, fix the code, watch it pass. Report the failing and the passing output. If the user did not want tests, describe the exact reproduction instead.

## Flaky tests
Do not retry until green. Find the cause (time, order, shared state, network, concurrency). If you cannot fix it now, report it as flaky with evidence. Never weaken or skip a test to make a run pass.

## Reporting
`CHECKED: jest src/auth.test.ts -> 12 passed, 0 failed (2.1s)`; list what was not run. A single pass of a flaky test is "passed once", not proven.
