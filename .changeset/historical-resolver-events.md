---
'@ensdomains/ensjs': patch
---

Switch the mainnet and Sepolia subgraphs to ZigENS. `getRecordHistory` and `getNameHistory` now include V1 records from previous resolvers, even after the resolver is cleared or the name migrates to ENSv2. Both actions require ZigENS's top-level `events` query.
