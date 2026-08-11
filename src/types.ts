export type Language = 'ar' | 'en';
export type Theme = 'dark' | 'light' | 'system';

export interface MessageAlternative {
  tone: string;
  message: string;
}

export interface GenerateResponse {
  message: string;
  alternatives: MessageAlternative[];
  suggestions?: string[];
}

export interface AnalyzeResponse {
  scores: {
    clarity: number;
    politeness: number;
    confidence: number;
    professionalism: number;
  };
  issues: string[];
  improvedMessage: string;
}

export interface HistoryItem {
  id: string;
  date: number;
  situation: string;
  category: string;
  result: GenerateResponse;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
