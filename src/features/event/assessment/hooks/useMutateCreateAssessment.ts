import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  AssessmentCreatePayload,
  AssessmentCreateResponse,
} from "../type";

export default function useMutateCreateAssessment() {
  return useMutation({
    mutationFn: async ({
      eventCategoryId,
      payload,
    }: {
      eventCategoryId: string;
      payload: AssessmentCreatePayload;
    }) => {
      const response = await axiosInstanceAPI.request<AssessmentCreateResponse>({
        method: "POST",
        url: `/api/event-category/${eventCategoryId}/assessment`,
        data: payload,
      });
      return response.data;
    },
  });
}
