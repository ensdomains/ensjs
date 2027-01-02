import type { Account, Address, Chain, Client, Transport } from 'viem'
import { type ParseAccountErrorType, parseAccount } from 'viem/utils'

// ================================
// Client with overrides
// ================================

export type ClientWithOverridesErrorType = ParseAccountErrorType

// An override for the client's own chain may have no contracts, such as
// `{ id: 1 }`. The missing contracts then come from the client.
const overrideChain = (
  clientChain: Chain | undefined,
  chain: Chain | undefined,
) => {
  if (!chain) return clientChain
  if (chain.id !== clientChain?.id) return chain
  return {
    ...clientChain,
    ...chain,
    contracts: { ...clientChain.contracts, ...chain.contracts },
  }
}

export const clientWithOverrides = <
  chain extends Chain | undefined,
  account extends Account | undefined,
>(
  client: Client<Transport, chain, account>,
  overrides: {
    account?: unknown
    chain?: unknown
  },
) => {
  return {
    ...client,
    account: parseAccount(
      (overrides.account as Account | Address | undefined) || client.account!,
    ),
    chain: overrideChain(client.chain, overrides.chain as Chain | undefined),
  } as Client<Transport, NonNullable<chain>, NonNullable<account>>
}
