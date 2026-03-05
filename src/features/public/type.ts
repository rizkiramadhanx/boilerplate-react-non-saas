import type { Participant } from "@/features/event/event-participant/type";

/** Response GET /api/cms/participant/event-category/:id (public) */
export type ParticipantsByEventCategoryResponse = {
  message: string;
  code: number;
  status: string;
  data: {
    name_event: string;
    name_event_category: string;
    date: string;
    address: string;
    list: Participant[];
  };
};

/** Item rekap ajuan juri */
export type RekapAjuanJuriItem = {
  name: string;
  pengajuan_nominasi: number[];
};

/** Response GET /api/cms/participant/event-category-winner/:id (public) */
export type EventCategoryWinnerResponse = {
  message: string;
  code: number;
  status: string;
  data: {
    name_event: string;
    name_event_category: string;
    date: string;
    address: string;
    rekap_ajuan_juri: RekapAjuanJuriItem[];
    list: Participant[];
  };
};
