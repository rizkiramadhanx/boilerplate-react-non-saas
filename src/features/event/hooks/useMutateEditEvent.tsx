import { axiosInstanceAPI } from "@/libs/axios";
import { useMutation } from "@tanstack/react-query";
import type {
  typeDataEvent,
  typeDataUpdateEventPayload,
} from "../type";

type typeDataUpdateEventResponse = {
  status: number;
  message: string;
  data: typeDataEvent;
};

function buildEventFormData(
  payload: typeDataUpdateEventPayload,
  eventId: string
): FormData {
  const form = new FormData();
  form.append("id", eventId);
  if (payload.name !== undefined) form.append("name", payload.name);
  if (payload.date !== undefined) form.append("date", payload.date);
  if (payload.address !== undefined) form.append("address", payload.address);
  if (payload.address_url !== undefined)
    form.append("address_url", payload.address_url);
  if (payload.description !== undefined)
    form.append("description", payload.description);
  if (payload.image_background instanceof File) {
    form.append("image_background", payload.image_background);
  } else if (
    typeof payload.image_background === "string" &&
    payload.image_background
  ) {
    form.append("image_background", payload.image_background);
  }
  if (payload.brochure instanceof File) {
    form.append("brochure", payload.brochure);
  } else if (typeof payload.brochure === "string" && payload.brochure) {
    form.append("brochure", payload.brochure);
  }
  return form;
}

function hasFiles(payload: typeDataUpdateEventPayload): boolean {
  return (
    payload.image_background instanceof File ||
    payload.brochure instanceof File
  );
}

export default function useMutateEditEvent() {
  return useMutation({
    mutationFn: async ({
      eventId,
      payload,
    }: {
      eventId: string;
      payload: typeDataUpdateEventPayload;
    }) => {
      if (hasFiles(payload)) {
        const formData = buildEventFormData(payload, eventId);
        const response =
          await axiosInstanceAPI.request<typeDataUpdateEventResponse>({
            method: "PATCH",
            url: `/api/event/${eventId}`,
            data: formData,
            headers: { "Content-Type": "multipart/form-data" },
          });
        return response.data;
      }
      const { image_background, brochure, ...rest } = payload;
      const body: Record<string, string | undefined> = { ...rest };
      if (typeof image_background === "string") body.image_background = image_background;
      if (typeof brochure === "string") body.brochure = brochure;
      const response =
        await axiosInstanceAPI.request<typeDataUpdateEventResponse>({
          method: "PATCH",
          url: `/api/event/${eventId}`,
          data: body,
        });
      return response.data;
    },
  });
}
