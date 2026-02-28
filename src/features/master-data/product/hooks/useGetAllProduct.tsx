import { axiosInstanceAPI } from "@/libs/axios";
import { isUndefined } from "@/utils/common-function";
import { useQuery } from "@tanstack/react-query";
import type { typeDataProductListResponse } from "../type";

type typeDataGetAllProductParams = {
  page?: number;
  limit?: number;
  keyword?: string;
};

export default function useGetAllProduct({
  page = 1,
  limit = 25,
  keyword = "",
}: typeDataGetAllProductParams) {
  return useQuery({
    queryKey: ["product", page, limit, keyword],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<typeDataProductListResponse>({
          method: "GET",
          url: "/api/product",
          params: { page, limit, keyword: isUndefined(keyword) },
        });
      return response;
    },
  });
}
