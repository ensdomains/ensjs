import {
  type Address,
  encodeFunctionData,
  getAbiItem,
  toFunctionSelector,
  toHex,
  zeroAddress,
} from 'viem'
import { packetToBytes } from 'viem/ens'
import { describe, expect, it, vi } from 'vitest'
import { claimDnsName, claimDnsNameWriteParameters } from './claimDnsName.js'
import { getDnsDefaultResolver } from './getDnsDefaultResolver.js'

const registrarAddress = '0x1111111111111111111111111111111111111111' as Address
const resolverAddress = '0x2222222222222222222222222222222222222222' as Address
const subregistryAddress =
  '0x4444444444444444444444444444444444444444' as Address
const dnsImportData = [{ rrset: '0x0102', sig: '0x0304' } as const]
const name = 'example.com'

const client = {
  account: { address: '0x3333333333333333333333333333333333333333' },
  chain: { id: 1 },
} as unknown as Parameters<typeof claimDnsNameWriteParameters>[0]

describe('claimDnsNameWriteParameters', () => {
  it('claims without a subregistry by default', () => {
    const params = claimDnsNameWriteParameters(client, {
      registrarAddress,
      name,
      dnsImportData,
      resolverAddress,
    })

    expect(params.address).toBe(registrarAddress)
    expect(params.functionName).toBe('claim')
    expect(params.args).toEqual([
      toHex(packetToBytes(name)),
      zeroAddress,
      resolverAddress,
      dnsImportData,
    ])
  })

  it('passes a subregistry', () => {
    const params = claimDnsNameWriteParameters(client, {
      registrarAddress,
      name,
      dnsImportData,
      resolverAddress,
      subregistryAddress,
    })

    expect(params.args[1]).toBe(subregistryAddress)
  })

  it('encodes the selector of the registrar', () => {
    const params = claimDnsNameWriteParameters(client, {
      registrarAddress,
      name,
      dnsImportData,
      resolverAddress,
    })
    const selector = toFunctionSelector(
      'claim(bytes,address,address,(bytes,bytes)[])',
    )

    expect(
      toFunctionSelector(getAbiItem({ abi: params.abi, name: 'claim' })),
    ).toBe(selector)
    expect(encodeFunctionData(params).slice(0, 10)).toBe(selector)
  })
})

describe('claimDnsName', () => {
  it('sends the claim through the writeContract action of the client', async () => {
    const writeContract = vi.fn().mockResolvedValue('0xhash')

    const hash = await claimDnsName(
      { ...client, writeContract } as unknown as typeof client,
      { registrarAddress, name, dnsImportData, resolverAddress },
    )

    expect(hash).toBe('0xhash')
    expect(writeContract).toHaveBeenCalledWith(
      expect.objectContaining({
        address: registrarAddress,
        functionName: 'claim',
        args: [
          toHex(packetToBytes(name)),
          zeroAddress,
          resolverAddress,
          dnsImportData,
        ],
      }),
    )
  })
})

describe('getDnsDefaultResolver', () => {
  it('reads defaultResolver from the registrar', async () => {
    const readContract = vi.fn().mockResolvedValue(resolverAddress)

    const result = await getDnsDefaultResolver(
      { readContract } as unknown as Parameters<
        typeof getDnsDefaultResolver
      >[0],
      { registrarAddress },
    )

    expect(result).toBe(resolverAddress)
    expect(readContract).toHaveBeenCalledWith(
      expect.objectContaining({
        address: registrarAddress,
        functionName: 'defaultResolver',
      }),
    )
  })
})
