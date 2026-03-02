import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import { axiosInstanceAPI } from "@/libs/axios";
import useMutateAddEventCategory from "@/features/event/event-category/hooks/useMutateAddEventCategory";
import type { typeDataCreateEventCategoryPayload } from "@/features/event/event-category/type";
import type { typeDataEventListResponse } from "@/features/event/type";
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

export type AddEventCategorySchema = z.infer<typeof schema>;

export default function ModalAddEventCategory({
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
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<AddEventCategorySchema>({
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

  const { mutate, isPending: isSubmitting } = useMutateAddEventCategory();

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: AddEventCategorySchema) => {
    const payload: typeDataCreateEventCategoryPayload = {
      event_id: dataForm.eventOption?.value ?? "",
      name: dataForm.name,
      price: dataForm.price,
      max_participant: dataForm.max_participant,
      description: dataForm.description || undefined,
    };
    mutate(payload, {
      onSuccess: () => {
        reset();
        handleFormClose();
        onSuccess();
        notifications.show({
          title: "Sukses",
          message: "Kategori event berhasil ditambahkan",
          color: "green",
        });
      },
      onError: (err: unknown) => {
        const msg =
          (err as { response?: { data?: { message?: string } } })?.response
            ?.data?.message ?? "Gagal menambah kategori event";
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
      title="Tambah Kategori Event"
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
                  defaultOptions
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
            {...register("name")}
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
            {...register("description")}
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
