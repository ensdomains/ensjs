---
'@ensdomains/ensjs': patch
---

Fix `makeCommitmentTuple` adding the owner's ETH address to the caller's `records.coins`. Reusing the same `records` for another name no longer sets that name's ETH address to the previous owner.
