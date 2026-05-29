import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = "/communalareas";
const TOKEN = localStorage.getItem("token");

const Zonas = () => {
  const [zonas, setZonas] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    active: true,
    fee: "",
    description: "",
  });

  const [mostrarFiltro, setMostrarFiltro] = useState("all");
  const [editando, setEditando] = useState(false);

  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  //------------------------------
  // Cargar zonas
  //------------------------------
  const cargarZonas = (tipo = "all") => {
    axiosInstance
      .get(`${API}/${tipo}`, config)
      .then((res) => setZonas(res.data.data)) // FIX IMPORTANTE
      .catch((err) => console.error(err));
  };

  //------------------------------
  // Registrar / actualizar zona
  //------------------------------
  const registrarZona = () => {
    if (editando) {
      // ---- ACTUALIZAR ----
      axiosInstance
        .put(
          `${API}/${form.id}/update`,
          {
            name: form.name,
            fee: Number(form.fee),
            description: form.description,
          },
          config
        )
        .then(() => {
          cargarZonas(mostrarFiltro);
          resetForm();
          alert("Zona actualizada correctamente");
        })
        .catch((err) => console.error(err));
    } else {
      // ---- CREAR ----
      axiosInstance
        .post(
          `${API}/register`,
          {
            nombre: form.name,
            activo: form.active,
            tarifa: Number(form.fee),
            descripcion: form.description,
          },
          config
        )
        .then(() => {
          cargarZonas(mostrarFiltro);
          resetForm();
          alert("Zona registrada correctamente");
        })
        .catch((err) => console.error(err));
    }
  };

  //------------------------------
  // Cambiar estado activo/inactivo
  //------------------------------
  const cambiarEstado = (id, enabled) => {
    axiosInstance
      .patch(`${API}/${id}/status`, { enabled }, config)
      .then(() => cargarZonas(mostrarFiltro))
      .catch((err) => console.error(err));
  };

  //------------------------------
  // Editar zona
  //------------------------------
  const editarZona = (zona) => {
    setForm({
      id: zona.id,
      name: zona.name,
      active: zona.active,
      fee: zona.fee,
      description: zona.description,
    });
    setEditando(true);
  };

  //------------------------------
  // Eliminar zona
  //------------------------------
  const eliminarZona = (id) => {
    if (!window.confirm("¿Estás seguro de eliminar esta zona?")) return;

    axiosInstance
      .delete(`${API}/${id}/delete`, config)
      .then(() => {
        cargarZonas(mostrarFiltro);
        alert("Zona eliminada correctamente");
      })
      .catch((err) => console.error(err));
  };

  const resetForm = () => {
    setForm({
      id: null,
      name: "",
      active: true,
      fee: "",
      description: "",
    });
    setEditando(false);
  };

  useEffect(() => {
    cargarZonas();
  }, []);

  return (
    <div className="max-w-7xl h-full overflow-auto mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">
        Gestión de Zonas Comunales
      </h1>

      {/* Formulario */}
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

          <input
            type="number"
            placeholder="Tarifa"
            value={form.fee}
            onChange={(e) => setForm({ ...form, fee: e.target.value })}
            className="border rounded p-2 w-full"
          />

          <textarea
            placeholder="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border rounded p-2 w-full col-span-1 md:col-span-2"
          ></textarea>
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
              onClick={resetForm}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
            >
              Cancelar
            </button>
          )}
        </div>
      </div>

      {/* Filtros */}
      <div className="flex gap-4 bg-white shadow-md rounded-lg p-4 border border-gray-200">
        {["all", "active", "inactive"].map((tipo) => (
          <button
            key={tipo}
            onClick={() => {
              setMostrarFiltro(tipo);
              cargarZonas(tipo);
            }}
            className={`px-4 py-2 rounded ${
              mostrarFiltro === tipo
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {tipo === "all"
              ? "Todas"
              : tipo === "active"
              ? "Activas"
              : "Inactivas"}
          </button>
        ))}
      </div>

      {/* Tabla */}
      <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Zonas</h2>
        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Tarifa</th>
              <th className="p-3">Descripción</th>
              <th className="p-3">Estado</th>
              <th className="p-3 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {zonas.map((zona) => (
              <tr key={zona.id} className="border-t even:bg-gray-50">
                <td className="p-3">{zona.id}</td>
                <td>{zona.name}</td>
                <td>${zona.fee}</td>
                <td>{zona.description}</td>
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
                <td colSpan="6" className="text-center py-6 text-gray-500">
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