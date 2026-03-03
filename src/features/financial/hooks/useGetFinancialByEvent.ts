import { axiosInstanceAPI } from "@/libs/axios";
import type { FinancialByEventResponse } from "../type";
import { useQuery } from "@tanstack/react-query";

export default function useGetFinancialByEvent(eventId: string | undefined) {
  return useQuery({
    queryKey: ["financial", "by-event", eventId],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<FinancialByEventResponse>({
          method: "GET",
          url: `/api/financial/find-all-event/${eventId}`,
        });
      return response.data;
    },
    enabled: !!eventId,
  });
}
