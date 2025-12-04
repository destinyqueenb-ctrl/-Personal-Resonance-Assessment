
export enum Role {
  USER = 'user',
  MODEL = 'model',
}

export interface SonicScoreProps {
  foundation: string;
  creative: string;

  rest: string;
}

export interface FourElementScanProps {
  earth: string;
  water: string;
  air: string;
  fire: string;
}

export interface HarmonyDetail {
  area: string;
  amplify: string;
}
export interface DissonanceDetail {
  area: string;
  reinterpret: string;
}
export interface SilenceDetail {
  area: string;
  invite: string;
}
export interface FrequencyAnalysisProps {
  harmony: HarmonyDetail;
  dissonance: DissonanceDetail;
  silence: SilenceDetail;
}

export interface SonicArchitectureProps {
  core_problem: string;
  foundation_frequency: string;
  conversation_flow: string;
  harmony_metric: string;
}

export interface TeamSymphonyProps {
  score: string;
  dissonant_section: string;
  desired_harmony: string;
  diagnosis: string;
}

export interface Message {
  role: Role;
  content: string;
  isInitial?: boolean;
  isError?: boolean;
  sonicScore?: SonicScoreProps;
  fourElementScan?: FourElementScanProps;
  frequencyAnalysis?: FrequencyAnalysisProps;
  sonicArchitecture?: SonicArchitectureProps;
  teamSymphony?: TeamSymphonyProps;
}
