import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import type { typeDataEventListResponse } from "@/features/event/type";
import ModalDeleteConfirmation from "@/components/moleculs/modal/modal-delete-confirmation";
import ModalListAssessment from "@/features/event/assessment/components/modal-list-assessment";
import ModalEditParticipant from "@/features/event/event-participant/components/modal-edit-participant";
import useGetParticipantsByEvent from "@/features/event/event-participant/hooks/useGetParticipantsByEvent";
import useMutateDeleteParticipant from "@/features/event/event-participant/hooks/useMutateDeleteParticipant";
import type {
  Participant,
  ParticipantsByEventGroup,
} from "@/features/event/event-participant/type";
import { axiosInstanceAPI } from "@/libs/axios";
import dayjs from "@/libs/dayjs";
import useFilterEventStore from "@/store/filter-event";
import { notifications } from "@mantine/notifications";
import { Box, Button, Flex, Group, Table, Text } from "@mantine/core";
import { Fragment, useState } from "react";
import { TiArrowBack } from "react-icons/ti";
import { Link, useNavigate } from "react-router";
import { MdExpandLess, MdExpandMore } from "react-icons/md";
import { ROUTES } from "@/enum/routes";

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
  const [assessmentCategory, setAssessmentCategory] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const { data, isLoading, isSuccess, refetch } = useGetParticipantsByEvent(
    selectedEvent?.value,
  );
  const groups: ParticipantsByEventGroup[] = data?.data ?? [];

  const [participantToDelete, setParticipantToDelete] =
    useState<Participant | null>(null);
  const [participantToEdit, setParticipantToEdit] =
    useState<Participant | null>(null);
  const { mutate: deleteParticipant, isPending: isPendingDelete } =
    useMutateDeleteParticipant();

  const handleDeleteParticipant = () => {
    if (!participantToDelete?.id) return;
    deleteParticipant(participantToDelete.id, {
      onSuccess: () => {
        setParticipantToDelete(null);
        refetch();
        notifications.show({
          title: "Sukses",
          message: "Peserta berhasil dihapus",
          color: "green",
        });
      },
      onError: () => {
        setParticipantToDelete(null);
        notifications.show({
          title: "Error",
          message: "Gagal menghapus peserta",
          color: "red",
        });
      },
    });
  };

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
      </Group>

      {!selectedEvent?.value && (
        <Text size="sm" c="dimmed">
          Pilih acara untuk melihat peserta per kategori.
        </Text>
      )}

      {selectedEvent?.value && (
        <Table.ScrollContainer minWidth={600}>
          <Table striped withTableBorder withColumnBorders>
            <Table.Thead>
              <Table.Tr bg="primary" c="white">
                <Table.Th c="inherit">Ranking</Table.Th>
                <Table.Th c="inherit">Kategori</Table.Th>
                <Table.Th c="inherit">Nama</Table.Th>
                <Table.Th c="inherit">Nama Burung</Table.Th>
                <Table.Th c="inherit">Alamat</Table.Th>
                <Table.Th c="inherit">No. Gantangan</Table.Th>
                <Table.Th c="inherit">Score</Table.Th>
                <Table.Th c="inherit">Dibuat</Table.Th>
                <Table.Th c="inherit">Aksi</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {isLoading && (
                <Table.Tr>
                  <Table.Td colSpan={9}>Memuat...</Table.Td>
                </Table.Tr>
              )}
              {isSuccess && groups.length === 0 && (
                <Table.Tr>
                  <Table.Td colSpan={9}>Tidak ada data peserta.</Table.Td>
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
                      <Table.Td colSpan={9} py="xs">
                        <Flex
                          gap="xs"
                          wrap="nowrap"
                          justify="space-between"
                          align="center"
                        >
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
                            <Text size="sm" c="dimmed">
                              ({group.data.length} peserta)
                            </Text>
                          </Group>
                          <Group gap="xs" wrap="nowrap" onClick={(e) => e.stopPropagation()}>
                            <Button
                              size="xs"
                              color="primary"
                              variant="light"
                              onClick={(e) => {
                                e.stopPropagation();
                                setAssessmentCategory({
                                  id: group.event_category.id,
                                  name: group.event_category.name,
                                });
                              }}
                            >
                              Penilaian
                            </Button>
                            <Button
                              size="xs"
                              color="gray"
                              variant="light"
                              component={Link}
                              to={`${ROUTES.Public.Participant}/${group.event_category.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Tampilan Publik
                            </Button>
                            <Button
                              size="xs"
                              color="gray"
                              variant="light"
                              component={Link}
                              to={`${ROUTES.Public.ParticipantWinner}/${group.event_category.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Rekap Pemenang
                            </Button>
                          </Group>
                        </Flex>
                      </Table.Td>
                    </Table.Tr>
                    {expandedIndex === index &&
                      group.data.map((p: Participant) => (
                        <Table.Tr key={p.id}>
                          <Table.Td>
                            <Text size="sm">
                              {p.ranking != null ? p.ranking : "-"}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm" lineClamp={2}>
                              {group.event_category.name}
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
                            <Text size="sm" lineClamp={2}>
                              {p.position ?? "-"}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">{p.score || "-"}</Text>
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">
                              {p.created_at
                                ? dayjs(p.created_at).format(
                                    "HH:mm, DD MMM YYYY",
                                  )
                                : "-"}
                            </Text>
                          </Table.Td>

                          <Table.Td>
                            <Group gap="xs">
                              <Button
                                size="xs"
                                color="blue"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setParticipantToEdit(p);
                                }}
                              >
                                Edit
                              </Button>
                              <Button
                                size="xs"
                                color="red"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setParticipantToDelete(p);
                                }}
                              >
                                Hapus
                              </Button>
                            </Group>
                          </Table.Td>
                        </Table.Tr>
                      ))}
                  </Fragment>
                ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}

      <ModalListAssessment
        open={assessmentCategory !== null}
        onClose={() => setAssessmentCategory(null)}
        eventCategoryId={assessmentCategory?.id ?? null}
        eventCategoryName={assessmentCategory?.name ?? ""}
        onSuccess={() => refetch()}
      />

      <ModalEditParticipant
        open={participantToEdit !== null}
        onClose={() => setParticipantToEdit(null)}
        onSuccess={() => refetch()}
        participant={participantToEdit}
      />

      <ModalDeleteConfirmation
        open={participantToDelete !== null}
        onClose={() => setParticipantToDelete(null)}
        onSubmit={handleDeleteParticipant}
        isDeleting={isPendingDelete}
        isSubmitDisabled={false}
        label={`Yakin ingin menghapus peserta "${participantToDelete?.name ?? ""}"?`}
      />
    </Box>
  );
}
