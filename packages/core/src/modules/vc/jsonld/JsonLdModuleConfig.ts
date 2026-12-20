import type { AgentContext } from '../../../agent/context/AgentContext'
import type { DidResolutionOptions } from '../../dids/types'
import type { DocumentLoader } from './jsonld'

export type DocumentLoaderOptions = {
  /**
   * Options to resolve DIDs with. The default document loader resolves a DID URL that names a verification method of
   * another type than a `publicKeyFormat` again in that format, see `createDefaultDocumentLoader`.
   */
  didResolutionOptions?: DidResolutionOptions
}

/**
 * Creates the document loader for an agent context. Credo passes `options` when it needs DIDs resolved in a certain
 * way, such as a verification method in the type a signature suite requires; a loader may ignore them.
 * `createDefaultDocumentLoader` takes them, unlike `defaultDocumentLoader`, whose second parameter is its additional
 * contexts.
 */
export type DocumentLoaderWithContext = (agentContext: AgentContext, options?: DocumentLoaderOptions) => DocumentLoader

export interface JsonLdModuleConfigOptions {
  /**
   * Document loader to use for resolving JSON-LD objects.
   *
   * @default {@link defaultDocumentLoader}
   */
  documentLoader: DocumentLoaderWithContext

  /**
   * Maximum size in bytes of a JSON-LD document fetched by the default document loader.
   *
   * @default the `maxResponseBytes` of the agent's `fetchLimits`
   */
  maxDocumentBytes?: number
}

export class JsonLdModuleConfig {
  private options: JsonLdModuleConfigOptions

  public constructor(options: JsonLdModuleConfigOptions) {
    this.options = options
  }

  public get documentLoader() {
    return this.options.documentLoader
  }

  public get maxDocumentBytes() {
    return this.options.maxDocumentBytes
  }
}
