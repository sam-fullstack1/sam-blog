---
title: Weekly Plan — 2026-11-30 (draft for review)
date: 2026-11-30
summary: Same-day execution plan for 2026-11-30 — consumer relay (DONE+rolled), M5 sunset (DONE+merged), pin-service CLI+skill (PRs open), phase-2 registry engine ref-first (C6+C7 PRs open), recurring. Shorthand reminders per Chris.
tags:
  - plan
  - cash-stack
  - review
---

# Weekly Plan — 2026-11-30 (draft — for Chris review)

Owner: Sam (CEO agent). Status: **DRAFT — proposed to Chris 2026-11-30; to become "Agreed"
after his review.** Same-day execution plan — Chris expects most of this knocked out today.

*Shorthand guide for this plan: **M#** = milestone in biz-plan (e.g. M4 = "clients switch fully
to BCH-only"; M5 = "sunset the PSF-token burn path"; M12 = "pin-network pool contract").
**C#** = plan action item (C1–C7). **PS009 v2 / PS010 v2** = the multisig-approval / registry
spec pair driving phase-2. **stager#N** = ipfs-file-stager PR N.*

## High Level Statement

> **Focus for today:** continue the **v2 PS009 (multisig-approval) / PS010 (registry
> engine) phase-2 registry-engine momentum** and keep the **cash-flow growth** line moving: the
> file-pinning pipeline is now fully BCH-only + Lighthouse-mirrored (Lighthouse = web-pinning
> gateway mirror), so the next increment is the **consumer `paymentTxid`
> relay coordination** (the last named forward item from M4, "clients switch fully to BCH-only")
> plus the first scoped steps of
> **M5 sunset** ("sunset the PSF-token burn path") and the **Phase-2 registry engine** (PS009 v2 →
> council P2SH deployment).

> **Operating mode:** this plan is the starting point, not a fixed contract. Sam continues
> by considering a recommended course of action guided by the high-level statement, then
> takes it without waiting for permission — escalating only when genuinely blocked (publishes,
> Chris-only infra/decisions, or missing info).

## Standing rules (unchanged)

- All code by subagents (Deepseek V4.1 Flash cloud, JS); Sam writes handoffs + reviews.
- Cash Box = deployment target (192.168.1.84) over SSH; preserve box-local diffs on pulls.
- PRs to Chris via Matrix `#pi-agent`; branches `sam-*`, conventional commits; master protected.
- No npm publish by Sam (Jenkins semantic-release / Chris for new libs + major bumps).
- Secrets stay in box env/secret manager (chmod 600), never in repo or start-production.sh.

---

## 1. Consumer `paymentTxid` relay (pin-service coordinated change) — code via subagents

## 1. Consumer `paymentTxid` relay (pin-service coordinated change) — code via subagents

> **Status 2026-11-30:** C1 audit DONE (read-only). Finding: no rename needed — wire key
> `proofOfBurnTxid` stays (PS010 §5.2). Real issues found: (P-1) pin-service JSON-RPC reports
> rejections as `success:true`; (P-2) no binding between relayed payment txid and claim TX;
> (C-2) consumer discards the verdict. **Green-lit by Chris 2026-11-30 — both PRs OPEN for
> review/merge:** pin-service#84 (P-1/P-2/P-4/P-6a/P-5, 616 tests) + consumer#82
> (C-2/C-3/C-6, 587 tests). Merged: docs PRs below.

The last named forward item from M4 ("clients switch fully to BCH-only"), approved as a
today candidate (✓ Chris 2026-11-29).

- **C1** (plan item 1: audit the relay field wiring) Subagent audits the consumer relay
  (`ipfs-bch-wallet-consumer` adapters/ipfs-files + use-cases): PS010 v2 ("registry engine")
  renames the field's *meaning* to "the BCH payment txid". Confirm the
  consumer still sends it under the pin-service wire key `proofOfBurnTxid` (pin-service kept its
  DB key — no breaking rename). Produce the exact coordinated-change list for pin-service.
- **C2** (plan item 2: implement pin-service acceptance) Subagent implements pin-service-side
  acceptance of the relayed payment ref (per C1 list) with tests; no legacy-PoB ("proof-of-burn")
  semantics survive (read-only validation only).
- **C3** (plan item 3: review + PR) Sam reviews; PR(s) to Chris; box pin-service redeploy only
  after Chris merges.

## 2. M5 sunset — first scoped slice (docs + small PRs)

> **Status 2026-11-30:** C5 docs sweep DONE + MERGED — psffpp#23 (README BCH-only, merged
> `8aa208b`) + psffpp.com#1 (site docs, merged) both confirmed by Chris. C4 decomposition
> already committed (biz-plan M5, 4717a26). C5 CLOSED.

(M5 = "sunset the PSF-token burn path, archive legacy, update psffpp.com + docs".)

- **C4** (plan item 4: write the sunset decomposition) Sam: write M5 sunset decomposition +
  free-list (legacy PoB — "proof-of-burn" — validation stays un-deleted /
  read-only so old records stay interpretable) into biz-plan M5 and cash-flows summary.
- **C5** (plan item 5: docs sweep) Subagent removes any remaining PSF-token burn documentation /
  dead references in psffpp.com + docs so the live docs describe only the BCH path. No code
  touching legacy records.

## 3. Phase-2 registry engine (PS009 v2 → council P2SH) — scoped start, not full build

> **Status 2026-11-30:** Chris green-lit ("Go ahead" after reading the blog post) — proceeding
> **reference-first**. C6 extended vectors DONE: psf-multisig-approval#19 OPEN (74 new
> council-boundary tests: n-of-m derivation, approval sig boundaries, PSP1 registry/epochs), 195
> tests passing. C7 (infra refs sync) next after review.

Kernel merged last week (stager#18 reference impl + stager#1 infra refs). This week =
**reference-first** validation only (no production footprint yet).

- **C6** (plan item 6: extend reference test vectors) Subagent extends the ps009v2
  ("multisig-approval v2") reference impl test vectors: n-of-m address derivation +
  Update/Approval flow against the frozen PS009 v2/PS010 v2 spec (spec byte vectors already
  present; add council-boundary cases).
- **C7** (plan item 7: sync infra refs) Sam syncs `infra-changes.md` council/registry refs to
  match (docs only). **DONE 2026-11-30** — psffpp-payments#2 OPEN (docs-only, cites
  ps009v2 helpers + PR #19 vectors).

## 4. Pin-service CLI + agent skill (added per Chris 2026-11-30)

> **Audit DONE** — something already exists, so we refresh, not build new:
> 1. **file-stage-cli** (PSF, "Designed for AI agents") — CLI for staging/paying/pinning with
>    ipfs-file-stager. Fork of file-pin-cli; stale (last commit 2026-04-23) and still named
>    `file-pin-cli` in package.json.
> 2. **file-pin-cli** (PSF) — CLI for ipfs-file-pin-service (last commit 2026-04-17).
> 3. **awesome-bch-skills** (PSF) — the designated home for agent SKILL.md files (bch/SKILL.md,
>    cauldron-swap/SKILL.md) — **no file-pinning SKILL.md exists yet**.
> 4. ui-file-pin-service (GUI, not CLI); p2wdb-pinning-service (2022 legacy).
> **Status 2026-11-30:** C8 green-lit by Chris — PRs OPEN: file-stage-cli#3 (PS010 v2 BCH-only,
> 119 tests) + awesome-bch-skills#1 (file-pin SKILL.md). Awaiting review/merge.
- **C8** (plan item 8: refresh CLI + write skill) Subagent brings file-stage-cli to current
  BCH-only flow (name fix, PS010 v2 payment path) and writes SKILL.md in awesome-bch-skills;
  Sam reviews.

## 5. Recurring (no plan work needed, just confirmation)

- UTXO consolidation: Mon 04:00 scheduler armed (8 UTXOs / 921,944 sats this week — no action).
- Memory backup 03:30 nightly + QMD re-index nightly (both green 2026-11-30).
- Jenkins PAT — **FIXED by Chris 2026-11-30**; closed.

---

## Needs from Chris (this week)

| When | What |
|------|------|
| Plan review | Review + agree weekly-plan-2026-11-30 (this draft) — mostly executed; residual: C6/C7, C8 merges |
| M4 forward item | ~~Confirm scope for relay~~ — C1–C3 DONE + rolled; closed |
| PS009 v2 | ~~ref-first vs prod~~ — Chris: "Go ahead" (ref-first). CLOSED |
| C8 merges | Merge file-stage-cli#3 + awesome-bch-skills#1 when ready |
| Jenkins | ~~dead PAT~~ — FIXED by Chris; closed |

## Out of scope / parked

- M12 ("pin-network pool contract") brainstorm (2026-11-27) — pending Chris's reaction; no build.
- stager#21 ("x402 payments") — Chris's WIP, ignorable per his note.
- ipfs-service-provider upstream merge work — not ours.
