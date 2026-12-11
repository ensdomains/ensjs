---
"@ensdomains/ensjs": patch
---

Point mainnet `ensLegacyDnsRegistrar` and `ensLegacyDnssecImpl` at the DNSRegistrar and DNSSECImpl the DAO switched to for the 2026 root KSK rollover. The previous oracle can no longer verify proofs, so DNS imports through ensjs failed on mainnet.
