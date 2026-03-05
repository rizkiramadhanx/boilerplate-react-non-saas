import useMutateReregisterRegistrationEvent from "@/features/event/registration-event/hooks/useMutateReregisterRegistrationEvent";
import type { typeDataRegistrationEvent } from "@/features/event/registration-event/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Group,
  Modal,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineClose } from "react-icons/md";
import { z } from "zod";

const schema = z.object({
  name: z.string().max(255, "Maksimal 255 karakter").optional(),
  bird_name: z.string().max(255, "Maksimal 255 karakter").optional(),
  address: z.string().max(500, "Maksimal 500 karakter").optional(),
  position: z.number().min(0, "Posisi min 0").nullable().optional(),
});

export type ReregisterRegistrationEventSchema = z.infer<typeof schema>;

export default function ModalReregisterRegistrationEvent({
  open,
  onClose,
  onSuccess,
  defaultValue,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultValue: typeDataRegistrationEvent | null;
}) {
  const { mutate, isPending } = useMutateReregisterRegistrationEvent();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ReregisterRegistrationEventSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      bird_name: "",
      address: "",
      position: null as number | null,
    },
  });

  useEffect(() => {
    if (open && defaultValue) {
      reset({
        name: defaultValue.name ?? "",
        bird_name: "",
        address: "",
        position: null,
      });
    }
  }, [open, defaultValue, reset]);

  const onSubmit = (data: ReregisterRegistrationEventSchema) => {
    if (!defaultValue?.id) return;
    const payload = {
      ...(data.name?.trim() ? { name: data.name.trim() } : {}),
      ...(data.bird_name?.trim() ? { bird_name: data.bird_name.trim() } : {}),
      ...(data.address?.trim() ? { address: data.address.trim() } : {}),
      ...(data.position != null && data.position !== undefined
        ? { position: data.position }
        : {}),
    };
    mutate(
      {
        id: defaultValue.id,
        payload: Object.keys(payload).length ? payload : undefined,
      },
      {
        onSuccess: () => {
          notifications.show({
            title: "Sukses",
            message: "Reregister berhasil. Data peserta telah dibuat.",
            color: "green",
          });
          reset();
          onClose();
          onSuccess();
        },
        onError: (error: Error) => {
          const ax = error as { response?: { data?: { message?: string } } };
          const msg =
            ax?.response?.data?.message ??
            "Gagal reregister. Pastikan status registrasi PAID.";
          notifications.show({
            title: "Error",
            message: msg,
            color: "red",
          });
        },
      },
    );
  };

  const handleClose = () => {
    reset({
      name: defaultValue?.name ?? "",
      bird_name: "",
      address: "",
      position: null,
    });
    onClose();
  };

  return (
    <Modal
      opened={open}
      onClose={handleClose}
      title="Reregister – Isi Data Peserta"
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
              Nama
            </label>
            <TextInput
              placeholder={
                defaultValue?.name
                  ? `Kosongkan untuk pakai: ${defaultValue.name}`
                  : "Nama peserta"
              }
              size="sm"
              {...register("name")}
              error={errors.name?.message}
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
              Nama Burung
            </label>
            <TextInput
              placeholder="Nama burung"
              size="sm"
              {...register("bird_name")}
              error={errors.bird_name?.message}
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
              Alamat
            </label>
            <TextInput
              placeholder="Alamat"
              size="sm"
              {...register("address")}
              error={errors.address?.message}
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
              No Gantangan
            </label>
            <NumberInput
              placeholder="Kosongkan jika tidak diisi"
              min={0}
              hideControls
              value={watch("position") ?? ""}
              onChange={(v) => {
                const num = v === "" || v === undefined ? null : Number(v);
                setValue("position", num, { shouldValidate: true });
              }}
              error={errors.position?.message}
              size="sm"
            />
          </div>

          <Group justify="end" mt="lg">
            <Button variant="outline" color="gray" onClick={handleClose}>
              Batal
            </Button>
            <Button type="submit" color="primary" loading={isPending}>
              Reregister
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
