import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = `${import.meta.env.VITE_API_URL}/parqueaderos-visitantes`;
const TOKEN = localStorage.getItem("token");

const ParqueaderosVisitantesVigilante = () => {
  const [tipoSeleccionado, setTipoSeleccionado] = useState("CARRO");
  const [disponibles, setDisponibles] = useState([]);
  const [ocupados, setOcupados] = useState([]);
  const [asignacion, setAsignacion] = useState({
    parqueaderoId: "",
    apartamentoId: "",
    nombreVisitante: "",
    identificacionVisitante: "",
    placaVehiculo: "",
  });

  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  // Consultar parqueaderos disponibles y ocupados según tipo
  const cargarListas = () => {
    axiosInstance
      .get(`${API}/${tipoSeleccionado}/disponibles`, config)
      .then((res) => setDisponibles(res.data))
      .catch((err) => console.error("Error al obtener disponibles:", err));

    axiosInstance
      .get(`${API}/${tipoSeleccionado}/ocupados`, config)
      .then((res) => setOcupados(res.data))
      .catch((err) => console.error("Error al obtener ocupados:", err));
  };

  useEffect(() => {
    cargarListas();
  }, [tipoSeleccionado]);

  // Asignar un parqueadero
  const asignarParqueadero = (e) => {
    e.preventDefault();

    if (
      !asignacion.parqueaderoId ||
      !asignacion.apartamentoId ||
      !asignacion.nombreVisitante ||
      !asignacion.identificacionVisitante ||
      !asignacion.placaVehiculo
    ) {
      alert("⚠️ Por favor completa todos los campos antes de asignar.");
      return;
    }

    axiosInstance
      .post(`${API}/asignar`, asignacion, config)
      .then(() => {
        alert("✅ Parqueadero asignado correctamente.");
        setAsignacion({
          parqueaderoId: "",
          apartamentoId: "",
          nombreVisitante: "",
          identificacionVisitante: "",
          placaVehiculo: "",
        });
        cargarListas();
      })
      .catch((err) => {
        console.error("Error al asignar parqueadero:", err);
        alert("❌ No se pudo asignar el parqueadero.");
      });
  };

  // Liberar un parqueadero
  const liberarParqueadero = (id) => {
    if (!window.confirm("¿Deseas liberar este parqueadero?")) return;

    axiosInstance
      .post(`${API}/${id}/liberar`, {}, config)
      .then(() => {
        alert("✅ Parqueadero liberado exitosamente.");
        cargarListas();
      })
      .catch((err) => {
        console.error("Error al liberar parqueadero:", err);
        alert("❌ No se pudo liberar el parqueadero.");
      });
  };

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-10">
      <h1 className="text-4xl font-bold text-gray-800">
        Control de Parqueaderos Visitantes
      </h1>

      {/* Selector de tipo */}
      <div className="flex justify-between items-center bg-white shadow-md rounded-lg p-4 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-700">
          Tipo de vehículo
        </h2>
        <select
          value={tipoSeleccionado}
          onChange={(e) => setTipoSeleccionado(e.target.value)}
          className="border rounded p-2"
        >
          <option value="CARRO">CARRO</option>
          <option value="MOTO">MOTO</option>
        </select>
      </div>

      {/* Asignar parqueadero */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Asignar Parqueadero a Visitante
        </h2>

        <form
          onSubmit={asignarParqueadero}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Parqueadero
            </label>
            <select
              value={asignacion.parqueaderoId}
              onChange={(e) =>
                setAsignacion({ ...asignacion, parqueaderoId: e.target.value })
              }
              className="border rounded p-2 w-full"
            >
              <option value="">Seleccionar...</option>
              {disponibles.map((p) => (
                <option key={p.id} value={p.id}>
                  #{p.numero} ({p.tipo})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Apartamento ID
            </label>
            <input
              type="number"
              value={asignacion.apartamentoId}
              onChange={(e) =>
                setAsignacion({ ...asignacion, apartamentoId: e.target.value })
              }
              className="border rounded p-2 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nombre del Visitante
            </label>
            <input
              type="text"
              value={asignacion.nombreVisitante}
              onChange={(e) =>
                setAsignacion({
                  ...asignacion,
                  nombreVisitante: e.target.value,
                })
              }
              className="border rounded p-2 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Identificación Visitante
            </label>
            <input
              type="text"
              value={asignacion.identificacionVisitante}
              onChange={(e) =>
                setAsignacion({
                  ...asignacion,
                  identificacionVisitante: e.target.value,
                })
              }
              className="border rounded p-2 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Placa del Vehículo
            </label>
            <input
              type="text"
              value={asignacion.placaVehiculo}
              onChange={(e) =>
                setAsignacion({ ...asignacion, placaVehiculo: e.target.value })
              }
              className="border rounded p-2 w-full uppercase"
            />
          </div>

          <div className="md:col-span-3 flex justify-end mt-4">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
            >
              Asignar
            </button>
          </div>
        </form>
      </div>

      {/* Tabla de ocupados */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Parqueaderos Ocupados
        </h2>

        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">#</th>
              <th>Visitante</th>
              <th>Identificación</th>
              <th>Placa</th>
              <th>Apartamento</th>
              <th>Torre</th>
              <th>Piso</th>
              <th>Hora Entrada</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {ocupados.map((p) => (
              <tr key={p.id} className="border-t even:bg-gray-50 text-center">
                <td className="p-3">{p.numero}</td>
                <td>{p.nombreVisitante}</td>
                <td>{p.identificacionVisitante}</td>
                <td>{p.placaVehiculo}</td>
                <td>{p.numeroApartamento}</td>
                <td>{p.torre}</td>
                <td>{p.piso}</td>
                <td>{new Date(p.horaEntrada).toLocaleTimeString()}</td>
                <td>
                  <button
                    onClick={() => liberarParqueadero(p.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    Liberar
                  </button>
                </td>
              </tr>
            ))}

            {ocupados.length === 0 && (
              <tr>
                <td colSpan="9" className="text-center py-6 text-gray-500">
                  No hay parqueaderos ocupados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ParqueaderosVisitantesVigilante;
