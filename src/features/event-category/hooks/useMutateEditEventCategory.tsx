import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataEventCategory,
  typeDataUpdateEventCategoryPayload,
} from "../type";

type typeDataUpdateEventCategoryResponse = {
  status: number;
  message: string;
  data: typeDataEventCategory;
};

export default function useMutateEditEventCategory() {
  return useMutation({
    mutationFn: async ({
      categoryId,
      payload,
    }: {
      categoryId: string;
      payload: typeDataUpdateEventCategoryPayload;
    }) => {
      const response =
        await axiosInstanceAPI.request<typeDataUpdateEventCategoryResponse>({
          method: "PATCH",
          url: `/api/event-category/${categoryId}`,
          data: payload,
        });
      return response.data;
    },
  });
}
