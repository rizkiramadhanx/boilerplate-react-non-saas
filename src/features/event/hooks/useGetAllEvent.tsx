import { axiosInstanceAPI } from "@/libs/axios";
import { isUndefined } from "@/utils/common-function";
import { useQuery } from "@tanstack/react-query";
import type { typeDataEventListResponse } from "../type";

type typeDataGetAllEventParams = {
  page?: number;
  limit?: number;
  keyword?: string;
};

export default function useGetAllEvent({
  page = 1,
  limit = 10,
  keyword = "",
}: typeDataGetAllEventParams) {
  return useQuery({
    queryKey: ["event", page, limit, keyword],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<typeDataEventListResponse>({
          method: "GET",
          url: "/api/event",
          params: { page, limit, keyword: isUndefined(keyword) },
        });
      return response;
    },
  });
}
