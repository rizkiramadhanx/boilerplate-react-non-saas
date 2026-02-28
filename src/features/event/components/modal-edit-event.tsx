import useMutateEditEvent from "@/features/event/hooks/useMutateEditEvent";
import type { typeDataEvent, typeDataUpdateEventPayload } from "@/features/event/type";
import dayjs from "@/libs/dayjs";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  FileInput,
  Grid,
  Group,
  Modal,
  TextInput,
  Textarea,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { notifications } from "@mantine/notifications";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineClose } from "react-icons/md";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, "Nama event wajib diisi").max(255, "Maksimal 255 karakter"),
  date: z
    .string()
    .min(1, "Tanggal wajib diisi")
    .refine(
      (val) => val && !dayjs(val).isBefore(dayjs(), "day"),
      "Tanggal harus hari ini atau setelahnya"
    ),
  address: z.string().min(1, "Alamat wajib diisi").max(500, "Maksimal 500 karakter"),
  address_url: z.string().max(500).optional().or(z.literal("")),
  description: z.string().optional(),
  image_background: z.union([z.instanceof(File), z.string()]).optional().nullable(),
  brochure: z.union([z.instanceof(File), z.string()]).optional().nullable(),
});

export type EditEventSchema = z.infer<typeof schema>;

export default function ModalEditEvent({
  open,
  onClose,
  onSuccess,
  defaultValue,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultValue: typeDataEvent | null;
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<EditEventSchema>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
      date: "",
      address: "",
      address_url: "",
      description: "",
      image_background: null,
      brochure: null,
    },
  });

  const imageValue = watch("image_background");
  const brochureValue = watch("brochure");

  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [brochurePreviewUrl, setBrochurePreviewUrl] = useState<string | null>(null);

  const getAssetUrl = (path: string | null) =>
    path
      ? `${import.meta.env.VITE_PUBLIC_BACKEND_AUTH_URL}${path.startsWith("/") ? path : `/${path}`}`
      : null;

  useEffect(() => {
    if (imageValue instanceof File) {
      const url = URL.createObjectURL(imageValue);
      setImagePreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    if (typeof imageValue === "string" && imageValue) {
      setImagePreviewUrl(getAssetUrl(imageValue) ?? imageValue);
      return () => {};
    }
    setImagePreviewUrl(null);
  }, [imageValue]);

  useEffect(() => {
    if (brochureValue instanceof File) {
      const url = URL.createObjectURL(brochureValue);
      setBrochurePreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    if (typeof brochureValue === "string" && brochureValue) {
      setBrochurePreviewUrl(getAssetUrl(brochureValue) ?? brochureValue);
      return () => {};
    }
    setBrochurePreviewUrl(null);
  }, [brochureValue]);

  const { mutate, isPending: isSubmitting } = useMutateEditEvent();

  useEffect(() => {
    if (open && defaultValue) {
      reset({
        name: defaultValue.name,
        date: defaultValue.date.split("T")[0] ?? defaultValue.date,
        address: defaultValue.address,
        address_url: defaultValue.address_url ?? "",
        description: defaultValue.description ?? "",
        image_background: defaultValue.image_background,
        brochure: defaultValue.brochure,
      });
    }
  }, [open, defaultValue, reset]);

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: EditEventSchema) => {
    if (!defaultValue?.id) return;
    const payload: typeDataUpdateEventPayload = {
      name: dataForm.name,
      date: dataForm.date,
      address: dataForm.address,
      address_url: dataForm.address_url || undefined,
      description: dataForm.description || undefined,
      image_background:
        dataForm.image_background instanceof File
          ? dataForm.image_background
          : dataForm.image_background || undefined,
      brochure:
        dataForm.brochure instanceof File
          ? dataForm.brochure
          : dataForm.brochure || undefined,
    };
    mutate(
      { eventId: defaultValue.id, payload },
      {
        onSuccess: () => {
          notifications.show({
            title: "Sukses",
            message: "Event berhasil diubah",
            color: "green",
          });
          reset();
          handleFormClose();
          onSuccess();
        },
        onError: (err: unknown) => {
          const msg =
            (err as { response?: { data?: { message?: string } } })?.response
              ?.data?.message ?? "Gagal mengubah event";
          notifications.show({
            title: "Error",
            message: msg,
            color: "red",
          });
        },
      },
    );
  };

  return (
    <Modal
      opened={open}
      onClose={handleFormClose}
      title="Edit Event"
      size="xl"
      centered
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="Nama Event"
              placeholder="Contoh: Lomba Gantangan 2025"
              size="sm"
              error={errors.name?.message}
              {...register("name")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <DateInput
              label="Tanggal"
              placeholder="Pilih tanggal"
              size="sm"
              value={watch("date") || null}
              onChange={(value) =>
                setValue("date", value ?? "", { shouldValidate: true })
              }
              valueFormat="YYYY-MM-DD"
              minDate={dayjs().format("YYYY-MM-DD")}
              error={errors.date?.message}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Textarea
              label="Alamat"
              placeholder="Alamat lengkap"
              size="sm"
              maxLength={500}
              error={errors.address?.message}
              {...register("address")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="URL Map (opsional)"
              placeholder="https://maps.google.com/..."
              size="sm"
              error={errors.address_url?.message}
              {...register("address_url")}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Textarea
              label="Deskripsi (opsional)"
              placeholder="Deskripsi event"
              size="sm"
              minRows={2}
              {...register("description")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <FileInput
              label="Gambar Background (opsional)"
              placeholder={
                typeof imageValue === "string" && imageValue
                  ? "File saat ini: ada (pilih untuk ganti)"
                  : "Pilih file gambar"
              }
              size="sm"
              accept="image/*"
              value={imageValue instanceof File ? imageValue : undefined}
              onChange={(file) =>
                setValue("image_background", file ?? null, {
                  shouldValidate: true,
                })
              }
              clearable
              error={errors.image_background?.message as string | undefined}
            />
            {imagePreviewUrl && (
              <Box mt="xs">
                <Box
                  component="img"
                  src={imagePreviewUrl}
                  alt="Preview"
                  style={{
                    maxWidth: "100%",
                    maxHeight: 200,
                    objectFit: "contain",
                    borderRadius: 8,
                    border: "1px solid var(--mantine-color-default-border)",
                  }}
                />
              </Box>
            )}
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <FileInput
              label="Brosur (foto, opsional)"
              placeholder={
                typeof brochureValue === "string" && brochureValue
                  ? "File saat ini: ada (pilih untuk ganti)"
                  : "Pilih file gambar"
              }
              size="sm"
              accept="image/*"
              value={brochureValue instanceof File ? brochureValue : undefined}
              onChange={(file) =>
                setValue("brochure", file ?? null, {
                  shouldValidate: true,
                })
              }
              clearable
              error={errors.brochure?.message as string | undefined}
            />
            {brochurePreviewUrl && (
              <Box mt="xs">
                <Box
                  component="img"
                  src={brochurePreviewUrl}
                  alt="Preview brosur"
                  style={{
                    maxWidth: "100%",
                    maxHeight: 200,
                    objectFit: "contain",
                    borderRadius: 8,
                    border: "1px solid var(--mantine-color-default-border)",
                  }}
                />
              </Box>
            )}
          </Grid.Col>
        </Grid>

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
