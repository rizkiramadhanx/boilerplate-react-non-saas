import useMutateEditCategory from "@/features/master-data/category/hooks/useMutateEditCategory";
import type { typeDataCategory } from "@/features/master-data/category/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Group,
  Modal,
  Stack,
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
    .min(1, "Nama kategori wajib diisi")
    .max(255, "Nama kategori maksimal 255 karakter"),
});

export type EditCategorySchema = z.infer<typeof schema>;

export default function ModalEditCategory({
  open,
  onClose,
  onSuccess,
  defaultValue,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultValue: typeDataCategory | null;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<EditCategorySchema>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
    },
  });

  const { mutate, isPending: isSubmitting } = useMutateEditCategory();

  useEffect(() => {
    if (open && defaultValue) {
      reset({
        name: defaultValue.name,
      });
    }
  }, [open, defaultValue, reset]);

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: EditCategorySchema) => {
    if (!defaultValue?.id) return;
    mutate(
      {
        categoryId: defaultValue.id,
        payload: { name: dataForm.name },
      },
      {
        onSuccess: () => {
          notifications.show({
            title: "Sukses",
            message: "Kategori berhasil diubah",
            color: "green",
          });
          reset();
          handleFormClose();
          onSuccess();
        },
        onError: () => {
          notifications.show({
            title: "Error",
            message: "Gagal mengubah kategori",
            color: "red",
          });
        },
      },
    );
  };

  return (
    <Modal
      opened={open}
      onClose={handleFormClose}
      title="Edit Kategori"
      size="md"
      centered
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack gap="md">
          <TextInput
            label="Nama Kategori"
            placeholder="Contoh: Emas Murni, Perhiasan Emas"
            size="sm"
            error={errors.name?.message}
            {...register("name")}
          />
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
