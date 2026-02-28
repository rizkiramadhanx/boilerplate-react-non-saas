import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataCategory,
  typeDataUpdateCategoryPayload,
} from "../type";

type typeDataUpdateCategoryResponse = {
  status: number;
  message: string;
  data: typeDataCategory;
};

export default function useMutateEditCategory() {
  return useMutation({
    mutationFn: async ({
      categoryId,
      payload,
    }: {
      categoryId: string;
      payload: typeDataUpdateCategoryPayload;
    }) => {
      const response =
        await axiosInstanceAPI.request<typeDataUpdateCategoryResponse>({
          method: "PATCH",
          url: `/api/category/${categoryId}`,
          data: payload,
        });
      return response.data;
    },
  });
}
