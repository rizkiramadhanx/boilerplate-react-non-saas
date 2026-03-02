import { create } from "zustand";
import { persist } from "zustand/middleware";

type FilterEventStore = {
  event_id: string;
  event_name: string;
  event_category_id: string;
  event_category_name: string;
  setEventId: (event_id: string, event_name?: string) => void;
  setEventCategoryId: (event_category_id: string, event_category_name?: string) => void;
  setFilterEvent: (payload: {
    event_id?: string;
    event_name?: string;
    event_category_id?: string;
    event_category_name?: string;
  }) => void;
  reset: () => void;
};

const initialState = {
  event_id: "",
  event_name: "",
  event_category_id: "",
  event_category_name: "",
};

const useFilterEventStore = create<FilterEventStore>()(
  persist(
    (set) => ({
      ...initialState,
      setEventId: (event_id, event_name = "") =>
        set({
          event_id,
          event_name,
          event_category_id: "",
          event_category_name: "",
        }),
      setEventCategoryId: (event_category_id, event_category_name = "") =>
        set({ event_category_id, event_category_name }),
      setFilterEvent: (payload) =>
        set((state) => ({
          event_id: payload.event_id ?? state.event_id,
          event_name: payload.event_name ?? state.event_name,
          event_category_id: payload.event_category_id ?? state.event_category_id,
          event_category_name: payload.event_category_name ?? state.event_category_name,
        })),
      reset: () => set(initialState),
    }),
    {
      name: "filter-event",
    }
  )
);

export default useFilterEventStore;
