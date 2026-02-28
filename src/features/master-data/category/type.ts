export type typeDataCategory = {
  id: string;
  name: string;
  outlet_id: string;
  created_at: string;
  updated_at: string;
};

export type typeDataCategoryMeta = {
  page: number;
  limit: number;
  total: number;
  total_page: number;
};

export type typeDataCategoryListResponse = {
  status: number;
  message: string;
  data: typeDataCategory[];
  meta: typeDataCategoryMeta;
};

export type typeDataCategoryDetailResponse = {
  status: number;
  message: string;
  data: typeDataCategory;
};

export type typeDataCreateCategoryPayload = {
  name: string;
};

export type typeDataUpdateCategoryPayload = {
  name?: string;
};
