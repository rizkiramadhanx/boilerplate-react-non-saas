/** Status enum dari API: PENDING | REJECTED | PAID | EXPIRED */
export const REGISTRATION_EVENT_STATUS = {
  PENDING: "PENDING",
  REJECTED: "REJECTED",
  PAID: "PAID",
  EXPIRED: "EXPIRED",
} as const;

export const REGISTRATION_EVENT_STATUS_LABELS: Record<string, string> = {
  PENDING: "Pending",
  REJECTED: "Ditolak",
  PAID: "Lunas",
  EXPIRED: "Kadaluarsa",
};

export type typeDataRegistrationEventCategory = {
  id: string;
  name: string;
};

export type typeDataRegistrationEventEvent = {
  id: string;
  name: string;
  date: string;
};

export type typeDataRegistrationEvent = {
  id: string;
  trx_code?: string | null;
  event_category_id?: string;
  name: string;
  phone: string;
  expired_at: string | null;
  time_reregistration: string | null;
  status: string;
  created_at: string;
  updated_at: string;
  event_category?: typeDataRegistrationEventCategory;
  event?: typeDataRegistrationEventEvent;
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

/** Payload untuk POST /api/registration-event/:id/reregister (semua opsional) */
export type typeDataReregisterRegistrationEventPayload = {
  name?: string;
  bird_name?: string;
  address?: string;
  position?: number;
};

/** Payload PATCH /api/registration-event/trx/:trxCode */
export type typeDataUpdateStatusByTrxPayload = {
  status: "PENDING" | "REJECTED" | "PAID" | "EXPIRED";
};

/** Response PATCH /api/registration-event/trx/:trxCode */
export type typeDataUpdateStatusByTrxResponse = {
  status: number;
  message: string;
  data: { registrations: typeDataRegistrationEvent[] };
};
