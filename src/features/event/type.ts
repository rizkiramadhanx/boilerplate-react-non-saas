export type typeDataEvent = {
  id: string;
  name: string;
  date: string;
  address: string;
  address_url: string | null;
  image_background: string | null;
  description: string | null;
  brochure: string | null;
  created_at: string;
  updated_at: string;
};

export type typeDataEventMeta = {
  page: number;
  limit: number;
  total: number;
  total_page: number;
};

export type typeDataEventListResponse = {
  status: number;
  message: string;
  data: typeDataEvent[];
  meta: typeDataEventMeta;
};

export type typeDataEventDetailResponse = {
  status: number;
  message: string;
  data: typeDataEvent;
};

export type typeDataCreateEventPayload = {
  name: string;
  date: string;
  address: string;
  address_url?: string;
  description?: string;
  image_background?: File | string | null;
  brochure?: File | string | null;
};

export type typeDataUpdateEventPayload = {
  name?: string;
  date?: string;
  address?: string;
  address_url?: string;
  description?: string;
  image_background?: File | string | null;
  brochure?: File | string | null;
};
