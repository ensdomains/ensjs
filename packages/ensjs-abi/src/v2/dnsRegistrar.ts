/** Errors that the DNS registrar can revert with when a name is claimed. */
export const dnsRegistrarErrors = [
  {
    inputs: [],
    name: 'MissingRegistry',
    type: 'error',
  },
  {
    inputs: [],
    name: 'NoOwnerRecordFound',
    type: 'error',
  },
  {
    inputs: [
      {
        name: 'caller',
        type: 'address',
      },
      {
        name: 'owner',
        type: 'address',
      },
    ],
    name: 'PermissionDenied',
    type: 'error',
  },
  {
    inputs: [],
    name: 'StaleProof',
    type: 'error',
  },
  {
    inputs: [
      {
        name: 'name',
        type: 'bytes',
      },
    ],
    name: 'UnsupportedName',
    type: 'error',
  },
] as const

export const dnsRegistrarClaimSnippet = [
  ...dnsRegistrarErrors,
  {
    inputs: [
      {
        name: 'name',
        type: 'bytes',
      },
      {
        name: 'subregistry',
        type: 'address',
      },
      {
        name: 'resolver',
        type: 'address',
      },
      {
        components: [
          {
            name: 'rrset',
            type: 'bytes',
          },
          {
            name: 'sig',
            type: 'bytes',
          },
        ],
        name: 'rrs',
        type: 'tuple[]',
      },
    ],
    name: 'claim',
    outputs: [
      {
        name: 'parentRegistry',
        type: 'address',
      },
      {
        name: 'tokenId',
        type: 'uint256',
      },
    ],
    stateMutability: 'nonpayable',
    type: 'function',
  },
] as const

export const dnsRegistrarDefaultResolverSnippet = [
  {
    inputs: [],
    name: 'defaultResolver',
    outputs: [
      {
        name: '',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
] as const
