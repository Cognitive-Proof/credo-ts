---
'@credo-ts/core': minor
---

`sdJwtVc.verify` rejects an SD-JWT VC presentation whose key binding JWT is older than 5 minutes, on top of the `validitySkewSeconds` of the agent. This applies when `keyBinding` is provided, and so also to presentations received over OpenID4VP and DIDComm. Set `keyBindingMaxAgeSeconds` in the options of the `SdJwtVcModule` to change the maximum age, or to `false` to not check it. `keyBinding.maxAgeSeconds` overrides it for one `sdJwtVc.verify` call. Set it to `false` to verify a stored presentation again.
