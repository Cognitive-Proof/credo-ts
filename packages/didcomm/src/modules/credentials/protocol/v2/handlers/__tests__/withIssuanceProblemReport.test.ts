import { W3cJsonLdCredentialSigningNotSupportedError } from '../../../../../../../../core/src/modules/vc'
import { DidCommCredentialProblemReportReason } from '../../../../models'
import { DidCommCredentialV2ProblemReportError } from '../../errors/DidCommCredentialV2ProblemReportError'
import { DidCommCredentialV2ProblemReportMessage } from '../../messages'
import { withIssuanceProblemReport } from '../withIssuanceProblemReport'

describe('withIssuanceProblemReport', () => {
  it('returns the result of the automatic response', async () => {
    await expect(withIssuanceProblemReport(async () => 'offer')).resolves.toBe('offer')
  })

  it('turns a JSON-LD signing error into an issuance-abandoned problem report', async () => {
    const signingError = new W3cJsonLdCredentialSigningNotSupportedError(
      'Missing verification method for key type Ed25519VerificationKey2020',
      'no-compatible-verification-method'
    )

    const error = await withIssuanceProblemReport(async () => {
      throw signingError
    }).catch((error) => error)

    expect(error).toBeInstanceOf(DidCommCredentialV2ProblemReportError)
    expect(error.cause).toBe(signingError)
    expect(error.problemReport).toBeInstanceOf(DidCommCredentialV2ProblemReportMessage)
    expect(error.problemReport.description).toEqual({
      en: 'Missing verification method for key type Ed25519VerificationKey2020',
      code: DidCommCredentialProblemReportReason.IssuanceAbandoned,
    })
  })

  it('rethrows other errors as they are', async () => {
    const otherError = new Error('storage unavailable')

    await expect(
      withIssuanceProblemReport(async () => {
        throw otherError
      })
    ).rejects.toBe(otherError)
  })
})
