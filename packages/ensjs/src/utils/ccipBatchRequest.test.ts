import type { RequestListener } from 'node:http'
import { universalResolverErrors } from '@ensdomains/ensjs-abi/universalResolver'
import { decodeErrorResult } from 'viem'
import { expect, it, vi } from 'vitest'
import { createHttpServer } from '../test/createHttpServer.js'
import { ccipBatchRequest } from './ccipBatchRequest.js'

it('returns array of responses', async () => {
  const handler = vi.fn<RequestListener>().mockImplementation((_, res) => {
    res.writeHead(200, {
      'Content-Type': 'application/json',
    })
    res.end(JSON.stringify({ data: '0xdeadbeef' }))
  })
  const { url } = await createHttpServer(handler)
  const items = [
    ['0x8464135c8F25Da09e49BC8782676a84730C318bC', [url], '0xdeadbeef01'],
    ['0x8464135c8F25Da09e49BC8782676a84730C318bC', [url], '0xdeadbeef02'],
    ['0x8464135c8F25Da09e49BC8782676a84730C318bC', [url], '0xdeadbeef03'],
  ] as const
  const result = await ccipBatchRequest(items)
  expect(handler).toHaveBeenCalledTimes(3)
  expect(result).toMatchInlineSnapshot(`
    [
      [
        false,
        false,
        false,
      ],
      [
        "0xdeadbeef",
        "0xdeadbeef",
        "0xdeadbeef",
      ],
    ]
  `)
  // await close()
})
it('removes duplicate requests', async () => {
  const handler = vi.fn<RequestListener>().mockImplementation((_, res) => {
    res.writeHead(200, {
      'Content-Type': 'application/json',
    })
    res.end(JSON.stringify({ data: '0xdeadbeef' }))
  })
  const { url } = await createHttpServer(handler)
  const items = [
    ['0x8464135c8F25Da09e49BC8782676a84730C318bC', [url], '0xdeadbeef'],
    ['0x8464135c8F25Da09e49BC8782676a84730C318bC', [url], '0xdeadbeef'],
    ['0x8464135c8F25Da09e49BC8782676a84730C318bC', [url], '0xdeadbeef'],
  ] as const
  const result = await ccipBatchRequest(items)
  expect(handler).toHaveBeenCalledTimes(1)
  expect(result).toMatchInlineSnapshot(`
    [
      [
        false,
        false,
        false,
      ],
      [
        "0xdeadbeef",
        "0xdeadbeef",
        "0xdeadbeef",
      ],
    ]
  `)
  // await close()
})
it('handles and correctly returns HttpRequestError', async () => {
  const handler = vi.fn<RequestListener>().mockImplementation((_, res) => {
    res.writeHead(404)
    res.end()
  })
  const { url } = await createHttpServer(handler)
  const items = [
    ['0x8464135c8F25Da09e49BC8782676a84730C318bC', [url], '0xdeadbeef'],
  ] as const
  const result = await ccipBatchRequest(items)
  expect(result[0]).toEqual([true])
  // The Universal Resolver only passes on ENSIP-21 `HttpError(uint16,string)`
  expect(
    decodeErrorResult({ abi: universalResolverErrors, data: result[1][0] }),
  ).toMatchObject({ errorName: 'HttpError', args: [404, 'Not Found'] })
  // await close()
})
it('handles and correctly returns misc. error', async () => {
  const handler = vi.fn<RequestListener>().mockImplementation((_, res) => {
    res.writeHead(200, {
      'Content-Type': 'application/json',
    })
    res.end('invalid json')
  })

  const { url } = await createHttpServer(handler)

  const items = [
    ['0x8464135c8F25Da09e49BC8782676a84730C318bC', [url], '0xdeadbeef'],
  ] as const

  const result = await ccipBatchRequest(items)

  expect(result[0]).toEqual([true])
  expect(
    decodeErrorResult({ abi: universalResolverErrors, data: result[1][0] }),
  ).toMatchObject({
    errorName: 'HttpError',
    args: [500, `Unexpected token 'i', "invalid json" is not valid JSON`],
  })
})
