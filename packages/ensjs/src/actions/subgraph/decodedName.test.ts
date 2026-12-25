import { labelhash } from 'viem'
import { afterEach, expect, it, vi } from 'vitest'
import { encodeLabelhash } from '../../utils/name/labels.js'
import getDecodedName from './getDecodedName.js'

const client = {
  chain: { subgraphs: { ens: { url: 'https://example.com/graphql' } } },
}
const name = `${encodeLabelhash(labelhash('test'))}.nick.eth`

const stubData = (data: unknown) =>
  vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ data })))

afterEach(() => {
  vi.unstubAllGlobals()
})

it('decodes labels when the subgraph has no domain for the name', async () => {
  stubData({ namehashLookup: null, labels0: [{ labelName: 'test' }] })

  await expect(getDecodedName(client, { name })).resolves.toBe('test.nick.eth')
})

it('returns null when neither the name nor its labels are known', async () => {
  stubData({ namehashLookup: null, labels0: [] })

  await expect(getDecodedName(client, { name })).resolves.toBeNull()
})
