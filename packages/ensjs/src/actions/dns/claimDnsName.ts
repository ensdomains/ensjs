import { dnsRegistrarClaimSnippet } from '@ensdomains/ensjs-abi/v2/dnsRegistrar'
import type {
  Account,
  Address,
  Chain,
  Client,
  Hash,
  Transport,
  WriteContractErrorType,
  WriteContractParameters,
} from 'viem'
import { toHex, zeroAddress } from 'viem'
import { writeContract } from 'viem/actions'
import { packetToBytes } from 'viem/ens'
import { getAction } from 'viem/utils'
import type { Prettify, WriteTransactionParameters } from '../../types/index.js'
import { ASSERT_NO_TYPE_ERROR } from '../../types/internal.js'
import {
  type ClientWithOverridesErrorType,
  clientWithOverrides,
} from '../../utils/clientWithOverrides.js'
import type { GetDnsImportDataReturnType } from './getDnsImportData.js'

// ================================
// Write parameters
// ================================

export type ClaimDnsNameWriteParametersParameters = {
  /** Address of the v2 DNS registrar */
  registrarAddress: Address
  /** Name to import */
  name: string
  /** Data returned from `getDnsImportData()` */
  dnsImportData: GetDnsImportDataReturnType
  /**
   * Resolver for the name. Any account can claim with the registrar's default
   * resolver, from `getDnsDefaultResolver()`. Only the DNS owner can use another one.
   */
  resolverAddress: Address
  /** Registry for the subnames (default: zero address). Only the DNS owner can set one. */
  subregistryAddress?: Address
}

export type ClaimDnsNameWriteParametersReturnType = ReturnType<
  typeof claimDnsNameWriteParameters
>

export const claimDnsNameWriteParameters = <
  chain extends Chain,
  account extends Account,
>(
  client: Client<Transport, chain, account>,
  {
    registrarAddress,
    name,
    dnsImportData,
    resolverAddress,
    subregistryAddress = zeroAddress,
  }: ClaimDnsNameWriteParametersParameters,
) => {
  ASSERT_NO_TYPE_ERROR(client)

  return {
    address: registrarAddress,
    abi: dnsRegistrarClaimSnippet,
    functionName: 'claim',
    args: [
      toHex(packetToBytes(name)),
      subregistryAddress,
      resolverAddress,
      dnsImportData,
    ],
    chain: client.chain,
    account: client.account,
  } as const satisfies WriteContractParameters<typeof dnsRegistrarClaimSnippet>
}

// ================================
// Action
// ================================

export type ClaimDnsNameParameters<
  chain extends Chain,
  account extends Account,
  chainOverride extends Chain | undefined,
> = Prettify<
  ClaimDnsNameWriteParametersParameters &
    WriteTransactionParameters<chain, account, chainOverride>
>

export type ClaimDnsNameReturnType = Hash

export type ClaimDnsNameErrorType =
  | ClientWithOverridesErrorType
  | WriteContractErrorType

/**
 * Imports a DNS name to ENSv2. The name goes to the address in its `_ens` TXT record,
 * whichever account sends the transaction. For ENSv1, use `importDnsName()`.
 * @param client - {@link Client}
 * @param parameters - {@link ClaimDnsNameParameters}
 * @returns Transaction hash. {@link ClaimDnsNameReturnType}
 *
 * @example
 * import { createPublicClient, createWalletClient, custom, http } from 'viem'
 * import { writeContract } from 'viem/actions'
 * import { mainnet } from 'viem/chains'
 * import { extendChainWithEns } from '@ensdomains/ensjs/chain'
 * import {
 *   claimDnsNameWriteParameters,
 *   getDnsDefaultResolver,
 *   getDnsImportData,
 * } from '@ensdomains/ensjs/dns'
 *
 * const chain = extendChainWithEns(mainnet)
 * const client = createPublicClient({ chain, transport: http() })
 * const [account] = await window.ethereum.request({ method: 'eth_requestAccounts' })
 * const wallet = createWalletClient({
 *   account,
 *   chain,
 *   transport: custom(window.ethereum),
 * })
 * const registrarAddress = '0x...' // v2 DNS registrar
 * const hash = await writeContract(
 *   wallet,
 *   claimDnsNameWriteParameters(wallet, {
 *     registrarAddress,
 *     name: 'example.com',
 *     dnsImportData: await getDnsImportData(client, { name: 'example.com' }),
 *     resolverAddress: await getDnsDefaultResolver(client, { registrarAddress }),
 *   }),
 * )
 */
export async function claimDnsName<
  chain extends Chain,
  account extends Account,
  chainOverride extends Chain | undefined,
>(
  client: Client<Transport, chain, account>,
  {
    registrarAddress,
    name,
    dnsImportData,
    resolverAddress,
    subregistryAddress,
    ...txArgs
  }: ClaimDnsNameParameters<chain, account, chainOverride>,
): Promise<ClaimDnsNameReturnType> {
  ASSERT_NO_TYPE_ERROR(client)

  const writeParameters = claimDnsNameWriteParameters(
    clientWithOverrides(client, txArgs),
    {
      registrarAddress,
      name,
      dnsImportData,
      resolverAddress,
      subregistryAddress,
    },
  )

  const writeContractAction = getAction(client, writeContract, 'writeContract')
  return writeContractAction({
    ...writeParameters,
    ...txArgs,
  } as WriteContractParameters)
}
