import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";
import ListItem from "./ListItem";
import Divider from "./Divider";
import { appRoutes } from "../utils/routes";

const logOut = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userRole");
  window.location.href = "/";
};

const Sidebar = () => {
  const userRole = localStorage.getItem("userRole");

  // Buscar las rutas del rol actual
  const roleRoutes = appRoutes.find((r) => r.role === userRole)?.routes || [];
  const basePath = appRoutes.find((r) => r.role === userRole)?.layout || "";

  return (
    <div className="w-full h-full flex">
      <ul className="w-full h-fit">
        {roleRoutes.map((item, idx) => (
          <ListItem
            key={idx}
            text={item.name}
            Icon={item.icon}
            to={`${basePath}/${item.path}`}
          />
        ))}

        <Divider />

        <ListItem
          text="Salir"
          Icon={ArrowRightOnRectangleIcon}
          to="/"
          onClick={logOut}
        />
      </ul>
    </div>
  );
};

export default Sidebar;
