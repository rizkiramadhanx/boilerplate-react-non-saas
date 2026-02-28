import type { typeDataEvent } from "@/features/event/type";
import dayjs from "@/libs/dayjs";
import { Box, Button, Grid, Group, Modal, Stack, Text, Anchor } from "@mantine/core";
import { MdOutlineClose } from "react-icons/md";

const getAssetUrl = (path: string | null) =>
  path
    ? `${import.meta.env.VITE_PUBLIC_BACKEND_AUTH_URL}${path.startsWith("/") ? path : `/${path}`}`
    : null;

export default function ModalDetailEvent({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: typeDataEvent | null;
}) {
  if (!data) return null;

  const formatDate = (dateStr: string) => {
    try {
      return dayjs(dateStr).format("DD MMMM YYYY");
    } catch {
      return dateStr;
    }
  };

  const imageUrl = getAssetUrl(data.image_background);
  const brochureUrl = getAssetUrl(data.brochure);

  return (
    <Modal
      opened={open}
      onClose={onClose}
      title="Detail Event"
      size="xl"
      centered
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
    >
      <Stack gap="md">
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Text size="sm" fw={500} c="dimmed">
              Nama Event
            </Text>
            <Text size="sm">{data.name}</Text>
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Text size="sm" fw={500} c="dimmed">
              Tanggal
            </Text>
            <Text size="sm">{formatDate(data.date)}</Text>
          </Grid.Col>
          <Grid.Col span={12}>
            <Text size="sm" fw={500} c="dimmed">
              Alamat
            </Text>
            <Text size="sm">{data.address}</Text>
          </Grid.Col>
          {data.address_url && (
            <Grid.Col span={12}>
              <Text size="sm" fw={500} c="dimmed">
                Link Map
              </Text>
              <Anchor href={data.address_url} target="_blank" rel="noopener noreferrer" size="sm">
                {data.address_url}
              </Anchor>
            </Grid.Col>
          )}
          {data.description && (
            <Grid.Col span={12}>
              <Text size="sm" fw={500} c="dimmed">
                Deskripsi
              </Text>
              <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                {data.description}
              </Text>
            </Grid.Col>
          )}
          {imageUrl && (
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <Text size="sm" fw={500} c="dimmed" mb="xs">
                Gambar Background
              </Text>
              <Box
                component="img"
                src={imageUrl}
                alt="Background"
                style={{
                  maxWidth: "100%",
                  maxHeight: 280,
                  objectFit: "contain",
                  borderRadius: 8,
                  border: "1px solid var(--mantine-color-default-border)",
                }}
              />
            </Grid.Col>
          )}
          {brochureUrl && (
            <Grid.Col span={{ base: 12, sm: 6 }}>
              <Text size="sm" fw={500} c="dimmed" mb="xs">
                Brosur
              </Text>
              <Box
                component="img"
                src={brochureUrl}
                alt="Brosur"
                style={{
                  maxWidth: "100%",
                  maxHeight: 280,
                  objectFit: "contain",
                  borderRadius: 8,
                  border: "1px solid var(--mantine-color-default-border)",
                }}
              />
            </Grid.Col>
          )}
        </Grid>

        <Group justify="end" mt="md">
          <Button variant="light" onClick={onClose}>
            Tutup
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
