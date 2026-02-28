export type typeDataProductCategory = {
  id: string;
  name: string;
};

export type typeDataProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  picture: string | null;
  hpp: number | null;
  stock: number;
  sku: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  outlet_id: string;
  category_id: string | null;
  category: typeDataProductCategory | null;
};

export type typeDataProductMeta = {
  page: number;
  limit: number;
  total: number;
  total_page: number;
};

export type typeDataProductListResponse = {
  status: number;
  message: string;
  data: typeDataProduct[];
  meta: typeDataProductMeta;
};

export type typeDataProductDetailResponse = {
  status: number;
  message: string;
  data: typeDataProduct;
};

export type typeDataCreateProductPayload = {
  name: string;
  description: string;
  price: number;
  picture?: string;
  hpp?: number;
  stock: number;
  sku?: string;
  isActive?: boolean;
  category_id?: string | null;
};

export type typeDataUpdateProductPayload = {
  name?: string;
  description?: string;
  price?: number;
  picture?: string;
  hpp?: number;
  stock?: number;
  sku?: string;
  isActive?: boolean;
  category_id?: string | null;
};
