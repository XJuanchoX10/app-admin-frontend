import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = "/parqueaderos";
const TOKEN = localStorage.getItem("token");

const ParqueaderosConsulta = () => {
  const [parqueaderos, setParqueaderos] = useState([]);
  const [filtroTipo, setFiltroTipo] = useState("CARRO");
  const [filtroEstado, setFiltroEstado] = useState("all");
  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  const cargarParqueaderos = () => {
    let url = `${API}/${filtroTipo}`;
    if (filtroEstado === "disponibles") url += "/disponibles";
    if (filtroEstado === "ocupados") url += "/ocupados";

    axiosInstance
      .get(url, config)
      .then((res) => setParqueaderos(res.data))
      .catch((err) => console.error("Error al cargar parqueaderos:", err));
  };

  useEffect(() => {
    cargarParqueaderos();
  }, [filtroTipo, filtroEstado]);

  return (
    <div className="max-w-5xl mx-auto p-8 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">
        Consulta de Parqueaderos
      </h1>

      {/* Filtro por tipo y estado */}
      <div className="flex flex-wrap gap-4 bg-white shadow-md rounded-lg p-4 border border-gray-200">
        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value)}
          className="border rounded p-2"
        >
          <option value="CARRO">CARRO</option>
          <option value="MOTO">MOTO</option>
          <option value="BICICLETA">BICICLETA</option>
        </select>

        <button
          onClick={() => setFiltroEstado("all")}
          className={`px-4 py-2 rounded ${
            filtroEstado === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setFiltroEstado("disponibles")}
          className={`px-4 py-2 rounded ${
            filtroEstado === "disponibles"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          Disponibles
        </button>
        <button
          onClick={() => setFiltroEstado("ocupados")}
          className={`px-4 py-2 rounded ${
            filtroEstado === "ocupados"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          Ocupados
        </button>
      </div>

      {/* Tabla parqueaderos */}
      <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Parqueaderos
        </h2>
        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3">Número</th>
              <th>Tipo</th>
              <th>Ocupado</th>
            </tr>
          </thead>
          <tbody>
            {parqueaderos.map((p) => (
              <tr key={p.id} className="border-t even:bg-gray-50 text-center">
                <td className="p-3">{p.id}</td>
                <td>{p.numero}</td>
                <td>{p.tipo}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      p.ocupado
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {p.ocupado ? "Ocupado" : "Disponible"}
                  </span>
                </td>
              </tr>
            ))}
            {parqueaderos.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No hay parqueaderos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ParqueaderosConsulta;
