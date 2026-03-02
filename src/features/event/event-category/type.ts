export type typeDataEventCategoryEvent = {
  id: string;
  name: string;
};

export type typeDataEventCategory = {
  id: string;
  event_id?: string;
  name: string;
  price: number;
  max_participant?: number | null;
  description: string | null;
  created_at: string;
  updated_at: string;
  event?: typeDataEventCategoryEvent;
};

export type typeDataEventCategoryMeta = {
  page: number;
  limit: number;
  total: number;
  total_page: number;
};

export type typeDataEventCategoryListResponse = {
  status: number;
  message: string;
  data: typeDataEventCategory[];
  meta: typeDataEventCategoryMeta;
};

export type typeDataEventCategoryDetailResponse = {
  status: number;
  message: string;
  data: typeDataEventCategory;
};

export type typeDataCreateEventCategoryPayload = {
  event_id: string;
  name: string;
  price?: number;
  max_participant?: number;
  description?: string;
};

export type typeDataUpdateEventCategoryPayload = {
  event_id?: string;
  name?: string;
  price?: number;
  max_participant?: number;
  description?: string;
};
