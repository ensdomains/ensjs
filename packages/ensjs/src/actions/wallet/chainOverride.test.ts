import {
  type Address,
  type Chain,
  createWalletClient,
  custom,
  encodeAbiParameters,
  type Hex,
} from 'viem'
import { mainnet, sepolia } from 'viem/chains'
import { expect, it } from 'vitest'
import { addEnsContracts } from '../../contracts/addEnsContracts.js'
import { importDnsName } from '../dns/importDnsName.js'
import { registerName } from './registrar/registerName.js'
import { setFuses } from './v1/nameWrapper/setFuses.js'
import { createSubname } from './v1/registry/createSubname.js'

const owner = '0x8e8Db5CcEF88cca9d624701Db544989C996E3216'
const chain = addEnsContracts(sepolia)

const createClient = (clientChain: Chain = addEnsContracts(mainnet)) => {
  const sent: { to: Address; data: Hex }[] = []
  const called: Address[] = []
  const client = createWalletClient({
    account: owner,
    chain: clientChain as typeof chain,
    transport: custom({
      request: async ({ method, params }) => {
        switch (method) {
          case 'eth_chainId':
            return `0x${sepolia.id.toString(16)}`
          case 'eth_call': // NameWrapper `getData` of the parent name
            called.push(params[0].to)
            return encodeAbiParameters(
              [{ type: 'address' }, { type: 'uint32' }, { type: 'uint64' }],
              [owner, 0, 0n],
            )
          case 'eth_sendTransaction':
            sent.push(params[0])
            return `0x${'11'.repeat(32)}`
          default:
            throw new Error(`unexpected method ${method}`)
        }
      },
    }),
  })
  return { client, sent, called }
}

it('setFuses uses the NameWrapper of the overridden chain', async () => {
  const { client, sent } = createClient()
  await setFuses(client, {
    name: 'test.eth',
    fuses: { named: ['CANNOT_UNWRAP'] },
    chain,
  })
  expect(sent[0].to).toBe(chain.contracts.ensNameWrapper.address)
})

it('createSubname uses the contracts of the overridden chain on the registry', async () => {
  const { client, sent } = createClient()
  await createSubname(client, {
    name: 'sub.test.eth',
    owner,
    contract: 'registry',
    chain,
  })
  expect(sent[0].to).toBe(chain.contracts.ensLegacyRegistry.address)
  expect(sent[0].data).toContain(
    chain.contracts.ensPublicResolver.address.slice(2).toLowerCase(),
  )
})

it('createSubname checks the parent and creates the subname on the NameWrapper of the overridden chain', async () => {
  const { client, sent, called } = createClient()
  await createSubname(client, {
    name: 'sub.test.eth',
    owner,
    contract: 'nameWrapper',
    chain,
  })
  expect(called).toEqual([chain.contracts.ensNameWrapper.address])
  expect(sent[0].to).toBe(chain.contracts.ensNameWrapper.address)
})

it('importDnsName uses the contracts of the overridden chain', async () => {
  const { client, sent } = createClient()
  await importDnsName(client, {
    name: 'example.com',
    dnsImportData: [],
    address: owner,
    chain,
  })
  expect(sent[0].to).toBe(chain.contracts.ensLegacyDnsRegistrar.address)
  expect(sent[0].data).toContain(
    chain.contracts.ensPublicResolver.address.slice(2).toLowerCase(),
  )
})

it('takes missing contracts from the client when the override is the same chain', async () => {
  const { client, sent } = createClient(chain)
  await createSubname(client, {
    name: 'sub.test.eth',
    owner,
    contract: 'registry',
    // `ensjs-query-core` passes only the id
    chain: { id: sepolia.id } as typeof chain,
  })
  expect(sent[0].to).toBe(chain.contracts.ensLegacyRegistry.address)
  expect(sent[0].data).toContain(
    chain.contracts.ensPublicResolver.address.slice(2).toLowerCase(),
  )
})

it('registerName works with only the id of the client chain', async () => {
  const { client, sent } = createClient(chain)
  await registerName(client, {
    label: 'test',
    owner,
    duration: 31536000,
    secret: `0x${'22'.repeat(32)}`,
    chain: { id: sepolia.id } as typeof chain,
  })
  expect(sent[0].to).toBe(chain.contracts.ensEthRegistrar.address)
  expect(sent[0].data).toContain(
    chain.contracts.usdc.address.slice(2).toLowerCase(),
  )
})

it('keeps the contracts of the override when it is the same chain', async () => {
  const { client, sent } = createClient(chain)
  const address = '0x1111111111111111111111111111111111111111'
  await setFuses(client, {
    name: 'test.eth',
    fuses: { named: ['CANNOT_UNWRAP'] },
    chain: {
      ...chain,
      contracts: { ...chain.contracts, ensNameWrapper: { address } },
    },
  })
  expect(sent[0].to).toBe(address)
})

it('does not use the contracts of the client for another chain', async () => {
  const { client } = createClient()
  await expect(
    setFuses(client, {
      name: 'test.eth',
      fuses: { named: ['CANNOT_UNWRAP'] },
      chain: sepolia as unknown as typeof chain,
    }),
  ).rejects.toThrow('does not support contract "ensNameWrapper"')
})
