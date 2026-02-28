import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";

type typeDataDeleteProductResponse = {
  status: number;
  message: string;
  data?: unknown;
};

export default function useMutateDeleteProduct() {
  return useMutation({
    mutationFn: async (productId: string) => {
      const response =
        await axiosInstanceAPI.request<typeDataDeleteProductResponse>({
          method: "DELETE",
          url: `/api/product/${productId}`,
        });
      return response;
    },
  });
}
