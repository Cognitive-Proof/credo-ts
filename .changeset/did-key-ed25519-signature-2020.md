---
'@credo-ts/core': patch
'@credo-ts/didcomm': patch
---

A did:key can now sign and verify with `Ed25519Signature2020`. `KeyDidResolver` takes the `publicKeyFormat` resolution option: an Ed25519 did:key resolves with an `Ed25519VerificationKey2018` method by default, and with an `Ed25519VerificationKey2020` method when asked; a format the key can't take gives the `unsupportedPublicKeyType` error. Where a linked data suite needs another method type than a DID first resolved to, Credo asks for that format: when signing, in the DIDComm JSON-LD issuer's method lookup, and when loading the verification method of a proof to verify (`JwsLinkedDataSignature` takes a `verificationMethodDocumentLoader` for this). The suites still accept only their own method type.

A custom JSON-LD document loader receives these options as the new second parameter of `DocumentLoaderWithContext`; `createDefaultDocumentLoader` takes them, for a loader that builds on the default one.
