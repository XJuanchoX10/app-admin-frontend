import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = `${import.meta.env.VITE_API_URL}/correspondence`;
const TOKEN = localStorage.getItem("token");

const correspondenceTypes = ["PACKAGE", "DOCUMENT", "OTHER"];
const correspondenceStatuses = ["RECEIVED", "NOTIFIED", "DELIVERED"];

const Mensajeria = () => {
  const [correspondencias, setCorrespondencias] = useState([]);

  const [infraestructura, setInfraestructura] = useState([]);
  const [form, setForm] = useState({
    name: "",
    tower: "",
    apartment: "",
    type: "",
    carrier: "",
    trackingNumber: "",
    receivedBy: "",
    notes: "",
    fragile: false,
  });

  const [filtros, setFiltros] = useState({
    estado: "",
    torre: "",
    apartamento: "",
  });

  const [actualizar, setActualizar] = useState({
    id: "",
    notes: "",
  });

  const [accionId, setAccionId] = useState("");

  const [notifyInfo, setNotifyInfo] = useState({
    notifiedBy: "",
    note: "",
  });

  const [deliverInfo, setDeliverInfo] = useState({
    deliveredBy: "",
    deliveredTo: "",
    note: "",
  });

  const config = {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
  };

  // ===========================
  // Cargar infraestructura
  // ===========================
  const cargarInfraestructura = () => {
    axiosInstance
      .get(`infraestructura/estructura-completa`, config)
      .then((res) => setInfraestructura(res.data))
      .catch((err) => console.error(err));
  };

  // Cargar todas las correspondencias
  const cargarCorrespondencias = () => {
    axiosInstance
      .get(`${API}/all`, config)
      .then((res) => setCorrespondencias(res.data.data || []))
      .catch((err) => console.error(err));
  };

  // Crear correspondencia
  const crearCorrespondencia = () => {
    axiosInstance
      .post(API, form, config)
      .then(() => {
        cargarCorrespondencias();
        alert("Correspondencia registrada exitosamente.");
        setForm({
          name: "",
          tower: "",
          apartment: "",
          type: "",
          carrier: "",
          trackingNumber: "",
          receivedBy: "",
          notes: "",
          fragile: false,
        });
      })
      .catch((err) =>
        alert(err.response?.data?.message || "Error al registrar")
      );
  };

  // Filtrar estado
  const filtrarPorEstado = () => {
    axiosInstance
      .get(`${API}/estado?status=${filtros.estado}`, config)
      .then((res) => setCorrespondencias(res.data.data || []))
      .catch((err) => console.error(err));
  };

  // Filtrar por torre y apto
  const filtrarPorUbicacion = () => {
    axiosInstance
      .get(
        `${API}/location?tower=${filtros.torre}&apartment=${filtros.apartamento}`,
        config
      )
      .then((res) => setCorrespondencias(res.data.data || []))
      .catch((err) => console.error(err));
  };

  // Notificar
  const notificarResidente = () => {
    axiosInstance
      .patch(`${API}/${accionId}/notify`, notifyInfo, config)
      .then(() => {
        alert("Residente notificado exitosamente.");
        cargarCorrespondencias();
      })
      .catch((err) =>
        alert(err.response?.data?.message || "Error al notificar")
      );
  };

  // Confirmar entrega
  const confirmarEntrega = () => {
    axiosInstance
      .patch(`${API}/${accionId}/deliver`, deliverInfo, config)
      .then(() => {
        alert("Entrega confirmada exitosamente.");
        cargarCorrespondencias();
      })
      .catch((err) =>
        alert(err.response?.data?.message || "Error al confirmar entrega")
      );
  };

  // Actualizar notas
  const actualizarNotas = () => {
    axiosInstance
      .put(
        `${API}/${actualizar.id}/actualizar`,
        { notes: actualizar.notes },
        config
      )
      .then(() => {
        alert("Notas actualizadas correctamente.");
        cargarCorrespondencias();
      })
      .catch((err) =>
        alert(err.response?.data?.message || "Error al actualizar notas")
      );
  };

  // Eliminar correspondencia
  const eliminarCorrespondencia = (id) => {
    axiosInstance
      .delete(`${API}/EliminarCorrespondencia/${id}`, config)
      .then(() => {
        alert("Correspondencia eliminada correctamente.");
        cargarCorrespondencias();
      })
      .catch((err) =>
        alert(err.response?.data?.message || "Error al eliminar")
      );
  };

  useEffect(() => {
    cargarCorrespondencias();
    cargarInfraestructura();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">Gestión de Mensajería</h1>

      {/* Crear correspondencia */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">
          Registrar Correspondencia
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Campos normales */}
          {["name", "tower", "apartment", "carrier", "trackingNumber", "receivedBy", "notes"].map(
            (campo) => (
              <input
                key={campo}
                type="text"
                placeholder={campo.charAt(0).toUpperCase() + campo.slice(1)}
                value={form[campo]}
                onChange={(e) => setForm({ ...form, [campo]: e.target.value })}
                className="border rounded p-2 w-full"
              />
            )
          )}

          {/* Dropdown TYPE */}
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="border rounded p-2 w-full"
          >
            <option value="">Tipo</option>
            {correspondenceTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          {/* Checkbox frágil */}
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={form.fragile}
              onChange={(e) =>
                setForm({ ...form, fragile: e.target.checked })
              }
            />
            <span>Frágil</span>
          </label>
        </div>

        <button
          onClick={crearCorrespondencia}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Registrar
        </button>
      </div>

      {/* =======================
          INFRAESTRUCTURA COMPLETA
      ======================== */}
      <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Infraestructura Completa
        </h2>

        <div className="overflow-x-auto">
          {infraestructura.map((torre) => (
            <div key={torre.id} className="mb-8">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">
                Torre: {torre.nombre} (ID: {torre.id})
              </h3>

              {torre.pisos?.map((piso) => (
                <div key={piso.id} className="mb-4 ml-4">
                  <h4 className="text-lg font-medium text-green-700 mb-1">
                    Piso: {piso.numero} (ID: {piso.id})
                  </h4>

                  <table className="min-w-full text-sm bg-white border border-gray-200 rounded shadow-sm">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="px-4 py-2 text-left">ID Apartamento</th>
                        <th className="px-4 py-2">Número</th>
                        <th className="px-4 py-2">Usuario Asignado</th>
                        <th className="px-4 py-2">Teléfono</th>
                      </tr>
                    </thead>

                    <tbody>
                      {piso.apartamentos?.map((apto) => (
                        <tr
                          key={apto.id}
                          className="border-t even:bg-gray-50 text-center"
                        >
                          <td className="px-4 py-2">{apto.id}</td>
                          <td className="px-4 py-2">{apto.numero}</td>
                          <td className="px-4 py-2">
                            {apto.usuarioAsignado
                              ? `${apto.usuarioAsignado.nombreCompleto} (ID: ${apto.usuarioAsignado.id})`
                              : "No asignado"}
                          </td>
                          <td className="px-4 py-2">
                            {apto.usuarioAsignado?.telefono || "-"}
                          </td>
                        </tr>
                      ))}

                      {(!piso.apartamentos ||
                        piso.apartamentos.length === 0) && (
                        <tr>
                          <td
                            colSpan="4"
                            className="text-center text-gray-500 py-3"
                          >
                            Sin apartamentos
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              ))}

              {(!torre.pisos || torre.pisos.length === 0) && (
                <p className="ml-4 text-gray-500 italic">
                  Sin pisos registrados
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">
          Filtros de Búsqueda
        </h2>

        <div className="flex flex-wrap gap-4">
          {/* Dropdown STATUS */}
          <select
            value={filtros.estado}
            onChange={(e) =>
              setFiltros({ ...filtros, estado: e.target.value })
            }
            className="border rounded p-2"
          >
            <option value="">Estado</option>
            {correspondenceStatuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button
            onClick={filtrarPorEstado}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Filtrar por Estado
          </button>

          <input
            type="text"
            placeholder="Torre"
            value={filtros.torre}
            onChange={(e) =>
              setFiltros({ ...filtros, torre: e.target.value })
            }
            className="border rounded p-2"
          />

          <input
            type="text"
            placeholder="Apartamento"
            value={filtros.apartamento}
            onChange={(e) =>
              setFiltros({ ...filtros, apartamento: e.target.value })
            }
            className="border rounded p-2"
          />

          <button
            onClick={filtrarPorUbicacion}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
          >
            Filtrar por Ubicación
          </button>

          <button
            onClick={cargarCorrespondencias}
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition"
          >
            Mostrar Todas
          </button>
        </div>
      </div>

      {/* Tabla */}
      <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Listado de Correspondencias
        </h2>

        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Nombre</th>
              <th>Torre</th>
              <th>Apartamento</th>
              <th>Tipo</th>
              <th>Transportadora</th>
              <th>Estado</th>
              <th>Notas</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {correspondencias.map((c) => (
              <tr key={c.id} className="border-t even:bg-gray-50 text-center">
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.tower}</td>
                <td>{c.apartment}</td>
                <td>{c.type}</td>
                <td>{c.carrier}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      c.status === "RECEIVED"
                        ? "bg-yellow-100 text-yellow-700"
                        : c.status === "NOTIFIED"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="text-left">{c.notes}</td>

                <td className="flex flex-wrap justify-center gap-2 p-2">

                  <button
                    onClick={() => eliminarCorrespondencia(c.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded text-xs"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}

            {correspondencias.length === 0 && (
              <tr>
                <td colSpan="9" className="text-center py-6 text-gray-500">
                  No hay correspondencias registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Acciones: Notificar / Entregar / Actualizar */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Notificar */}
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 space-y-2">
          <h3 className="text-lg font-semibold">Notificar Residente</h3>

          <input
            type="text"
            placeholder="ID Correspondencia"
            value={accionId}
            onChange={(e) => setAccionId(e.target.value)}
            className="border rounded p-2 w-full"
          />

          <input
            type="text"
            placeholder="Notificado por"
            value={notifyInfo.notifiedBy}
            onChange={(e) =>
              setNotifyInfo({ ...notifyInfo, notifiedBy: e.target.value })
            }
            className="border rounded p-2 w-full"
          />

          <input
            type="text"
            placeholder="Nota"
            value={notifyInfo.note}
            onChange={(e) =>
              setNotifyInfo({ ...notifyInfo, note: e.target.value })
            }
            className="border rounded p-2 w-full"
          />

          <button
            onClick={notificarResidente}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Notificar
          </button>
        </div>

        {/* Entregar */}
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 space-y-2">
          <h3 className="text-lg font-semibold">Confirmar Entrega</h3>

          <input
            type="text"
            placeholder="ID Correspondencia"
            value={accionId}
            onChange={(e) => setAccionId(e.target.value)}
            className="border rounded p-2 w-full"
          />

          <input
            type="text"
            placeholder="Entregado por"
            value={deliverInfo.deliveredBy}
            onChange={(e) =>
              setDeliverInfo({ ...deliverInfo, deliveredBy: e.target.value })
            }
            className="border rounded p-2 w-full"
          />

          <input
            type="text"
            placeholder="Entregado a"
            value={deliverInfo.deliveredTo}
            onChange={(e) =>
              setDeliverInfo({ ...deliverInfo, deliveredTo: e.target.value })
            }
            className="border rounded p-2 w-full"
          />

          <input
            type="text"
            placeholder="Nota"
            value={deliverInfo.note}
            onChange={(e) =>
              setDeliverInfo({ ...deliverInfo, note: e.target.value })
            }
            className="border rounded p-2 w-full"
          />

          <button
            onClick={confirmarEntrega}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Confirmar
          </button>
        </div>

        {/* Actualizar Notas */}
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 space-y-2">
          <h3 className="text-lg font-semibold">Actualizar Notas</h3>

          <input
            type="text"
            placeholder="ID Correspondencia"
            value={actualizar.id}
            onChange={(e) =>
              setActualizar({ ...actualizar, id: e.target.value })
            }
            className="border rounded p-2 w-full"
          />

          <input
            type="text"
            placeholder="Nueva nota"
            value={actualizar.notes}
            onChange={(e) =>
              setActualizar({ ...actualizar, notes: e.target.value })
            }
            className="border rounded p-2 w-full"
          />

          <button
            onClick={actualizarNotas}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
          >
            Actualizar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Mensajeria;