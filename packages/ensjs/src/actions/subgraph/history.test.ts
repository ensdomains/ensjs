import { namehash } from 'viem'
import { afterEach, expect, it, vi } from 'vitest'
import getNameHistory from './getNameHistory.js'
import { getRecordHistory } from './getRecordHistory.js'

const client = {
  chain: { subgraphs: { ens: { url: 'https://example.com/graphql' } } },
}
const name = 'nick.eth'
const address = '0xb8c2c29ee19d8307cb7255e1cd9cbde883a267d5'

const stubPages = (...pages: unknown[]) => {
  const requests: { query: string; variables: Record<string, unknown> }[] = []
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
    requests.push(JSON.parse(String(init.body)))
    return new Response(JSON.stringify({ data: pages.shift() }))
  })
  return requests
}

afterEach(() => {
  vi.unstubAllGlobals()
})

it('returns address changes from both resolvers after migration', async () => {
  const events = [
    {
      id: 'new-1',
      type: 'MulticoinAddrChanged',
      blockNumber: 12641504,
      coinType: '60',
      multiaddr: address,
    },
    {
      id: 'old-1',
      type: 'AddrChanged',
      blockNumber: 8959091,
      addr: { id: address },
    },
  ]
  const requests = stubPages({
    domain: { resolver: { events: [] } },
    events,
  })

  const history = await getRecordHistory(client, { name, key: 'coins' })
  expect(history).toMatchObject([
    { id: 'new-1', decoded: true, coinName: 'eth' },
    { id: 'old-1', addr: address },
  ])
  expect(requests[0].variables).toEqual({
    id: namehash(name),
    eventType: 'AddressChanged',
    skip: 0,
  })
  expect(requests[0].query).toMatch(
    /where:\s*\{\s*namehash:\s*\$id,?\s*type:\s*\$eventType\b/,
  )
})

it('keeps records after the resolver is cleared in both history actions', async () => {
  const text = {
    id: '1',
    type: 'TextChanged',
    key: 'url',
    value: 'ens.domains',
  }
  const cleared = { id: '2', type: 'NewResolver', resolver: null }
  const data = {
    domain: { events: [cleared], resolver: null },
    events: [text],
  }
  const requests = stubPages(data, data)
  expect(await getRecordHistory(client, { name, key: 'texts' })).toEqual([text])
  expect(
    await getNameHistory(client, { name, first: 1, orderDirection: 'asc' }),
  ).toEqual({
    domainEvents: [cleared],
    registrationEvents: null,
    resolverEvents: [text],
  })
  expect(requests[1].variables).toMatchObject({
    id: namehash(name),
    first: 1,
    orderDirection: 'asc',
    resolverTypes: expect.arrayContaining(['TextChanged', 'AddressChanged']),
  })
})

it('keeps same-block events stable when a newer block arrives between pages', async () => {
  const events = Array.from({ length: 201 }, (_, index) => ({
    id: `tx-${200 - index}`,
    type: 'AbiChanged',
    contentType: '1',
    blockNumber: index === 0 ? 124 : 123,
  }))
  const indexed = [...events]
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
    const { query, variables } = JSON.parse(String(init.body))
    expect(query).toMatch(/blockNumber_lte:\s*\$maxBlock/)
    expect(variables.eventType).toBe('ABIChanged')
    const { skip, maxBlock } = variables
    const page = indexed
      .filter(
        (event) => maxBlock === undefined || event.blockNumber <= maxBlock,
      )
      .slice(skip, skip + 100)
    if (skip === 0)
      indexed.unshift({ ...events[0], id: 'new', blockNumber: 125 })
    return new Response(JSON.stringify({ data: { events: page } }))
  })
  expect(await getRecordHistory(client, { name, key: 'abi' })).toEqual(events)
})
