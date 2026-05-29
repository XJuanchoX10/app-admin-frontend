import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// PAGES
import Login from "./pages/admin/Login";


// DASHBOARDS
import AdminDashboard from "./pages/admin/Home";
import ResidenteDashboard from "./pages/residente/Home";
import VigilanteDashboard from "./pages/vigilante/Home";

// LAYOUT
import DashboardLayout from "./layouts/DashboardResidente";

// ADMIN PAGES
import Settings from "./pages/admin/Settings";
import Usuarios from "./pages/admin/Usuarios";
import Infraestructura from "./pages/admin/Infraestructura";
import ZonasComunales from "./pages/admin/ZonasComunales";
import Reservas from "./pages/admin/Reservas";
import Parqueadero from "./pages/admin/Parqueadero";
import Mensajeria from "./pages/admin/Mensajeria";
import ParqueaderoVisitantes from "./pages/admin/ParqueaderoVisitantes";
import Logs from "./pages/admin/VisitLogs";
import PagosAdmin from "./pages/admin/PaymentsAdmin";


// RESIDENTE PAGES
import ResidenteReservas from "./pages/residente/MeReservations";
import ResidenteMensajeria from "./pages/residente/MeCorrespondence";
import ResidenteUsuarios from "./pages/residente/MeUser";
import ResidenteParqueadero from "./pages/residente/MeParqueaderos";
import ResidentePagos from "./pages/residente/PaymentsScreen";
import ResidenteInfra from "./pages/residente/MeInfra";



// VIGILANTE PAGES
import VigilanteReservas from "./pages/vigilante/Reservas";
import VigilanteUsuarios from "./pages/vigilante/Usuarios";
import VigilanteInfraestructura from "./pages/vigilante/Infraestructura";
import VigilanteParqueaderos from "./pages/vigilante/Parqueadero";
import VigilanteMensajeria from "./pages/vigilante/Mensajeria";
import VigilanteParqueaderosVisitantes from "./pages/vigilante/ParqueaderoVisitantes";
import VigilantgeLogs from "./pages/admin/VisitLogs";

// ROUTES CONFIG
import { appRoutes } from "./utils/routes";

// --- ProtectedRoute ---
const ProtectedRoute = ({ allowedRole, children }) => {
  const userRole = localStorage.getItem("userRole");

  if (!userRole) return <Navigate to="/" replace />;

  if (userRole !== allowedRole) {
    switch (userRole) {
      case "1":
        return <Navigate to="/admin/dashboard" replace />;
      case "2":
        return <Navigate to="/residente/dashboard" replace />;
      case "3":
        return <Navigate to="/vigilante/dashboard" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return children;
};

// --- App ---
const App = () => {
  // Mapa de componentes por rol
  const pageMap = {
    1: {
      // ADMIN
      usuarios: Usuarios,
      infraestructura: Infraestructura,
      "zonas-comunales": ZonasComunales,
      reservas: Reservas,
      parqueaderos: Parqueadero,
      settings: Settings,
      mensajeria: Mensajeria,
      "parqueaderos-visitantes": ParqueaderoVisitantes,
      logs: Logs,
      pagos: PagosAdmin,
    },
    2: {
      // RESIDENTE
      reservas: ResidenteReservas,
      mensajeria: ResidenteMensajeria,
      usuarios: ResidenteUsuarios,
      parqueadero: ResidenteParqueadero,
      pagos: ResidentePagos,
      infraestructura: ResidenteInfra,

    },
    3: {
      // VIGILANTE
      reservas: VigilanteReservas,
      usuarios: VigilanteUsuarios,
      infraestructura: VigilanteInfraestructura,
      parqueaderos: VigilanteParqueaderos,
      mensajeria: VigilanteMensajeria,
      parqueaderoVisitantes: VigilanteParqueaderosVisitantes,
      logs: VigilantgeLogs,
    },
  };

  // Dashboard principal por rol
  const dashboardMap = {
    1: AdminDashboard,
    2: ResidenteDashboard,
    3: VigilanteDashboard,
  };

  return (
    <Router>
      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* RUTAS DINÁMICAS POR ROL */}
        {appRoutes.map(({ role, layout, routes }) => {
          const Dashboard = dashboardMap[role];
          return (
            <Route
              key={role}
              path={layout}
              element={
                <ProtectedRoute allowedRole={role}>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              {/* Dashboard principal */}
              <Route index element={<Dashboard />} />

              {/* Páginas hijas */}
              {routes.map((r) => {
                if (!r.path) return null; // dashboard principal

                const Component = pageMap[role][r.path];
                return Component ? (
                  <Route key={r.path} path={r.path} element={<Component />} />
                ) : null;
              })}
            </Route>
          );
        })}

        {/* DEFAULT */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
