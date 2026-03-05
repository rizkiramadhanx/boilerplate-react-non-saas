import ModalDeleteConfirmation from "@/components/moleculs/modal/modal-delete-confirmation";
import type { Assessment } from "@/features/event/assessment/type";
import useGetAssessmentsByEventCategory from "@/features/event/assessment/hooks/useGetAssessmentsByEventCategory";
import useMutateCreateAssessment from "@/features/event/assessment/hooks/useMutateCreateAssessment";
import useMutateDeleteAssessment from "@/features/event/assessment/hooks/useMutateDeleteAssessment";
import useMutateProcessRanking from "@/features/event/assessment/hooks/useMutateProcessRanking";
import useMutateUpdateAssessment from "@/features/event/assessment/hooks/useMutateUpdateAssessment";
import { Button, Group, Modal, Stack, Table, Text, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { MdOutlineClose } from "react-icons/md";

function parseValueInput(val: string): number[] {
  return val
    .split(/[,;\s]+/)
    .map((s) => parseInt(s.trim(), 10))
    .filter((n) => !Number.isNaN(n));
}

type ModalListAssessmentProps = {
  open: boolean;
  onClose: () => void;
  eventCategoryId: string | null;
  eventCategoryName: string;
  /** Dipanggil setelah Process Ranking sukses (untuk refetch data parent, e.g. peserta). */
  onSuccess?: () => void;
};

export default function ModalListAssessment({
  open,
  onClose,
  eventCategoryId,
  eventCategoryName,
  onSuccess,
}: ModalListAssessmentProps) {
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<Assessment | null>(null);
  const [formName, setFormName] = useState("");
  const [formValue, setFormValue] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Assessment | null>(null);

  const { data, isLoading, refetch } = useGetAssessmentsByEventCategory(
    eventCategoryId ?? undefined,
    open,
  );
  const assessments: Assessment[] = data?.data ?? [];

  const { mutate: processRanking, isPending: isProcessing } =
    useMutateProcessRanking();
  const { mutate: createAssessment, isPending: isCreating } =
    useMutateCreateAssessment();
  const { mutate: updateAssessment, isPending: isUpdating } =
    useMutateUpdateAssessment();
  const { mutate: deleteAssessment, isPending: isDeleting } =
    useMutateDeleteAssessment();

  const handleOpenAdd = () => {
    setEditing(null);
    setFormName("");
    setFormValue("");
    setOpenForm(true);
  };

  const handleOpenEdit = (a: Assessment) => {
    setEditing(a);
    setFormName(a.name ?? "");
    setFormValue((a.value ?? []).join(", "));
    setOpenForm(true);
  };

  const handleCloseForm = () => {
    setOpenForm(false);
    setEditing(null);
    setFormName("");
    setFormValue("");
  };

  const handleSubmitForm = () => {
    if (!eventCategoryId) return;
    const value = parseValueInput(formValue);
    if (value.length > 10) {
      notifications.show({
        title: "Error",
        message: "Maksimal 10 nilai",
        color: "red",
      });
      return;
    }
    if (editing) {
      updateAssessment(
        {
          eventCategoryId,
          assessmentId: editing.id,
          payload: { name: formName || undefined, value: value.length ? value : undefined },
        },
        {
          onSuccess: () => {
            notifications.show({
              title: "Berhasil",
              message: "Assessment berhasil diubah",
              color: "green",
            });
            refetch();
            handleCloseForm();
          },
          onError: (err: Error) => {
            const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? err.message ?? "Gagal mengubah assessment";
            notifications.show({ title: "Error", message: msg, color: "red" });
          },
        },
      );
    } else {
      createAssessment(
        {
          eventCategoryId,
          payload: { name: formName || undefined, value: value.length ? value : undefined },
        },
        {
          onSuccess: () => {
            notifications.show({
              title: "Berhasil",
              message: "Assessment berhasil ditambah",
              color: "green",
            });
            refetch();
            handleCloseForm();
          },
          onError: (err: Error) => {
            const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? err.message ?? "Gagal menambah assessment";
            notifications.show({ title: "Error", message: msg, color: "red" });
          },
        },
      );
    }
  };

  const handleProcess = () => {
    if (!eventCategoryId) return;
    processRanking(eventCategoryId, {
      onSuccess: (res) => {
        notifications.show({
          title: "Berhasil",
          message: `Ranking diproses. ${res.data?.length ?? 0} peserta.`,
          color: "green",
        });
        refetch();
        onSuccess?.();
      },
      onError: (err: Error) => {
        const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? err.message ?? "Gagal memproses ranking";
        notifications.show({ title: "Error", message: msg, color: "red" });
      },
    });
  };

  const handleDeleteConfirm = () => {
    if (!eventCategoryId || !deleteTarget) return;
    deleteAssessment(
      { eventCategoryId, assessmentId: deleteTarget.id },
      {
        onSuccess: () => {
          setDeleteTarget(null);
          refetch();
          notifications.show({
            title: "Berhasil",
            message: "Assessment berhasil dihapus",
            color: "green",
          });
        },
        onError: (err: Error) => {
          const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? err.message ?? "Gagal menghapus";
          notifications.show({ title: "Error", message: msg, color: "red" });
        },
      },
    );
  };

  return (
    <>
      <Modal
        opened={open}
        onClose={onClose}
        withCloseButton
        closeButtonProps={{ icon: <MdOutlineClose /> }}
        title={`Assessment — ${eventCategoryName}`}
        size="lg"
        centered
      >
        <Stack gap="md">
          <Group justify="space-between">
            <Button
              variant="light"
              color="primary"
              size="sm"
              onClick={handleProcess}
              loading={isProcessing}
              disabled={!eventCategoryId}
            >
              Process Ranking
            </Button>
            {!openForm && (
              <Button size="sm" color="primary" onClick={handleOpenAdd}>
                Tambah Assessment
              </Button>
            )}
          </Group>

          {openForm && (
            <Stack gap="xs" p="sm" style={{ border: "1px solid var(--mantine-color-gray-3)", borderRadius: 8 }}>
              <Text size="sm" fw={500}>
                {editing ? "Edit Assessment" : "Tambah Assessment"}
              </Text>
              <TextInput
                label="Nama juri"
                placeholder="Contoh: Juri A"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                maxLength={255}
              />
              <TextInput
                label="Nilai (posisi peserta, pisah koma)"
                placeholder="1, 2, 3"
                value={formValue}
                onChange={(e) => setFormValue(e.target.value)}
              />
              <Group>
                <Button
                  size="xs"
                  variant="default"
                  onClick={handleCloseForm}
                  disabled={isCreating || isUpdating}
                >
                  Batal
                </Button>
                <Button
                  size="xs"
                  color="primary"
                  onClick={handleSubmitForm}
                  loading={isCreating || isUpdating}
                >
                  {editing ? "Simpan" : "Tambah"}
                </Button>
              </Group>
            </Stack>
          )}

          <Table striped withTableBorder>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Juri</Table.Th>
                <Table.Th>Nilai (urutan pilihan)</Table.Th>
                <Table.Th>Aksi</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {isLoading && (
                <Table.Tr>
                  <Table.Td colSpan={3}>Memuat...</Table.Td>
                </Table.Tr>
              )}
              {!isLoading && assessments.length === 0 && (
                <Table.Tr>
                  <Table.Td colSpan={3}>Belum ada assessment.</Table.Td>
                </Table.Tr>
              )}
              {!isLoading &&
                assessments.map((a) => (
                  <Table.Tr key={a.id}>
                    <Table.Td>
                      <Text size="sm">{a.name || "-"}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Text size="sm">{(a.value ?? []).join(", ")}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs">
                        <Button
                          size="xs"
                          variant="light"
                          color="blue"
                          onClick={() => handleOpenEdit(a)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="xs"
                          variant="light"
                          color="red"
                          onClick={() => setDeleteTarget(a)}
                        >
                          Hapus
                        </Button>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
            </Table.Tbody>
          </Table>
        </Stack>
      </Modal>

      <ModalDeleteConfirmation
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onSubmit={handleDeleteConfirm}
        isDeleting={isDeleting}
        isSubmitDisabled={false}
        label={`Yakin ingin menghapus assessment "${deleteTarget?.name ?? ""}"?`}
      />
    </>
  );
}
