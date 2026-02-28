import ReactAsyncSelect, {
  OptionType,
} from "@/components/form/ReactAsyncSelect";
import { axiosInstanceAPI } from "@/libs/axios";
import useMutateAddProduct from "@/features/master-data/product/hooks/useMutateAddProduct";
import type { typeDataCategory } from "@/features/master-data/category/type";
import type { typeDataCreateProductPayload } from "@/features/master-data/product/type";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Grid,
  Group,
  Modal,
  NumberInput,
  TextInput,
  Textarea,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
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
  categoryOption: z
    .object({ value: z.string(), label: z.string() })
    .nullable()
    .optional(),
});

export type AddProductSchema = {
  name: string;
  description: string;
  price: number;
  picture?: string;
  hpp?: number;
  stock: number;
  sku?: string;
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
    params: { keyword: inputValue, limit: 20, page: 1 },
  });
  const list = data?.data ?? [];
  return list.map((c) => ({ value: c.id, label: c.name }));
};

export default function ModalAddProduct({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isValid },
  } = useForm<AddProductSchema>({
    resolver: zodResolver(schema) as Resolver<AddProductSchema>,
    mode: "onChange",
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      picture: "",
      stock: 0,
      sku: "",
      categoryOption: null,
    },
  });

  const { mutate, isPending: isSubmitting } = useMutateAddProduct();

  const handleFormClose = () => {
    reset();
    onClose();
  };

  const onSubmit = (dataForm: AddProductSchema) => {
    const payload: typeDataCreateProductPayload = {
      name: dataForm.name,
      description: dataForm.description,
      price: Number(dataForm.price),
      stock: Number(dataForm.stock),
      isActive: true, // status aktif otomatis (hardcode)
    };
    if (dataForm.picture) payload.picture = dataForm.picture;
    if (dataForm.hpp != null && !Number.isNaN(dataForm.hpp))
      payload.hpp = Number(dataForm.hpp);
    if (dataForm.sku) payload.sku = dataForm.sku;
    if (dataForm.categoryOption?.value)
      payload.category_id = dataForm.categoryOption.value;

    mutate(payload, {
      onSuccess: () => {
        reset();
        handleFormClose();
        onSuccess();
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message ?? "Gagal membuat produk";
        notifications.show({
          title: "Error",
          message: msg,
          color: "red",
        });
      },
    });
  };

  return (
    <Modal
      opened={open}
      onClose={handleFormClose}
      title="Tambah Produk"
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
              placeholder="Opsional, contoh: CIN-24K-001"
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
