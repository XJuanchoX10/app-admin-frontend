import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = "/reservations";
const TOKEN = localStorage.getItem("token");

const Reservas = () => {
  const [reservas, setReservas] = useState([]);
  const [form, setForm] = useState({
    numeroIdentificacion: "",
    zonaComunId: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  // Obtener todas las reservas
  const cargarReservas = () => {
    axiosInstance
      .get(`${API}/all`, config)
      .then((res) => setReservas(res.data))
      .catch((err) => console.error(err));
  };

  // Crear una nueva reserva
  const registrarReserva = () => {
    axiosInstance
      .post(`${API}/register`, form, config)
      .then(() => {
        cargarReservas();
        setForm({
          numeroIdentificacion: "",
          zonaComunId: "",
          date: "",
          startTime: "",
          endTime: "",
        });
        alert("Reserva creada");
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    cargarReservas();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">Gestión de Reservas</h1>

      {/* Registrar reserva */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Registrar Reserva
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="ID Usuario"
            value={form.numeroIdentificacion}
            onChange={(e) =>
              setForm({ ...form, numeroIdentificacion: e.target.value })
            }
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
            placeholder="Hora inicio"
            value={form.startTime}
            onChange={(e) => setForm({ ...form, startTime: e.target.value })}
            className="border rounded p-2 w-full"
          />
          <input
            type="time"
            placeholder="Hora fin"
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

      {/* Tabla reservas */}
      <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Reservas</h2>
        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th>Usuario</th>
              <th>Zona Comunal</th>
              <th>Fecha</th>
              <th>Hora Inicio</th>
              <th>Hora Fin</th>
              <th>Estado</th>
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
                  <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                    {reserva.status}
                  </span>
                </td>
              </tr>
            ))}
            {reservas.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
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
