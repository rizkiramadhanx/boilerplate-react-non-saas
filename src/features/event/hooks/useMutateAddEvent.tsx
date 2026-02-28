import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataEvent,
  typeDataCreateEventPayload,
} from "../type";

type typeDataCreateEventResponse = {
  status: number;
  message: string;
  data: typeDataEvent;
};

function buildEventFormData(payload: typeDataCreateEventPayload): FormData {
  const form = new FormData();
  form.append("name", payload.name);
  form.append("date", payload.date);
  form.append("address", payload.address);
  if (payload.address_url) form.append("address_url", payload.address_url);
  if (payload.description) form.append("description", payload.description);
  if (payload.image_background instanceof File) {
    form.append("image_background", payload.image_background);
  } else if (typeof payload.image_background === "string" && payload.image_background) {
    form.append("image_background", payload.image_background);
  }
  if (payload.brochure instanceof File) {
    form.append("brochure", payload.brochure);
  } else if (typeof payload.brochure === "string" && payload.brochure) {
    form.append("brochure", payload.brochure);
  }
  return form;
}

function hasFiles(payload: typeDataCreateEventPayload): boolean {
  return (
    payload.image_background instanceof File ||
    payload.brochure instanceof File
  );
}

export default function useMutateAddEvent() {
  return useMutation({
    mutationFn: async (payload: typeDataCreateEventPayload) => {
      if (hasFiles(payload)) {
        const formData = buildEventFormData(payload);
        const response =
          await axiosInstanceAPI.request<typeDataCreateEventResponse>({
            method: "POST",
            url: "/api/event",
            data: formData,
            headers: { "Content-Type": "multipart/form-data" },
          });
        return response.data;
      }
      const { image_background, brochure, ...rest } = payload;
      const body: Record<string, string> = { ...rest };
      if (typeof image_background === "string" && image_background)
        body.image_background = image_background;
      if (typeof brochure === "string" && brochure) body.brochure = brochure;
      const response =
        await axiosInstanceAPI.request<typeDataCreateEventResponse>({
          method: "POST",
          url: "/api/event",
          data: body,
        });
      return response.data;
    },
  });
}
