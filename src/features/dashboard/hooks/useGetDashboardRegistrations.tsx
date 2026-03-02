import { axiosInstanceAPI } from "@/libs/axios";
import type { DashboardRegistrationsResponse } from "../type";
import { useQuery } from "@tanstack/react-query";

type Params = { event_id?: string; enabled?: boolean };

export default function useGetDashboardRegistrations(params?: Params) {
  const eventId = params?.event_id;
  const enabled = params?.enabled ?? true;

  return useQuery({
    queryKey: ["dashboard", "registrations", eventId],
    enabled,
    queryFn: async () => {
      const response = await axiosInstanceAPI.request<DashboardRegistrationsResponse>({
        method: "GET",
        url: "/api/dashboard/registrations",
        params: eventId ? { event_id: eventId } : undefined,
      });
      return response.data;
    },
  });
}
