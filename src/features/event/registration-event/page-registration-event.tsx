import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import ModalDeleteConfirmation from "@/components/moleculs/modal/modal-delete-confirmation";
import PaginationTotal from "@/components/moleculs/PaginationTotal";
import type { typeDataEventCategoryListResponse } from "@/features/event/event-category/type";
import type { typeDataEventListResponse } from "@/features/event/type";
import ModalAddRegistrationEvent from "@/features/event/registration-event/components/modal-add-registration-event";
import ModalEditRegistrationEvent from "@/features/event/registration-event/components/modal-edit-registration-event";
import ModalReregisterRegistrationEvent from "@/features/event/registration-event/components/modal-reregister-registration-event";
import ModalUpdateStatusByTrx from "@/features/event/registration-event/components/modal-update-status-by-trx";
import useGetAllEventCategory from "@/features/event/event-category/hooks/useGetAllEventCategory";
import useGetAllRegistrationEvent from "@/features/event/registration-event/hooks/useGetAllRegistrationEvent";
import useMutateDeleteRegistrationEvent from "@/features/event/registration-event/hooks/useMutateDeleteRegistrationEvent";
import { REGISTRATION_EVENT_STATUS_BADGE_COLOR } from "@/features/event/registration-event/constant";
import type { typeDataRegistrationEvent } from "@/features/event/registration-event/type";
import {
  REGISTRATION_EVENT_STATUS_LABELS,
  REGISTRATION_EVENT_STATUS,
} from "@/features/event/registration-event/type";
import { useDebounceCallback } from "@/hooks/useDebounceCallback";
import dayjs from "@/libs/dayjs";
import { axiosInstanceAPI } from "@/libs/axios";
import useFilterEventStore from "@/store/filter-event";
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Flex,
  Group,
  Input,
  Pagination,
  Table,
  Text,
  Tooltip,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useCallback, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { MdContentCopy } from "react-icons/md";
import { TiArrowBack } from "react-icons/ti";
import { useNavigate } from "react-router";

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

const loadEventCategoryOptions = async (
  inputValue: string,
  eventId?: string,
): Promise<OptionType[]> => {
  const response =
    await axiosInstanceAPI.request<typeDataEventCategoryListResponse>({
      method: "GET",
      url: "/api/event-category",
      params: {
        page: 1,
        limit: 20,
        keyword: inputValue || undefined,
        event_id: eventId || undefined,
      },
    });
  const list = response.data?.data ?? [];
  return list.map((c) => ({ value: c.id, label: c.name }));
};

export default function PageRegistrationEvent() {
  const navigate = useNavigate();
  const {
    event_id: defaultEventId,
    event_name: defaultEventName,
    event_category_id: defaultEventCategoryId,
    event_category_name: defaultEventCategoryName,
    setEventId: setStoreEventId,
    setEventCategoryId: setStoreEventCategoryId,
  } = useFilterEventStore();
  const [openAdd, setOpenAdd] = useState(false);
  const [openKonfirmasiTrx, setOpenKonfirmasiTrx] = useState(false);
  const [filter, setFilter] = useState({
    keyword: "",
    page: 1,
    limit: 25,
    event_id: defaultEventId,
    event_category_id: defaultEventCategoryId,
  });
  const [inputSearch, setInputSearch] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<OptionType | null>(
    defaultEventId
      ? { value: defaultEventId, label: defaultEventName || defaultEventId }
      : null,
  );
  const [selectedEventCategory, setSelectedEventCategory] =
    useState<OptionType | null>(
      defaultEventCategoryId
        ? {
            value: defaultEventCategoryId,
            label: defaultEventCategoryName || defaultEventCategoryId,
          }
        : null,
    );

  const { data: categoryListData } = useGetAllEventCategory({
    page: 1,
    limit: 100,
    keyword: "",
  });
  const categories = categoryListData?.data?.data ?? [];

  const loadEventCategoryOptionsForSelect = useCallback(
    (inputValue: string) =>
      loadEventCategoryOptions(inputValue, filter.event_id || undefined),
    [filter.event_id],
  );

  const {
    data: dataRegistration,
    isLoading,
    refetch,
    isSuccess,
  } = useGetAllRegistrationEvent({
    page: filter.page,
    limit: filter.limit,
    keyword: filter.keyword,
    event_id: filter.event_id || undefined,
    event_category_id: filter.event_category_id || undefined,
  });

  const debouncedSearch = useDebounceCallback((val: string) => {
    setFilter((prev) => ({ ...prev, keyword: val, page: 1 }));
  }, 500);

  const onSuccessAdd = () => {
    setOpenAdd(false);
    refetch();
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [registrationToEdit, setRegistrationToEdit] =
    useState<typeDataRegistrationEvent | null>(null);
  const onSuccessEdit = () => {
    setOpenEdit(false);
    setRegistrationToEdit(null);
    refetch();
  };

  const [modalDeleteOpen, setModalDeleteOpen] = useState(false);
  const [registrationToDelete, setRegistrationToDelete] =
    useState<typeDataRegistrationEvent | null>(null);
  const [openReregister, setOpenReregister] = useState(false);
  const [registrationToReregister, setRegistrationToReregister] =
    useState<typeDataRegistrationEvent | null>(null);
  const { mutate: deleteRegistration, isPending: isPendingDelete } =
    useMutateDeleteRegistrationEvent();

  const onSuccessReregister = () => {
    setOpenReregister(false);
    setRegistrationToReregister(null);
    refetch();
  };

  const handleDeleteRegistration = () => {
    if (!registrationToDelete?.id) return;
    deleteRegistration(registrationToDelete.id, {
      onSuccess: () => {
        setModalDeleteOpen(false);
        setRegistrationToDelete(null);
        refetch();
        notifications.show({
          title: "Sukses",
          message: "Pendaftaran event berhasil dihapus",
          color: "green",
        });
      },
      onError: () => {
        setModalDeleteOpen(false);
        notifications.show({
          title: "Error",
          message: "Gagal menghapus pendaftaran event",
          color: "red",
        });
      },
    });
  };

  const registrations = dataRegistration?.data?.data ?? [];
  const meta = dataRegistration?.data?.meta;
  const totalPages = meta?.total_page ?? 0;

  return (
    <Box px={20} py={10}>
      <Flex mb="md" justify="space-between" align="center" wrap="wrap" gap="sm">
        <Group gap="xs">
          <Button
            variant="filled"
            color="primary"
            size="xs"
            onClick={() => navigate(-1)}
          >
            <TiArrowBack />
          </Button>
          <Text fw={600}>Pendaftaran Event</Text>
        </Group>
        <Button
          variant="light"
          color="primary"
          size="sm"
          onClick={() => setOpenKonfirmasiTrx(true)}
        >
          Konfirmasi Transaksi
        </Button>
      </Flex>
      <Flex
        display="flex"
        direction={{ base: "column", md: "row" }}
        gap={10}
        mt={10}
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Button
          w={{ base: "100%", md: "auto" }}
          onClick={() => setOpenAdd(true)}
          sx={{ marginTop: 1 }}
          color="primary"
          size="sm"
        >
          Tambah Pendaftaran
        </Button>
        <Group gap="xs" wrap="wrap">
          <Box w={{ base: "100%", sm: 200 }}>
            <ReactAsyncSelect
              loadOptions={loadEventOptions}
              value={selectedEvent}
              onChange={(val) => {
                const option = val as OptionType | null;
                setSelectedEvent(option);
                setSelectedEventCategory(null);
                const eventId = option?.value ?? "";
                setStoreEventId(eventId, option?.label ?? "");
                setStoreEventCategoryId("", "");
                setFilter((prev) => ({
                  ...prev,
                  event_id: eventId,
                  event_category_id: "",
                  page: 1,
                }));
              }}
              placeholder="Filter acara..."
              isClearable
              defaultOptions
            />
          </Box>
          <Box w={{ base: "100%", sm: 220 }}>
            <ReactAsyncSelect
              loadOptions={loadEventCategoryOptionsForSelect}
              value={selectedEventCategory}
              isDisabled={!selectedEvent?.value}
              onChange={(val) => {
                const option = val as OptionType | null;
                setSelectedEventCategory(option);
                const categoryId = option?.value ?? "";
                setStoreEventCategoryId(categoryId, option?.label ?? "");
                setFilter((prev) => ({
                  ...prev,
                  event_category_id: categoryId,
                  page: 1,
                }));
              }}
              placeholder="Filter kategori event..."
              isClearable
              defaultOptions
            />
          </Box>
          <Input
            size="sm"
            leftSection={<CiSearch size={18} />}
            onChange={(e) => {
              const val = e.target.value;
              setInputSearch(val);
              debouncedSearch(val);
            }}
            placeholder="Cari nama peserta..."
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
              <Table.Th>Kode Trx</Table.Th>
              <Table.Th>Nama</Table.Th>
              <Table.Th>Telepon</Table.Th>
              <Table.Th>Kategori Event - Event</Table.Th>
              <Table.Th>Tanggal Lomba</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Expired</Table.Th>
              <Table.Th>Daftar Ulang</Table.Th>
              <Table.Th>Dibuat</Table.Th>
              <Table.Th>Aksi</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {isSuccess &&
              registrations.length > 0 &&
              registrations.map((row: typeDataRegistrationEvent) => (
                <Table.Tr key={row.id}>
                  <Table.Td>
                    <Group gap="xs" wrap="nowrap">
                      <Text size="sm">{row.trx_code ?? "-"}</Text>
                      {row.trx_code && (
                        <Tooltip label="Salin">
                          <ActionIcon
                            variant="subtle"
                            size="sm"
                            color="gray"
                            onClick={() => {
                              navigator.clipboard.writeText(row.trx_code ?? "");
                              notifications.show({
                                title: "Disalin",
                                message: "Kode transaksi disalin ke clipboard",
                                color: "green",
                              });
                            }}
                          >
                            <MdContentCopy size={16} />
                          </ActionIcon>
                        </Tooltip>
                      )}
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{row.name}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{row.phone}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">
                      {[row.event_category?.name, row.event?.name]
                        .filter(Boolean)
                        .join(" - ") || "-"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">
                      {row.event?.date
                        ? dayjs(row.event.date).format("DD MMM YYYY")
                        : "-"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    {row.status ? (
                      <Badge
                        miw={"80"}
                        color={
                          REGISTRATION_EVENT_STATUS_BADGE_COLOR[row.status] ??
                          "gray"
                        }
                        variant="light"
                        style={{ textTransform: "capitalize" }}
                        size="sm"
                      >
                        {REGISTRATION_EVENT_STATUS_LABELS[row.status] ??
                          row.status}
                      </Badge>
                    ) : (
                      <Text size="sm">-</Text>
                    )}
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">
                      {row.expired_at
                        ? dayjs(row.expired_at).format(" HH:mm, DD MMM YYYY")
                        : "-"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">
                      {row.time_reregistration
                        ? dayjs(row.time_reregistration).format(
                            " HH:mm, DD MMM YYYY",
                          )
                        : "-"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">
                      {row.created_at
                        ? dayjs(row.created_at).format(" HH:mm, DD MMM YYYY")
                        : "-"}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Box sx={{ display: "flex", gap: 5, flexWrap: "nowrap" }}>
                      {String(row.status).toUpperCase() ===
                        REGISTRATION_EVENT_STATUS.PAID &&
                        !row.time_reregistration && (
                          <Button
                            size="sm"
                            color="green"
                            onClick={() => {
                              setRegistrationToReregister(row);
                              setOpenReregister(true);
                            }}
                          >
                            Daftar Ulang
                          </Button>
                        )}
                      {!row.time_reregistration && (
                        <Button
                          color="blue"
                          size="sm"
                          onClick={() => {
                            setRegistrationToEdit(row);
                            setOpenEdit(true);
                          }}
                        >
                          Edit
                        </Button>
                      )}

                      <Button
                        size="sm"
                        color="red"
                        onClick={() => {
                          setRegistrationToDelete(row);
                          setModalDeleteOpen(true);
                        }}
                      >
                        Hapus
                      </Button>
                    </Box>
                  </Table.Td>
                </Table.Tr>
              ))}
            {isSuccess && registrations.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={10} align="center" height={50}>
                  Tidak ada data ditemukan
                </Table.Td>
              </Table.Tr>
            )}
            {isLoading && (
              <Table.Tr>
                <Table.Td colSpan={10} align="center" height={50}>
                  Loading...
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
      <Flex
        mt={10}
        justify="space-between"
        align="center"
        px={20}
        wrap="wrap"
        gap="sm"
      >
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

      <ModalAddRegistrationEvent
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSuccess={onSuccessAdd}
      />

      <ModalEditRegistrationEvent
        open={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setRegistrationToEdit(null);
        }}
        onSuccess={onSuccessEdit}
        defaultValue={registrationToEdit}
        defaultEventOption={selectedEvent}
        defaultEventCategoryOption={
          registrationToEdit?.event_category
            ? {
                value: registrationToEdit.event_category.id,
                label: registrationToEdit.event_category.name,
              }
            : null
        }
        eventCategories={categories.map((c) => ({ id: c.id, name: c.name }))}
      />

      <ModalReregisterRegistrationEvent
        open={openReregister}
        onClose={() => {
          setOpenReregister(false);
          setRegistrationToReregister(null);
        }}
        onSuccess={onSuccessReregister}
        defaultValue={registrationToReregister}
      />

      <ModalDeleteConfirmation
        open={modalDeleteOpen}
        onClose={() => {
          setModalDeleteOpen(false);
          setRegistrationToDelete(null);
        }}
        onSubmit={handleDeleteRegistration}
        label="Yakin ingin menghapus pendaftaran event ini?"
        isDeleting={isPendingDelete}
        isSubmitDisabled={false}
      />

      <ModalUpdateStatusByTrx
        open={openKonfirmasiTrx}
        onClose={() => setOpenKonfirmasiTrx(false)}
        onSuccess={() => refetch()}
        trxCode={null}
      />
    </Box>
  );
}
