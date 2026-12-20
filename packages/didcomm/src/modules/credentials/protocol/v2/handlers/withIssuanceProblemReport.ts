import { type AgentContext, W3cJsonLdCredentialSigningNotSupportedError } from '@credo-ts/core'
import { DidCommCredentialProblemReportReason } from '../../../models/DidCommCredentialProblemReportReason'
import { DidCommCredentialV2ProblemReportError } from '../errors/DidCommCredentialV2ProblemReportError'

/**
 * Runs an automatic response to a holder's request. When the issuer can't sign the JSON-LD credential the holder
 * requested, the issuer can't negotiate from `request-received`, so the failure becomes an `issuance-abandoned` problem
 * report to the holder instead of an error the dispatcher only logs, which would leave the exchange stalled. The signing
 * error is logged, and the holder only gets a generic description, so the issuer's signing setup isn't disclosed.
 */
export async function withIssuanceProblemReport<T>(
  agentContext: AgentContext,
  autoRespond: () => Promise<T>
): Promise<T> {
  try {
    return await autoRespond()
  } catch (error) {
    if (error instanceof W3cJsonLdCredentialSigningNotSupportedError) {
      agentContext.config.logger.warn('Unable to sign the requested JSON-LD credential, abandoning issuance', {
        reason: error.reason,
        error,
      })
      throw new DidCommCredentialV2ProblemReportError('The issuer is unable to issue the requested credential', {
        problemCode: DidCommCredentialProblemReportReason.IssuanceAbandoned,
      })
    }
    throw error
  }
}
