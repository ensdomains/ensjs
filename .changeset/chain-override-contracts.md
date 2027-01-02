---
'@ensdomains/ensjs': patch
---

Fix the contract addresses when a wallet action is called with a `chain` override. `setFuses`, `createSubname` (v1) and `importDnsName` now use the addresses of the overridden chain, like the other wallet actions. An override with the same id as the client's chain, such as the `{ id }` from `@ensdomains/ensjs-query-core`, now gets its missing contracts from the client, so `registerName`, `setResolver` and other actions no longer fail with a `chainId`.
