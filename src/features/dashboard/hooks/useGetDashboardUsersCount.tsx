import { axiosInstanceAPI } from "@/libs/axios";
import type { DashboardUsersCountResponse } from "../type";
import { useQuery } from "@tanstack/react-query";

export default function useGetDashboardUsersCount() {
  return useQuery({
    queryKey: ["dashboard", "users", "count"],
    queryFn: async () => {
      const response = await axiosInstanceAPI.request<DashboardUsersCountResponse>({
        method: "GET",
        url: "/api/dashboard/users/count",
      });
      return response.data;
    },
  });
}
