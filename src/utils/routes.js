import {
  UserGroupIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  CalendarDaysIcon,
  ArchiveBoxIcon,
  ClipboardDocumentListIcon,
  CurrencyDollarIcon
} from "@heroicons/react/24/outline";
import { TruckIcon } from "lucide-react";

// RUTAS PRINCIPALES POR ROL
export const appRoutes = [
  // ADMIN
  {
    role: "1",
    layout: "/admin/dashboard",
    routes: [
      { name: "Usuarios", path: "usuarios", icon: UserGroupIcon },
      {
        name: "Infraestructura",
        path: "infraestructura",
        icon: BuildingOfficeIcon,
      },
      { name: "Zonas Comunales", path: "zonas-comunales", icon: MapPinIcon },
      { name: "Reservas", path: "reservas", icon: CalendarDaysIcon },
      { name: "Parqueaderos", path: "parqueaderos", icon: TruckIcon },
      { name: "Mensajería", path: "mensajeria", icon: ArchiveBoxIcon },
      {
        name: "Parqueaderos Visitantes",
        path: "parqueaderos-visitantes",
        icon: TruckIcon,
      },
      { name: "Pagos", path: "pagos", icon: CurrencyDollarIcon },
      { name: "Logs", path: "logs", icon: ClipboardDocumentListIcon },
    ],
  },

  // RESIDENTE
  {
    role: "2",
    layout: "/residente/dashboard",
    routes: [
      { name: "Usuarios", path: "usuarios", icon: UserGroupIcon },
      { name: "Infraestructura", path: "infraestructura", icon: BuildingOfficeIcon,},
      { name: "Reservas", path: "reservas", icon: CalendarDaysIcon },
      { name: "Parqueadero", path: "parqueadero", icon: TruckIcon },
      { name: "Mensajería", path: "mensajeria", icon: ArchiveBoxIcon },
      { name: "Pagos", path: "pagos", icon: CurrencyDollarIcon }
    ],
  },

  // VIGILANTE
  {
    role: "3",
    layout: "/vigilante/dashboard",
    routes: [
      {
        name: "Infraestructura",
        path: "infraestructura",
        icon: BuildingOfficeIcon,
      },
      { name: "Usuarios", path: "usuarios", icon: UserGroupIcon },
      { name: "Reservas", path: "reservas", icon: CalendarDaysIcon },
      { name: "Parqueaderos", path: "parqueaderos", icon: TruckIcon },
      { name: "Mensajería", path: "mensajeria", icon: ArchiveBoxIcon },
      {
        name: "Parqueaderos Visitantes",
        path: "parqueaderos-visitantes",
        icon: TruckIcon,
      },
      { name: "Pagos", path: "pagos", icon: CurrencyDollarIcon },
      { name: "Logs", path: "logs", icon: ClipboardDocumentListIcon },
    ],
  },
];