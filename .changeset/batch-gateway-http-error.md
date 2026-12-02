---
'@ensdomains/ensjs': patch
---

`ccipRequest`: encode failed batch gateway lookups as the ENSIP-21 `HttpError(uint16,string)` so the Universal Resolver passes them on as `HttpError` instead of wrapping them in `UnsafeBatchGatewayResponse`.
