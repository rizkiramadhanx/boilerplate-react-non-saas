import { MODULE_LIST } from "@/enum/module";
import { ROUTES } from "@/enum/routes";
import { ReactNode } from "react";
import { BiUser } from "react-icons/bi";
import { FaCog, FaDatabase, FaHome } from "react-icons/fa";
import { HiCurrencyDollar, HiShieldCheck } from "react-icons/hi";
import { MdCategory, MdEvent, MdEventNote, MdHistory, MdHowToReg, MdPeople, MdPointOfSale } from "react-icons/md";

export type SidebarMenuChild = {
  title: string;
  icon: ReactNode;
  path: string;
  modules?: string[];
};

export type SidebarMenuItem = {
  title: string;
  icon: ReactNode;
  path?: string;
  modules?: string[];
  children?: SidebarMenuChild[];
};

const SidebarMenu: SidebarMenuItem[] = [
  {
    title: "Dashboard",
    icon: <FaHome />,
    path: ROUTES.Dashboard,
    modules: [MODULE_LIST.Dashboard.Read],
  },
  {
    title: "Master Data",
    icon: <FaDatabase />,
    path: ROUTES.MasterData.User.View,
    children: [
      {
        title: "User",
        icon: <BiUser />,
        path: ROUTES.MasterData.User.View,
        modules: [MODULE_LIST.MasterData.User.Read],
      },
      {
        title: "Role",
        icon: <HiShieldCheck />,
        path: ROUTES.MasterData.Role.View,
        modules: [MODULE_LIST.MasterData.Role.Read],
      },
    ],
  },
  {
    title: "Event",
    icon: <MdEvent />,
    path: ROUTES.Event.View,
    children: [
      {
        title: "Event",
        icon: <MdEventNote />,
        path: ROUTES.Event.View,
        modules: [MODULE_LIST.Event.Read],
      },
      {
        title: "Kategori Event",
        icon: <MdCategory />,
        path: ROUTES.EventCategory.View,
        modules: [MODULE_LIST.EventCategory.Read],
      },
      {
        title: "Pendaftaran Event",
        icon: <MdHowToReg />,
        path: ROUTES.RegistrationEvent.View,
        modules: [MODULE_LIST.RegistrationEvent.Read],
      },
{
    title: "Peserta",
        icon: <MdPeople />,
        path: ROUTES.Participant.View,
        modules: [MODULE_LIST.Participant.Read],
      },
    ],
  },
  {
    title: "Keuangan",
    icon: <HiCurrencyDollar />,
    children: [
      {
        title: "Penjualan Tiket",
        icon: <MdPointOfSale />,
        path: ROUTES.Financial.TicketSales,
        modules: [MODULE_LIST.Financial.Read],
      },
    ],
  },
  {
    title: "Log Aktivitas",
    icon: <MdHistory />,
    path: ROUTES.Log.View,
    modules: [MODULE_LIST.Log.Read],
  },
  {
    title: "Other Menu",
    icon: <FaCog />,
  },
];

export default SidebarMenu;
