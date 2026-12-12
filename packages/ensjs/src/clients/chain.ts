import {
  type Account,
  type Chain,
  type ChainContract,
  type Client,
  type Transport,
  getChainContractAddress as viem_getChainContractAddress,
} from 'viem'
// biome-ignore lint/suspicious/noShadowRestrictedNames: error type with typed message
import type { StringConcatenationOrder, TypeError } from '../types/internal.js'

// ================================
// Supported chains
// ================================

export const supportedL1Chains = {
  mainnet: 1,
  sepolia: 11155111,
} as const

const SupportedL1ChainIds = Object.values(supportedL1Chains)

export type SupportedL1ChainId =
  (typeof supportedL1Chains)[keyof typeof supportedL1Chains]

export type AnySupportedL1Chain = Omit<Chain, 'id'> & {
  id: SupportedL1ChainId
}

// ================================
// Supported contracts
// ================================

export const supportedL1Contracts = [
  // v1
  'ensBaseRegistrarImplementation',
  'ensBulkRenewal',
  'ensLegacyDnsRegistrar',
  'ensLegacyDnssecImpl',
  'ensEthRegistrarController',
  'ensNameWrapper',
  'ensPublicResolver',
  'ensLegacyRegistry',
  'ensReverseRegistrar',
  'ensDefaultReverseResolver',
  'ensDefaultReverseRegistrar',
  'ensDefaultReverseRegistrarAdapter',
  'ensReverseRegistrarAdapter',
  'ensEthRenewerV1',

  // v2
  'ensEthRegistrar',
  'usdc',
  'dai',
  'ensVerifiableFactory',
  'ensRegistry',
  'ensPermissionedResolverImpl',
  'ensUserRegistryImpl',
  'ensUserRegistryFactory',
  'ensStandardRentPriceOracle',
  'ensHcaFactory',
  'ensLockedMigrationController',
  'ensUnlockedMigrationController',
  'ensMigrationHelper',
  'ensRootRegistry',
  'ensPublicResolverSet',
  'ensPublicResolverV2',
  'ensWrapperRegistryImpl',
  'ensHcaImplementation',
  'ensHcaOwnerAndSessionValidator',

  // UR
  'ensUniversalResolver',
  // Registry-walking views (findExactOwner / findRegistries /
  // findParentRegistry). These used to be on the UR, which now only keeps
  // `findResolver`.
  'ensUniversalHelper',
] as const

export type SupportedL1Contract = (typeof supportedL1Contracts)[number]

export const ensL1Contracts = {
  [supportedL1Chains.mainnet]: {
    ensBaseRegistrarImplementation: {
      address: '0x57f1887a8BF19b14fC0dF6Fd9B2acc9Af147eA85',
    },
    ensBulkRenewal: {
      address: '0xa12159e5131b1eEf6B4857EEE3e1954744b5033A',
    },
    ensLegacyDnsRegistrar: {
      address: '0x084462610A20eFbDB686b30fe587ecA0E234D2EF',
    },
    ensLegacyDnssecImpl: {
      address: '0x668ad4467129d49ECbe6274d95197797C0E262AA',
    },
    ensEthRegistrarController: {
      address: '0x253553366Da8546fC250F225fe3d25d0C782303b',
    },
    ensNameWrapper: {
      address: '0xD4416b13d2b3a9aBae7AcD5D6C2BbDBE25686401',
    },
    ensPublicResolver: {
      address: '0xF29100983E058B709F3D539b0c765937B804AC15',
    },
    ensLegacyRegistry: {
      address: '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e',
    },
    ensReverseRegistrar: {
      address: '0xa58E81fe9b61B5c3fE2AFD33CF304c454AbFc7Cb',
    },
    ensDefaultReverseResolver: {
      address: '0xA7d635c8de9a58a228AA69353a1699C7Cc240DCF',
    },
    ensDefaultReverseRegistrar: {
      address: '0x283F227c4Bd38ecE252C4Ae7ECE650B0e913f1f9',
    },
    ensDefaultReverseRegistrarAdapter: {
      address: '0xd86E32499eCAFe9c181dd7410f93A1a9bB61ef0d',
    },
    ensReverseRegistrarAdapter: {
      address: '0x349151735790269a9C14668B58D7C83b5ecb9607',
    },
    ensUniversalResolver: {
      address: '0xeEeEEEeE14D718C2B47D9923Deab1335E144EeEe',
    },
    ensUniversalHelper: {
      address: '0x46AE127D14683Ac74eF151e46ae2117A1A25C676',
    },
    ensPermissionedResolverImpl: {
      address: '0x565b0F456a04Ac9b48758190e90030623Cff57C5',
    },
    ensRegistry: {
      address: '0xf60aba43E1f7F3DAB1186Ff03B561401C9Df85E2',
    },
    ensVerifiableFactory: {
      address: '0x77510ba162dfeA3d8989E3f0928a691B345730D2',
    },
    ensEthRegistrar: {
      address: '0xD6D8369e55c94Ae8AFA714E6cF7AB5bE54D5CC81',
    },
    ensEthRenewerV1: {
      address: '0x56c447F308F463A01121C41E72b0E7e7557fCb68',
    },
    usdc: {
      address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    },
    dai: {
      address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    },
    ensUserRegistryImpl: {
      address: '0x3269b830b61b3186Dc6d2f57Cab118E2FBC3E2df',
    },
    ensUserRegistryFactory: {
      address: '0x6B9BCAAd92b05ED24D3e01950048B73E8633053F',
    },
    ensStandardRentPriceOracle: {
      address: '0x76F29609A363a8A1a2a6abe2e859C0F8916Af469',
    },
    ensHcaFactory: {
      address: '0x742bf21897a78e2C98cC5f5C5473A370a081e561',
    },
    ensLockedMigrationController: {
      address: '0x3ceA18620883a69ED349B23328A3B6302598e51A',
    },
    ensUnlockedMigrationController: {
      address: '0xaB821Ca676CF2e0790Fa273526a165CFa86aEB64',
    },
    ensMigrationHelper: {
      address: '0x6c8452AFc6043b5aF32eb345A8135108906F07ee',
    },
    ensRootRegistry: {
      address: '0x2553c09bE6447BeFfdB86FA622ad41fB8f77A91e',
    },
    ensPublicResolverSet: {
      address: '0xfFCedA021CBDF20f1a66ebbef32E49d208cAbf62',
    },
    ensPublicResolverV2: {
      address: '0x66f9F566fF2f26309C1Bd9134388478A801dA3e1',
    },
    ensWrapperRegistryImpl: {
      address: '0xe86A4ef4d7A210aAA1d6A9594fC7Add7cD2Cf888',
    },
    ensHcaImplementation: {
      address: '0x116F462FA078ec0009e9b25DCd60309E70aaC4F4',
    },
    ensHcaOwnerAndSessionValidator: {
      address: '0xa818428ed2F3F949bdc71b8A15bDD7B5D27ce938',
    },
  },
  [supportedL1Chains.sepolia]: {
    ensBaseRegistrarImplementation: {
      address: '0x57f1887a8BF19b14fC0dF6Fd9B2acc9Af147eA85',
    },
    ensBulkRenewal: {
      address: '0x7f86d816165BaF4fD68bFd9A0706601cDD666ac4',
    },
    ensLegacyDnsRegistrar: {
      address: '0x5a07C75Ae469Bf3ee2657B588e8E6ABAC6741b4f',
    },
    ensLegacyDnssecImpl: {
      address: '0xe62E4b6cE018Ad6e916fcC24545e20a33b9d8653',
    },
    ensEthRegistrarController: {
      address: '0xfb3cE5D01e0f33f41DbB39035dB9745962F1f968',
    },
    ensNameWrapper: {
      address: '0x0635513f179D50A207757E05759CbD106d7dFcE8',
    },
    // The V1 PublicResolver. Only V1 actions read this key (dns/importDnsName,
    // wallet/v1/{setPrimaryName,createSubname,wrapName}), and they pass it as a
    // resolver for the V1 registry — so it must implement the legacy `addr`
    // interface. The V2 public resolver does not, and belongs under its own key.
    ensPublicResolver: {
      address: '0xE99638b40E4Fff0129D56f03b55b6bbC4BBE49b5',
    },
    ensLegacyRegistry: {
      address: '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e',
    },
    ensReverseRegistrar: {
      address: '0xA0a1AbcDAe1a2a4A2EF8e9113Ff0e02DD81DC0C6',
    },
    ensDefaultReverseResolver: {
      address: '0x9DC60e7BD81cCc96774C55214fF389D42Ae5E9Ac',
    },
    // ENSIP-19 `default.reverse`: sets the primary name per coin type.
    ensDefaultReverseRegistrar: {
      address: '0x4F382928805ba0e23B30cFB75fC9E848e82DFD47',
    },
    // HCA forwarders for the two reverse registrars. Each resolves the calling
    // account's owner through `ensHcaFactory`, and its wrapped registrar is
    // readable on-chain: the default adapter's DEFAULT_REVERSE_REGISTRAR is
    // `ensDefaultReverseRegistrar`, and the other adapter's REVERSE_REGISTRAR
    // is `ensReverseRegistrar`.
    ensDefaultReverseRegistrarAdapter: {
      address: '0x5ACBA9eC61155bB73399fd10db66Dd480419B9Fa',
    },
    ensReverseRegistrarAdapter: {
      address: '0xd882ee8e4FAE38eB6BA86dfb7C858c57a7548550',
    },
    ensUniversalResolver: {
      address: '0xeEeEEEeE14D718C2B47D9923Deab1335E144EeEe',
    },
    ensUniversalHelper: {
      address: '0x11965C28990F0004Ee4BC83A00421Bd6E1B8e4f1',
    },
    ensPermissionedResolverImpl: {
      address: '0x2D686e0a740E7bAE291e2eBb342f0222a1cCFE9c',
    },
    ensRegistry: {
      address: '0x8883AD83d864B980E4E59616064435a3E4e13Da0',
    },
    ensVerifiableFactory: {
      address: '0x85dd30ad2F0aB38a1e30512Ca086F2b64c37Ec2e',
    },
    ensEthRegistrar: {
      address: '0xCb652D346b20CddECcae9083Bcf4B3A0a7999E4c',
    },
    ensEthRenewerV1: {
      address: '0x1dEB5C9fBaeEAF507A812c955C62f456f439561C',
    },
    usdc: {
      address: '0xF1ec463D35890E30A0cC58250DB3D10Da59966D6',
    },
    dai: {
      address: '0x2a1Bbd2b307672E848De4b3de9360B0E3407155e',
    },
    ensUserRegistryImpl: {
      address: '0xFBF40D9Eb1938c88609144C0307343A0fF42D1F1',
    },
    ensUserRegistryFactory: {
      address: '0x85dd30ad2F0aB38a1e30512Ca086F2b64c37Ec2e',
    },
    ensStandardRentPriceOracle: {
      address: '0xf8Ab1Ff8590e48577AA37932efE504A68Af79998',
    },
    ensHcaFactory: {
      address: '0x28Fff1372621B49A54f21b68BAa77991BA7AbF5a',
    },
    ensLockedMigrationController: {
      address: '0x9D922711A70A824c56aEeBF23CEe08b016779D7F',
    },
    ensUnlockedMigrationController: {
      address: '0x2EF97622168416501795149d14Ca7c7ae9f5BD47',
    },
    ensMigrationHelper: {
      address: '0x20abFAC81b953Bf291422E167BD30De978c9a0Af',
    },
    ensRootRegistry: {
      address: '0x256E2630f8d137066320Be9c5cD8fa9766E428F0',
    },
    ensPublicResolverSet: {
      address: '0xBEc5CDa9e4fA356680779Ef7a7A94b7743A0a56E',
    },
    ensPublicResolverV2: {
      address: '0x744dA9061F3Bfb2e4FBfBC76d312B590126b471C',
    },
    ensWrapperRegistryImpl: {
      address: '0x5e3F47539C2f3792a8eBF71E420F957dDf07f5DC',
    },
    ensHcaImplementation: {
      address: '0x33A32aecf5309Da11d03bf21478e6B7c41D9F75e',
    },
    ensHcaOwnerAndSessionValidator: {
      address: '0xD7B6F9a5778354791184EBdaC88C68e8D737730a',
    },
  },
} as const satisfies Record<
  SupportedL1ChainId,
  Record<SupportedL1Contract, ChainContract>
>

// ================================
// Supported subgraphs
// ================================

type EnsSubgraph = {
  ens: {
    url: string
  }
}

export type ChainWithSubgraph = { subgraphs: EnsSubgraph }

export const ensL1Subgraphs = {
  [supportedL1Chains.mainnet]: {
    ens: {
      url: 'https://api.thegraph.com/subgraphs/name/ensdomains/ens',
    },
  },
  [supportedL1Chains.sepolia]: {
    ens: {
      url: 'https://v1-graphql.ens.dev/subgraph',
    },
  },
} as const satisfies Record<SupportedL1ChainId, EnsSubgraph>

// ================================
// Contracts
// ================================

// ================================
// Assertions
// ================================

export type ChainWithEns<
  chain extends AnySupportedL1Chain = AnySupportedL1Chain,
> = Omit<chain, 'contracts' | 'subgraphs'> & {
  contracts: Omit<
    chain['contracts'],
    keyof (typeof ensL1Contracts)[chain['id']]
  > &
    (typeof ensL1Contracts)[chain['id']]
  subgraphs: (typeof ensL1Subgraphs)[chain['id']]
}

export const extendChainWithEns = <const chain extends Chain>(
  chain: AssertSupportedChain<
    chain,
    AnySupportedL1Chain,
    typeof supportedL1Chains
  >,
): ChainWithEns<Extract<chain, AnySupportedL1Chain>> => {
  const initial = chain as AnySupportedL1Chain

  if (!SupportedL1ChainIds.includes(initial.id)) {
    throw new Error(`Chain ${initial.name} is not supported`)
  }

  return {
    ...initial,
    contracts: {
      ...initial.contracts,
      ...ensL1Contracts[initial.id],
    },
    subgraphs: {
      ...('subgraphs' in initial && typeof initial.subgraphs === 'object'
        ? initial.subgraphs
        : {}),
      ...ensL1Subgraphs[initial.id],
    },
  } as ChainWithEns<Extract<chain, AnySupportedL1Chain>>
}

/**
 * Type utility that enforces required contract dependencies on the chain while providing clear error messages
 * @example
 * ```ts
 * // Action definition
 * const myAction = async <chain extends Chain>(
 *   chain: RequireChainContracts<chain, 'ensPublicResolver'>,
 * ) => { ... }
 *
 * // Will error
 * myAction(mainnet) // TypeError<'Chain "mainnet" is missing required contracts: ensPublicResolver'>
 *
 * // Will not error
 * myAction(extendChainWithEns(mainnet))
 * ```
 */
export type RequireChainContracts<
  chain extends Chain,
  contracts extends SuggestedContracts,
> = chain extends Omit<Chain, 'contracts'> & {
  contracts: {
    [key in contracts]: ChainContract
  }
}
  ? chain
  : TypeError<`Chain "${chain['name']}" is missing required contracts: ${StringConcatenationOrder<contracts, ', '>}`>
// : TypeError<`Chain "${chain["name"]}" is missing required contracts: ${StringConcatenationOrder<Exclude<contracts, keyof ExtractContracts<chain>>, ", ">}`>;

// ================================
// Type utilities
// ================================

export type AssertSupportedChain<
  chain extends Chain,
  supportedChain extends Chain,
  chains extends Record<PropertyKey, number>,
> = chain extends supportedChain
  ? chain
  : TypeError<`${chain['name']} is not a supported chain, supported chains are: ${StringConcatenationOrder<
      Extract<keyof chains, string>,
      ', '
    >}`>

export type BaseChainContracts = {
  [key in keyof NonNullable<Chain['contracts']> as string extends key
    ? never
    : key]: NonNullable<Chain['contracts']>[key]
}

export type SuggestedContracts = keyof BaseChainContracts | (string & {})

/**
 * Type utility that explicitly enforces the presence of required contracts on the chain
 */
export type ChainWithContracts<
  contracts extends SuggestedContracts,
  chain extends Chain = Chain,
> = Omit<chain, 'contracts'> & {
  contracts: {
    [key in contracts]: ChainContract
  }
}

export type ExtractContracts<chain extends Chain> = NonNullable<
  chain extends {
    contracts?: infer C
  }
    ? //   ? C
      {
        [key in keyof C as string extends key ? never : key]: C[key] extends
          | ChainContract
          | undefined
          ? C[key]
          : C[key] extends { [sourceId: number]: ChainContract | undefined }
            ? C[key][keyof C[key]]
            : never
      }
    : never
>

/**
 * @see {viem_getChainContractAddress}
 */
export const getChainContractAddress = <
  const chain extends Chain,
  contracts extends ExtractContracts<chain> = ExtractContracts<chain>,
  contract extends keyof contracts = keyof contracts,
>({
  blockNumber,
  chain,
  contract,
}: {
  blockNumber?: bigint | undefined
  chain: chain
  contract: contract
}) =>
  viem_getChainContractAddress({
    chain,
    contract: contract as string,
    blockNumber,
  }) as contracts[contract] extends ChainContract
    ? contracts[contract]['address']
    : never

/**
 * Type utility that enforces required contract dependencies on the client while providing clear error messages
 * @example
 * ```ts
 * // Action definition
 * const myAction = async <chain extends Chain>(
 *   client: RequireClientContracts<chain, 'ensPublicResolver'>,
 * ) => { ... }
 *
 * // Example clients
 * const client = createPublicClient({
 *   chain: mainnet,
 *   transport: http(),
 * })
 *
 * const clientWithensL1Contracts = createPublicClient({
 *   // This adds the required contracts to the chain
 *   chain: extendChainWithEns(mainnet),
 *   transport: http(),
 * })
 *
 * // This will error
 * myAction(client) // TypeError<'Chain "mainnet" is missing required contracts: ensPublicResolver'>
 *
 * // This will not error
 * myAction(clientWithensL1Contracts)
 * ```
 */
export type RequireClientContracts<
  chain extends Chain,
  contracts extends SuggestedContracts,
  account extends Account | undefined = Account | undefined,
> = chain extends Omit<Chain, 'contracts'> & {
  contracts: {
    [key in contracts]: ChainContract
  }
}
  ? Client<Transport, chain, account>
  : TypeError<`Chain "${chain['name']}" is missing required contracts: ${StringConcatenationOrder<contracts, ', '>}`>
