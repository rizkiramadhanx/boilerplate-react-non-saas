import { axiosInstanceAPI } from "@/libs/axios";
import { isUndefined } from "@/utils/common-function";
import { useQuery } from "@tanstack/react-query";
import type { typeDataEventCategoryListResponse } from "../type";

type typeDataGetAllEventCategoryParams = {
  page?: number;
  limit?: number;
  keyword?: string;
  event_id?: string;
};

export default function useGetAllEventCategory({
  page = 1,
  limit = 10,
  keyword = "",
  event_id,
}: typeDataGetAllEventCategoryParams) {
  return useQuery({
    queryKey: ["event-category", page, limit, keyword, event_id],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<typeDataEventCategoryListResponse>({
          method: "GET",
          url: "/api/event-category",
          params: {
            page,
            limit,
            keyword: isUndefined(keyword),
            event_id: isUndefined(event_id),
          },
        });
      return response;
    },
  });
}
