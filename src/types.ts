
export enum ProductivityAction {
  SUMMARIZE = 'Summarize',
  TASKS = 'Extract Tasks',
  REWRITE = 'Rewrite Professionally',
  ACTION_PLAN = 'Create Action Plan'
}

export interface FocusFlowHistory {
  id: string;
  timestamp: number;
  input: string;
  output: string;
  action: ProductivityAction;
}

export interface GeminiResponse {
  text: string;
  error?: string;
}

export interface Template {
  label: string;
  content: string;
}
