import { axiosInstanceAPI } from "@/libs/axios";
import type { ParticipantsByEventCategoryResponse } from "../type";
import { useQuery } from "@tanstack/react-query";

export default function useGetParticipantsByEventCategoryPublic(
  eventCategoryId: string | undefined,
) {
  return useQuery({
    queryKey: ["participant", "event-category-public", eventCategoryId],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<ParticipantsByEventCategoryResponse>({
          method: "GET",
          url: `/api/cms/participant/event-category/${eventCategoryId}`,
        });
      return response.data;
    },
    enabled: !!eventCategoryId,
  });
}
