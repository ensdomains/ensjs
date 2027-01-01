---
'@ensdomains/ensjs': patch
---

`getSubregistryHistory`: match `SubregistryUpdated` events on the token id without its version bits. The action compared the event's `tokenId` with the raw labelhash, which the registry never emits as is, so it returned an empty array for almost every name.

Each entry now includes `blockNumber`, `logIndex`, and `transactionHash` so callers can order updates relative to other events and identify the originating transaction.
