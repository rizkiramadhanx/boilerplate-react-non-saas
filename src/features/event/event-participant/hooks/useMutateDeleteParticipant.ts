import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";

export default function useMutateDeleteParticipant() {
  return useMutation({
    mutationFn: async (participantId: string) => {
      const response = await axiosInstanceAPI.request({
        method: "DELETE",
        url: `/api/participant/${participantId}`,
      });
      return response.data;
    },
  });
}
