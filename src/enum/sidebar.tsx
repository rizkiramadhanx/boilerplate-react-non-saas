import { MODULE_LIST } from "@/enum/module";
import { ROUTES } from "@/enum/routes";
import { ReactNode } from "react";
import { BiUser } from "react-icons/bi";
import { FaCog, FaDatabase } from "react-icons/fa";
import { HiShieldCheck } from "react-icons/hi";
import { MdCategory } from "react-icons/md";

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
      {
        title: "Kategori",
        icon: <MdCategory />,
        path: ROUTES.MasterData.Category.View,
        modules: [MODULE_LIST.MasterData.Category.Read],
      },
      {
        title: "Produk",
        icon: <BiUser />,
        path: ROUTES.MasterData.Product.View,
        modules: [MODULE_LIST.MasterData.Product.Read],
      },
    ],
  },
  {
    title: "Other Menu",
    icon: <FaCog />,
  },
];

export default SidebarMenu;
