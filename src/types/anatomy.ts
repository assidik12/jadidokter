export type EducationLevel = "SMP" | "SMA";

export type GameMode = "EXPLORE" | "QUIZ";

export type QuestionType = "PIN_3D" | "CASE_MCQ";

export type HotspotCategory =
  | "CHAMBER"
  | "VESSEL"
  | "VALVE"
  | "SEPTUM"
  | "CIRCULATION"
  | "SKULL"
  | "THORAX"
  | "SPINE"
  | "LIMB"
  | "JOINT"
  | "MUSCLE_TYPE"
  | "MUSCLE_MAJOR"
  | "UPPER_AIRWAY"
  | "LOWER_AIRWAY"
  | "LUNG_ALVEOLI"
  | "VENTILATION"
  | "GI_UPPER"
  | "GI_LOWER"
  | "GI_ACCESSORY"
  | "BRAIN"
  | "SPINAL_CNS"
  | "PNS_CRANIAL"
  | "RENAL"
  | "NEPHRON"
  | "URINARY_TRACT"
  | "ENDOCRINE_HEAD"
  | "ENDOCRINE_NECK"
  | "ENDOCRINE_ABDOMEN"
  | "REPRO_MALE"
  | "REPRO_FEMALE"
  | "LYMPHATIC"
  | "SKIN_LAYER"
  | "BODY_REGION";

export type ReproViewFilter = "ALL" | "MALE" | "FEMALE";

export type BloodFlowType = "OXYGENATED" | "DEOXYGENATED" | "STRUCTURAL";

export interface CameraPosition {
  position: [number, number, number];
  target: [number, number, number];
}

export interface OrganHotspotDTO {
  id: string;
  meshName: string;
  nameId: string;
  nameLatin: string;
  summarySmp: string;
  summarySma: string;
  cameraPosJson: CameraPosition;
  category?: HotspotCategory;
  bloodType?: BloodFlowType;
  abbreviation?: string;
  physiologicalTag?: string;
}

export interface QuizQuestionDTO {
  id: string;
  questionText: string;
  type: QuestionType;
}

export interface QuizQuestionRecord extends QuizQuestionDTO {
  targetMeshName: string;
  explanationId: string;
}

export interface AnatomyModuleDTO {
  id: string;
  slug: string;
  titleId: string;
  glbUrl: string;
  difficulty: string;
  orderIndex: number;
}

export interface ModulePayloadResponse {
  module: AnatomyModuleDTO;
  hotspots: OrganHotspotDTO[];
  questions: QuizQuestionDTO[];
}

export interface QuizAnswerSubmission {
  qId: string;
  selectedMesh: string;
}

export interface QuizFeedbackItem {
  qId: string;
  isCorrect: boolean;
  selectedMesh: string;
  correctMesh: string;
  explanation: string;
}

export interface QuizSubmitResponse {
  score: number;
  correctCount: number;
  totalQuestions: number;
  xpEarned: number;
  badgeUnlocked: string | null;
  feedback: QuizFeedbackItem[];
}
