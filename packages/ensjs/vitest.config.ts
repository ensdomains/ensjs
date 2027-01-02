import { defineConfig } from 'vitest/config'

// Shared excludes for all projects.
// The get*.test.ts subgraph tests require a live indexer.
const baseExclude = ['data/**/*', 'src/actions/subgraph/get*.test.ts']

// Pure-logic tests: encoders/coders, name utils, fuses/roles, content hash,
// formatting, CCIP helpers, and a couple of actions that only exercise encoding
// against a mocked client. None of these touch the devnet (no publicClient /
// testClient / RPC), so they are completely safe to run in parallel and do not
// depend on chain state or ordering.
//
// Everything NOT matched here touches the shared devnet (reads and/or
// evm_snapshot/evm_revert mutations). Those tests are order- and state-coupled
// to a single serial baseline, so they keep running exactly as before:
// sequentially, in one project (fileParallelism: false).
const pureLogicTests = [
  'src/utils/**/*.test.ts',
  'src/contracts/addEnsContracts.test.ts',
  // V2 resolver write-parameter encoders; no chain access.
  'src/actions/wallet/v2/resolver/linkRecords.test.ts',
  'src/actions/wallet/v2/resolver/resolverRolesWriteParameters.test.ts',
  // VerifiableFactory deploy write-parameter encoders; no chain access.
  'src/actions/wallet/v2/verifiableFactory/deployProxyWriteParameters.test.ts',
  // Registry setParent write-parameter encoder; no chain access.
  'src/actions/wallet/v2/registry/setParent.test.ts',
  'src/actions/subgraph/client.test.ts',
  'src/actions/subgraph/decodedName.test.ts',
  'src/actions/subgraph/history.test.ts',
  'src/actions/dns/getDnsOwner.test.ts',
  // Contract address for an overridden chain; the transport is mocked.
  'src/actions/wallet/chainOverride.test.ts',
  'src/actions/public/resolver/getNames.test.ts',
  'src/actions/public/resolver/resolveNameData.test.ts',
  // Log-filter shape only; the client is mocked.
  'src/actions/public/v2/registry/getRegistrationDateFilter.test.ts',
  // Log matching only; the client is mocked.
  'src/actions/public/v2/registry/getSubregistryHistory.test.ts',
]

export default defineConfig({
  test: {
    // Root-only options (run once / aggregated across all projects).
    coverage: {
      enabled: true,
      include: ['src/**/*'],
      exclude: ['data/**/*', 'src/test/seedTestNames.ts'],
    },
    globalSetup: ['./src/test/globalSetup.ts'],

    projects: [
      {
        // Pure logic — no devnet, safe to run files in parallel.
        test: {
          name: 'parallel',
          environment: 'node',
          setupFiles: ['./src/test/setup.ts'],
          include: pureLogicTests,
          exclude: baseExclude,
          fileParallelism: true,
        },
      },
      {
        // Everything that touches the shared devnet — reads and snapshot/revert
        // mutators. These are coupled to a single serial baseline, so they run
        // sequentially, exactly as the original single-project config did.
        test: {
          name: 'chain',
          environment: 'node',
          setupFiles: ['./src/test/setup.ts'],
          include: ['src/**/*.test.ts'],
          exclude: [...baseExclude, ...pureLogicTests],
          fileParallelism: false,
          // Pin a single worker so these run strictly one-at-a-time against the
          // shared devnet; concurrent files break global evm_snapshot/evm_revert
          // IDs.
          pool: 'forks',
          maxWorkers: 1,
        },
      },
    ],
  },
})
