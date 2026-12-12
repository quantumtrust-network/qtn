# QuantumTrust Network Client Applications (`apps/`)

This directory hosts first-party end-user and validator operator applications built on top of the QuantumTrust HTTP / CBOR / `COSE_Sign1` APIs (`docs/api-reference.md`).

## Current & Planned Layout

- [`apps/web/`](web/README.md) — Bilingual static site for [QuantumTrust Network](https://quantumtrust.network). The homepage includes an interactive 11-of-16 root signing demo, both trust tracks, a local Devnet guide and security details. The DNS CAA generator and node economics simulator have dedicated pages.
- `apps/operator/` *(planned)* — Mobile / PWA **Validator Operator App** for monitoring node & cluster health (`GET /chain/status`, `GET /pki/status`, `GET /chain/reserve-votes`) and signing on-chain `SetReserveGasRateVote` (`r_reserve`) adjustments with zero SSH or daemon restarts. Today these votes are signed with a `qtn-cli` key file (`tx set-reserve-rate`); signing with a platform Passkey (Face ID / Touch ID via WebAuthn) needs the planned WebAuthn wrapper and a chain-side `authenticatorData || SHA256(clientDataJSON)` verification path (see [`docs/user-guide.md` §6](../docs/user-guide.md#6-qtn-cli--passkey-account-reference)).
- `apps/explorer/` *(planned)* — Public PoS-BFT block, E-RoT `Gas` rate, five-pool emission, and SMT-CT / MTC transparency explorer.
- `apps/wallet/` *(planned)* — Passkey-native `QTN` & one-hop `Gas` account management app.
