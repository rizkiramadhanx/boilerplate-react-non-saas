import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import type { typeDataEventListResponse } from "@/features/event/type";
import useGetParticipantsByEvent from "@/features/event/event-participant/hooks/useGetParticipantsByEvent";
import type {
  Participant,
  ParticipantsByEventGroup,
} from "@/features/event/event-participant/type";
import { axiosInstanceAPI } from "@/libs/axios";
import dayjs from "@/libs/dayjs";
import {
  Box,
  Button,
  Collapse,
  Group,
  Table,
  Text,
} from "@mantine/core";
import { Fragment, useState } from "react";
import { TiArrowBack } from "react-icons/ti";
import { useNavigate } from "react-router";
import { MdExpandLess, MdExpandMore } from "react-icons/md";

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

export default function PageParticipant() {
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState<OptionType | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const { data, isLoading, isSuccess } = useGetParticipantsByEvent(
    selectedEvent?.value
  );
  const groups: ParticipantsByEventGroup[] = data?.data ?? [];

  const toggleExpand = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <Box px={20} py={10}>
      <Group mb="md">
        <Button
          variant="filled"
          color="primary"
          size="xs"
          onClick={() => navigate(-1)}
        >
          <TiArrowBack />
        </Button>
        <Text fw={600}>Peserta</Text>
      </Group>

      <Group mb="md" align="flex-end">
        <Box w={{ base: "100%", sm: 320 }}>
          <Text size="sm" fw={500} mb={4} c="dimmed">
            Pilih Acara
          </Text>
          <ReactAsyncSelect
            loadOptions={loadEventOptions}
            value={selectedEvent}
            onChange={(val) => {
              setSelectedEvent(val as OptionType | null);
              setExpandedIndex(null);
            }}
            placeholder="Pilih acara..."
            isClearable
            defaultOptions
          />
        </Box>
      </Group>

      {!selectedEvent?.value && (
        <Text size="sm" c="dimmed">
          Pilih acara untuk melihat peserta per kategori.
        </Text>
      )}

      {selectedEvent?.value && (
        <Table.ScrollContainer minWidth={400}>
          <Table striped>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Kategori</Table.Th>
                <Table.Th>Jumlah Peserta</Table.Th>
                <Table.Th w={80}></Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {isLoading && (
                <Table.Tr>
                  <Table.Td colSpan={3}>Memuat...</Table.Td>
                </Table.Tr>
              )}
              {isSuccess && groups.length === 0 && (
                <Table.Tr>
                  <Table.Td colSpan={3}>Tidak ada data peserta.</Table.Td>
                </Table.Tr>
              )}
              {isSuccess &&
                groups.length > 0 &&
                groups.map((group, index) => (
                  <Fragment key={group.event_category.id}>
                    <Table.Tr>
                      <Table.Td>
                        <Text size="sm" fw={500}>
                          {group.event_category.name}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm">{group.data.length}</Text>
                      </Table.Td>
                      <Table.Td>
                        <Button
                          variant="subtle"
                          size="xs"
                          p={4}
                          onClick={() => toggleExpand(index)}
                          disabled={group.data.length === 0}
                        >
                          {expandedIndex === index ? (
                            <MdExpandLess size={20} />
                          ) : (
                            <MdExpandMore size={20} />
                          )}
                        </Button>
                      </Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Td colSpan={3} p={0} style={{ borderBottom: "none", verticalAlign: "top" }}>
                        <Collapse in={expandedIndex === index}>
                          <Box p="sm" bg="gray.0">
                            <Table withTableBorder withColumnBorders>
                              <Table.Thead>
                                <Table.Tr>
                                  <Table.Th>Nama</Table.Th>
                                  <Table.Th>Nama Burung</Table.Th>
                                  <Table.Th>Alamat</Table.Th>
                                  <Table.Th>Posisi</Table.Th>
                                  <Table.Th>Dibuat</Table.Th>
                                </Table.Tr>
                              </Table.Thead>
                              <Table.Tbody>
                                {group.data.map((p: Participant) => (
                                  <Table.Tr key={p.id}>
                                    <Table.Td>
                                      <Text size="sm">{p.name}</Text>
                                    </Table.Td>
                                    <Table.Td>
                                      <Text size="sm">{p.bird_name ?? "-"}</Text>
                                    </Table.Td>
                                    <Table.Td>
                                      <Text size="sm">{p.address ?? "-"}</Text>
                                    </Table.Td>
                                    <Table.Td>
                                      <Text size="sm">{p.position}</Text>
                                    </Table.Td>
                                    <Table.Td>
                                      <Text size="sm">
                                        {p.created_at
                                          ? dayjs(p.created_at).format(
                                              "DD MMM YYYY, HH.mm"
                                            )
                                          : "-"}
                                      </Text>
                                    </Table.Td>
                                  </Table.Tr>
                                ))}
                              </Table.Tbody>
                            </Table>
                          </Box>
                        </Collapse>
                      </Table.Td>
                    </Table.Tr>
                  </Fragment>
                ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}
    </Box>
  );
}
