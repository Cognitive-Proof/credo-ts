import { W3cJsonLdCredentialSigningNotSupportedError } from '@credo-ts/core'
import { DidCommCredentialProblemReportReason } from '../../../models/DidCommCredentialProblemReportReason'
import { DidCommCredentialV2ProblemReportError } from '../errors/DidCommCredentialV2ProblemReportError'

/**
 * Runs an automatic response to a holder's proposal or request. When the issuer can't sign the JSON-LD credential the
 * holder asked for, nobody is there to negotiate, so the failure becomes an `issuance-abandoned` problem report to the
 * holder instead of an error the dispatcher only logs, which would leave the exchange stalled. The signing error is kept
 * as the cause. A call to `acceptProposal` or `acceptRequest` still throws the signing error itself, so the issuer can
 * negotiate.
 */
export async function withIssuanceProblemReport<T>(autoRespond: () => Promise<T>): Promise<T> {
  try {
    return await autoRespond()
  } catch (error) {
    if (error instanceof W3cJsonLdCredentialSigningNotSupportedError) {
      throw new DidCommCredentialV2ProblemReportError(error.message, {
        problemCode: DidCommCredentialProblemReportReason.IssuanceAbandoned,
        cause: error,
      })
    }
    throw error
  }
}
