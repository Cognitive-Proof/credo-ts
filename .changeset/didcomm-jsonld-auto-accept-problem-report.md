---
'@credo-ts/didcomm': patch
---

When an issuer automatically responds to a credential proposal or request (Issue Credential 2.0) and can't sign the JSON-LD credential the holder asked for, it now sends the holder an `issuance-abandoned` problem report, and the holder's exchange moves to `abandoned`. Before, the `W3cJsonLdCredentialSigningNotSupportedError` was only logged, so the exchange stalled. Calling `acceptProposal` or `acceptRequest` yourself still throws that error, so the issuer can negotiate. `DidCommProblemReportError` takes an optional `cause`.
