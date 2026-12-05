export interface ChatMessage {
  id?: number | string;
  content: string;
  message?: string;
  senderEmail?: string;
  senderName?: string;
  role?: 'user' | 'assistant' | string;
  messageType?: 'USER' | 'AI' | 'ASSISTANT' | string;
  createdAt?: string;
}

export type StudyMode = 'STRICT_NOTES' | 'NOTES_AND_WEB' | 'WEB_ONLY';

export type WebSocketMessageType = 'CHUNK' | 'DONE' | 'CHAT' | 'ERROR' | 'TYPING';

export interface WebSocketMessagePayload {
  type: WebSocketMessageType;
  id?: number | string;
  content?: string;
  message?: string;
  senderEmail?: string;
  senderName?: string;
  role?: string;
  messageType?: string;
  studyMode?: StudyMode;
  createdAt?: string;
}
