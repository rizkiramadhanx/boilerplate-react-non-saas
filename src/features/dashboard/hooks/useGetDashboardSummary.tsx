import { axiosInstanceAPI } from "@/libs/axios";
import type { DashboardSummaryResponse } from "../type";
import { useQuery } from "@tanstack/react-query";

export default function useGetDashboardSummary() {
  return useQuery({
    queryKey: ["dashboard", "summary"],
    queryFn: async () => {
      const response =
        await axiosInstanceAPI.request<DashboardSummaryResponse>({
          method: "GET",
          url: "/api/dashboard/summary",
        });
      return response.data;
    },
  });
}
