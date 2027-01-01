import { subregistryUpdatedEventSnippet } from '@ensdomains/ensjs-abi/v2/userRegistry'
import { type Address, encodeEventTopics, labelhash } from 'viem'
import { describe, expect, it } from 'vitest'
import { getSubregistryHistory } from './getSubregistryHistory.js'

const REGISTRY = '0x657eA849311d3D5823348ddEd7C2AaAFb3EDE09E' as const
const SENDER = '0x0000000000000000000000000000000000000001' as const
const SUBREGISTRY_A = '0x000000000000000000000000000000000000000A' as const
const SUBREGISTRY_B = '0x000000000000000000000000000000000000000b' as const
const TX_HASH = `0x${'ab'.repeat(32)}`

// Mirrors `LibLabel.withVersion`: the low 32 bits hold the version.
const tokenIdFor = (label: string, version: bigint) =>
  ((BigInt(labelhash(label)) >> 32n) << 32n) | version

const subregistryUpdatedLog = (
  tokenId: bigint,
  subregistry: Address,
  logIndex = '0x0',
) => ({
  address: REGISTRY,
  blockNumber: '0x7b',
  logIndex,
  transactionHash: TX_HASH,
  topics: encodeEventTopics({
    abi: subregistryUpdatedEventSnippet,
    eventName: 'SubregistryUpdated',
    args: { tokenId, subregistry, sender: SENDER },
  }),
  data: '0x',
})

const clientReturning = (logs: unknown[]) =>
  ({
    request: async ({ method }: { method: string }) => {
      if (method === 'eth_getLogs') return logs
      throw new Error(`unexpected ${method}`)
    },
  }) as never

describe('getSubregistryHistory', () => {
  it('returns the updates of a label across token id versions', async () => {
    const v0 = tokenIdFor('rabbit', 0n)
    const v1 = tokenIdFor('rabbit', 1n)

    const history = await getSubregistryHistory(
      clientReturning([
        subregistryUpdatedLog(v0, SUBREGISTRY_A),
        subregistryUpdatedLog(v1, SUBREGISTRY_B, '0x2'),
      ]),
      { registryAddress: REGISTRY, label: 'rabbit' },
    )

    expect(history).toEqual([
      {
        tokenId: v0,
        subregistry: SUBREGISTRY_A,
        blockNumber: 123n,
        logIndex: 0,
        transactionHash: TX_HASH,
      },
      {
        tokenId: v1,
        subregistry: SUBREGISTRY_B,
        blockNumber: 123n,
        logIndex: 2,
        transactionHash: TX_HASH,
      },
    ])
  })

  it('leaves out updates of other labels', async () => {
    const history = await getSubregistryHistory(
      clientReturning([
        subregistryUpdatedLog(tokenIdFor('hare', 0n), SUBREGISTRY_A),
      ]),
      { registryAddress: REGISTRY, label: 'rabbit' },
    )

    expect(history).toEqual([])
  })
})
