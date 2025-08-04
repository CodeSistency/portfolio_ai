// API Types for AI Chatbot Backend Integration

export interface VideoMetadata {
  fps: number;
  endOffset: string;
  startOffset: string;
}

export interface InlineData {
  displayName: string;
  data: string;
  mimeType: string;
}

export interface FileData {
  displayName: string;
  fileUri: string;
  mimeType: string;
}

export interface CodeExecutionResult {
  outcome: string;
  output: string;
}

export interface ExecutableCode {
  code: string;
  language: string;
}

export interface FunctionCall {
  id: string;
  args: Record<string, any>;
  name: string;
}

export interface FunctionResponse {
  willContinue: boolean;
  scheduling: string;
  id: string;
  name: string;
  response: Record<string, any>;
}

export interface MessagePart {
  videoMetadata?: VideoMetadata;
  thought?: boolean;
  inlineData?: InlineData;
  fileData?: FileData;
  thoughtSignature?: string;
  codeExecutionResult?: CodeExecutionResult;
  executableCode?: ExecutableCode;
  functionCall?: FunctionCall;
  functionResponse?: FunctionResponse;
  text?: string;
}

export interface MessageContent {
  parts: MessagePart[];
  role: string;
}

export interface GroundingChunk {
  retrievedContext?: {
    ragChunk?: {
      pageSpan: {
        firstPage: number;
        lastPage: number;
      };
      text: string;
    };
    text: string;
    title: string;
    uri: string;
  };
  web?: {
    domain: string;
    title: string;
    uri: string;
  };
}

export interface GroundingSupport {
  confidenceScores: number[];
  groundingChunkIndices: number[];
  segment: {
    endIndex: number;
    partIndex: number;
    startIndex: number;
    text: string;
  };
}

export interface GroundingMetadata {
  groundingChunks: GroundingChunk[];
  groundingSupports: GroundingSupport[];
  retrievalMetadata?: {
    googleSearchDynamicRetrievalScore: number;
  };
  retrievalQueries?: string[];
  searchEntryPoint?: {
    renderedContent: string;
    sdkBlob: string;
  };
  webSearchQueries?: string[];
}

export interface UsageMetadata {
  cacheTokensDetails: Array<{
    modality: string;
    tokenCount: number;
  }>;
  cachedContentTokenCount: number;
  candidatesTokenCount: number;
  candidatesTokensDetails: Array<{
    modality: string;
    tokenCount: number;
  }>;
  promptTokenCount: number;
  promptTokensDetails: Array<{
    modality: string;
    tokenCount: number;
  }>;
  thoughtsTokenCount: number;
  toolUsePromptTokenCount: number;
  toolUsePromptTokensDetails: Array<{
    modality: string;
    tokenCount: number;
  }>;
  totalTokenCount: number;
  trafficType: string;
}

export interface Actions {
  skipSummarization?: boolean;
  stateDelta?: Record<string, any>;
  artifactDelta?: Record<string, number>;
  transferToAgent?: string;
  escalate?: boolean;
  requestedAuthConfigs?: Record<string, any>;
}

export interface ChatEvent {
  content: MessageContent;
  groundingMetadata?: GroundingMetadata;
  partial?: boolean;
  turnComplete?: boolean;
  errorCode?: string;
  errorMessage?: string;
  interrupted?: boolean;
  customMetadata?: Record<string, any>;
  usageMetadata?: UsageMetadata;
  invocationId: string;
  author: string;
  actions?: Actions;
  longRunningToolIds?: string[];
  branch: string;
  id: string;
  timestamp: number;
}

// Request/Response Types
export interface CreateSessionRequest {
  state: Record<string, any>;
  events: ChatEvent[];
}

export interface CreateSessionResponse {
  // The backend returns 'id' not 'sessionId'
  id: string;
  appName: string;
  userId: string;
  state: Record<string, any>;
  events: ChatEvent[];
  lastUpdateTime: number;
}

export interface RunRequest {
  appName: string;
  userId: string;
  sessionId: string;
  newMessage: MessageContent;
  streaming?: boolean;
  stateDelta?: Record<string, any>;
}

export interface RunResponse {
  // The backend returns an array of events directly, not wrapped in an 'events' property
  [key: number]: ChatEvent;
  length: number;
}

export interface ErrorResponse {
  detail: Array<{
    loc: (string | number)[];
    msg: string;
    type: string;
  }>;
}

// Chat Message Types for UI
export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  isLoading?: boolean;
  error?: string;
  events?: ChatEvent[]; // Store original events for rich display
}

export interface ChatSession {
  id: string;
  appName: string;
  userId: string;
  messages: ChatMessage[];
  createdAt: Date;
} 