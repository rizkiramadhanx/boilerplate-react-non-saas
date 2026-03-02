import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import { axiosInstanceAPI } from "@/libs/axios";
import useMutateAddRegistrationEvent from "@/features/event/registration-event/hooks/useMutateAddRegistrationEvent";
import type { typeDataCreateRegistrationEventPayload } from "@/features/event/registration-event/type";
import type { typeDataEventCategoryListResponse } from "@/features/event/event-category/type";
import type { typeDataEventListResponse } from "@/features/event/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Group,
  Modal,
  Stack,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useCallback } from "react";
import { Controller, useForm } from "react-hook-form";
import { MdOutlineClose } from "react-icons/md";
import { z } from "zod";

const DEFAULT_EVENT_OPTIONS_LIMIT = 10;
const DEFAULT_EVENT_CATEGORY_OPTIONS_LIMIT = 10;

const loadEventOptions = async (inputValue: string): Promise<OptionType[]> => {
  const response = await axiosInstanceAPI.request<typeDataEventListResponse>({
    method: "GET",
    url: "/api/event",
    params: {
      page: 1,
      limit: inputValue ? 20 : DEFAULT_EVENT_OPTIONS_LIMIT,
      keyword: inputValue || undefined,
    },
  });
  const list = response.data?.data ?? [];
  return list.map((e) => ({ value: e.id, label: e.name }));
};

const loadEventCategoryOptions = async (
  inputValue: string,
  eventId?: string
): Promise<OptionType[]> => {
  const response =
    await axiosInstanceAPI.request<typeDataEventCategoryListResponse>({
      method: "GET",
      url: "/api/event-category",
      params: {
        page: 1,
        limit: inputValue ? 20 : DEFAULT_EVENT_CATEGORY_OPTIONS_LIMIT,
        keyword: inputValue || undefined,
        event_id: eventId || undefined,
      },
    });
  const list = response.data?.data ?? [];
  return list.map((e) => ({ value: e.id, label: e.name }));
};

const schema = z.object({
  eventOption: z
    .object({ value: z.string(), label: z.string() })
    .nullable()
    .refine((v) => v?.value, { message: "Acara wajib dipilih" }),
  eventCategoryOption: z
    .object({ value: z.string(), label: z.string() })
    .nullable()
    .refine((v) => v?.value, { message: "Kategori event wajib dipilih" }),
  name: z.string().min(1, "Nama wajib diisi").max(255, "Maksimal 255 karakter"),
  phone: z.string().min(1, "No. telepon wajib diisi").max(50, "Maksimal 50 karakter"),
});

export type AddRegistrationEventSchema = z.infer<typeof schema>;

export default function ModalAddRegistrationEvent({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm<AddRegistrationEventSchema>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      eventOption: null,
      eventCategoryOption: null,
      name: "",
      phone: "",
    },
  });

  const eventOption = watch("eventOption");
  const loadEventCategoryOptionsForSelect = useCallback(
    (inputValue: string) =>
      loadEventCategoryOptions(inputValue, eventOption?.value),
    [eventOption?.value],
  );

  const { mutate, isPending: isSubmitting } = useMutateAddRegistrationEvent();

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: AddRegistrationEventSchema) => {
    const payload: typeDataCreateRegistrationEventPayload = {
      event_category_id: dataForm.eventCategoryOption?.value ?? "",
      name: dataForm.name,
      phone: dataForm.phone,
    };
    mutate(payload, {
      onSuccess: () => {
        reset();
        handleFormClose();
        onSuccess();
        notifications.show({
          title: "Sukses",
          message: "Pendaftaran event berhasil ditambahkan",
          color: "green",
        });
      },
      onError: (err: unknown) => {
        const msg =
          (err as { response?: { data?: { message?: string } } })?.response
            ?.data?.message ?? "Gagal menambah pendaftaran event";
        notifications.show({
          title: "Error",
          message: msg,
          color: "red",
        });
      },
    });
  };

  return (
    <Modal
      opened={open}
      onClose={handleFormClose}
      title="Tambah Pendaftaran Event"
      size="md"
      centered
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack gap="md">
          <div>
            <label
              style={{
                fontSize: "var(--mantine-font-size-sm)",
                fontWeight: 500,
                marginBottom: 4,
                display: "block",
              }}
            >
              Acara
            </label>
            <Controller
              name="eventOption"
              control={control}
              render={({ field }) => (
                <ReactAsyncSelect
                  loadOptions={loadEventOptions}
                  value={field.value}
                  onChange={(opt) => {
                    const single = Array.isArray(opt) ? null : opt;
                    field.onChange(single ?? null);
                    setValue("eventCategoryOption", null);
                  }}
                  placeholder="Pilih acara"
                  isClearable
                  defaultOptions
                  error={errors.eventOption?.message as string | undefined}
                />
              )}
            />
          </div>
          <div>
            <label
              style={{
                fontSize: "var(--mantine-font-size-sm)",
                fontWeight: 500,
                marginBottom: 4,
                display: "block",
              }}
            >
              Kategori Event
            </label>
            <Controller
              name="eventCategoryOption"
              control={control}
              render={({ field }) => (
                <ReactAsyncSelect
                  key={eventOption?.value ?? "no-event"}
                  loadOptions={loadEventCategoryOptionsForSelect}
                  value={field.value}
                  onChange={(opt) => {
                    const single = Array.isArray(opt) ? null : opt;
                    field.onChange(single ?? null);
                  }}
                  placeholder="Pilih kategori event"
                  isClearable
                  defaultOptions
                  isDisabled={!eventOption?.value}
                  error={errors.eventCategoryOption?.message as string | undefined}
                />
              )}
            />
          </div>
          <TextInput
            label="Nama Peserta"
            placeholder="Contoh: Budi Santoso"
            size="sm"
            error={errors.name?.message}
            {...register("name")}
          />
          <TextInput
            label="No. Telepon"
            placeholder="Contoh: 08123456789"
            size="sm"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </Stack>

        <Group justify="end" mt="lg">
          <Button variant="outline" color="gray" onClick={handleFormClose}>
            Batal
          </Button>
          <Button
            type="submit"
            color="primary"
            disabled={!isValid || isSubmitting}
            loading={isSubmitting}
          >
            Simpan
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
