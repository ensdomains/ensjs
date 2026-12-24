---
'@ensdomains/ensjs': patch
---

`getNamesForAddress` and `getSubnames`: return decoded `fuses` for wrapped names with no fuses burned. The subgraph reports these as `0`, which was treated as missing and returned as `null`, the same as for an unwrapped name.
