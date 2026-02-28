import ModalDeleteConfirmation from "@/components/moleculs/modal/modal-delete-confirmation";
import PaginationTotal from "@/components/moleculs/PaginationTotal";
import ModalAddCategory from "@/features/master-data/category/components/modal-add-category";
import ModalEditCategory from "@/features/master-data/category/components/modal-edit-category";
import useGetAllCategory from "@/features/master-data/category/hooks/useGetAllCategory";
import useMutateDeleteCategory from "@/features/master-data/category/hooks/useMutateDeleteCategory";
import type { typeDataCategory } from "@/features/master-data/category/type";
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

export default function PageCategory() {
  const navigate = useNavigate();
  const [openAdd, setOpenAdd] = useState(false);
  const [filter, setFilter] = useState({
    keyword: "",
    page: 1,
    limit: 10,
  });
  const [inputSearch, setInputSearch] = useState("");

  const {
    data: dataCategory,
    isLoading,
    refetch,
    isSuccess,
  } = useGetAllCategory(filter);

  const debouncedSearch = useDebounceCallback((val: string) => {
    setFilter((prev) => ({ ...prev, keyword: val, page: 1 }));
  }, 500);

  const onSuccessAdd = () => {
    setOpenAdd(false);
    refetch();
    notifications.show({
      title: "Sukses",
      message: "Kategori berhasil ditambahkan",
      color: "green",
    });
  };

  const [modalDeleteOpen, setModalDeleteOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] =
    useState<typeDataCategory | null>(null);
  const { mutate: deleteCategory, isPending: isPendingDelete } =
    useMutateDeleteCategory();

  const handleDeleteCategory = () => {
    if (!categoryToDelete?.id) return;
    deleteCategory(categoryToDelete.id, {
      onSuccess: () => {
        setModalDeleteOpen(false);
        setCategoryToDelete(null);
        refetch();
        notifications.show({
          title: "Sukses",
          message: "Kategori berhasil dihapus",
          color: "green",
        });
      },
      onError: () => {
        setModalDeleteOpen(false);
        notifications.show({
          title: "Error",
          message: "Gagal menghapus kategori",
          color: "red",
        });
      },
    });
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [categoryToEdit, setCategoryToEdit] =
    useState<typeDataCategory | null>(null);
  const onSuccessEdit = () => {
    setOpenEdit(false);
    setCategoryToEdit(null);
    refetch();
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
        <Text fw={600}>Master Data Kategori</Text>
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
          Tambah Kategori
        </Button>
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
              <Table.Th>Dibuat</Table.Th>
              <Table.Th>Aksi</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {isSuccess &&
              categories.length > 0 &&
              categories.map((category: typeDataCategory) => (
                <Table.Tr key={category.id}>
                  <Table.Td>{category.name}</Table.Td>
                  <Table.Td>
                    <Text size="sm">{category.created_at ? dayjs(category.created_at).format("DD MMM YYYY, HH.mm") : "-"}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Box sx={{ display: "flex", gap: 5 }}>
                      <Button
                        color="blue"
                        size="sm"
                        onClick={() => {
                          setCategoryToEdit(category);
                          setOpenEdit(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        color="red"
                        onClick={() => {
                          setCategoryToDelete(category);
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
                <Table.Td colSpan={3} align="center" height={50}>
                  Tidak ada data ditemukan
                </Table.Td>
              </Table.Tr>
            )}
            {isLoading && (
              <Table.Tr>
                <Table.Td colSpan={3} align="center" height={50}>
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

      <ModalAddCategory
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSuccess={onSuccessAdd}
      />

      <ModalEditCategory
        open={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setCategoryToEdit(null);
        }}
        onSuccess={onSuccessEdit}
        defaultValue={categoryToEdit}
      />

      <ModalDeleteConfirmation
        open={modalDeleteOpen}
        onClose={() => {
          setModalDeleteOpen(false);
          setCategoryToDelete(null);
        }}
        onSubmit={handleDeleteCategory}
        label="Yakin ingin menghapus kategori ini?"
        isDeleting={isPendingDelete}
        isSubmitDisabled={false}
      />
    </Box>
  );
}
