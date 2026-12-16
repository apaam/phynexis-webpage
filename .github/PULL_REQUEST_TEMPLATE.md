## What changed

<!-- One short paragraph. Link the product or page this touches. -->

## Checklist

- [ ] `npm run build` passes locally (run `make check` for the full gate).
- [ ] The change is in the right repository: narrative docs stay in `phynexis-webpage`; product status lives in `<product>/docs/status.yaml`.
- [ ] No internal information: no hostnames, IPs, absolute paths, tokens, license internals, or private CI details.
- [ ] Generated files under `src/data/generated/` were produced by `make sync-products`, not edited by hand.
- [ ] New UI strings have a Chinese entry in `i18n/zh/code.json` (or the page is intentionally English-only).
- [ ] Links resolve; images live under `static/` and use `useBaseUrl`.
