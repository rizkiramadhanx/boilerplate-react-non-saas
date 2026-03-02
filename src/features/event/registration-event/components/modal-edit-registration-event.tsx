import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import { axiosInstanceAPI } from "@/libs/axios";
import useMutateEditRegistrationEvent from "@/features/event/registration-event/hooks/useMutateEditRegistrationEvent";
import type {
  typeDataRegistrationEvent,
  typeDataUpdateRegistrationEventPayload,
} from "@/features/event/registration-event/type";
import {
  REGISTRATION_EVENT_STATUS,
  REGISTRATION_EVENT_STATUS_LABELS,
} from "@/features/event/registration-event/type";
import type { typeDataEventCategoryListResponse } from "@/features/event/event-category/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Group,
  Modal,
  Select,
  Stack,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { MdOutlineClose } from "react-icons/md";
import { z } from "zod";

const DEFAULT_EVENT_CATEGORY_OPTIONS_LIMIT = 10;

const loadEventCategoryOptions = async (
  inputValue: string
): Promise<OptionType[]> => {
  const response =
    await axiosInstanceAPI.request<typeDataEventCategoryListResponse>({
      method: "GET",
      url: "/api/event-category",
      params: {
        page: 1,
        limit: inputValue ? 20 : DEFAULT_EVENT_CATEGORY_OPTIONS_LIMIT,
        keyword: inputValue || undefined,
      },
    });
  const list = response.data?.data ?? [];
  return list.map((e) => ({ value: e.id, label: e.name }));
};

const schema = z.object({
  eventCategoryOption: z
    .object({ value: z.string(), label: z.string() })
    .nullable()
    .refine((v) => v?.value, { message: "Kategori event wajib dipilih" }),
  name: z.string().min(1, "Nama wajib diisi").max(255, "Maksimal 255 karakter"),
  phone: z.string().min(1, "No. telepon wajib diisi").max(50, "Maksimal 50 karakter"),
  status: z.string().min(1, "Status wajib dipilih"),
});

export type EditRegistrationEventSchema = z.infer<typeof schema>;

const STATUS_OPTIONS = (
  [
    REGISTRATION_EVENT_STATUS.PENDING,
    REGISTRATION_EVENT_STATUS.REJECTED,
    REGISTRATION_EVENT_STATUS.PAID,
    REGISTRATION_EVENT_STATUS.EXPIRED,
  ] as const
).map((value) => ({
  value,
  label: REGISTRATION_EVENT_STATUS_LABELS[value] ?? value,
}));

export default function ModalEditRegistrationEvent({
  open,
  onClose,
  onSuccess,
  defaultValue,
  eventCategories = [],
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultValue: typeDataRegistrationEvent | null;
  eventCategories?: { id: string; name: string }[];
}) {
  const {
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<EditRegistrationEventSchema>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      eventCategoryOption: null,
      name: "",
      phone: "",
      status: REGISTRATION_EVENT_STATUS.PENDING,
    },
  });

  const { mutate, isPending: isSubmitting } = useMutateEditRegistrationEvent();

  const resolvedCategoryId =
    defaultValue?.event_category?.id ?? defaultValue?.event_category_id ?? "";

  const getCategoryLabel = (categoryId: string) =>
    defaultValue?.event_category?.name ??
    eventCategories.find((c) => c.id === categoryId)?.name ??
    "Kategori Event";

  useEffect(() => {
    if (open && defaultValue) {
      const eventCategoryOption = resolvedCategoryId
        ? {
            value: resolvedCategoryId,
            label: getCategoryLabel(resolvedCategoryId),
          }
        : null;
      reset({
        eventCategoryOption,
        name: defaultValue.name,
        phone: defaultValue.phone,
        status: defaultValue.status ?? REGISTRATION_EVENT_STATUS.PENDING,
      });
    }
  }, [open, defaultValue, resolvedCategoryId, eventCategories, reset]);

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: EditRegistrationEventSchema) => {
    if (!defaultValue?.id) return;
    const payload: typeDataUpdateRegistrationEventPayload = {
      event_category_id: dataForm.eventCategoryOption?.value,
      name: dataForm.name,
      phone: dataForm.phone,
      status: dataForm.status,
    };
    mutate(
      { id: defaultValue.id, payload },
      {
        onSuccess: () => {
          notifications.show({
            title: "Sukses",
            message: "Pendaftaran event berhasil diubah",
            color: "green",
          });
          reset();
          handleFormClose();
          onSuccess();
        },
        onError: (err: unknown) => {
          const msg =
            (err as { response?: { data?: { message?: string } } })?.response
              ?.data?.message ?? "Gagal mengubah pendaftaran event";
          notifications.show({
            title: "Error",
            message: msg,
            color: "red",
          });
        },
      }
    );
  };

  const defaultCategoryOptionForSelect: OptionType[] =
    open && resolvedCategoryId
      ? [
          {
            value: resolvedCategoryId,
            label: getCategoryLabel(resolvedCategoryId),
          },
        ]
      : [];

  return (
    <Modal
      key={defaultValue?.id ?? "edit"}
      opened={open}
      onClose={handleFormClose}
      title="Edit Pendaftaran Event"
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
              Kategori Event
            </label>
            <Controller
              name="eventCategoryOption"
              control={control}
              render={({ field }) => (
                <ReactAsyncSelect
                  loadOptions={loadEventCategoryOptions}
                  value={field.value}
                  onChange={(opt) => {
                    const single = Array.isArray(opt) ? null : opt;
                    field.onChange(single ?? null);
                  }}
                  placeholder="Pilih kategori event"
                  isClearable
                  defaultOptions={
                    defaultCategoryOptionForSelect.length > 0
                      ? defaultCategoryOptionForSelect
                      : true
                  }
                  cacheOptions
                  error={
                    errors.eventCategoryOption?.message as string | undefined
                  }
                />
              )}
            />
          </div>
          <TextInput
            label="Nama Peserta"
            placeholder="Contoh: Budi Santoso"
            size="sm"
            error={errors.name?.message}
            value={watch("name")}
            onChange={(e) =>
              setValue("name", e.target.value, { shouldValidate: true })
            }
          />
          <TextInput
            label="No. Telepon"
            placeholder="Contoh: 08123456789"
            size="sm"
            error={errors.phone?.message}
            value={watch("phone")}
            onChange={(e) =>
              setValue("phone", e.target.value, { shouldValidate: true })
            }
          />
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select
                label="Status"
                placeholder="Pilih status"
                size="sm"
                data={STATUS_OPTIONS}
                value={field.value}
                onChange={(v) =>
                  field.onChange(v ?? REGISTRATION_EVENT_STATUS.PENDING)
                }
                error={errors.status?.message}
              />
            )}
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
