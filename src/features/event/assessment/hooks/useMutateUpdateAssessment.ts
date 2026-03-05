import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  Assessment,
  AssessmentUpdatePayload,
} from "../type";

type UpdateResponse = {
  message: string;
  code: number;
  status: string;
  data: Assessment;
};

export default function useMutateUpdateAssessment() {
  return useMutation({
    mutationFn: async ({
      eventCategoryId,
      assessmentId,
      payload,
    }: {
      eventCategoryId: string;
      assessmentId: string;
      payload: AssessmentUpdatePayload;
    }) => {
      const response = await axiosInstanceAPI.request<UpdateResponse>({
        method: "PATCH",
        url: `/api/event-category/${eventCategoryId}/assessment/${assessmentId}`,
        data: payload,
      });
      return response.data;
    },
  });
}
