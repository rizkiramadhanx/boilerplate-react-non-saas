export type ParticipantEventCategory = {
  id: string;
  name: string;
};

export type Participant = {
  id: string;
  event_category_id: string;
  name: string;
  bird_name: string;
  address: string;
  score: number;
  position: number | null;
  ranking?: number | null;
  created_at: string;
  updated_at: string;
  event_category?: ParticipantEventCategory;
};

export type ParticipantsByEventGroup = {
  event_category: ParticipantEventCategory;
  data: Participant[];
};

export type ParticipantsByEventResponse = {
  message: string;
  code: number;
  status: string;
  data: ParticipantsByEventGroup[];
};

export type ParticipantDetailResponse = {
  message: string;
  code: number;
  status: string;
  data: Participant;
};

export type ParticipantUpdatePayload = {
  event_category_id?: string;
  name?: string;
  bird_name?: string;
  address?: string;
  position?: number | null;
  ranking?: number | null;
};
