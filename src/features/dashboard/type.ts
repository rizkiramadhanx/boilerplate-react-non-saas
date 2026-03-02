export type DashboardUsersCountResponse = {
  message: string;
  code: number;
  status: string;
  data: { count: number };
};

export type DashboardEventsResponse = {
  message: string;
  code: number;
  status: string;
  data: {
    past: number;
    all: number;
    upcoming: number;
  };
};

export type DashboardRegistrationsResponse = {
  message: string;
  code: number;
  status: string;
  data: {
    pending: number;
    rejected: number;
    expired: number;
    paid: number;
    total: number;
  };
};
