---
'@credo-ts/didcomm': patch
---

A Basic Message 2.0 message now carries the `lang` header, `en` unless another language is set, as Basic Message 1.0 carries its `~l10n` locale. The protocol says the message SHOULD give its language. Before this, messages sent through `basicMessages.sendMessage` had no `lang`.
