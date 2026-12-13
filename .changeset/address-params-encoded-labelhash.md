---
'@ensdomains/ensjs': patch
---

`getAddressParameters`: hash the name as given, like the other record getters, instead of running it through `normalize` first. Names with an encoded labelhash (`[…].eth`) no longer throw in `getAddressRecord` and `getRecords` with `coins`, and the address call now uses the same node as the text, content hash and ABI calls.
