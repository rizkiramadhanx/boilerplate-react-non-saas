import useGetEventCategoryWinnerPublic from "@/features/public/hooks/useGetEventCategoryWinnerPublic";
import type { Participant } from "@/features/event/event-participant/type";
import day from "@/libs/dayjs";
import {
  Box,
  Button,
  Collapse,
  Divider,
  Grid,
  Table,
  Text,
  UnstyledButton,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Link, useParams } from "react-router";
import { ROUTES } from "@/enum/routes";

export default function PageEventParticipantWinner() {
  const { id: eventCategoryId } = useParams<{ id: string }>();
  const { data, isLoading, isSuccess } =
    useGetEventCategoryWinnerPublic(eventCategoryId);
  const [winnersOpen, { toggle: toggleWinners }] = useDisclosure(false);

  const eventData = data?.data;
  const rekapJuri = eventData?.rekap_ajuan_juri ?? [];
  const rekapPoint = eventData?.recap_point ?? [];
  const winners: Participant[] = eventData?.list ?? [];

  return (
    <Box maw={1200} mx="auto" p="md">
      {eventData && (
        <Box
          style={{
            textAlign: "center",
          }}
        >
          <Text size="xl" fw={700}>
            {eventData.name_event} - {eventData.name_event_category}
          </Text>
          <Text size="md" mt={4}>
            {day(eventData?.date).format("dddd, DD MMMM YYYY")} di{" "}
            {eventData?.address}
          </Text>
        </Box>
      )}
      <Grid gutter="md">
        {/* Rekap Ajuan Juri */}
        <Grid.Col span={{ base: 12, sm: 6 }}>
          <Text fw={600} size="lg" mb="sm">
            Rekap Ajuan Juri
          </Text>
          <Table.ScrollContainer minWidth={300}>
            <Table striped withTableBorder withColumnBorders>
              <Table.Thead>
                <Table.Tr bg="primary" c="white">
                  <Table.Th c="inherit">Juri</Table.Th>
                  <Table.Th c="inherit">Pengajuan Nominasi</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {rekapJuri.length === 0 ? (
                  <Table.Tr>
                    <Table.Td colSpan={2}>Tidak ada data.</Table.Td>
                  </Table.Tr>
                ) : (
                  rekapJuri.map((juri, idx) => (
                    <Table.Tr key={idx}>
                      <Table.Td>
                        <Text size="sm" fw={500}>
                          {juri.name}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm" ff="monospace">
                          {juri.pengajuan_nominasi.length > 0
                            ? juri.pengajuan_nominasi
                                .map((n) => String(n).padStart(2, "0"))
                                .join(" ")
                            : "-"}
                        </Text>
                      </Table.Td>
                    </Table.Tr>
                  ))
                )}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Grid.Col>

        {/* Rekap Point */}
        <Grid.Col span={{ base: 12, sm: 6 }}>
          <Text fw={600} size="lg" mb="sm">
            Rekap Point
          </Text>
          <Table.ScrollContainer minWidth={200}>
            <Table striped withTableBorder withColumnBorders>
              <Table.Thead>
                <Table.Tr bg="primary" c="white">
                  <Table.Th c="inherit">Point</Table.Th>
                  <Table.Th c="inherit">No. Gantangan</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {rekapPoint.length === 0 ? (
                  <Table.Tr>
                    <Table.Td colSpan={2}>Tidak ada data.</Table.Td>
                  </Table.Tr>
                ) : (
                  rekapPoint.map((item, idx) => (
                    <Table.Tr key={idx}>
                      <Table.Td>
                        <Text size="sm" fw={600}>
                          {item.point}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm" ff="monospace">
                          {item.position
                            .map((n) => String(n).padStart(2, "0"))
                            .join(" ")}
                        </Text>
                      </Table.Td>
                    </Table.Tr>
                  ))
                )}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Grid.Col>

        {/* Daftar Pemenang */}
        <Grid.Col span={12}>
          <UnstyledButton onClick={toggleWinners} w="100%">
            <Text fw={600} size="lg" mb="sm">
              Daftar Pemenang{" "}
              {winnersOpen ? (
                <ChevronUp size={18} />
              ) : (
                <ChevronDown size={18} />
              )}
            </Text>
          </UnstyledButton>
          <Collapse in={winnersOpen}>
            <Table.ScrollContainer minWidth={400}>
              <Table striped withTableBorder withColumnBorders>
                <Table.Thead>
                  <Table.Tr bg="primary" c="white">
                    <Table.Th c="inherit">Peringkat</Table.Th>
                    <Table.Th c="inherit">Nama</Table.Th>
                    <Table.Th c="inherit">Nama Burung</Table.Th>
                    <Table.Th c="inherit">Alamat</Table.Th>
                    <Table.Th c="inherit">No. Gantangan</Table.Th>
                    <Table.Th c="inherit">Score</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {isLoading && (
                    <Table.Tr>
                      <Table.Td colSpan={6}>Memuat...</Table.Td>
                    </Table.Tr>
                  )}
                  {isSuccess && winners.length === 0 && (
                    <Table.Tr>
                      <Table.Td colSpan={6}>Belum ada data pemenang.</Table.Td>
                    </Table.Tr>
                  )}
                  {isSuccess &&
                    winners.map((p) => (
                      <Table.Tr key={p.id}>
                        <Table.Td>
                          <Text size="sm" fw={600}>
                            {p.ranking ?? "-"}
                          </Text>
                        </Table.Td>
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
                        <Table.Td>
                          <Text size="sm">{p.score ?? "-"}</Text>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </Collapse>
        </Grid.Col>
      </Grid>
      <Divider my="lg" />
      <Box style={{ textAlign: "center" }}>
        <Button
          component={Link}
          to={ROUTES.Public.Participant + "/" + eventCategoryId}
          variant="light"
          size="sm"
        >
          ← Kembali ke Daftar Peserta
        </Button>
      </Box>
    </Box>
  );
}
