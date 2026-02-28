import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";

export default function useMutateDeleteEvent() {
  return useMutation({
    mutationFn: async (eventId: string) => {
      const response = await axiosInstanceAPI.request({
        method: "DELETE",
        url: `/api/event/${eventId}`,
      });
      return response.data;
    },
  });
}
