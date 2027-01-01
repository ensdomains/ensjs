import { dnsRegistrarDefaultResolverSnippet } from '@ensdomains/ensjs-abi/v2/dnsRegistrar'
import type {
  Address,
  Chain,
  Client,
  ReadContractErrorType,
  ReadContractParameters,
  Transport,
} from 'viem'
import { readContract } from 'viem/actions'
import { getAction } from 'viem/utils'
import { ASSERT_NO_TYPE_ERROR } from '../../types/internal.js'

// ================================
// Read parameters
// ================================

export type GetDnsDefaultResolverReadParametersParameters = {
  /** Address of the v2 DNS registrar */
  registrarAddress: Address
}

export type GetDnsDefaultResolverReadParametersReturnType = ReturnType<
  typeof getDnsDefaultResolverReadParameters
>

export const getDnsDefaultResolverReadParameters = ({
  registrarAddress,
}: GetDnsDefaultResolverReadParametersParameters) => {
  return {
    address: registrarAddress,
    abi: dnsRegistrarDefaultResolverSnippet,
    functionName: 'defaultResolver',
  } as const satisfies ReadContractParameters<
    typeof dnsRegistrarDefaultResolverSnippet
  >
}

// ================================
// Action
// ================================

export type GetDnsDefaultResolverParameters =
  GetDnsDefaultResolverReadParametersParameters

export type GetDnsDefaultResolverReturnType = Address

export type GetDnsDefaultResolverErrorType = ReadContractErrorType

/**
 * Gets the default resolver of the v2 DNS registrar. `claimDnsName()` must use it
 * unless the sender is the DNS owner of the name.
 * @param client - {@link Client}
 * @param parameters - {@link GetDnsDefaultResolverParameters}
 * @returns The resolver address. {@link GetDnsDefaultResolverReturnType}
 *
 * @example
 * import { createPublicClient, http } from 'viem'
 * import { readContract } from 'viem/actions'
 * import { mainnet } from 'viem/chains'
 * import { getDnsDefaultResolverReadParameters } from '@ensdomains/ensjs/dns'
 *
 * const client = createPublicClient({ chain: mainnet, transport: http() })
 * const resolverAddress = await readContract(
 *   client,
 *   getDnsDefaultResolverReadParameters({ registrarAddress: '0x...' }),
 * )
 */
export async function getDnsDefaultResolver<chain extends Chain>(
  client: Client<Transport, chain>,
  { registrarAddress }: GetDnsDefaultResolverParameters,
): Promise<GetDnsDefaultResolverReturnType> {
  ASSERT_NO_TYPE_ERROR(client)

  const readContractAction = getAction(client, readContract, 'readContract')
  return readContractAction(
    getDnsDefaultResolverReadParameters({ registrarAddress }),
  )
}
