import useGetListAction from "@/features/master-data/role/hooks/useGetListAction";
import useMutateEditRole from "@/features/master-data/role/hooks/useMutateEditRole";
import type { typeDataRole } from "@/features/master-data/role/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Group,
  Loader,
  Modal,
  ScrollArea,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineClose } from "react-icons/md";
import { z } from "zod";

const schema = z.object({
  name: z
    .string()
    .min(1, "Nama role wajib diisi")
    .max(100, "Nama role maksimal 100 karakter"),
  modules: z.array(z.string()).min(1, "Pilih minimal satu aksi"),
});

export type EditRoleSchema = z.infer<typeof schema>;

export default function ModalEditRole({
  open,
  onClose,
  onSuccess,
  defaultValue,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultValue: typeDataRole | null;
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<EditRoleSchema>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
      modules: [],
    },
  });

  const selectedActions = watch("modules");

  const { data: listActionData, isLoading: isLoadingActions } = useGetListAction();
  const { mutate, isPending: isSubmitting } = useMutateEditRole();

  const listActions = listActionData?.data ?? [];

  const toggleAction = (actionKey: string, checked: boolean) => {
    if (checked) {
      setValue("modules", [...selectedActions, actionKey], {
        shouldValidate: true,
      });
    } else {
      setValue(
        "modules",
        selectedActions.filter((a) => a !== actionKey),
        { shouldValidate: true },
      );
    }
  };

  // Isi default value saat modal dibuka dengan data role yang dipilih
  useEffect(() => {
    if (open && defaultValue) {
      reset({
        name: defaultValue.name,
        modules: defaultValue.modules ?? [],
      });
    }
  }, [open, defaultValue, reset]);

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: EditRoleSchema) => {
    if (!defaultValue?.id) return;
    mutate(
      {
        roleId: defaultValue.id,
        payload: {
          name: dataForm.name,
          modules: dataForm.modules,
        },
      },
      {
        onSuccess: () => {
          notifications.show({
            title: "Sukses",
            message: "Role berhasil diubah",
            color: "green",
          });
          reset();
          handleFormClose();
          onSuccess();
        },
        onError: () => {
          notifications.show({
            title: "Error",
            message: "Gagal mengubah role",
            color: "red",
          });
        },
      }
    );
  };

  return (
    <Modal
      opened={open}
      onClose={handleFormClose}
      title="Edit Role"
      size="xl"
      centered
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack gap="md">
          <TextInput
            label="Nama Role"
            placeholder="Contoh: Manager, Staff"
            size="sm"
            error={errors.name?.message}
            {...register("name")}
          />

          <Text fw={500} size="sm">
            Modul & Akses
          </Text>
          {isLoadingActions ? (
            <Loader size="sm" />
          ) : (
            <ScrollArea h={400} type="auto" offsetScrollbars>
              <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
                {listActions.map((item) => (
                  <Stack key={item.name} gap="xs">
                    <Text fw={600} size="sm">
                      {item.name}
                    </Text>
                    {item.actions?.length ? (
                      <Stack gap={4}>
                        {item.actions.map((action) => (
                          <Group key={action} gap="xs" wrap="nowrap">
                            <Switch
                              color="primary"
                              size="sm"
                              checked={selectedActions.includes(action)}
                              onChange={(e) =>
                                toggleAction(action, e.currentTarget.checked)
                              }
                            />
                            <Text size="xs" lineClamp={1} title={action}>
                              {action}
                            </Text>
                          </Group>
                        ))}
                      </Stack>
                    ) : (
                      <Text size="xs" c="dimmed">
                        Tidak ada action
                      </Text>
                    )}
                  </Stack>
                ))}
              </SimpleGrid>
            </ScrollArea>
          )}
          {errors.modules?.message && (
            <Text size="xs" c="red">
              {errors.modules.message}
            </Text>
          )}
        </Stack>

        <Group justify="end" mt="lg">
          <Button variant="outline" color="gray" onClick={handleFormClose}>
            Batal
          </Button>
          <Button
            type="submit"
            color="primary"
            disabled={!isValid || isSubmitting}
            loading={isSubmitting}
          >
            Simpan
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
