import NotFound from "@/components/page/page-not-found";
import AuthenticationRoutes from "@/routes/authentication";
import DashboardRoutes from "@/routes/dashboard";
import EventRoutes from "@/routes/event";
import FinancialRoutes from "@/routes/financial";
import LogRoutes from "@/routes/log";
import { BrowserRouter, useRoutes } from "react-router";
import MasterDataRoutes from "@/routes/master-data";
import PublicRoutes from "@/routes/public";

function AllRoutes() {
  const routes = useRoutes([
    ...AuthenticationRoutes,
    ...PublicRoutes,
    ...DashboardRoutes,
    ...MasterDataRoutes,
    ...EventRoutes,
    ...FinancialRoutes,
    ...LogRoutes,
    {
      path: "*",
      element: <NotFound />,
    },
  ]);
  return routes;
}
export default function RoutesGlobal() {
  return (
    <BrowserRouter>
      <AllRoutes />
    </BrowserRouter>
  );
}
