import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import { axiosInstanceAPI } from "@/libs/axios";
import type { typeDataCategory } from "@/features/master-data/category/type";
import useMutateEditProduct from "@/features/master-data/product/hooks/useMutateEditProduct";
import type {
  typeDataProduct,
  typeDataUpdateProductPayload,
} from "@/features/master-data/product/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Grid,
  Group,
  Modal,
  NumberInput,
  Switch,
  TextInput,
  Textarea,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useEffect } from "react";
import { Controller, Resolver, useForm } from "react-hook-form";
import { MdOutlineClose } from "react-icons/md";
import { z } from "zod";

const schema = z.object({
  name: z
    .string()
    .min(1, "Nama produk wajib diisi")
    .max(500, "Nama produk maksimal 500 karakter"),
  description: z.string().min(1, "Deskripsi wajib diisi"),
  price: z.coerce.number().positive("Harga harus lebih dari 0"),
  picture: z.string().optional(),
  hpp: z.preprocess(
    (v) => (v === "" || v === undefined ? undefined : Number(v)),
    z.number().min(0).optional(),
  ),
  stock: z.coerce.number().int().min(0, "Stok tidak boleh negatif"),
  sku: z.string().optional(),
  isActive: z.boolean().optional(),
  categoryOption: z
    .object({ value: z.string(), label: z.string() })
    .nullable()
    .optional(),
});

export type EditProductSchema = {
  name: string;
  description: string;
  price: number;
  picture?: string;
  hpp?: number;
  stock: number;
  sku?: string;
  isActive?: boolean;
  categoryOption?: { value: string; label: string } | null;
};

const loadCategoryOptions = async (
  inputValue: string,
): Promise<OptionType[]> => {
  const { data } = await axiosInstanceAPI.request<{
    data: typeDataCategory[];
  }>({
    method: "GET",
    url: "/api/category",
    params: { keyword: inputValue, limit: 10, page: 1 },
  });
  const list = data?.data ?? [];
  return list.map((c) => ({ value: c.id, label: c.name }));
};

export default function ModalEditProduct({
  open,
  onClose,
  onSuccess,
  defaultValue,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultValue: typeDataProduct | null;
}) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isValid },
  } = useForm<EditProductSchema>({
    resolver: zodResolver(schema) as Resolver<EditProductSchema>,
    mode: "onChange",
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      picture: "",
      stock: 0,
      sku: "",
      isActive: true,
      categoryOption: null,
    },
  });

  const { mutate, isPending: isSubmitting } = useMutateEditProduct();

  useEffect(() => {
    if (open && defaultValue) {
      reset({
        name: defaultValue.name,
        description: defaultValue.description,
        price: defaultValue.price,
        picture: defaultValue.picture ?? "",
        hpp: defaultValue.hpp ?? undefined,
        stock: defaultValue.stock,
        sku: defaultValue.sku ?? "",
        isActive: defaultValue.is_active,
        categoryOption: defaultValue.category
          ? {
              value: defaultValue.category.id,
              label: defaultValue.category.name,
            }
          : null,
      });
    }
  }, [open, defaultValue, reset]);

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: EditProductSchema) => {
    if (!defaultValue?.id) return;
    const payload: typeDataUpdateProductPayload = {
      name: dataForm.name,
      description: dataForm.description,
      price: Number(dataForm.price),
      stock: Number(dataForm.stock),
      isActive: dataForm.isActive ?? true,
    };
    if (dataForm.picture !== undefined)
      payload.picture = dataForm.picture || undefined;
    if (dataForm.hpp != null && !Number.isNaN(dataForm.hpp))
      payload.hpp = Number(dataForm.hpp);
    else if (dataForm.hpp === undefined) delete payload.hpp;
    if (dataForm.sku !== undefined) payload.sku = dataForm.sku;
    payload.category_id = dataForm.categoryOption?.value ?? null;

    mutate(
      { productId: defaultValue.id, payload },
      {
        onSuccess: () => {
          notifications.show({
            title: "Sukses",
            message: "Produk berhasil diubah",
            color: "green",
          });
          reset();
          handleFormClose();
          onSuccess();
        },
        onError: (err: any) => {
          const msg = err?.response?.data?.message ?? "Gagal mengubah produk";
          notifications.show({
            title: "Error",
            message: msg,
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
      title="Edit Produk"
      size="lg"
      centered
      withCloseButton
      closeButtonProps={{ icon: <MdOutlineClose /> }}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        style={{ margin: "0 auto", maxWidth: "100%" }}
      >
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="Nama Produk"
              placeholder="Contoh: Cincin Emas 24K"
              size="sm"
              error={errors.name?.message}
              {...register("name")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="SKU"
              placeholder="Opsional"
              size="sm"
              error={errors.sku?.message}
              {...register("sku")}
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Textarea
              label="Deskripsi"
              placeholder="Deskripsi produk"
              size="sm"
              minRows={2}
              error={errors.description?.message}
              {...register("description")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <NumberInput
                  label="Harga Jual"
                  placeholder="0"
                  hideControls
                  size="sm"
                  leftSection="Rp"
                  min={0}
                  thousandSeparator="."
                  decimalSeparator=","
                  error={errors.price?.message}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Controller
              name="hpp"
              control={control}
              render={({ field }) => (
                <NumberInput
                  label="HPP - Harga Pokok"
                  placeholder="Opsional"
                  hideControls
                  size="sm"
                  leftSection="Rp"
                  min={0}
                  thousandSeparator="."
                  decimalSeparator=","
                  error={errors.hpp?.message}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Controller
              name="stock"
              control={control}
              render={({ field }) => (
                <NumberInput
                  label="Stok"
                  placeholder="0"
                  hideControls
                  size="sm"
                  min={0}
                  error={errors.stock?.message}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <TextInput
              label="URL Gambar"
              placeholder="https://..."
              size="sm"
              error={errors.picture?.message}
              {...register("picture")}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Controller
              name="categoryOption"
              control={control}
              render={({ field }) => (
                <div>
                  <label
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      marginBottom: 4,
                      display: "block",
                    }}
                  >
                    Kategori (opsional)
                  </label>
                  <ReactAsyncSelect
                    loadOptions={loadCategoryOptions}
                    value={field.value}
                    onChange={(opt) => {
                      const single = Array.isArray(opt) ? null : opt;
                      field.onChange(single ?? null);
                    }}
                    placeholder="Pilih kategori (opsional)"
                    isClearable
                    defaultOptions
                    error={errors.categoryOption?.message as string | undefined}
                  />
                </div>
              )}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Controller
              name="isActive"
              control={control}
              render={({ field }) => (
                <Switch
                  label="Aktif"
                  size="sm"
                  checked={field.value ?? true}
                  onChange={field.onChange}
                />
              )}
            />
          </Grid.Col>
        </Grid>

        <Group justify="right" mt="xl">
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
