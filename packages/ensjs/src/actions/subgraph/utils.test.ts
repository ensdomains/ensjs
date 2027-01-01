import { labelhash, namehash } from 'viem'
import { describe, expect, it } from 'vitest'
import type { SubgraphDomain } from './fragments.js'
import { makeNameObject } from './utils.js'

const OWNER = '0xb8c2c29ee19d8307cb7255e1cd9cbde883a267d5'

const domainWith = (
  wrappedDomain: SubgraphDomain['wrappedDomain'],
): SubgraphDomain => ({
  id: namehash('sub.test.eth'),
  name: 'sub.test.eth',
  labelName: 'sub',
  labelhash: labelhash('sub'),
  isMigrated: true,
  parent: { name: 'test.eth' },
  createdAt: '1700000000',
  owner: { id: OWNER },
  wrappedDomain,
})

describe('makeNameObject', () => {
  it('decodes fuses of a wrapped name with no fuses burned', () => {
    const { fuses, expiryDate } = makeNameObject(
      domainWith({ fuses: 0, expiryDate: '1800000000' }),
    )

    expect(fuses?.child.CAN_DO_EVERYTHING).toBe(true)
    expect(fuses?.parent.PARENT_CANNOT_CONTROL).toBe(false)
    expect(expiryDate).toBeNull()
  })

  it('decodes burned fuses', () => {
    const { fuses, expiryDate } = makeNameObject(
      domainWith({ fuses: 65536, expiryDate: '1800000000' }),
    )

    expect(fuses?.parent.PARENT_CANNOT_CONTROL).toBe(true)
    expect(expiryDate?.value).toBe(1800000000000)
  })

  it('returns null fuses when the subgraph has none', () => {
    expect(
      makeNameObject(domainWith({ fuses: null, expiryDate: '1800000000' }))
        .fuses,
    ).toBeNull()
    expect(makeNameObject(domainWith(undefined)).fuses).toBeNull()
  })
})
