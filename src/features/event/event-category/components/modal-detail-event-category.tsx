import type { typeDataEventCategory } from "@/features/event/event-category/type";
import { Box, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { MdOutlineClose } from "react-icons/md";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);

export default function ModalDetailEventCategory({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: typeDataEventCategory | null;
}) {
  if (!data) return null;

  return (
    <Modal
      opened={open}
      onClose={onClose}
      title="Detail Kategori Event"
      size="md"
      centered
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
    >
      <Stack gap="md">
        <Box>
          <Text size="sm" fw={500} c="dimmed">
            Event
          </Text>
          <Text size="sm">{data.event?.name ?? "-"}</Text>
        </Box>
        <Box>
          <Text size="sm" fw={500} c="dimmed">
            Nama Kategori
          </Text>
          <Text size="sm">{data.name}</Text>
        </Box>
        <Box>
          <Text size="sm" fw={500} c="dimmed">
            Harga
          </Text>
          <Text size="sm">{formatPrice(data.price ?? 0)}</Text>
        </Box>
        <Box>
          <Text size="sm" fw={500} c="dimmed">
            Maks. Peserta
          </Text>
          <Text size="sm">{data.max_participant ?? "-"}</Text>
        </Box>
        {data.description && (
          <Box>
            <Text size="sm" fw={500} c="dimmed">
              Deskripsi
            </Text>
            <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
              {data.description}
            </Text>
          </Box>
        )}

        <Group justify="end" mt="md">
          <Button variant="light" onClick={onClose}>
            Tutup
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
