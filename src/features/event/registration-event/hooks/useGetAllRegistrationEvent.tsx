import { axiosInstanceAPI } from "@/libs/axios";
import { isUndefined } from "@/utils/common-function";
import { useQuery } from "@tanstack/react-query";
import type { typeDataRegistrationEventListResponse } from "../type";

type typeDataGetAllRegistrationEventParams = {
  page?: number;
  limit?: number;
  keyword?: string;
  event_id?: string;
  event_category_id?: string;
};

export default function useGetAllRegistrationEvent({
  page = 1,
  limit = 25,
  keyword = "",
  event_id,
  event_category_id,
}: typeDataGetAllRegistrationEventParams) {
  return useQuery({
    queryKey: [
      "registration-event",
      page,
      limit,
      keyword,
      event_id,
      event_category_id,
    ],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<typeDataRegistrationEventListResponse>({
          method: "GET",
          url: "/api/registration-event",
          params: {
            page,
            limit,
            keyword: isUndefined(keyword),
            event_id: isUndefined(event_id),
            event_category_id: isUndefined(event_category_id),
          },
        });
      return response;
    },
  });
}
