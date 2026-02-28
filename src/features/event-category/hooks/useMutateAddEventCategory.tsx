import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataEventCategory,
  typeDataCreateEventCategoryPayload,
} from "../type";

type typeDataCreateEventCategoryResponse = {
  status: number;
  message: string;
  data: typeDataEventCategory;
};

export default function useMutateAddEventCategory() {
  return useMutation({
    mutationFn: async (payload: typeDataCreateEventCategoryPayload) => {
      const response =
        await axiosInstanceAPI.request<typeDataCreateEventCategoryResponse>({
          method: "POST",
          url: "/api/event-category",
          data: payload,
        });
      return response.data;
    },
  });
}
