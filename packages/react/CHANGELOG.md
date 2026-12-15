# @ensdomains/ensjs-react

## 5.1.0

### Minor Changes

- [#469](https://github.com/ensdomains/ensjs/pull/469) [`01e6a88`](https://github.com/ensdomains/ensjs/commit/01e6a88facb2d350d4903f7df766ba928c5c00dd) Thanks [@v1rtl](https://github.com/v1rtl)! - Remove exports that viem now covers or that were already deprecated:
  
  - `ccipRequest`, `ccipBatchRequest`, `CcipRequestErrorType` and `CcipBatchRequestErrorType` from `@ensdomains/ensjs/utils`. viem handles the Universal Resolver's batch gateway (ENSIP-21) itself, so drop any `ccipRead: { request: ccipRequest(chain) }` from your client config.
  - `addEnsL1Contracts`; use `addEnsContracts`.
  - `getChainContractAddress` from `@ensdomains/ensjs/contracts`; use the one from `@ensdomains/ensjs/chain`, which takes `chain` instead of `client`.
  - `normalise`, `normaliseFragment` and `tokenise`; use `normalize`, `normalizeFragment` and `tokenize`.
  - The `GetAbi*`, `GetAddress*` and `GetText*` parameter, return and error types from `@ensdomains/ensjs/utils`, left over from removed actions.
  - `EMPTY_ADDRESS`, `MAX_INT_64` and `MAX_DATE_INT` from `@ensdomains/ensjs/utils`; use viem's `zeroAddress` for the first.
  
  The `viem` peer dependency is now `^2.31.5`, the first version that resolves nested batch gateway lookups locally.

### Patch Changes

- Updated dependencies [[`85049b8`](https://github.com/ensdomains/ensjs/commit/85049b85a9365d699ddd5c8a05badbac9cd1dd2d), [`886d968`](https://github.com/ensdomains/ensjs/commit/886d968c390af4f3f43d540764a83ddaeefa705f), [`48646f2`](https://github.com/ensdomains/ensjs/commit/48646f2c3bc6c1ab091fa67d26b95177c44c56a8), [`01e6a88`](https://github.com/ensdomains/ensjs/commit/01e6a88facb2d350d4903f7df766ba928c5c00dd)]:
  - @ensdomains/ensjs@6.0.0

## 5.0.1

### Patch Changes

- Updated dependencies [[`583768f`](https://github.com/ensdomains/ensjs/commit/583768f1fb9d3acab8b19412358955dc13c17686), [`0cb1a0b`](https://github.com/ensdomains/ensjs/commit/0cb1a0b239a72f5930cc1927d8b063a1dfa7dc11), [`890c439`](https://github.com/ensdomains/ensjs/commit/890c4396dc9a24dbc63a25d9d45f00f1c28a3cf9), [`b634a3e`](https://github.com/ensdomains/ensjs/commit/b634a3e5b7de820df30a4cde5e27a1f58060e371), [`f153465`](https://github.com/ensdomains/ensjs/commit/f153465effa88e5221d8177b982143938fee6ba7), [`9575b44`](https://github.com/ensdomains/ensjs/commit/9575b440c4a1b46f17879bd7cef6798e648db396)]:
  - @ensdomains/ensjs@5.0.1

## 5.0.0

### Major Changes

- [#392](https://github.com/ensdomains/ensjs/pull/392) [`a49bfba`](https://github.com/ensdomains/ensjs/commit/a49bfba18b20c0dfe94c10d919f6ea91cba8b7c8) Thanks [@v1rtl](https://github.com/v1rtl)! - ENSjs v5: ENSv2 support.
  
  - Add support for ENSv2 contracts (permissioned registries and resolvers, roles, migration, registration and renewal) alongside ENSv1
  - Extract contract ABIs and addresses into the new `@ensdomains/ensjs-abi` package
  - Group actions by contract and re-cut entrypoints to match the action groups
  - Replace `graphql-request` with a plain fetch subgraph client
  - Add `@ensdomains/ensjs-query-core` and migrate `@ensdomains/ensjs-react` to the v5 API; all packages are now versioned together

### Patch Changes

- Updated dependencies [[`a49bfba`](https://github.com/ensdomains/ensjs/commit/a49bfba18b20c0dfe94c10d919f6ea91cba8b7c8)]:
  - @ensdomains/ensjs@5.0.0

## 0.0.9

### Patch Changes

- Updated dependencies [[`477befd`](https://github.com/ensdomains/ensjs/commit/477befdc26104501880219ca5028b333e3cf7886)]:
  - @ensdomains/ensjs@4.3.1

## 0.0.8

### Patch Changes

- Updated dependencies [[`5248ffa`](https://github.com/ensdomains/ensjs/commit/5248ffa82f000050a5f703eefc8a93c836b8c151)]:
  - @ensdomains/ensjs@4.3.0

## 0.0.7

### Patch Changes

- Updated dependencies [[`a271edf`](https://github.com/ensdomains/ensjs/commit/a271edff8f06f7bdf41b9df2e98d47817ddd2b00)]:
  - @ensdomains/ensjs@4.2.3

## 0.0.6

### Patch Changes

- Fixed broken versioning

## 0.0.5

### Patch Changes

- Updated dependencies [[`6458e3d`](https://github.com/ensdomains/ensjs/commit/6458e3d869dc1b84f4acd9835d39ea97a3f6bc62)]:
  - @ensdomains/ensjs@4.2.2

## 0.0.4

### Patch Changes

- Updated dependencies []:
  - @ensdomains/ensjs@4.0.2

## 0.0.3

### Patch Changes

- [#209](https://github.com/ensdomains/ensjs/pull/209) [`927ab6e`](https://github.com/ensdomains/ensjs/commit/927ab6e4dc717159a2f670da3727c2ef24dac1fb) Thanks [@lucemans](https://github.com/lucemans)! - Sorted imports

## 0.0.2

### Patch Changes

- [#199](https://github.com/ensdomains/ensjs/pull/199) [`1c2aa83`](https://github.com/ensdomains/ensjs/commit/1c2aa83681a1be98f920e6eac57391c138712df7) Thanks [@lucemans](https://github.com/lucemans)! - Introduce @ensdomains/ensjs-react

- Updated dependencies [[`1c2aa83`](https://github.com/ensdomains/ensjs/commit/1c2aa83681a1be98f920e6eac57391c138712df7)]:
  - @ensdomains/ensjs@4.0.1
