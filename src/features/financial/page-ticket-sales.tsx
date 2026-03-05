import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import type { typeDataEventListResponse } from "@/features/event/type";
import type { FinancialRecord } from "@/features/financial/type";
import useGetFinancialByEvent from "@/features/financial/hooks/useGetFinancialByEvent";
import ModalProcessFinancial from "@/features/financial/components/modal-process-financial";
import { axiosInstanceAPI } from "@/libs/axios";
import dayjs from "@/libs/dayjs";
import useFilterEventStore from "@/store/filter-event";
import { currencyRupiah } from "@/utils/currency";
import { Box, Button, Flex, Group, Table, Text } from "@mantine/core";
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

export default function PageTicketSales() {
  const navigate = useNavigate();
  const {
    event_id: defaultEventId,
    event_name: defaultEventName,
    setEventId: setStoreEventId,
  } = useFilterEventStore();
  const [selectedEvent, setSelectedEvent] = useState<OptionType | null>(
    defaultEventId
      ? { value: defaultEventId, label: defaultEventName || defaultEventId }
      : null,
  );
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [openProcess, setOpenProcess] = useState(false);

  const { data, isLoading, isSuccess, refetch } = useGetFinancialByEvent(
    selectedEvent?.value,
  );
  const payload = data?.data;
  const groups = payload?.event_category ?? [];
  const sumTicket = payload?.sum_ticket ?? 0;
  const sumPrice = payload?.sum_price ?? 0;
  const sumEventCategory = payload?.sum_event_category ?? 0;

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
        <Text fw={600}>Penjualan Tiket</Text>
      </Group>

      <Flex
        mb="md"
        align="flex-end"
        wrap="wrap"
        gap="sm"
        justify="space-between"
      >
        <Box w={{ base: "100%", sm: 320 }}>
          <Text size="sm" fw={500} mb={4} c="dimmed">
            Pilih Event
          </Text>
          <ReactAsyncSelect
            loadOptions={loadEventOptions}
            value={selectedEvent}
            onChange={(val) => {
              const option = val as OptionType | null;
              setSelectedEvent(option);
              setStoreEventId(option?.value ?? "", option?.label ?? "");
              setExpandedIndex(null);
            }}
            placeholder="Pilih event..."
            isClearable
            defaultOptions
          />
        </Box>
        <Button color="primary" size="sm" onClick={() => setOpenProcess(true)}>
          Tarik Transaksi
        </Button>
      </Flex>

      {!selectedEvent?.value && (
        <Text size="sm" c="dimmed">
          Pilih event untuk melihat penjualan tiket per kategori.
        </Text>
      )}

      {selectedEvent?.value && isSuccess && (
        <Group mb="md" gap="sm">
          <Box
            p="sm"
            style={{ border: "1px solid var(--mantine-color-gray-3)", borderRadius: 8, minWidth: 160 }}
          >
            <Text size="xs" c="dimmed">Total Tiket Terjual</Text>
            <Text fw={700} size="lg">{sumTicket}</Text>
          </Box>
          <Box
            p="sm"
            style={{ border: "1px solid var(--mantine-color-gray-3)", borderRadius: 8, minWidth: 160 }}
          >
            <Text size="xs" c="dimmed">Total Pendapatan</Text>
            <Text fw={700} size="lg">{currencyRupiah(sumPrice)}</Text>
          </Box>
          <Box
            p="sm"
            style={{ border: "1px solid var(--mantine-color-gray-3)", borderRadius: 8, minWidth: 160 }}
          >
            <Text size="xs" c="dimmed">Jumlah Kategori</Text>
            <Text fw={700} size="lg">{sumEventCategory}</Text>
          </Box>
        </Group>
      )}

      {selectedEvent?.value && (
        <Table.ScrollContainer minWidth={600}>
          <Table striped withTableBorder withColumnBorders>
            <Table.Thead>
              <Table.Tr bg="primary" c="white">
                <Table.Th c="inherit">Nama</Table.Th>
                <Table.Th c="inherit">Kode Trx</Table.Th>
                <Table.Th c="inherit">Telepon</Table.Th>
                <Table.Th c="inherit">Tanggal Bayar</Table.Th>
                <Table.Th c="inherit">Harga</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {isLoading && (
                <Table.Tr>
                  <Table.Td colSpan={5}>Memuat...</Table.Td>
                </Table.Tr>
              )}
              {isSuccess && groups.length === 0 && (
                <Table.Tr>
                  <Table.Td colSpan={5}>
                    Tidak ada data penjualan untuk event ini.
                  </Table.Td>
                </Table.Tr>
              )}
              {isSuccess &&
                groups.length > 0 &&
                groups.map((group, index) => (
                  <Fragment key={group.event_category.id}>
                    <Table.Tr
                      bg="gray.1"
                      style={{
                        cursor: group.data.length ? "pointer" : undefined,
                      }}
                      onClick={() => group.data.length && toggleExpand(index)}
                    >
                      <Table.Td colSpan={5} py="xs">
                        <Group gap="xs" wrap="wrap" justify="space-between">
                          <Group gap="xs" wrap="nowrap">
                            <Button
                              color="primary"
                              variant="subtle"
                              size="xs"
                              p={4}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(index);
                              }}
                              disabled={group.data.length === 0}
                            >
                              {expandedIndex === index ? (
                                <MdExpandLess size={20} />
                              ) : (
                                <MdExpandMore size={20} />
                              )}
                            </Button>
                            <Text size="sm" fw={500}>
                              {group.event_category.name}
                            </Text>
                          </Group>
                          <Group gap="md" wrap="nowrap">
                            <Box>
                              <Text size="xs" c="dimmed">Peserta</Text>
                              <Text size="sm" fw={600}>{group.data.length}</Text>
                            </Box>
                            <Box>
                              <Text size="xs" c="dimmed">Pendapatan</Text>
                              <Text size="sm" fw={600}>
                                {currencyRupiah(
                                  group.data.reduce((acc, r) => acc + (r.price ?? 0), 0)
                                )}
                              </Text>
                            </Box>
                          </Group>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                    {expandedIndex === index &&
                      group.data.map((row: FinancialRecord) => (
                        <Table.Tr key={row.id}>
                          <Table.Td>
                            <Text size="sm">{row.name_person}</Text>
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">{row.trx_code}</Text>
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">{row.phone}</Text>
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">
                              {row.paid_datetime
                                ? dayjs(row.paid_datetime).format(
                                    "DD MMM YYYY, HH:mm",
                                  )
                                : "-"}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">
                              {row.price != null
                                ? currencyRupiah(row.price)
                                : "-"}
                            </Text>
                          </Table.Td>
                        </Table.Tr>
                      ))}
                  </Fragment>
                ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}

      <ModalProcessFinancial
        open={openProcess}
        onClose={() => setOpenProcess(false)}
        onSuccess={() => refetch()}
        selectedEventId={selectedEvent?.value}
        selectedEventName={selectedEvent?.label}
      />
    </Box>
  );
}
