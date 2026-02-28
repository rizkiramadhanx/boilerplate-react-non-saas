import ModalDeleteConfirmation from "@/components/moleculs/modal/modal-delete-confirmation";
import PaginationTotal from "@/components/moleculs/PaginationTotal";
import ModalAddProduct from "@/features/master-data/product/components/modal-add-product";
import ModalEditProduct from "@/features/master-data/product/components/modal-edit-product";
import useGetAllProduct from "@/features/master-data/product/hooks/useGetAllProduct";
import useMutateDeleteProduct from "@/features/master-data/product/hooks/useMutateDeleteProduct";
import type { typeDataProduct } from "@/features/master-data/product/type";
import { useDebounceCallback } from "@/hooks/useDebounceCallback";
import dayjs from "@/libs/dayjs";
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

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "decimal",
    minimumFractionDigits: 0,
  }).format(value);
}

export default function PageProduct() {
  const navigate = useNavigate();
  const [openAdd, setOpenAdd] = useState(false);
  const [filter, setFilter] = useState({
    keyword: "",
    page: 1,
    limit: 25,
  });
  const [inputSearch, setInputSearch] = useState("");

  const {
    data: dataProduct,
    isLoading,
    refetch,
    isSuccess,
  } = useGetAllProduct(filter);

  const debouncedSearch = useDebounceCallback((val: string) => {
    setFilter((prev) => ({ ...prev, keyword: val, page: 1 }));
  }, 500);

  const onSuccessAdd = () => {
    setOpenAdd(false);
    refetch();
    notifications.show({
      title: "Sukses",
      message: "Produk berhasil ditambahkan",
      color: "green",
    });
  };

  const [modalDeleteOpen, setModalDeleteOpen] = useState(false);
  const [productToDelete, setProductToDelete] =
    useState<typeDataProduct | null>(null);
  const { mutate: deleteProduct, isPending: isPendingDelete } =
    useMutateDeleteProduct();

  const handleDeleteProduct = () => {
    if (!productToDelete?.id) return;
    deleteProduct(productToDelete.id, {
      onSuccess: () => {
        setModalDeleteOpen(false);
        setProductToDelete(null);
        refetch();
        notifications.show({
          title: "Sukses",
          message: "Produk berhasil dihapus",
          color: "green",
        });
      },
      onError: () => {
        setModalDeleteOpen(false);
        notifications.show({
          title: "Error",
          message: "Gagal menghapus produk",
          color: "red",
        });
      },
    });
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [productToEdit, setProductToEdit] =
    useState<typeDataProduct | null>(null);
  const onSuccessEdit = () => {
    setOpenEdit(false);
    setProductToEdit(null);
    refetch();
  };

  const products = dataProduct?.data?.data ?? [];
  const meta = dataProduct?.data?.meta;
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
        <Text fw={600}>Master Data Produk</Text>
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
          Tambah Produk
        </Button>
        <Input
          size="sm"
          leftSection={<CiSearch size={18} />}
          onChange={(e) => {
            const val = e.target.value;
            setInputSearch(val);
            debouncedSearch(val);
          }}
          placeholder="Cari nama produk..."
          value={inputSearch}
          w={{ base: "100%", md: "auto" }}
        />
      </Flex>
      <Table.ScrollContainer
        mt={10}
        minWidth={200}
        maxHeight="calc(100vh - 300px)"
      >
        <Table striped>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Nama</Table.Th>
              <Table.Th>SKU</Table.Th>
              <Table.Th>Kategori</Table.Th>
              <Table.Th>Harga</Table.Th>
              <Table.Th>Stok</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Dibuat</Table.Th>
              <Table.Th>Aksi</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {isSuccess &&
              products.length > 0 &&
              products.map((product: typeDataProduct) => (
                <Table.Tr key={product.id}>
                  <Table.Td>{product.name}</Table.Td>
                  <Table.Td>{product.sku ?? "-"}</Table.Td>
                  <Table.Td>{product.category?.name ?? "-"}</Table.Td>
                  <Table.Td>Rp {formatRupiah(product.price)}</Table.Td>
                  <Table.Td>{product.stock}</Table.Td>
                  <Table.Td>{product.is_active ? "Aktif" : "Nonaktif"}</Table.Td>
                  <Table.Td>
                    <Text size="sm">{product.created_at ? dayjs(product.created_at).format("DD MMM YYYY, HH.mm") : "-"}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Box sx={{ display: "flex", gap: 5 }}>
                      <Button
                        color="blue"
                        size="sm"
                        onClick={() => {
                          setProductToEdit(product);
                          setOpenEdit(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        color="red"
                        onClick={() => {
                          setProductToDelete(product);
                          setModalDeleteOpen(true);
                        }}
                      >
                        Hapus
                      </Button>
                    </Box>
                  </Table.Td>
                </Table.Tr>
              ))}
            {isSuccess && products.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={8} align="center" height={50}>
                  Tidak ada data ditemukan
                </Table.Td>
              </Table.Tr>
            )}
            {isLoading && (
              <Table.Tr>
                <Table.Td colSpan={8} align="center" height={50}>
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

      <ModalAddProduct
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSuccess={onSuccessAdd}
      />

      <ModalEditProduct
        open={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setProductToEdit(null);
        }}
        onSuccess={onSuccessEdit}
        defaultValue={productToEdit}
      />

      <ModalDeleteConfirmation
        open={modalDeleteOpen}
        onClose={() => {
          setModalDeleteOpen(false);
          setProductToDelete(null);
        }}
        onSubmit={handleDeleteProduct}
        label="Yakin ingin menghapus produk ini?"
        isDeleting={isPendingDelete}
        isSubmitDisabled={false}
      />
    </Box>
  );
}
