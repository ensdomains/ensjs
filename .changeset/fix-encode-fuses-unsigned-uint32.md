---
'@ensdomains/ensjs': patch
---

Fix `encodeFuses` returning a negative signed 32-bit integer when combining child and parent fuses with the top-bit unnamed parent fuse (`0x80000000`), which caused downstream `uint32` ABI encoding (`setChildFuses`, `createSubname`) to fail with `IntegerOutOfRangeError`.
