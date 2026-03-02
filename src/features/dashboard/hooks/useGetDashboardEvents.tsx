import { axiosInstanceAPI } from "@/libs/axios";
import type { DashboardEventsResponse } from "../type";
import { useQuery } from "@tanstack/react-query";

export default function useGetDashboardEvents() {
  return useQuery({
    queryKey: ["dashboard", "events"],
    queryFn: async () => {
      const response = await axiosInstanceAPI.request<DashboardEventsResponse>({
        method: "GET",
        url: "/api/dashboard/events",
      });
      return response.data;
    },
  });
}
