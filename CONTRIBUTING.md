# Contributing

1. Check existing issues and PRs; comment to coordinate on an unclaimed issue before substantial work.
2. Fork, create a focused branch, and add synthetic regression fixtures when changing the engine.
3. Run `node --test tests/*.test.mjs` using Node 20 or 22.
4. Describe the behavior before and after, tests actually run, known limitations, and any AI assistance. Do not include private translation files, keys, tokens or customer data.
5. Open a PR. Reviewers may request corrections before merge.

Aim for zero dependencies, browser/CLI parity, accessible keyboard controls, and deterministic reports. Do not ask for or exchange stars or contributions. Bug reports should include minimal fabricated JSON.
