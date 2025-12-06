import OpenAI from 'openai';
import { SYSTEM_PROMPT } from './prompts';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatResponse {
  message: string;
  error?: string;
}

class AIClient {
  private openai: OpenAI | null = null;
  private provider: 'openai' | 'local';
  private localRouterUrl: string;

  constructor() {
    this.provider = (process.env.AI_PROVIDER as 'openai' | 'local') || 'openai';
    this.localRouterUrl = process.env.PSRA_LOCAL_ROUTER_URL || '';

    if (this.provider === 'openai' && process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }
  }

  async chat(messages: ChatMessage[]): Promise<ChatResponse> {
    try {
      // Prepend system prompt
      const fullMessages: ChatMessage[] = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages,
      ];

      if (this.provider === 'local' && this.localRouterUrl) {
        return await this.chatLocal(fullMessages);
      } else if (this.provider === 'openai' && this.openai) {
        return await this.chatOpenAI(fullMessages);
      } else {
        return {
          message: '',
          error: 'AI is niet geconfigureerd. Neem contact op met de beheerder.',
        };
      }
    } catch (error) {
      console.error('AI Chat Error:', error);
      return {
        message: '',
        error: 'Er is een fout opgetreden bij het verwerken van uw vraag. Probeer het later opnieuw.',
      };
    }
  }

  private async chatOpenAI(messages: ChatMessage[]): Promise<ChatResponse> {
    if (!this.openai) {
      return {
        message: '',
        error: 'OpenAI is niet geconfigureerd.',
      };
    }

    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
      temperature: 0.7,
      max_tokens: 1000,
    });

    const responseMessage = completion.choices[0]?.message?.content || '';

    return {
      message: responseMessage,
    };
  }

  private async chatLocal(messages: ChatMessage[]): Promise<ChatResponse> {
    const response = await fetch(this.localRouterUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages }),
    });

    if (!response.ok) {
      throw new Error(`Local router returned ${response.status}`);
    }

    const data = await response.json();
    return {
      message: data.message || '',
    };
  }
}

export const aiClient = new AIClient();
