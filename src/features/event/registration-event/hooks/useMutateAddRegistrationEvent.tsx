import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataRegistrationEvent,
  typeDataCreateRegistrationEventPayload,
} from "../type";

type typeDataCreateRegistrationEventResponse = {
  status: number;
  message: string;
  data: typeDataRegistrationEvent;
};

export default function useMutateAddRegistrationEvent() {
  return useMutation({
    mutationFn: async (payload: typeDataCreateRegistrationEventPayload) => {
      const response =
        await axiosInstanceAPI.request<typeDataCreateRegistrationEventResponse>({
          method: "POST",
          url: "/api/registration-event",
          data: payload,
        });
      return response.data;
    },
  });
}
