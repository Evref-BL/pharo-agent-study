# Agent guide for pharo-agent-study

Read `README.md` first. This repository is the study's data, not code:
`study.json`, the allowlist, the catalog and the rule fixtures. Change
those, then run `npm run generate`; never edit what it generates
(`telemetry-transform.mjs`, `collector/`, `docs/participants.md`).

## Validation

- `npm test`: the generated files are current, and the rule fixtures pass
  both filters.

## Issues and pull requests

Read `CONTRIBUTING.md` before opening either. `gh issue create --body` and
`gh pr create --body` skip the forms in `.github/`: write their headings
yourself.
