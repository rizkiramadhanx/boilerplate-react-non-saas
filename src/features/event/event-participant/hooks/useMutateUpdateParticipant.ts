import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type { Participant, ParticipantUpdatePayload } from "../type";

type UpdateResponse = {
  message: string;
  code: number;
  status: string;
  data: Participant;
};

export default function useMutateUpdateParticipant() {
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: ParticipantUpdatePayload;
    }) => {
      const response = await axiosInstanceAPI.request<UpdateResponse>({
        method: "PATCH",
        url: `/api/participant/${id}`,
        data: payload,
      });
      return response.data;
    },
  });
}
