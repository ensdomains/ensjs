---
"@ensdomains/ensjs": major
"@ensdomains/ensjs-react": minor
"@ensdomains/ensjs-query-core": minor
---

Remove exports that viem now covers or that were already deprecated:

- `ccipRequest`, `ccipBatchRequest`, `CcipRequestErrorType` and `CcipBatchRequestErrorType` from `@ensdomains/ensjs/utils`. viem handles the Universal Resolver's batch gateway (ENSIP-21) itself, so drop any `ccipRead: { request: ccipRequest(chain) }` from your client config.
- `addEnsL1Contracts`; use `addEnsContracts`.
- `getChainContractAddress` from `@ensdomains/ensjs/contracts`; use the one from `@ensdomains/ensjs/chain`, which takes `chain` instead of `client`.
- `normalise`, `normaliseFragment` and `tokenise`; use `normalize`, `normalizeFragment` and `tokenize`.
- The `GetAbi*`, `GetAddress*` and `GetText*` parameter, return and error types from `@ensdomains/ensjs/utils`, left over from removed actions.
- `EMPTY_ADDRESS`, `MAX_INT_64` and `MAX_DATE_INT` from `@ensdomains/ensjs/utils`; use viem's `zeroAddress` for the first.

The `viem` peer dependency is now `^2.31.5`, the first version that resolves nested batch gateway lookups locally.
