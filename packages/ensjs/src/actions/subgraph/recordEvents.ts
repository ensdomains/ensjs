import { gql } from './gql.js'

// ZigENS filters by the emitted event name, not the GraphQL typename.
export const eventTypes = {
  coins: 'AddressChanged',
  texts: 'TextChanged',
  contentHash: 'ContenthashChanged',
  abi: 'ABIChanged',
  name: 'NameChanged',
} as const

export const recordEventFields = gql`
  id
  type: __typename
  blockNumber
  transactionID
  ... on MulticoinAddrChanged {
    coinType
    multiaddr: addr
  }
  ... on AddrChanged {
    addr {
      id
    }
  }
  ... on TextChanged {
    key
    value
  }
  ... on AbiChanged {
    contentType
  }
  ... on NameChanged {
    name
  }
  ... on ContenthashChanged {
    hash
  }
`
