---
'@ensdomains/ensjs': patch
---

Fix `getDecodedName` throwing a `TypeError` when the subgraph has no domain for the name. It now decodes what it can from the individual labels, and returns `null` if any label stays unknown and `allowIncomplete` is not set.
