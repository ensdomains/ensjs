---
'@ensdomains/ensjs': patch
---

`getTextRecord`, `getAddressRecord`, `getContentHashRecord`, `getAbiRecord`, `resolveNameData` and `getName` return `null` instead of throwing when the Universal Resolver reverts with `UnsupportedResolverProfile`. With `strict: true` they still throw.
