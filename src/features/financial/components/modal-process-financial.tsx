import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import type { typeDataEventListResponse } from "@/features/event/type";
import { axiosInstanceAPI } from "@/libs/axios";
import { Button, Modal, Stack, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect, useState } from "react";
import { MdOutlineClose } from "react-icons/md";
import useMutateProcessFinancial from "../hooks/useMutateProcessFinancial";

const loadEventOptions = async (inputValue: string): Promise<OptionType[]> => {
  const response = await axiosInstanceAPI.request<typeDataEventListResponse>({
    method: "GET",
    url: "/api/event",
    params: {
      page: 1,
      limit: 20,
      keyword: inputValue || undefined,
    },
  });
  const list = response.data?.data ?? [];
  return list.map((e) => ({ value: e.id, label: e.name }));
};

type ModalProcessFinancialProps = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  selectedEventId: string | undefined;
  selectedEventName?: string;
};

export default function ModalProcessFinancial({
  open,
  onClose,
  onSuccess,
  selectedEventId,
  selectedEventName,
}: ModalProcessFinancialProps) {
  const { mutate, isPending } = useMutateProcessFinancial();
  const [eventOption, setEventOption] = useState<OptionType | null>(null);

  useEffect(() => {
    if (open) {
      setEventOption(
        selectedEventId
          ? {
              value: selectedEventId,
              label: selectedEventName || selectedEventId,
            }
          : null,
      );
    }
  }, [open, selectedEventId, selectedEventName]);

  const handleProcess = () => {
    if (!eventOption?.value) return;
    mutate(eventOption.value, {
      onSuccess: () => {
        notifications.show({
          title: "Berhasil",
          message: "Data financial berhasil disinkronkan",
          color: "green",
        });
        onSuccess();
        onClose();
      },
      onError: () => {
        notifications.show({
          title: "Error",
          message: "Gagal menyinkronkan data financial",
          color: "red",
        });
      },
    });
  };

  return (
    <Modal
      opened={open}
      onClose={onClose}
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
      title="Tarik Transaksi"
      size="md"
      centered
    >
      <Stack gap="md">
        <Text size="sm" c="dimmed">
          Sinkronkan data financial dari registrasi dengan status PAID. Pilih
          event (wajib).
        </Text>
        <ReactAsyncSelect
          loadOptions={loadEventOptions}
          value={eventOption}
          onChange={(val) => setEventOption(val as OptionType | null)}
          placeholder="Pilih event..."
          isClearable
          defaultOptions
        />
        <Button
          color="primary"
          loading={isPending}
          disabled={isPending || !eventOption?.value}
          onClick={handleProcess}
        >
          Proses
        </Button>
      </Stack>
    </Modal>
  );
}
