# JM Locale Sync

A small MIT-licensed workbench for comparing translation catalogs before release. Designed for multilingual web apps, including Arabic and English. No dependencies, account, file upload server, or automatic translation.

[Try the public browser edition](https://jm-locale-sync.sassyjellyfish32.chatgpt.site)

## Quick start

Node.js 20+:

```sh
node cli.mjs examples/en.json examples/ar.json
node cli.mjs examples/en.json examples/ar.json --json
node cli.mjs examples/en.json examples/ar.json --fail-on-findings
node --test tests/*.test.mjs
```

The synthetic example has six reference keys, three matched keys, four findings, and 50% coverage. Exit code 0 is a completed comparison, 1 means findings when the CI flag is enabled, and 2 means input or argument error.

Run the browser edition locally with any static HTTP server, e.g. `python3 -m http.server 8000 --directory dist`, then open http://localhost:8000/. The UI supports Arabic and English, local file input, sample data, filters and JSON export. The browser and CLI share the same comparison engine.

## What it checks

- Missing and extra leaf keys between reference and translation.
- Blank translation when the corresponding source value is nonblank.
- Mismatched sets of simple named placeholders: `{name}` and `{{name}}`. Delimiter convention is preserved; repetition and order are intentionally ignored.
- Strict JSON object syntax, duplicate keys including escaped spellings, and nested path handling via JSON Pointer escaping.

Coverage is the fraction of reference leaf keys present with no blank or placeholder findings; extra keys do not lower it. Empty catalogs have null coverage. Reports contain key names and placeholder tokens, not full translation strings. The UI displays at most 500 findings and exports all.

## Scope and limitations

Experimental v0.1.0. Supports string-valued leaf objects only; arrays, numbers, booleans and null are rejected. Empty objects are ignored. No full ICU MessageFormat, printf formatting, language identification, semantic translation scoring or automatic fixes. Placeholder matching is heuristic and deliberately narrow. Up to 1 MiB per UTF-8 file, 1,048,576 source characters, 48 levels of nesting, and 20,000 key entries per catalog. Inputs stay local, but keys and placeholder names in exported reports might contain sensitive information. Do not share private reports.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [open issues](https://github.com/jafarweb/jm-locale-sync/issues). Reproducible bugs, real localization fixtures based on fabricated data, accessibility feedback and additional format support are welcome. Please coordinate before larger changes.

[الدليل العربي](README.ar.md) · [MIT license](LICENSE)
