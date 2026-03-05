/** Satu record financial (object) — dipakai find-all & find-all-event */
export type FinancialRecord = {
  id: string;
  trx_code: string;
  event_id: string;
  event_name: string;
  event_category_id: string;
  event_category_name: string;
  name_person: string;
  phone: string;
  paid_datetime: string | null;
  price: number | null;
};

/** Satu baris financial tabular — hanya dipakai response financial-by-event (process) */
export type FinancialRow = [
  string, // id
  string, // trx_code
  string, // event_id
  string, // event_name
  string, // event_category_id
  string, // event_category_name
  string, // name_person
  string, // phone
  string | null, // paid_datetime
  number | null, // price
];

export type FinancialEventCategoryGroup = {
  event_category: { id: string; name: string };
  data: FinancialRecord[];
};

export type FinancialByEventResponse = {
  message: string;
  code: number;
  status: string;
  data: {
    event: { id: string; name: string };
    sum_ticket: number;
    sum_price: number;
    sum_event_category: number;
    event_category: FinancialEventCategoryGroup[];
  };
};

export type FinancialProcessResponse = {
  message: string;
  code: number;
  status: string;
  data: FinancialRow[];
};
