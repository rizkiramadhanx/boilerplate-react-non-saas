export type Assessment = {
  id: string;
  event_category_id: string;
  name: string;
  value: number[];
  created_at: string;
  updated_at: string;
};

export type AssessmentListResponse = {
  message: string;
  code: number;
  status: string;
  data: Assessment[];
};

export type AssessmentCreatePayload = {
  name?: string;
  value?: number[];
};

export type AssessmentUpdatePayload = {
  name?: string;
  value?: number[];
};

export type AssessmentCreateResponse = {
  message: string;
  code: number;
  status: string;
  data: Assessment;
};

export type AssessmentProcessResponse = {
  message: string;
  code: number;
  status: string;
  data: Array<{
    participant_id: string;
    position: number;
    total_skor: number;
    ranking: number;
    name: string;
  }>;
};
