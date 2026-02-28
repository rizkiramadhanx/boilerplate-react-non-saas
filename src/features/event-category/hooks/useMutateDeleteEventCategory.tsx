import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";

export default function useMutateDeleteEventCategory() {
  return useMutation({
    mutationFn: async (categoryId: string) => {
      const response = await axiosInstanceAPI.request({
        method: "DELETE",
        url: `/api/event-category/${categoryId}`,
      });
      return response.data;
    },
  });
}
