import DashboardLayout from "@/components/layout/dashboard-layout";
import ProtectedLayout from "@/components/layout/protected-layout";
import PageEvent from "@/features/event/page-event";
import PageEventCategory from "@/features/event/event-category/page-event-category";
import PageParticipant from "@/features/event/event-participant/page-participant";
import PageRegistrationEvent from "@/features/event/registration-event/page-registration-event";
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
      {
        path: "registration",
        element: <PageRegistrationEvent />,
      },
      {
        path: "participant",
        element: <PageParticipant />,
      },
    ],
  },
];

export default EventRoutes;
