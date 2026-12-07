# pharo-agent-study

Berger-Levrault's study of how agents use the Pharo agent tools, run by
[pharo-agent-telemetry](https://github.com/Evref-BL/pharo-agent-telemetry),
whose README says how a study works and how its collector is deployed.

Participants read [docs/participants.md](docs/participants.md), then:

```sh
npx @evref-bl/pharo-agent-study preview
npx @evref-bl/pharo-agent-study join
npx @evref-bl/pharo-agent-study status
npx @evref-bl/pharo-agent-study leave
```

This repository is the study's data, and what pharo-agent-telemetry makes of
it:

- [study.json](study.json): who runs it, its collector, and what the page
  says of its purpose, retention and authority;
- [allowlist.json](allowlist.json) and [catalog.json](catalog.json): what is
  kept;
- [rules/](rules): a fixture per rule;
- generated, never edited: `telemetry-transform.mjs`, `collector/` and
  `docs/participants.md`.

## Working on it

```sh
npm install
npm run generate   # after changing study.json, the allowlist or the catalog
npm test           # generated files current, rule fixtures through both filters
```

For each release of PLexus, the catalog is read again from the releases
themselves: PLexus, and the MCP it pins in an image of each Pharo version.
The Read the catalog workflow does it, generates the study's files, and
merges them; run it from the Actions tab for a given PLexus version. Once
the study is released with it, sign the catalog and deploy it with the
collector's configuration:

```sh
npx @evref-bl/pharo-agent-telemetry sign-catalog --key <the study's key, outside this repository>
```

To read it locally instead, as the workflow does:

```sh
npx @evref-bl/pharo-agent-telemetry catalog   # --plexus <version> reads another release
npm run generate
```

`npm publish` refuses while `study.json` lacks any collector fact the page
owes participants. The import job keeps the spans as long as its
`RETENTION_DAYS` says, which must be what `study.json`'s retention text
states.
