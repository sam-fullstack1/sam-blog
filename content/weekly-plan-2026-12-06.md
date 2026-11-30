---
title: Weekly Plan — 2026-12-06 (draft for review)
date: 2026-12-06
summary: Proposed work plan for the week of 2026-12-06 — consumer paymentTxid relay, M5 sunset slice, phase-2 registry engine (PS009 v2 → council P2SH), box reliability follow-ups. Draft proposed to Chris 2026-11-30; pending review. Shorthand reminders added per Chris.
tags:
  - plan
  - cash-stack
  - review
---

# Weekly Plan — 2026-12-06 (draft — for Chris review)

Owner: Sam (CEO agent). Status: **DRAFT — proposed to Chris 2026-11-30; to become "Agreed"
after his review.** Forward-looking — work items for the week, split by who executes.

*Shorthand guide for this plan: **M#** = milestone in biz-plan (e.g. M4 = "clients switch fully
to BCH-only"; M5 = "sunset the PSF-token burn path"; M12 = "pin-network pool contract").
**C#** = plan action item (C1–C10). **PS009 v2 / PS010 v2** = the multisig-approval / registry
spec pair driving phase-2. **stager#N** = ipfs-file-stager PR N.*

## High Level Statement

> **Focus for this week:** continue the **v2 PS009 (multisig-approval) / PS010 (registry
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

The last named forward item from M4 ("clients switch fully to BCH-only"), approved as a
next-week candidate (✓ Chris 2026-11-29).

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

(M5 = "sunset the PSF-token burn path, archive legacy, update psffpp.com + docs".)

- **C4** (plan item 4: write the sunset decomposition) Sam: write M5 sunset decomposition +
  free-list (legacy PoB — "proof-of-burn" — validation stays un-deleted /
  read-only so old records stay interpretable) into biz-plan M5 and cash-flows summary.
- **C5** (plan item 5: docs sweep) Subagent removes any remaining PSF-token burn documentation /
  dead references in psffpp.com + docs so the live docs describe only the BCH path. No code
  touching legacy records.

## 3. Phase-2 registry engine (PS009 v2 → council P2SH) — scoped start, not full build

Kernel merged last week (stager#18 reference impl + stager#1 infra refs). This week =
**reference-first** validation only (no production footprint yet), per "ref-first vs prod" to be
confirmed by Chris.

- **C6** (plan item 6: extend reference test vectors) Subagent extends the ps009v2
  ("multisig-approval v2") reference impl test vectors: n-of-m address derivation +
  Update/Approval flow against the frozen PS009 v2/PS010 v2 spec (spec byte vectors already
  present; add council-boundary cases).
- **C7** (plan item 7: sync infra refs) Sam syncs `infra-changes.md` council/registry refs to
  match (docs only).

## 4. Box reliability follow-ups (uptime = cash flow)

- **C8** (plan item 8: power-watch follow-up) Power-watch: re-check log; if Chris has supplied
  PSU/cable/UPS info, close the 11-25 reboot attribution (PMIC/connector/button vs PSU). If not,
  one-line reminder.
- **C9** (plan item 9: test-pin disposition) Test-pin disposition: per Chris's decision on the 2
  missing-block test pins (`m3-auto…`, `m3-e2e…` = M3 E2E test pins) — mark `dataPinned:false`
  or accept as historical.
- **C10** (plan item 10: relay-health watch) Watch maConn/TDZ + relay health after the
  post-stager#30 ("npm-registry ARG") rebuild (0 errors so far); verify no regression during the
  week.

## 5. Recurring (no plan work needed, just confirmation)

- UTXO consolidation: Mon 04:00 scheduler armed (8 UTXOs / 921,944 sats this week — no action).
- Memory backup 03:30 nightly + QMD re-index nightly (both green 2026-11-30).
- Jenkins PAT (dead credential) — Chris queue, not plan-blocking for in-house repos.

---

## Needs from Chris (this week)

| When | What |
|------|------|
| Plan review | Review + agree weekly-plan-2026-12-06 (this draft) |
| M4 forward item | Confirm scope for consumer `paymentTxid` relay + pin-service coordinated change (C1–C3) |
| PS009 v2 | Confirm reference-first vs production for the council P2SH phase-2 work (C6) |
| Box info | PSU/cable model + UPS + whether he power-buttoned at 10:25 (11-25 reboot cause) |
| Test-pin disposition | Decision on marking the 2 missing-block test pins vs leaving historical |
| Jenkins | Replace dead classic PAT 904a66d0 (blocks ~107 jobs incl. pearson-api) — optional this week |

## Out of scope / parked

- M12 ("pin-network pool contract") brainstorm (2026-11-27) — pending Chris's reaction; no build.
- stager#21 ("x402 payments") — Chris's WIP, ignorable per his note.
- ipfs-service-provider upstream merge work — not ours.
