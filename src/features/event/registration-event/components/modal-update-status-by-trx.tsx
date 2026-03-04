import useMutateUpdateStatusByTrxCode from "@/features/event/registration-event/hooks/useMutateUpdateStatusByTrxCode";
import {
  REGISTRATION_EVENT_STATUS,
  REGISTRATION_EVENT_STATUS_LABELS,
} from "@/features/event/registration-event/type";
import {
  Button,
  Modal,
  Select,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect, useState } from "react";
import { MdOutlineClose } from "react-icons/md";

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

type ModalUpdateStatusByTrxProps = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  /** Kode transaksi (contoh: TRX-ABC123). Jika null, tampilkan input kode. */
  trxCode: string | null;
  /** Status saat ini (opsional), untuk nilai default select. */
  currentStatus?: string | null;
};

export default function ModalUpdateStatusByTrx({
  open,
  onClose,
  onSuccess,
  trxCode: trxCodeProp,
  currentStatus,
}: ModalUpdateStatusByTrxProps) {
  const [status, setStatus] = useState<string>(REGISTRATION_EVENT_STATUS.PENDING);
  const [inputTrxCode, setInputTrxCode] = useState("");
  const { mutate, isPending } = useMutateUpdateStatusByTrxCode();

  const trxCode = trxCodeProp ?? inputTrxCode;

  useEffect(() => {
    if (open) {
      setStatus(
        currentStatus && STATUS_OPTIONS.some((o) => o.value === currentStatus)
          ? currentStatus
          : REGISTRATION_EVENT_STATUS.PAID,
      );
      if (!trxCodeProp) setInputTrxCode("");
    }
  }, [open, currentStatus, trxCodeProp]);

  const handleSubmit = () => {
    if (!trxCode?.trim()) return;
    const value = status as "PENDING" | "REJECTED" | "PAID" | "EXPIRED";
    mutate(
      { trxCode: trxCode.trim(), payload: { status: value } },
      {
        onSuccess: () => {
          notifications.show({
            title: "Berhasil",
            message: "Status transaksi berhasil diubah",
            color: "green",
          });
          onSuccess();
          onClose();
        },
        onError: (err: Error) => {
          const axiosMessage = (err as { response?: { data?: { message?: string } } })
            ?.response?.data?.message;
          const msg =
            axiosMessage ?? err.message ?? "Gagal mengubah status transaksi";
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
      onClose={onClose}
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
      title="Ubah Status Transaksi"
      size="md"
      centered
    >
      <Stack gap="md">
        {trxCodeProp ? (
          <Text size="sm" c="dimmed">
            Kode transaksi: <strong>{trxCodeProp}</strong>. Semua registrasi
            dengan kode ini akan diubah statusnya.
          </Text>
        ) : (
          <TextInput
            label="Kode transaksi"
            placeholder="Contoh: TRX-ABC123"
            value={inputTrxCode}
            onChange={(e) => setInputTrxCode(e.target.value)}
            required
          />
        )}
        <Select
          label="Status baru"
          placeholder="Pilih status"
          data={STATUS_OPTIONS}
          value={status}
          onChange={(v) => v && setStatus(v)}
          required
        />
        <Button
          color="primary"
          loading={isPending}
          disabled={!trxCode?.trim() || isPending}
          onClick={handleSubmit}
        >
          Simpan
        </Button>
      </Stack>
    </Modal>
  );
}
