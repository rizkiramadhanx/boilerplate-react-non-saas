import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataProduct,
  typeDataCreateProductPayload,
} from "../type";

type typeDataCreateProductResponse = {
  status: number;
  message: string;
  data: typeDataProduct;
};

export default function useMutateAddProduct() {
  return useMutation({
    mutationFn: async (payload: typeDataCreateProductPayload) => {
      const response =
        await axiosInstanceAPI.request<typeDataCreateProductResponse>({
          method: "POST",
          url: "/api/product",
          data: payload,
        });
      return response;
    },
  });
}
