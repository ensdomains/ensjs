/** @module dns */

export {
  type ClaimDnsNameErrorType,
  type ClaimDnsNameParameters,
  type ClaimDnsNameReturnType,
  type ClaimDnsNameWriteParametersParameters,
  type ClaimDnsNameWriteParametersReturnType,
  claimDnsName,
  claimDnsNameWriteParameters,
} from './actions/dns/claimDnsName.js'
export {
  type GetDnsDefaultResolverErrorType,
  type GetDnsDefaultResolverParameters,
  type GetDnsDefaultResolverReadParametersParameters,
  type GetDnsDefaultResolverReadParametersReturnType,
  type GetDnsDefaultResolverReturnType,
  getDnsDefaultResolver,
  getDnsDefaultResolverReadParameters,
} from './actions/dns/getDnsDefaultResolver.js'
export {
  type GetDnsImportDataErrorType,
  type GetDnsImportDataParameters,
  type GetDnsImportDataReturnType,
  getDnsImportData,
} from './actions/dns/getDnsImportData.js'
export {
  type GetDnsOffchainDataErrorType,
  type GetDnsOffchainDataParameters,
  type GetDnsOffchainDataReturnType,
  getDnsOffchainData,
} from './actions/dns/getDnsOffchainData.js'
export {
  type GetDnsOwnerErrorType,
  type GetDnsOwnerParameters,
  type GetDnsOwnerReturnType,
  getDnsOwner,
} from './actions/dns/getDnsOwner.js'
export {
  type ImportDnsNameDataParameters,
  type ImportDnsNameDataReturnType,
  type ImportDnsNameErrorType,
  type ImportDnsNameParameters,
  type ImportDnsNameReturnType,
  importDnsName,
} from './actions/dns/importDnsName.js'
export {
  type IsDnsPublicSuffixErrorType,
  type IsDnsPublicSuffixParameters,
  type IsDnsPublicSuffixReturnType,
  isDnsPublicSuffix,
} from './actions/dns/isDnsPublicSuffix.js'
export type { Endpoint } from './actions/dns/types.js'
