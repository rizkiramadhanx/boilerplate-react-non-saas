import { axiosInstanceAPI } from "@/libs/axios";
import type { FinancialProcessResponse } from "../type";
import { useMutation } from "@tanstack/react-query";

export default function useMutateProcessFinancial() {
  return useMutation({
    mutationFn: async (eventId: string | undefined) => {
      const response = await axiosInstanceAPI.request<FinancialProcessResponse>({
        method: "GET",
        url: "/api/financial/financial-by-event",
        params: eventId ? { event_id: eventId } : undefined,
      });
      return response.data;
    },
  });
}
