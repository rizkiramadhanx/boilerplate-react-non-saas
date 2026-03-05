import { axiosInstanceAPI } from "@/libs/axios";
import type { EventCategoryWinnerResponse } from "../type";
import { useQuery } from "@tanstack/react-query";

export default function useGetEventCategoryWinnerPublic(
  eventCategoryId: string | undefined,
) {
  return useQuery({
    queryKey: ["participant", "event-category-winner-public", eventCategoryId],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<EventCategoryWinnerResponse>({
          method: "GET",
          url: `/api/cms/participant/event-category-winner/${eventCategoryId}`,
        });
      return response.data;
    },
    enabled: !!eventCategoryId,
  });
}
