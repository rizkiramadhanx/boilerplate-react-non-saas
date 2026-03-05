import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";

export default function useMutateDeleteAssessment() {
  return useMutation({
    mutationFn: async ({
      eventCategoryId,
      assessmentId,
    }: {
      eventCategoryId: string;
      assessmentId: string;
    }) => {
      const response = await axiosInstanceAPI.request({
        method: "DELETE",
        url: `/api/event-category/${eventCategoryId}/assessment/${assessmentId}`,
      });
      return response.data;
    },
  });
}
