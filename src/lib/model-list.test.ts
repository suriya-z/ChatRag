import { describe, it, expect } from 'vitest';
import { selectModelsForProvider } from './model-list';

const config = {
  openaiModels: [{ id: 'gpt-4.1', displayName: 'GPT-4.1' }],
  openrouterModels: [{ id: 'anthropic/claude-sonnet-4.5', displayName: 'Claude Sonnet 4.5' }],
  groqModels: [{ id: 'llama-3.3-70b', displayName: 'Llama 3.3 70B' }],
};

describe('model list for the configured provider', () => {
  it('lists the OpenAI models for the openai provider', () => {
    expect(selectModelsForProvider({ ...config, provider: 'openai' }).models.map(m => m.id)).toEqual(['gpt-4.1']);
  });

  it('lists the Groq models for the groq provider', () => {
    expect(selectModelsForProvider({ ...config, provider: 'groq' }).models.map(m => m.id)).toEqual(['llama-3.3-70b']);
  });

  it('falls back to the OpenRouter models when the provider is not supported', () => {
    const result = selectModelsForProvider({ ...config, provider: 'apimart' });
    expect(result.provider).toBe('openrouter');
    expect(result.models.map(m => m.id)).toEqual(['anthropic/claude-sonnet-4.5']);
  });
});
