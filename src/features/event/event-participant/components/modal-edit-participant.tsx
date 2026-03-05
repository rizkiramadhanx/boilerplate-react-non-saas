import useMutateUpdateParticipant from "@/features/event/event-participant/hooks/useMutateUpdateParticipant";
import type {
  Participant,
  ParticipantUpdatePayload,
} from "@/features/event/event-participant/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Modal,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { MdOutlineClose } from "react-icons/md";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, "Nama wajib diisi").max(255, "Maksimal 255 karakter"),
  bird_name: z.string().max(255).optional(),
  address: z.string().max(500).optional(),
  position: z.number().int().min(0).nullable().optional(),
  ranking: z.number().int().min(0).nullable().optional(),
});

export type EditParticipantSchema = z.infer<typeof schema>;

type ModalEditParticipantProps = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  participant: Participant | null;
};

export default function ModalEditParticipant({
  open,
  onClose,
  onSuccess,
  participant,
}: ModalEditParticipantProps) {
  const {
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm<EditParticipantSchema>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
      bird_name: "",
      address: "",
      position: undefined,
      ranking: undefined,
    },
  });

  const { mutate, isPending } = useMutateUpdateParticipant();

  useEffect(() => {
    if (open && participant) {
      reset({
        name: participant.name ?? "",
        bird_name: participant.bird_name ?? "",
        address: participant.address ?? "",
        position: participant.position ?? undefined,
        ranking: participant.ranking ?? undefined,
      });
    }
  }, [open, participant, reset]);

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (data: EditParticipantSchema) => {
    if (!participant?.id) return;
    const payload: ParticipantUpdatePayload = {};
    if (data.name !== (participant.name ?? "")) payload.name = data.name;
    if (data.bird_name !== (participant.bird_name ?? ""))
      payload.bird_name = data.bird_name;
    if (data.address !== (participant.address ?? ""))
      payload.address = data.address;
    const pos = data.position;
    const currentPos = participant.position ?? null;
    const posNum =
      pos !== undefined && pos !== null && !Number.isNaN(pos) ? pos : null;
    if (posNum !== currentPos) payload.position = posNum;
    const rank = data.ranking;
    const currentRank = participant.ranking ?? null;
    const rankNum =
      rank !== undefined && rank !== null && !Number.isNaN(rank) ? rank : null;
    if (rankNum !== currentRank) payload.ranking = rankNum;

    if (Object.keys(payload).length === 0) {
      handleFormClose();
      return;
    }

    mutate(
      { id: participant.id, payload },
      {
        onSuccess: () => {
          notifications.show({
            title: "Sukses",
            message: "Peserta berhasil diubah",
            color: "green",
          });
          onSuccess();
          handleFormClose();
        },
        onError: (err: Error) => {
          const msg =
            (err as { response?: { data?: { message?: string } } })?.response
              ?.data?.message ??
            err.message ??
            "Gagal mengubah peserta";
          notifications.show({ title: "Error", message: msg, color: "red" });
        },
      },
    );
  };

  return (
    <Modal
      opened={open}
      onClose={handleFormClose}
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
      title="Edit Peserta"
      size="md"
      centered
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack gap="md">
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextInput
                label="Nama"
                placeholder="Nama peserta"
                {...field}
                error={errors.name?.message}
              />
            )}
          />
          <Controller
            name="bird_name"
            control={control}
            render={({ field }) => (
              <TextInput
                label="Nama Burung"
                placeholder="Nama burung"
                {...field}
                value={field.value ?? ""}
                error={errors.bird_name?.message}
              />
            )}
          />
          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <TextInput
                label="Alamat"
                placeholder="Alamat"
                {...field}
                value={field.value ?? ""}
                error={errors.address?.message}
              />
            )}
          />
          <Controller
            name="position"
            control={control}
            render={({ field }) => (
              <NumberInput
                label="No. Gantangan (Posisi)"
                placeholder="Kosongkan jika belum ada"
                min={0}
                value={field.value ?? undefined}
                onChange={(v) => field.onChange(v === "" ? undefined : v)}
                error={errors.position?.message}
              />
            )}
          />
          <Controller
            name="ranking"
            control={control}
            render={({ field }) => (
              <NumberInput
                label="Ranking"
                placeholder="Kosongkan jika belum ada"
                min={0}
                value={field.value ?? undefined}
                onChange={(v) => field.onChange(v === "" ? undefined : v)}
                error={errors.ranking?.message}
              />
            )}
          />
          <Button
            type="submit"
            color="primary"
            loading={isPending}
            disabled={isPending || !isDirty}
          >
            Simpan
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}
