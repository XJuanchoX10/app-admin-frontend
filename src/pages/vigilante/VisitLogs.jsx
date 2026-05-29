import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = `${import.meta.env.VITE_API_URL}/visitlogs`;
const TOKEN = localStorage.getItem("token");

const VisitLogs = () => {
  const [logs, setLogs] = useState([]);
  const [estado, setEstado] = useState("");
  const [parqueaderoId, setParqueaderoId] = useState("");
  const [apartamentoId, setApartamentoId] = useState("");
  const [rangoInicio, setRangoInicio] = useState("");
  const [rangoFin, setRangoFin] = useState("");

  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  // Cargar todos los registros
  const cargarLogs = () => {
    axiosInstance
      .get(`${API}`, config)
      .then((res) => setLogs(res.data))
      .catch((err) => console.error(err));
  };

  // Filtros
  const filtrarPorEstado = () => {
    if (!estado) return alert("Ingrese un estado");
    axiosInstance
      .get(`${API}/estado/${estado}`, config)
      .then((res) => setLogs(res.data))
      .catch((err) => console.error(err));
  };

  const filtrarPorParqueadero = () => {
    if (!parqueaderoId) return alert("Ingrese un ID de parqueadero");
    axiosInstance
      .get(`${API}/parqueadero/${parqueaderoId}`, config)
      .then((res) => setLogs(res.data))
      .catch((err) => console.error(err));
  };

  const filtrarPorApartamento = () => {
    if (!apartamentoId) return alert("Ingrese un ID de apartamento");
    axiosInstance
      .get(`${API}/apartamento/${apartamentoId}`, config)
      .then((res) => setLogs(res.data))
      .catch((err) => console.error(err));
  };

  const filtrarPorRango = () => {
    if (!rangoInicio || !rangoFin) return alert("Complete ambas fechas");
    axiosInstance
      .get(`${API}/rango?inicio=${rangoInicio}&fin=${rangoFin}`, config)
      .then((res) => setLogs(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    cargarLogs();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">
        Registro de Visitantes
      </h1>

      {/* Filtros */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Filtros de Búsqueda
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Filtro por estado */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Estado (ej: COMPLETED)"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              className="border rounded p-2 w-full"
            />
            <button
              onClick={filtrarPorEstado}
              className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 transition"
            >
              Filtrar
            </button>
          </div>

          {/* Filtro por parqueadero */}
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="ID Parqueadero"
              value={parqueaderoId}
              onChange={(e) => setParqueaderoId(e.target.value)}
              className="border rounded p-2 w-full"
            />
            <button
              onClick={filtrarPorParqueadero}
              className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 transition"
            >
              Buscar
            </button>
          </div>

          {/* Filtro por apartamento */}
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="ID Apartamento"
              value={apartamentoId}
              onChange={(e) => setApartamentoId(e.target.value)}
              className="border rounded p-2 w-full"
            />
            <button
              onClick={filtrarPorApartamento}
              className="bg-purple-600 text-white px-3 py-2 rounded hover:bg-purple-700 transition"
            >
              Buscar
            </button>
          </div>

          {/* Filtro por rango de fechas */}
          <div className="col-span-1 md:col-span-3 flex flex-wrap gap-4">
            <input
              type="datetime-local"
              value={rangoInicio}
              onChange={(e) => setRangoInicio(e.target.value)}
              className="border rounded p-2 w-full md:w-1/3"
            />
            <input
              type="datetime-local"
              value={rangoFin}
              onChange={(e) => setRangoFin(e.target.value)}
              className="border rounded p-2 w-full md:w-1/3"
            />
            <button
              onClick={filtrarPorRango}
              className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition"
            >
              Filtrar por Rango
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={cargarLogs}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition"
          >
            Ver Todos
          </button>
        </div>
      </div>

      {/* Tabla de registros */}
      <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Registros de Visitantes
        </h2>
        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Visitante</th>
              <th className="p-3 text-left">Placa</th>
              <th className="p-3 text-left">Torre</th>
              <th className="p-3 text-left">Piso</th>
              <th className="p-3 text-left">Apartamento</th>
              <th className="p-3 text-left">Parqueadero ID</th>
              <th className="p-3 text-left">Entrada</th>
              <th className="p-3 text-left">Salida</th>
              <th className="p-3 text-left">Monto</th>
              <th className="p-3 text-left">Estado</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-t even:bg-gray-50">
                <td className="p-3">{log.id}</td>
                <td className="p-3">{log.nombreVisitante}</td>
                <td className="p-3">{log.placaVehiculo}</td>
                <td className="p-3">{log.torre}</td>
                <td className="p-3">{log.piso}</td>
                <td className="p-3">{log.numeroApartamento}</td>
                <td className="p-3">{log.parqueaderoId}</td>
                <td className="p-3">
                  {new Date(log.horaEntrada).toLocaleString()}
                </td>
                <td className="p-3">
                  {new Date(log.horaSalida).toLocaleString()}
                </td>
                <td className="p-3">${log.montoCobrado.toLocaleString()}</td>
                <td className="p-3">
                  <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                    {log.estado}
                  </span>
                </td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan="11" className="text-center py-6 text-gray-500">
                  No hay registros disponibles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VisitLogs;
