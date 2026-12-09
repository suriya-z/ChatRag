export type SupportedProvider = 'openai' | 'openrouter' | 'groq';

type ModelListConfig<M> = {
  provider: string;
  openaiModels?: M[];
  openrouterModels?: M[];
  groqModels?: M[];
};

/**
 * The models to offer for the configured provider. A provider the app does not
 * support falls back to OpenRouter (the app default) so the list is never empty.
 */
export function selectModelsForProvider<M>(config: ModelListConfig<M>): { provider: SupportedProvider; models: M[] } {
  if (config.provider === 'openai') return { provider: 'openai', models: config.openaiModels ?? [] };
  if (config.provider === 'groq') return { provider: 'groq', models: config.groqModels ?? [] };
  return { provider: 'openrouter', models: config.openrouterModels ?? [] };
}
