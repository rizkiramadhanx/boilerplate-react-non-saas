export type typeDataRegistrationEventCategory = {
  id: string;
  name: string;
};

export type typeDataRegistrationEvent = {
  id: string;
  event_category_id: string;
  name: string;
  phone: string;
  expired_at: string | null;
  time_reregistration: string | null;
  status: string;
  created_at: string;
  updated_at: string;
  event_category?: typeDataRegistrationEventCategory;
};

export type typeDataRegistrationEventMeta = {
  page: number;
  limit: number;
  total: number;
  total_page: number;
};

export type typeDataRegistrationEventListResponse = {
  status: number;
  message: string;
  data: typeDataRegistrationEvent[];
  meta: typeDataRegistrationEventMeta;
};

export type typeDataRegistrationEventDetailResponse = {
  status: number;
  message: string;
  data: typeDataRegistrationEvent;
};

export type typeDataCreateRegistrationEventPayload = {
  event_category_id: string;
  name: string;
  phone: string;
  expired_at?: string;
  time_reregistration?: string;
  status?: string;
};

export type typeDataUpdateRegistrationEventPayload = {
  event_category_id?: string;
  name?: string;
  phone?: string;
  expired_at?: string;
  time_reregistration?: string;
  status?: string;
};
