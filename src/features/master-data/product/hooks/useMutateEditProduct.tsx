import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataProduct,
  typeDataUpdateProductPayload,
} from "../type";

type typeDataUpdateProductResponse = {
  status: number;
  message: string;
  data: typeDataProduct;
};

export default function useMutateEditProduct() {
  return useMutation({
    mutationFn: async ({
      productId,
      payload,
    }: {
      productId: string;
      payload: typeDataUpdateProductPayload;
    }) => {
      const response =
        await axiosInstanceAPI.request<typeDataUpdateProductResponse>({
          method: "PATCH",
          url: `/api/product/${productId}`,
          data: payload,
        });
      return response;
    },
  });
}
