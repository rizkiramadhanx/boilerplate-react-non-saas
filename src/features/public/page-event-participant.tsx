import useGetParticipantsByEventCategoryPublic from "@/features/public/hooks/useGetParticipantsByEventCategoryPublic";
import type { Participant } from "@/features/event/event-participant/type";
import { Box, Table, Text } from "@mantine/core";
import { useParams } from "react-router";

export default function PageEventParticipant() {
  const { id: eventCategoryId } = useParams<{ id: string }>();
  const { data, isLoading, isSuccess } =
    useGetParticipantsByEventCategoryPublic(eventCategoryId);

  const eventData = data?.data;
  const participants: Participant[] = eventData?.list ?? [];

  return (
    <Box p="md" maw={1200} mx="auto">
      <Text fw={600} size="lg" mb="md">
        Daftar Peserta
      </Text>
      {eventData && (
        <Box mb="md" p="sm" style={{ border: "1px solid var(--mantine-color-default-border)" }}>
          <Text size="sm" c="dimmed">
            {eventData.name_event} · {eventData.name_event_category}
          </Text>
          <Text size="sm" mt={4}>
            {eventData.date} · {eventData.address}
          </Text>
        </Box>
      )}

      <Table.ScrollContainer minWidth={600}>
        <Table striped withTableBorder withColumnBorders>
          <Table.Thead>
            <Table.Tr bg="primary" c="white">
              <Table.Th c="inherit">Nama</Table.Th>
              <Table.Th c="inherit">Nama Burung</Table.Th>
              <Table.Th c="inherit">Alamat</Table.Th>
              <Table.Th c="inherit">No. Gantangan</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {isLoading && (
              <Table.Tr>
                <Table.Td colSpan={4}>Memuat...</Table.Td>
              </Table.Tr>
            )}
            {isSuccess && participants.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={4}>Tidak ada data peserta.</Table.Td>
              </Table.Tr>
            )}
            {isSuccess &&
              participants.map((p: Participant) => (
                <Table.Tr key={p.id}>
                  <Table.Td>
                    <Text size="sm" lineClamp={2}>
                      {p.name}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" lineClamp={2}>
                      {p.bird_name ?? "-"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" lineClamp={2}>
                      {p.address ?? "-"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{p.position ?? "-"}</Text>
                  </Table.Td>
                </Table.Tr>
              ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Box>
  );
}
