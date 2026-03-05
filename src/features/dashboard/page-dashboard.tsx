import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import useGetDashboardEvents from "@/features/dashboard/hooks/useGetDashboardEvents";
import useGetDashboardRegistrations from "@/features/dashboard/hooks/useGetDashboardRegistrations";
import useGetDashboardSummary from "@/features/dashboard/hooks/useGetDashboardSummary";
import useGetDashboardUsersCount from "@/features/dashboard/hooks/useGetDashboardUsersCount";
import type { typeDataEventListResponse } from "@/features/event/type";
import { axiosInstanceAPI } from "@/libs/axios";
import {
  Box,
  Divider,
  Paper,
  SimpleGrid,
  Skeleton,
  Text,
  Title,
} from "@mantine/core";
import { useState } from "react";
import {
  MdAttachMoney,
  MdConfirmationNumber,
  MdEvent,
  MdHowToReg,
  MdPeople,
} from "react-icons/md";

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);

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

export default function PageDashboard() {
  const [selectedEvent, setSelectedEvent] = useState<OptionType | null>(null);

  const { data: usersData, isLoading: usersLoading } =
    useGetDashboardUsersCount();
  const { data: eventsData, isLoading: eventsLoading } =
    useGetDashboardEvents();
  const { data: regData, isLoading: regLoading } =
    useGetDashboardRegistrations();
  const { data: regByEventData, isLoading: regByEventLoading } =
    useGetDashboardRegistrations({
      event_id: selectedEvent?.value,
      enabled: !!selectedEvent?.value,
    });
  const { data: summaryData, isLoading: summaryLoading } =
    useGetDashboardSummary();

  const usersCount = usersData?.data?.count ?? 0;
  const events = eventsData?.data ?? { past: 0, all: 0, upcoming: 0 };
  const registrations = regData?.data ?? {
    pending: 0,
    rejected: 0,
    expired: 0,
    paid: 0,
    total: 0,
  };
  const regByEvent = regByEventData?.data ?? null;
  const displayReg = selectedEvent && regByEvent ? regByEvent : registrations;
  const displayRegLoading = selectedEvent ? regByEventLoading : regLoading;
  const summary = summaryData?.data ?? {
    tiket_terjual: 0,
    jumlah_event: 0,
    sum_pendapatan: 0,
  };

  return (
    <Box p="md">
      <Title order={2} mb="lg">
        Dashboard
      </Title>

      {/* Summary Metrics */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md" mb="xl">
        <Paper p="md" radius="md" withBorder>
          <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Box c="teal.6">
              <MdConfirmationNumber size={24} />
            </Box>
            <Text size="sm" c="dimmed" fw={500}>
              Tiket Terjual
            </Text>
          </Box>
          {summaryLoading ? (
            <Skeleton height={32} mt="xs" />
          ) : (
            <Title order={3} mt="xs" c="teal.7">
              {summary.tiket_terjual.toLocaleString("id-ID")}
            </Title>
          )}
        </Paper>

        <Paper p="md" radius="md" withBorder>
          <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Box c="blue.6">
              <MdEvent size={24} />
            </Box>
            <Text size="sm" c="dimmed" fw={500}>
              Jumlah Event
            </Text>
          </Box>
          {summaryLoading ? (
            <Skeleton height={32} mt="xs" />
          ) : (
            <Title order={3} mt="xs" c="blue.7">
              {summary.jumlah_event.toLocaleString("id-ID")}
            </Title>
          )}
        </Paper>

        <Paper p="md" radius="md" withBorder>
          <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Box c="green.6">
              <MdAttachMoney size={24} />
            </Box>
            <Text size="sm" c="dimmed" fw={500}>
              Total Pendapatan
            </Text>
          </Box>
          {summaryLoading ? (
            <Skeleton height={32} mt="xs" />
          ) : (
            <Title order={3} mt="xs" c="green.7">
              {formatRupiah(summary.sum_pendapatan)}
            </Title>
          )}
        </Paper>
      </SimpleGrid>

      <Divider mb="xl" />

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
        <Paper p="md" radius="md" withBorder>
          <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Box c="primary.6">
              <MdPeople size={24} />
            </Box>
            <Text size="sm" c="dimmed" fw={500}>
              Total Pengguna
            </Text>
          </Box>
          {usersLoading ? (
            <Skeleton height={32} mt="xs" />
          ) : (
            <Title order={3} mt="xs" c="primary.7">
              {usersCount}
            </Title>
          )}
        </Paper>

        <Paper p="md" radius="md" withBorder>
          <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Box c="primary.6">
              <MdEvent size={24} />
            </Box>
            <Text size="sm" c="dimmed" fw={500}>
              Acara
            </Text>
          </Box>
          {eventsLoading ? (
            <Skeleton height={32} mt="xs" />
          ) : (
            <Box mt="xs">
              <Title order={3} c="primary.7">
                {events.all}
              </Title>
              <Text size="xs" c="dimmed">
                Mendatang: {events.upcoming} · Selesai: {events.past}
              </Text>
            </Box>
          )}
        </Paper>

        <Paper p="md" radius="md" withBorder>
          <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Box c="primary.6">
              <MdHowToReg size={24} />
            </Box>
            <Text size="sm" c="dimmed" fw={500}>
              Pendaftaran
            </Text>
          </Box>
          {displayRegLoading ? (
            <Skeleton height={56} mt="xs" />
          ) : (
            <Box mt="xs">
              <Title order={3} c="primary.7">
                {displayReg.total}
              </Title>
              <Text size="xs" c="dimmed">
                Menunggu: {displayReg.pending} · Lunas: {displayReg.paid} ·
                Ditolak: {displayReg.rejected} · Kadaluarsa: {displayReg.expired}
              </Text>
            </Box>
          )}
          <Text size="xs" fw={500} mt="md" mb="xs" c="dimmed">
            Filter berdasarkan Acara
          </Text>
          <ReactAsyncSelect
            loadOptions={loadEventOptions}
            value={selectedEvent}
            onChange={(val) => setSelectedEvent(val as OptionType | null)}
            placeholder="Pilih acara..."
            isClearable
            defaultOptions
          />
        </Paper>
      </SimpleGrid>
    </Box>
  );
}
