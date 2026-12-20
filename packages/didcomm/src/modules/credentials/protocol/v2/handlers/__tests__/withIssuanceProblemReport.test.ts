import { W3cJsonLdCredentialSigningNotSupportedError } from '../../../../../../../../core/src/modules/vc'
import { getAgentContext } from '../../../../../../../../core/tests/helpers'
import { DidCommCredentialProblemReportReason } from '../../../../models'
import { DidCommCredentialV2ProblemReportError } from '../../errors/DidCommCredentialV2ProblemReportError'
import { DidCommCredentialV2ProblemReportMessage } from '../../messages'
import { withIssuanceProblemReport } from '../withIssuanceProblemReport'

describe('withIssuanceProblemReport', () => {
  const agentContext = getAgentContext()

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns the result of the automatic response', async () => {
    await expect(withIssuanceProblemReport(agentContext, async () => 'credential')).resolves.toBe('credential')
  })

  it('turns a JSON-LD signing error into an issuance-abandoned problem report without its details', async () => {
    const warn = vi.spyOn(agentContext.config.logger, 'warn')
    const signingError = new W3cJsonLdCredentialSigningNotSupportedError(
      'Missing verification method for key type Ed25519VerificationKey2020',
      'no-compatible-verification-method'
    )

    const error = await withIssuanceProblemReport(agentContext, async () => {
      throw signingError
    }).catch((error) => error)

    expect(error).toBeInstanceOf(DidCommCredentialV2ProblemReportError)
    expect(error.problemReport).toBeInstanceOf(DidCommCredentialV2ProblemReportMessage)
    expect(error.problemReport.description).toEqual({
      en: 'The issuer is unable to issue the requested credential',
      code: DidCommCredentialProblemReportReason.IssuanceAbandoned,
    })
    expect(JSON.stringify(error.problemReport.toJSON())).not.toContain('Ed25519VerificationKey2020')
    expect(warn).toHaveBeenCalledWith(expect.any(String), {
      reason: 'no-compatible-verification-method',
      error: signingError,
    })
  })

  it('rethrows other errors as they are', async () => {
    const otherError = new Error('storage unavailable')

    await expect(
      withIssuanceProblemReport(agentContext, async () => {
        throw otherError
      })
    ).rejects.toBe(otherError)
  })
})
