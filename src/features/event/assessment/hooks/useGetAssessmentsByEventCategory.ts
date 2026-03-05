import { axiosInstanceAPI } from "@/libs/axios";
import { useQuery } from "@tanstack/react-query";
import type { AssessmentListResponse } from "../type";

export default function useGetAssessmentsByEventCategory(
  eventCategoryId: string | undefined,
  enabled = true,
) {
  return useQuery({
    queryKey: ["assessment", "by-event-category", eventCategoryId],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<AssessmentListResponse>({
          method: "GET",
          url: `/api/event-category/${eventCategoryId}/assessment`,
        });
      return response.data;
    },
    enabled: !!eventCategoryId && enabled,
  });
}
