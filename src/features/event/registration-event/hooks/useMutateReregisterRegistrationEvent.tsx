import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataRegistrationEvent,
  typeDataReregisterRegistrationEventPayload,
} from "../type";

type ReregisterResponse = {
  status: number;
  message: string;
  data: typeDataRegistrationEvent;
};

export default function useMutateReregisterRegistrationEvent() {
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload?: typeDataReregisterRegistrationEventPayload;
    }) => {
      const response = await axiosInstanceAPI.request<ReregisterResponse>({
        method: "POST",
        url: `/api/registration-event/${id}/reregister`,
        data: payload ?? {},
      });
      return response.data;
    },
  });
}
