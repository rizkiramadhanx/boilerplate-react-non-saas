import { axiosInstanceAPI } from "@/libs/axios";
import { isUndefined } from "@/utils/common-function";
import { useQuery } from "@tanstack/react-query";
import type { typeDataCategoryListResponse } from "../type";

type typeDataGetAllCategoryParams = {
  page?: number;
  limit?: number;
  keyword?: string;
};

export default function useGetAllCategory({
  page = 1,
  limit = 25,
  keyword = "",
}: typeDataGetAllCategoryParams) {
  return useQuery({
    queryKey: ["category", page, limit, keyword],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<typeDataCategoryListResponse>({
          method: "GET",
          url: "/api/category",
          params: { page, limit, keyword: isUndefined(keyword) },
        });
      return response;
    },
  });
}
