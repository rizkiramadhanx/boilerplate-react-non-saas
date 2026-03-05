import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type { AssessmentProcessResponse } from "../type";

export default function useMutateProcessRanking() {
  return useMutation({
    mutationFn: async (eventCategoryId: string) => {
      const response = await axiosInstanceAPI.request<AssessmentProcessResponse>({
        method: "POST",
        url: `/api/event-category/${eventCategoryId}/assessment/process`,
      });
      return response.data;
    },
  });
}
