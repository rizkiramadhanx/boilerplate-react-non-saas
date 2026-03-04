import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataUpdateStatusByTrxPayload,
  typeDataUpdateStatusByTrxResponse,
} from "../type";

export default function useMutateUpdateStatusByTrxCode() {
  return useMutation({
    mutationFn: async ({
      trxCode,
      payload,
    }: {
      trxCode: string;
      payload: typeDataUpdateStatusByTrxPayload;
    }) => {
      const response =
        await axiosInstanceAPI.request<typeDataUpdateStatusByTrxResponse>({
          method: "PATCH",
          url: `/api/registration-event/trx/${encodeURIComponent(trxCode)}`,
          data: payload,
        });
      return response.data;
    },
  });
}
