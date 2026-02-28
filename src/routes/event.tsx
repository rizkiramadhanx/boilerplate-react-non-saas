import DashboardLayout from "@/components/layout/dashboard-layout";
import ProtectedLayout from "@/components/layout/protected-layout";
import PageEvent from "@/features/event/page-event";
import PageEventCategory from "@/features/event-category/page-event-category";
import { RouteObject } from "react-router";

const EventRoutes: RouteObject[] = [
  {
    path: "/event",
    element: (
      <ProtectedLayout>
        <DashboardLayout />
      </ProtectedLayout>
    ),
    children: [
      {
        index: true,
        element: <PageEvent />,
      },
      {
        path: "category",
        element: <PageEventCategory />,
      },
    ],
  },
];

export default EventRoutes;
