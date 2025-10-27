
export interface PromptItem {
  id: string;
  title: string;
  text: string;
}

export type LoadingState = {
  active: boolean;
  message: string;
};

export type EnhancementType = 'enlarge' | 'fix';