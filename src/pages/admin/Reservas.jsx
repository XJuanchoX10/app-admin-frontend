import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = "/reservations";
const TOKEN = localStorage.getItem("token");

const Reservas = () => {
  const [reservas, setReservas] = useState([]);
  const [form, setForm] = useState({
    id: "",
    zonaComunId: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const [filtroFecha, setFiltroFecha] = useState("");
  const [editando, setEditando] = useState(false);

  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  /* ============================================
        Cargar Reservas (todas)
  ============================================ */
  const cargarReservas = () => {
    axiosInstance
      .get(`${API}/all`, config)
      .then((res) => setReservas(res.data))
      .catch((err) => console.error(err));
  };

  /* ============================================
        Filtrar reservas por fecha
  ============================================ */
  const filtrarPorFecha = () => {
    if (!filtroFecha) return;

    axiosInstance
      .get(`${API}/date/${filtroFecha}`, config)
      .then((res) => setReservas(res.data))
      .catch((err) => console.error(err));
  };

  /* ============================================
        Registrar reserva (POST)
  ============================================ */
  const registrarReserva = () => {
    axiosInstance
      .post(`${API}/register`, form, config)
      .then(() => {
        cargarReservas();
        setForm({
          id: "",
          zonaComunId: "",
          date: "",
          startTime: "",
          endTime: "",
        });
        alert("Reserva creada correctamente");
      })
      .catch((err) => console.error(err));
  };

  /* ============================================
        Actualizar estado (PUT)
  ============================================ */
  const actualizarEstado = (reserva) => {
    const nuevoEstado =
      reserva.status === "CONFIRMED"
        ? "CANCELLED"
        : reserva.status === "CANCELLED"
        ? "CONFIRMED"
        : "CONFIRMED";

    axiosInstance
      .put(`${API}/${reserva.id}/status?status=${nuevoEstado}`, {}, config)
      .then(() => cargarReservas())
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    cargarReservas();
  }, []);

  return (
    <div className="max-w-7xl h-full overflow-auto mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">Gestión de Reservas</h1>

      {/* Registrar Reserva */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Registrar Reserva
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="ID Usuario"
            value={form.id}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
            className="border rounded p-2 w-full"
          />

          <input
            type="text"
            placeholder="ID Zona Comunal"
            value={form.zonaComunId}
            onChange={(e) => setForm({ ...form, zonaComunId: e.target.value })}
            className="border rounded p-2 w-full"
          />

          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="border rounded p-2 w-full"
          />

          <input
            type="time"
            value={form.startTime}
            onChange={(e) => setForm({ ...form, startTime: e.target.value })}
            className="border rounded p-2 w-full"
          />

          <input
            type="time"
            value={form.endTime}
            onChange={(e) => setForm({ ...form, endTime: e.target.value })}
            className="border rounded p-2 w-full"
          />
        </div>

        <button
          onClick={registrarReserva}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Registrar
        </button>
      </div>

      {/* Filtros */}
      <div className="flex gap-4 bg-white shadow-md rounded-lg p-4 border border-gray-200">
        <input
          type="date"
          value={filtroFecha}
          onChange={(e) => setFiltroFecha(e.target.value)}
          className="border rounded p-2 w-64"
        />

        <button
          onClick={filtrarPorFecha}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Filtrar
        </button>

        <button
          onClick={cargarReservas}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition"
        >
          Todas
        </button>
      </div>

      {/* Tabla Reservas */}
      <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Reservas</h2>

        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3">Usuario</th>
              <th className="p-3">Zona</th>
              <th className="p-3">Fecha</th>
              <th className="p-3">Inicio</th>
              <th className="p-3">Fin</th>
              <th className="p-3">Estado</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {reservas.map((reserva) => (
              <tr
                key={reserva.id}
                className="border-t even:bg-gray-50 text-center"
              >
                <td className="p-3">{reserva.id}</td>
                <td>{reserva.userFullName}</td>
                <td>{reserva.communalAreaName}</td>
                <td>{reserva.date}</td>
                <td>{reserva.startTime}</td>
                <td>{reserva.endTime}</td>

                <td>
                  <span
                    className={`
                      px-2 py-1 rounded-full text-xs font-semibold
                      ${
                        reserva.status === "CONFIRMED"
                          ? "bg-green-100 text-green-700"
                          : reserva.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }
                    `}
                  >
                    {reserva.status}
                  </span>
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => actualizarEstado(reserva)}
                    className={`px-3 py-1 rounded transition text-white ${
                      reserva.status === "CONFIRMED"
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {reserva.status === "CONFIRMED" ? "Cancelar" : "Confirmar"}
                  </button>
                </td>
              </tr>
            ))}

            {reservas.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-500">
                  No hay reservas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reservas;
