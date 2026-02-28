import DashboardLayout from "@/components/layout/dashboard-layout";
import ProtectedLayout from "@/components/layout/protected-layout";
import PageCategory from "@/features/master-data/category/page-category";
import PageProduct from "@/features/master-data/product/page-product";
import PageRole from "@/features/master-data/role/page-role";
import PageUser from "@/features/master-data/user/page-user";

import { RouteObject } from "react-router";

const MasterDataRoutes: RouteObject[] = [
  {
    path: "/master-data",
    element: (
      <ProtectedLayout>
        <DashboardLayout />
      </ProtectedLayout>
    ),
    children: [
      {
        index: true,
        element: <h2>Master Data</h2>,
      },
      {
        path: "user",
        element: <PageUser />,
      },
      {
        path: "role",
        element: <PageRole />,
      },
      {
        path: "category",
        element: <PageCategory />,
      },
      {
        path: "product",
        element: <PageProduct />,
      },
    ],
  },
];

export default MasterDataRoutes;
