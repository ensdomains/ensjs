import { type Address, getAddress } from 'viem'
import {
  DnsDnssecVerificationFailedError,
  DnsInvalidAddressChecksumError,
  DnsInvalidTxtRecordError,
  DnsNoTxtRecordError,
  DnsResponseStatusError,
} from '../../errors/dns.js'
import { UnsupportedNameTypeError } from '../../errors/general.js'
import { getDnsTxtRecords } from '../../utils/dns/getDnsTxtRecords.js'
import { DnsRecordType, DnsResponseStatus } from '../../utils/dns/misc.js'
import { getNameType } from '../../utils/name/getNameType.js'
import type { Endpoint } from './types.js'

export type GetDnsOwnerParameters = {
  /** Name to get the owner for */
  name: string
  /** An RFC-1035 compatible DNS endpoint to use (default: `https://cloudflare-dns.com/dns-query`) */
  endpoint?: Endpoint
  /** Whether or not to throw errors */
  strict?: boolean
}

export type GetDnsOwnerReturnType = Address | null

export type GetDnsOwnerErrorType =
  | DnsDnssecVerificationFailedError
  | DnsInvalidAddressChecksumError
  | DnsInvalidTxtRecordError
  | DnsNoTxtRecordError
  | DnsResponseStatusError
  | UnsupportedNameTypeError
  | Error

const addressRecordRegex = /^a=0x[a-fA-F0-9]{40}$/

/**
 * Gets the DNS owner of a name, via DNS record lookup
 * @param parameters - {@link GetDnsOwnerParameters}
 * @returns Address of DNS owner. {@link GetDnsOwnerReturnType}
 *
 * @example
 * import { getDnsOwner } from '@ensdomains/ensjs/dns'
 *
 * const owner = await getDnsOwner({ name: 'ens.domains' })
 * // '0xb8c2C29ee19D8307cb7255e1Cd9CbDE883A267d5'
 */
export async function getDnsOwner({
  name,
  endpoint,
  strict,
}: GetDnsOwnerParameters): Promise<GetDnsOwnerReturnType> {
  const nameType = getNameType(name)

  if (nameType !== 'other-2ld')
    throw new UnsupportedNameTypeError({
      nameType,
      supportedNameTypes: ['other-2ld'],
    })

  try {
    const response = await getDnsTxtRecords({ name: `_ens.${name}`, endpoint })

    if (response.Status !== DnsResponseStatus.NOERROR)
      throw new DnsResponseStatusError({
        responseStatus: DnsResponseStatus[response.Status],
      })

    const txtRecords = response.Answer?.filter(
      (record) => record.type === DnsRecordType.TXT,
    ).map((record) => record.data?.replace(/^"(.*)"$/g, '$1'))
    // `_ens` can have other TXT records too. If several have an address, the DNS
    // registrar uses the first one in the signed order, which is sorted.
    const addressRecord =
      txtRecords
        ?.filter((record) => addressRecordRegex.test(record))
        .sort()[0] ?? txtRecords?.[0]

    if (response.AD === false)
      throw new DnsDnssecVerificationFailedError({
        record: addressRecord,
      })

    if (addressRecord === undefined) throw new DnsNoTxtRecordError()

    if (!addressRecordRegex.test(addressRecord))
      throw new DnsInvalidTxtRecordError({ record: addressRecord })

    const address = addressRecord.slice(2)
    const checksumAddress = getAddress(address)

    if (address !== checksumAddress)
      throw new DnsInvalidAddressChecksumError({ address })

    return checksumAddress
  } catch (error) {
    if (!strict) return null
    throw error
  }
}
