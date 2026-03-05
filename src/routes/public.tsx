import PageEventParticipant from "@/features/public/page-event-participant";
import PageEventParticipantWinner from "@/features/public/page-event-participant-winner";
import type { RouteObject } from "react-router";

const PublicRoutes: RouteObject[] = [
  {
    path: "public/participant/:id",
    element: <PageEventParticipant />,
  },
  {
    path: "public/participant-winner/:id",
    element: <PageEventParticipantWinner />,
  },
];

export default PublicRoutes;
