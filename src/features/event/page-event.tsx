import ModalDeleteConfirmation from "@/components/moleculs/modal/modal-delete-confirmation";
import ModalAddEvent from "@/features/event/components/modal-add-event";
import ModalDetailEvent from "@/features/event/components/modal-detail-event";
import ModalEditEvent from "@/features/event/components/modal-edit-event";
import useGetAllEvent from "@/features/event/hooks/useGetAllEvent";
import useMutateDeleteEvent from "@/features/event/hooks/useMutateDeleteEvent";
import type { typeDataEvent } from "@/features/event/type";
import { useDebounceCallback } from "@/hooks/useDebounceCallback";
import {
  Box,
  Button,
  Flex,
  Group,
  Input,
  Pagination,
  Table,
  Text,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { TiArrowBack } from "react-icons/ti";
import { useNavigate } from "react-router";

export default function PageEvent() {
  const navigate = useNavigate();
  const [openAdd, setOpenAdd] = useState(false);
  const [filter, setFilter] = useState({
    keyword: "",
    page: 1,
    limit: 10,
  });
  const [inputSearch, setInputSearch] = useState("");

  const {
    data: dataEvent,
    isLoading,
    refetch,
    isSuccess,
  } = useGetAllEvent(filter);

  const debouncedSearch = useDebounceCallback((val: string) => {
    setFilter((prev) => ({ ...prev, keyword: val, page: 1 }));
  }, 500);

  const onSuccessAdd = () => {
    setOpenAdd(false);
    refetch();
  };

  const [modalDeleteOpen, setModalDeleteOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<typeDataEvent | null>(
    null,
  );
  const { mutate: deleteEvent, isPending: isPendingDelete } =
    useMutateDeleteEvent();

  const handleDeleteEvent = () => {
    if (!eventToDelete?.id) return;
    deleteEvent(eventToDelete.id, {
      onSuccess: () => {
        setModalDeleteOpen(false);
        setEventToDelete(null);
        refetch();
        notifications.show({
          title: "Sukses",
          message: "Event berhasil dihapus",
          color: "green",
        });
      },
      onError: () => {
        setModalDeleteOpen(false);
        notifications.show({
          title: "Error",
          message: "Gagal menghapus event",
          color: "red",
        });
      },
    });
  };

  const [openDetail, setOpenDetail] = useState(false);
  const [eventToDetail, setEventToDetail] = useState<typeDataEvent | null>(
    null,
  );

  const [openEdit, setOpenEdit] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<typeDataEvent | null>(null);
  const onSuccessEdit = () => {
    setOpenEdit(false);
    setEventToEdit(null);
    refetch();
  };

  const events = dataEvent?.data?.data ?? [];
  const meta = dataEvent?.data?.meta;
  const totalPages = meta?.total_page ?? 0;

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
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
        <Text fw={600}>Event</Text>
      </Group>
      <Flex
        display="flex"
        direction={{ base: "column", md: "row" }}
        gap={10}
        mt={10}
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Button
          w={{ base: "100%", md: "auto" }}
          onClick={() => setOpenAdd(true)}
          sx={{ marginTop: 1 }}
          color="primary"
          size="sm"
        >
          Tambah Event
        </Button>
        <Input
          size="sm"
          leftSection={<CiSearch size={18} />}
          onChange={(e) => {
            const val = e.target.value;
            setInputSearch(val);
            debouncedSearch(val);
          }}
          placeholder="Cari nama event..."
          value={inputSearch}
          w={{ base: "100%", md: "auto" }}
        />
      </Flex>
      <Table.ScrollContainer
        mt={20}
        minWidth={200}
        maxHeight="calc(100vh - 300px)"
      >
        <Table striped>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Nama</Table.Th>
              <Table.Th>Tanggal</Table.Th>
              <Table.Th>Alamat</Table.Th>
              <Table.Th>Aksi</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {isSuccess &&
              events.length > 0 &&
              events.map((event: typeDataEvent) => (
                <Table.Tr key={event.id}>
                  <Table.Td>
                    <Text size="sm">{event.name}</Text>
                  </Table.Td>
                  <Table.Td>{formatDate(event.date)}</Table.Td>
                  <Table.Td>
                    <Text size="sm" lineClamp={2}>
                      {event.address}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Box sx={{ display: "flex", gap: 5, flexWrap: "nowrap" }}>
                      <Button
                        variant="light"
                        size="sm"
                        onClick={() => {
                          setEventToDetail(event);
                          setOpenDetail(true);
                        }}
                      >
                        Detail
                      </Button>
                      <Button
                        color="blue"
                        size="sm"
                        onClick={() => {
                          setEventToEdit(event);
                          setOpenEdit(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        color="red"
                        onClick={() => {
                          setEventToDelete(event);
                          setModalDeleteOpen(true);
                        }}
                      >
                        Hapus
                      </Button>
                    </Box>
                  </Table.Td>
                </Table.Tr>
              ))}
            {isSuccess && events.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={4} align="center" height={50}>
                  Tidak ada data ditemukan
                </Table.Td>
              </Table.Tr>
            )}
            {isLoading && (
              <Table.Tr>
                <Table.Td colSpan={4} align="center" height={50}>
                  Loading...
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
      <Flex mt={20} justify="end" px={20}>
        {isSuccess && totalPages > 0 && (
          <Pagination
            color="primary"
            value={filter.page}
            total={totalPages}
            onChange={(e) => setFilter((prev) => ({ ...prev, page: e }))}
          />
        )}
      </Flex>

      <ModalAddEvent
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSuccess={onSuccessAdd}
      />

      <ModalDetailEvent
        open={openDetail}
        onClose={() => {
          setOpenDetail(false);
          setEventToDetail(null);
        }}
        data={eventToDetail}
      />

      <ModalEditEvent
        open={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setEventToEdit(null);
        }}
        onSuccess={onSuccessEdit}
        defaultValue={eventToEdit}
      />

      <ModalDeleteConfirmation
        open={modalDeleteOpen}
        onClose={() => {
          setModalDeleteOpen(false);
          setEventToDelete(null);
        }}
        onSubmit={handleDeleteEvent}
        label="Yakin ingin menghapus event ini?"
        isDeleting={isPendingDelete}
        isSubmitDisabled={false}
      />
    </Box>
  );
}
