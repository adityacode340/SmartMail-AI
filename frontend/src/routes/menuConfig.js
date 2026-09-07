import {
  HiOutlineHome,
  HiOutlineInbox,
  HiOutlineSparkles,
  HiOutlineChartBar,
  HiOutlineClock,
  HiOutlineCog6Tooth,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

export const menuItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: HiOutlineHome,
  },
  {
    title: "Inbox",
    path: "/inbox",
    icon: HiOutlineInbox,
  },
  {
    title: "AI Insights",
    path: "/insights",
    icon: HiOutlineSparkles,
  },
  {
    title: "Analytics",
    path: "/analytics",
    icon: HiOutlineChartBar,
  },
  {
    title: "History",
    path: "/history",
    icon: HiOutlineClock,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: HiOutlineCog6Tooth,
  },
];

export const logoutItem = {
  title: "Logout",
  icon: HiOutlineArrowRightOnRectangle,
};