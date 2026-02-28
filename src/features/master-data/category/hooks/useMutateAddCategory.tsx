import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataCategory,
  typeDataCreateCategoryPayload,
} from "../type";

type typeDataCreateCategoryResponse = {
  status: number;
  message: string;
  data: typeDataCategory;
};

export default function useMutateAddCategory() {
  return useMutation({
    mutationFn: async (payload: typeDataCreateCategoryPayload) => {
      const response =
        await axiosInstanceAPI.request<typeDataCreateCategoryResponse>({
          method: "POST",
          url: "/api/category",
          data: payload,
        });
      return response.data;
    },
  });
}
