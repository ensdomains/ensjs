import { namehash } from 'viem'
import type { ChainWithSubgraph } from '../../clients/chain.js'
import { createSubgraphClient } from './client.js'
import type { ResolverEvent } from './events.js'
import type { ReturnResolverEvent } from './getNameHistory.js'
import { gql } from './gql.js'
import { eventTypes, recordEventFields } from './recordEvents.js'
import { decodeResolverEvents } from './utils.js'

export type GetRecordHistoryReturnType =
  | ReturnResolverEvent[]
  | null
  | undefined

export type RecordKey = 'name' | 'texts' | 'coins' | 'abi' | 'contentHash'

export type GetRecordHistoryParameters<key extends RecordKey = RecordKey> = {
  name: string
  key: key
}

export type GetRecordHistoryErrorType = Error

const pageSize = 100
const query = gql`
  query getRecordHistory($id: String!, $eventType: String!, $skip: Int!, $maxBlock: Int) {
    events(
      first: ${pageSize}
      skip: $skip
      where: { namehash: $id, type: $eventType, blockNumber_lte: $maxBlock }
      orderBy: blockNumber
      orderDirection: desc
    ) {
      ${recordEventFields}
    }
  }
`

export const getRecordHistory = async <key extends RecordKey = RecordKey>(
  client: { chain: ChainWithSubgraph },
  { name, key }: GetRecordHistoryParameters<key>,
): Promise<GetRecordHistoryReturnType> => {
  const subgraphClient = createSubgraphClient(client)
  const id = namehash(name)
  const events: ResolverEvent[] = []

  while (true) {
    const result = await subgraphClient.request<{ events: ResolverEvent[] }>(
      query,
      {
        id,
        eventType: eventTypes[key],
        skip: events.length,
        // Keep newer blocks from shifting offsets after the first page.
        maxBlock: events[0]?.blockNumber,
      },
    )
    events.push(...result.events)
    if (result.events.length < pageSize) break
  }

  return decodeResolverEvents(events)
}
