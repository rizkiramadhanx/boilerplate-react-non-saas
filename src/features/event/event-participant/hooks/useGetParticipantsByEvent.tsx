import { axiosInstanceAPI } from "@/libs/axios";
import type { ParticipantsByEventResponse } from "../type";
import { useQuery } from "@tanstack/react-query";

export default function useGetParticipantsByEvent(eventId: string | undefined) {
  return useQuery({
    queryKey: ["participant", "by-event", eventId],
    queryFn: async () => {
      const response = await axiosInstanceAPI.request<ParticipantsByEventResponse>({
        method: "GET",
        url: `/api/participant/event/${eventId}`,
      });
      return response.data;
    },
    enabled: !!eventId,
  });
}
