---
'@ensdomains/ensjs': patch
---

Fix `getDnsOwner` not finding the owner when `_ens` has another TXT record before the `a=0x...` record. If several records have an address, the result no longer depends on the order of the DNS response: it uses the first one in sorted order, like the DNS registrar contract. Records with more than one string are still not read.
