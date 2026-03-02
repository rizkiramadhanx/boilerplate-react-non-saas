import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import { axiosInstanceAPI } from "@/libs/axios";
import useMutateEditEventCategory from "@/features/event/event-category/hooks/useMutateEditEventCategory";
import type {
  typeDataEventCategory,
  typeDataUpdateEventCategoryPayload,
} from "@/features/event/event-category/type";
import type { typeDataEvent, typeDataEventListResponse } from "@/features/event/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Group,
  Modal,
  NumberInput,
  Stack,
  TextInput,
  Textarea,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { MdOutlineClose } from "react-icons/md";
import { z } from "zod";

const DEFAULT_EVENT_OPTIONS_LIMIT = 5;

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

const schema = z.object({
  eventOption: z
    .object({ value: z.string(), label: z.string() })
    .nullable()
    .refine((v) => v?.value, { message: "Event wajib dipilih" }),
  name: z.string().min(1, "Nama kategori wajib diisi").max(255, "Maksimal 255 karakter"),
  price: z.number().min(0, "Harga tidak boleh negatif"),
  max_participant: z
    .number({ required_error: "Maks. peserta wajib diisi" })
    .min(0, "Maks. peserta tidak boleh negatif"),
  description: z.string().optional(),
});

export type EditEventCategorySchema = z.infer<typeof schema>;

export default function ModalEditEventCategory({
  open,
  onClose,
  onSuccess,
  defaultValue,
  events = [],
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultValue: typeDataEventCategory | null;
  events?: typeDataEvent[];
}) {
  const {
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<EditEventCategorySchema>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      eventOption: null,
      name: "",
      price: 0,
      max_participant: 0,
      description: "",
    },
  });

  const { mutate, isPending: isSubmitting } = useMutateEditEventCategory();

  const resolvedEventId = defaultValue?.event?.id ?? defaultValue?.event_id ?? "";

  const getEventLabel = (eventId: string) =>
    defaultValue?.event?.name ??
    events.find((e) => e.id === eventId)?.name ??
    "Event";

  useEffect(() => {
    if (open && defaultValue) {
      const eventOption =
        resolvedEventId
          ? {
              value: String(resolvedEventId),
              label: getEventLabel(resolvedEventId),
            }
          : null;
      reset({
        eventOption,
        name: defaultValue.name,
        price: defaultValue.price ?? 0,
        max_participant: defaultValue.max_participant ?? 0,
        description: defaultValue.description ?? "",
      });
    }
  }, [open, defaultValue, events, resolvedEventId, reset]);

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: EditEventCategorySchema) => {
    if (!defaultValue?.id) return;
    const payload: typeDataUpdateEventCategoryPayload = {
      event_id: dataForm.eventOption?.value ?? "",
      name: dataForm.name,
      price: dataForm.price,
      max_participant: dataForm.max_participant,
      description: dataForm.description || undefined,
    };
    mutate(
      { categoryId: defaultValue.id, payload },
      {
        onSuccess: () => {
          notifications.show({
            title: "Sukses",
            message: "Kategori event berhasil diubah",
            color: "green",
          });
          reset();
          handleFormClose();
          onSuccess();
        },
        onError: (err: unknown) => {
          const msg =
            (err as { response?: { data?: { message?: string } } })?.response
              ?.data?.message ?? "Gagal mengubah kategori event";
          notifications.show({
            title: "Error",
            message: msg,
            color: "red",
          });
        },
      }
    );
  };

  const defaultEventOptionForSelect: OptionType[] =
    open && resolvedEventId
      ? [
          {
            value: String(resolvedEventId),
            label: getEventLabel(resolvedEventId),
          },
        ]
      : [];

  return (
    <Modal
      key={defaultValue?.id ?? "edit"}
      opened={open}
      onClose={handleFormClose}
      title="Edit Kategori Event"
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
              Event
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
                  }}
                  placeholder="Pilih event"
                  isClearable
                  defaultOptions={
                    defaultEventOptionForSelect.length > 0
                      ? defaultEventOptionForSelect
                      : true
                  }
                  cacheOptions
                  error={errors.eventOption?.message as string | undefined}
                />
              )}
            />
          </div>
          <TextInput
            label="Nama Kategori"
            placeholder="Contoh: Kategori Dewasa"
            size="sm"
            error={errors.name?.message}
            value={watch("name")}
            onChange={(e) => setValue("name", e.target.value, { shouldValidate: true })}
          />
          <NumberInput
            label="Harga"
            placeholder="0"
            size="sm"
            min={0}
            prefix="Rp "
            thousandSeparator="."
            decimalSeparator=","
            allowDecimal={false}
            hideControls
            value={watch("price")}
            onChange={(v) => setValue("price", Number(v) || 0, { shouldValidate: true })}
            error={errors.price?.message}
          />
          <NumberInput
            label="Maks. Peserta"
            placeholder="0"
            size="sm"
            min={0}
            hideControls
            value={watch("max_participant")}
            onChange={(v) =>
              setValue("max_participant", v === "" ? 0 : Number(v), {
                shouldValidate: true,
              })
            }
            error={errors.max_participant?.message}
          />
          <Textarea
            label="Deskripsi (opsional)"
            placeholder="Deskripsi kategori"
            size="sm"
            minRows={2}
            value={watch("description")}
            onChange={(e) => setValue("description", e.target.value, { shouldValidate: true })}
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
