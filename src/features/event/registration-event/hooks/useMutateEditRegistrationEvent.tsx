import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataRegistrationEvent,
  typeDataUpdateRegistrationEventPayload,
} from "../type";

type typeDataUpdateRegistrationEventResponse = {
  status: number;
  message: string;
  data: typeDataRegistrationEvent;
};

export default function useMutateEditRegistrationEvent() {
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: typeDataUpdateRegistrationEventPayload;
    }) => {
      const response =
        await axiosInstanceAPI.request<typeDataUpdateRegistrationEventResponse>({
          method: "PATCH",
          url: `/api/registration-event/${id}`,
          data: payload,
        });
      return response.data;
    },
  });
}
