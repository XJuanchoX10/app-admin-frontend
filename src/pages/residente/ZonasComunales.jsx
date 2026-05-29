import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = "/communalareas";
const TOKEN = localStorage.getItem("token");

const Zonas = () => {
  const [zonas, setZonas] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", active: true });
  const [mostrarFiltro, setMostrarFiltro] = useState("all");
  const [editando, setEditando] = useState(false);

  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  const cargarZonas = (tipo = "all") => {
    let url = `${API}/${tipo}`;
    axiosInstance
      .get(url, config)
      .then((res) => setZonas(res.data))
      .catch((err) => console.error(err));
  };

  const registrarZona = () => {
    if (editando) {
      // Actualizar zona existente
      axiosInstance
        .put(
          `${API}/${form.id}/update`,
          {
            name: form.name,
            active: form.active,
          },
          config
        )
        .then(() => {
          cargarZonas(mostrarFiltro);
          setForm({ id: null, name: "", active: true });
          setEditando(false);
          alert("Zona actualizada correctamente");
        })
        .catch((err) => console.error(err));
    } else {
      // Registrar nueva zona
      axiosInstance
        .post(`${API}/register`, form, config)
        .then(() => {
          cargarZonas(mostrarFiltro);
          setForm({ id: null, name: "", active: true });
          alert("Zona registrada correctamente");
        })
        .catch((err) => console.error(err));
    }
  };

  const cambiarEstado = (id, enabled) => {
    axiosInstance
      .patch(`${API}/${id}/status`, { enabled }, config)
      .then(() => cargarZonas(mostrarFiltro))
      .catch((err) => console.error(err));
  };

  const editarZona = (zona) => {
    setForm({ id: zona.id, name: zona.name, active: zona.active });
    setEditando(true);
  };

  const eliminarZona = (id) => {
    if (window.confirm("¿Estás seguro de eliminar esta zona?")) {
      axiosInstance
        .delete(`${API}/${id}/delete`, config)
        .then(() => {
          cargarZonas(mostrarFiltro);
          alert("Zona eliminada correctamente");
        })
        .catch((err) => console.error(err));
    }
  };

  useEffect(() => {
    cargarZonas();
  }, []);

  return (
    <div className="max-w-7xl h-full overflow-auto mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">
        Gestión de Zonas Comunales
      </h1>

      {/* Registrar o actualizar zona */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          {editando ? "Actualizar Zona" : "Registrar Zona"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Nombre de la zona"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border rounded p-2 w-full"
          />
          <select
            value={form.active}
            onChange={(e) =>
              setForm({ ...form, active: e.target.value === "true" })
            }
            className="border rounded p-2 w-full"
          >
            <option value="true">Activa</option>
            <option value="false">Inactiva</option>
          </select>
        </div>
        <div className="flex gap-4">
          <button
            onClick={registrarZona}
            className={`px-4 py-2 rounded text-white transition ${
              editando
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {editando ? "Actualizar Zona" : "Registrar Zona"}
          </button>
          {editando && (
            <button
              onClick={() => {
                setForm({ id: null, name: "", active: true });
                setEditando(false);
              }}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
            >
              Cancelar
            </button>
          )}
        </div>
      </div>

      {/* Filtros */}
      <div className="flex gap-4 bg-white shadow-md rounded-lg p-4 border border-gray-200">
        <button
          onClick={() => {
            setMostrarFiltro("all");
            cargarZonas("all");
          }}
          className={`px-4 py-2 rounded ${
            mostrarFiltro === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          Todas
        </button>
        <button
          onClick={() => {
            setMostrarFiltro("active");
            cargarZonas("active");
          }}
          className={`px-4 py-2 rounded ${
            mostrarFiltro === "active"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          Activas
        </button>
        <button
          onClick={() => {
            setMostrarFiltro("inactive");
            cargarZonas("inactive");
          }}
          className={`px-4 py-2 rounded ${
            mostrarFiltro === "inactive"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800"
          }`}
        >
          Inactivas
        </button>
      </div>

      {/* Tabla zonas */}
      <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Zonas</h2>
        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Estado</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {zonas.map((zona) => (
              <tr key={zona.id} className="border-t even:bg-gray-50">
                <td className="p-3">{zona.id}</td>
                <td>{zona.name}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      zona.active
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {zona.active ? "Activa" : "Inactiva"}
                  </span>
                </td>
                <td className="p-3 space-x-2 text-center">
                  <button
                    onClick={() => editarZona(zona)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => cambiarEstado(zona.id, !zona.active)}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                  >
                    {zona.active ? "Deshabilitar" : "Habilitar"}
                  </button>
                  <button
                    onClick={() => eliminarZona(zona.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {zonas.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No hay zonas disponibles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Zonas;
