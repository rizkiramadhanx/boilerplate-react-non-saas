import DashboardLayout from "@/components/layout/dashboard-layout";
import ProtectedLayout from "@/components/layout/protected-layout";
import PageTicketSales from "@/features/financial/page-ticket-sales";
import { RouteObject } from "react-router";

const FinancialRoutes: RouteObject[] = [
  {
    path: "/keuangan",
    element: (
      <ProtectedLayout>
        <DashboardLayout />
      </ProtectedLayout>
    ),
    children: [
      {
        path: "penjualan-tiket",
        element: <PageTicketSales />,
      },
    ],
  },
];

export default FinancialRoutes;
