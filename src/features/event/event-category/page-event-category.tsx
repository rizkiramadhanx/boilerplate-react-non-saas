import ModalDeleteConfirmation from "@/components/moleculs/modal/modal-delete-confirmation";
import PaginationTotal from "@/components/moleculs/PaginationTotal";
import useGetAllEvent from "@/features/event/hooks/useGetAllEvent";
import ModalAddEventCategory from "@/features/event/event-category/components/modal-add-event-category";
import ModalDetailEventCategory from "@/features/event/event-category/components/modal-detail-event-category";
import ModalEditEventCategory from "@/features/event/event-category/components/modal-edit-event-category";
import useGetAllEventCategory from "@/features/event/event-category/hooks/useGetAllEventCategory";
import useMutateDeleteEventCategory from "@/features/event/event-category/hooks/useMutateDeleteEventCategory";
import type { typeDataEventCategory } from "@/features/event/event-category/type";
import { useDebounceCallback } from "@/hooks/useDebounceCallback";
import dayjs from "@/libs/dayjs";
import useFilterEventStore from "@/store/filter-event";
import {
  Box,
  Button,
  Flex,
  Group,
  Input,
  Pagination,
  Select,
  Table,
  Text,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { TiArrowBack } from "react-icons/ti";
import { useNavigate } from "react-router";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);

export default function PageEventCategory() {
  const navigate = useNavigate();
  const { event_id: defaultEventId, setEventId: setStoreEventId } =
    useFilterEventStore();
  const [openAdd, setOpenAdd] = useState(false);
  const [filter, setFilter] = useState({
    keyword: "",
    page: 1,
    limit: 25,
    event_id: defaultEventId,
  });
  const [inputSearch, setInputSearch] = useState("");

  const { data: eventListData } = useGetAllEvent({ page: 1, limit: 100, keyword: "" });
  const events = eventListData?.data?.data ?? [];
  const eventFilterOptions = [
    { value: "", label: "Semua Event" },
    ...events.map((e) => ({ value: e.id, label: e.name })),
  ];

  const handleEventFilterChange = (value: string | null) => {
    const eventId = value ?? "";
    const selected = events.find((e) => e.id === eventId);
    setStoreEventId(eventId, selected?.name ?? "");
    setFilter((prev) => ({ ...prev, event_id: eventId, page: 1 }));
  };

  const {
    data: dataCategory,
    isLoading,
    refetch,
    isSuccess,
  } = useGetAllEventCategory({
    page: filter.page,
    limit: filter.limit,
    keyword: filter.keyword,
    event_id: filter.event_id || undefined,
  });

  const debouncedSearch = useDebounceCallback((val: string) => {
    setFilter((prev) => ({ ...prev, keyword: val, page: 1 }));
  }, 500);

  const onSuccessAdd = () => {
    setOpenAdd(false);
    refetch();
  };

  const [openDetail, setOpenDetail] = useState(false);
  const [categoryToDetail, setCategoryToDetail] = useState<typeDataEventCategory | null>(null);

  const [openEdit, setOpenEdit] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<typeDataEventCategory | null>(null);
  const onSuccessEdit = () => {
    setOpenEdit(false);
    setCategoryToEdit(null);
    refetch();
  };

  const [modalDeleteOpen, setModalDeleteOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<typeDataEventCategory | null>(null);
  const { mutate: deleteCategory, isPending: isPendingDelete } =
    useMutateDeleteEventCategory();

  const handleDeleteCategory = () => {
    if (!categoryToDelete?.id) return;
    deleteCategory(categoryToDelete.id, {
      onSuccess: () => {
        setModalDeleteOpen(false);
        setCategoryToDelete(null);
        refetch();
        notifications.show({
          title: "Sukses",
          message: "Kategori event berhasil dihapus",
          color: "green",
        });
      },
      onError: () => {
        setModalDeleteOpen(false);
        notifications.show({
          title: "Error",
          message: "Gagal menghapus kategori event",
          color: "red",
        });
      },
    });
  };

  const categories = dataCategory?.data?.data ?? [];
  const meta = dataCategory?.data?.meta;
  const totalPages = meta?.total_page ?? 0;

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
        <Text fw={600}>Kategori Event</Text>
      </Group>
      <Flex
        display="flex"
        direction={{ base: "column", md: "row" }}
        gap={10}
        mt={10}
        sx={{ justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}
      >
        <Button
          w={{ base: "100%", md: "auto" }}
          onClick={() => setOpenAdd(true)}
          sx={{ marginTop: 1 }}
          color="primary"
          size="sm"
        >
          Tambah Kategori
        </Button>
        <Group gap="xs" wrap="wrap">
          <Select
            size="sm"
            placeholder="Filter event"
            data={eventFilterOptions}
            value={filter.event_id || null}
            onChange={handleEventFilterChange}
            clearable
            w={{ base: "100%", sm: 200 }}
          />
          <Input
            size="sm"
            leftSection={<CiSearch size={18} />}
            onChange={(e) => {
              const val = e.target.value;
              setInputSearch(val);
              debouncedSearch(val);
            }}
            placeholder="Cari nama kategori..."
            value={inputSearch}
            w={{ base: "100%", sm: 220 }}
          />
        </Group>
      </Flex>
      <Table.ScrollContainer
        mt={10}
        minWidth={200}
        maxHeight="calc(100vh - 300px)"
      >
        <Table striped>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Event</Table.Th>
              <Table.Th>Nama Kategori</Table.Th>
              <Table.Th>Harga</Table.Th>
              <Table.Th>Maks. Peserta</Table.Th>
              <Table.Th>Dibuat</Table.Th>
              <Table.Th>Aksi</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {isSuccess &&
              categories.length > 0 &&
              categories.map((row: typeDataEventCategory) => (
                <Table.Tr key={row.id}>
                  <Table.Td>
                    <Text size="sm">{row.event?.name ?? "-"}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{row.name}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{formatPrice(row.price ?? 0)}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{row.max_participant ?? "-"}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{row.created_at ? dayjs(row.created_at).format("DD MMM YYYY, HH.mm") : "-"}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Box sx={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      <Button
                        variant="light"
                        size="sm"
                        onClick={() => {
                          setCategoryToDetail(row);
                          setOpenDetail(true);
                        }}
                      >
                        Detail
                      </Button>
                      <Button
                        color="blue"
                        size="sm"
                        onClick={() => {
                          setCategoryToEdit(row);
                          setOpenEdit(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        color="red"
                        onClick={() => {
                          setCategoryToDelete(row);
                          setModalDeleteOpen(true);
                        }}
                      >
                        Hapus
                      </Button>
                    </Box>
                  </Table.Td>
                </Table.Tr>
              ))}
            {isSuccess && categories.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={6} align="center" height={50}>
                  Tidak ada data ditemukan
                </Table.Td>
              </Table.Tr>
            )}
            {isLoading && (
              <Table.Tr>
                <Table.Td colSpan={6} align="center" height={50}>
                  Loading...
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
      <Flex mt={10} justify="space-between" align="center" px={20} wrap="wrap" gap="sm">
        <PaginationTotal
          total={meta?.total ?? 0}
          page={filter.page}
          limit={filter.limit}
        />
        {isSuccess && totalPages > 0 && (
          <Pagination
            color="primary"
            value={filter.page}
            total={totalPages}
            onChange={(e) => setFilter((prev) => ({ ...prev, page: e }))}
          />
        )}
      </Flex>

      <ModalAddEventCategory
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSuccess={onSuccessAdd}
      />

      <ModalDetailEventCategory
        open={openDetail}
        onClose={() => {
          setOpenDetail(false);
          setCategoryToDetail(null);
        }}
        data={categoryToDetail}
      />

      <ModalEditEventCategory
        open={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setCategoryToEdit(null);
        }}
        onSuccess={onSuccessEdit}
        defaultValue={categoryToEdit}
        events={events}
      />

      <ModalDeleteConfirmation
        open={modalDeleteOpen}
        onClose={() => {
          setModalDeleteOpen(false);
          setCategoryToDelete(null);
        }}
        onSubmit={handleDeleteCategory}
        label="Yakin ingin menghapus kategori event ini?"
        isDeleting={isPendingDelete}
        isSubmitDisabled={false}
      />
    </Box>
  );
}
