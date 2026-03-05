import PageEventParticipant from "@/features/public/page-event-participant";
import type { RouteObject } from "react-router";

const PublicRoutes: RouteObject[] = [
  {
    path: "public/participant/:id",
    element: <PageEventParticipant />,
  },
];

export default PublicRoutes;
