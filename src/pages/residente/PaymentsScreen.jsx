import { useEffect, useState } from "react";
const API_BASE = import.meta.env.VITE_API_URL;

export default function MeUser() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editar, setEditar] = useState(false);

  // pestañas de pagos
  const [activeTab, setActiveTab] = useState("admin"); // admin | reservas | otros

  // estado de pagos
  const [adminStatus, setAdminStatus] = useState(null);
  const [adminHistory, setAdminHistory] = useState([]);
  const [reserveHistory, setReserveHistory] = useState([]);
  const [othersHistory, setOthersHistory] = useState([]);

  const [loadingAdminStatus, setLoadingAdminStatus] = useState(false);
  const [loadingAdminHistory, setLoadingAdminHistory] = useState(false);
  const [loadingReserveHistory, setLoadingReserveHistory] = useState(false);
  const [loadingOthersHistory, setLoadingOthersHistory] = useState(false);

  const [message, setMessage] = useState(null);

  // formularios
  const [form, setForm] = useState({
    id: "",
    username: "",
    email: "",
    fullName: "",
    phone: "",
    role: ""
  });

  const [adminChargeForm, setAdminChargeForm] = useState({
    tipoPropiedad: "PROPIO"
  });

  const [reserveChargeForm, setReserveChargeForm] = useState({
    reservaId: "",
    descripcion: ""
  });

  const [otherChargeForm, setOtherChargeForm] = useState({
    monto: "",
    descripcion: "",
    tipoPropiedad: "PROPIO",
    notas: ""
  });

  const [apartmentIdForReserves, setApartmentIdForReserves] = useState("2"); // por defecto 2, como tu ejemplo

  // ---------------- PERFIL ----------------
  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(API_BASE + "/users/me", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(json => {
        setData(json);
        setForm({
          id: json.id || "",
          username: json.username || "",
          email: json.email || "",
          fullName: json.fullName || "",
          phone: json.phone || "",
          role: json.roles?.[0]?.name || ""
        });
        setLoading(false);
      })
      .catch(() => {
        setError("Error consultando el perfil");
        setLoading(false);
      });
  }, []);

  const actualizarPerfil = () => {
    const token = localStorage.getItem("token");

    fetch(API_BASE + "/users/me", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        username: form.username,
        email: form.email,
        fullName: form.fullName,
        phone: form.phone
      })
    })
      .then(res => res.json())
      .then(updatedData => {
        setData(updatedData);
        setForm({
          id: updatedData.id,
          username: updatedData.username,
          email: updatedData.email,
          fullName: updatedData.fullName,
          phone: updatedData.phone,
          role: updatedData.roles?.[0]?.name || ""
        });
        setEditar(false);
        setMessage("Perfil actualizado correctamente");
      })
      .catch(() => {
        setError("Error actualizando el perfil");
      });
  };

  const limpiarFormulario = () => {
    setForm({
      id: data?.id || "",
      username: data?.username || "",
      email: data?.email || "",
      fullName: data?.fullName || "",
      phone: data?.phone || "",
      role: data?.roles?.[0]?.name || ""
    });
    setEditar(false);
  };

  // ------------- HELPERS -------------
  const showTempMessage = (msg, isError = false) => {
    if (isError) {
      setError(msg);
      setTimeout(() => setError(null), 4000);
    } else {
      setMessage(msg);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const moneyFormat = value =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0
    }).format(value || 0);

  const statusBadgeClass = estado => {
    if (!estado) return "bg-gray-100 text-gray-700";
    if (estado === "PAGADO") return "bg-green-100 text-green-700";
    if (estado === "PENDIENTE") return "bg-yellow-100 text-yellow-700";
    return "bg-blue-100 text-blue-700";
  };

  // ------------- FETCH PAGOS -------------
  const fetchAdminStatus = async () => {
    const token = localStorage.getItem("token");
    setLoadingAdminStatus(true);
    try {
      const res = await fetch(
        API_BASE + "/payments/mine/admin-status",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      const json = await res.json();
      if (json.ok) setAdminStatus(json.data || null);
    } catch {
      showTempMessage("Error consultando estado de administración", true);
    } finally {
      setLoadingAdminStatus(false);
    }
  };

  const fetchAdminHistory = async () => {
    const token = localStorage.getItem("token");
    setLoadingAdminHistory(true);
    try {
      const res = await fetch(
        API_BASE + "/payments/mine/admin-history",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      const json = await res.json();
      if (json.ok && Array.isArray(json.data)) setAdminHistory(json.data);
    } catch {
      showTempMessage("Error consultando historial de administración", true);
    } finally {
      setLoadingAdminHistory(false);
    }
  };

  const fetchReserveHistory = async () => {
    const token = localStorage.getItem("token");
    if (!apartmentIdForReserves) return;
    setLoadingReserveHistory(true);
    try {
      const res = await fetch(
        `${API_BASE}/visitlogs/apartamento/${apartmentIdForReserves}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      const json = await res.json();
      if (json.ok && Array.isArray(json.data)) setReserveHistory(json.data);
    } catch {
      showTempMessage("Error consultando historial de reservas", true);
    } finally {
      setLoadingReserveHistory(false);
    }
  };

  const fetchOthersHistory = async () => {
    const token = localStorage.getItem("token");
    setLoadingOthersHistory(true);
    try {
      const res = await fetch(
        API_BASE + "/payments/mine/others-history",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      const json = await res.json();
      if (json.ok && Array.isArray(json.data)) setOthersHistory(json.data);
    } catch {
      showTempMessage("Error consultando historial de otros pagos", true);
    } finally {
      setLoadingOthersHistory(false);
    }
  };

  // cargar info de pagos al entrar
  useEffect(() => {
    fetchAdminStatus();
    fetchAdminHistory();
    fetchReserveHistory();
    fetchOthersHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ------------- ACCIONES POST -------------
  const handleAdminCharge = async e => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        API_BASE + "/payments/mine/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            conceptoNombre: "Administración",
            tipoPropiedad: adminChargeForm.tipoPropiedad
          })
        }
      );
      const json = await res.json();
      if (json.ok) {
        showTempMessage("Cobro de administración creado correctamente");
        fetchAdminStatus();
        fetchAdminHistory();
      } else {
        showTempMessage("No se pudo crear el cobro de administración", true);
      }
    } catch {
      showTempMessage("Error creando cobro de administración", true);
    }
  };

  const handleReserveCharge = async e => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        API_BASE + "/payments/mine/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            conceptoNombre: "Reservas",
            reservaId: Number(reserveChargeForm.reservaId),
            descripcion: reserveChargeForm.descripcion
          })
        }
      );
      const json = await res.json();
      if (json.ok) {
        showTempMessage("Cobro de reserva creado correctamente");
        fetchReserveHistory();
      } else {
        showTempMessage("No se pudo crear el cobro de reserva", true);
      }
    } catch {
      showTempMessage("Error creando cobro de reserva", true);
    }
  };

  const handleOtherCharge = async e => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        API_BASE + "/payments/mine/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            conceptoNombre: "Otros",
            monto: Number(otherChargeForm.monto),
            descripcion: otherChargeForm.descripcion,
            tipoPropiedad: otherChargeForm.tipoPropiedad,
            notas: otherChargeForm.notas
          })
        }
      );
      const json = await res.json();
      if (json.ok) {
        showTempMessage("Cobro de otros creado correctamente");
        fetchOthersHistory();
      } else {
        showTempMessage("No se pudo crear el cobro de otros", true);
      }
    } catch {
      showTempMessage("Error creando cobro de otros", true);
    }
  };

  // ----------------- UI PERFIL -----------------
  if (loading)
    return (
      <div className="max-w-7xl mx-auto p-8">
        <div className="bg-white shadow-md rounded-lg p-6 text-center">
          <p className="text-lg text-gray-600">Cargando perfil...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="max-w-7xl mx-auto p-8 space-y-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Mi Perfil</h1>
      <p className="text-gray-500 text-sm">
        Gestiona tu información personal y administra tus pagos desde un mismo
        lugar.
      </p>

      {message && (
        <div className="bg-green-50 border border-green-400 text-green-800 px-4 py-2 rounded text-sm">
          {message}
        </div>
      )}

      {/* Información del Perfil */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-6 border border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-700">
            {editar ? "Editar Perfil" : "Información Personal"}
          </h2>
          {!editar && (
            <button
              onClick={() => setEditar(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Editar Perfil
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campos editables */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })}
              className="border rounded p-2 w-full"
              disabled={!editar}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="border rounded p-2 w-full"
              disabled={!editar}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre Completo
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={e => setForm({ ...form, fullName: e.target.value })}
              className="border rounded p-2 w-full"
              disabled={!editar}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teléfono
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              className="border rounded p-2 w-full"
              disabled={!editar}
            />
          </div>

          {/* Campos de solo lectura */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ID
            </label>
            <input
              type="text"
              value={form.id}
              className="border rounded p-2 w-full bg-gray-100"
              disabled
            />
          </div>
        </div>

        {/* Estado del usuario */}
        <div className="flex items-center gap-4">
          <label className="block text-sm font-medium text-gray-700">
            Estado:
          </label>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              data?.enabled
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {data?.enabled ? "Activo" : "Inactivo"}
          </span>
        </div>

        {/* Botones de acción */}
        {editar && (
          <div className="flex gap-4 pt-4 border-t border-gray-200">
            <button
              onClick={actualizarPerfil}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
            >
              Guardar Cambios
            </button>
            <button
              onClick={limpiarFormulario}
              className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 transition"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>

      {/* ----------- PAGOS EN PESTAÑAS ----------- */}
      <div className="bg-white shadow-md rounded-lg border border-gray-200">
        {/* Tabs */}
        <div className="px-6 pt-4 border-b border-gray-200 flex flex-wrap gap-2 text-sm">
          <button
            onClick={() => setActiveTab("admin")}
            className={`px-4 py-2 rounded-t-lg border-b-2 transition ${
              activeTab === "admin"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Administración
          </button>
          <button
            onClick={() => setActiveTab("reservas")}
            className={`px-4 py-2 rounded-t-lg border-b-2 transition ${
              activeTab === "reservas"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Reservas
          </button>
          <button
            onClick={() => setActiveTab("otros")}
            className={`px-4 py-2 rounded-t-lg border-b-2 transition ${
              activeTab === "otros"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Otros pagos
          </button>
        </div>

        {/* Contenido */}
        <div className="p-6 space-y-6">
          {activeTab === "admin" && (
            <>
              {/* Fila como en tu ejemplo: estado + formulario + historial */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Estado actual */}
                <div className="border rounded-lg p-4 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">
                    Estado Actual Administración
                  </h3>
                  {loadingAdminStatus ? (
                    <p className="text-sm text-gray-500">Cargando...</p>
                  ) : adminStatus ? (
                    <div className="space-y-2 text-sm">
                      <p className="font-medium">
                        {adminStatus.descripcion || "Sin descripción"}
                      </p>
                      <p>
                        <span className="font-semibold">Periodo: </span>
                        {adminStatus.periodoCobrado}
                      </p>
                      <p>
                        <span className="font-semibold">Vence: </span>
                        {adminStatus.fechaVencimiento}
                      </p>
                      <p>
                        <span className="font-semibold">Monto: </span>
                        {moneyFormat(adminStatus.montoTotal)}
                      </p>
                      <p>
                        <span className="font-semibold">Referencia: </span>
                        {adminStatus.referencia}
                      </p>
                      <span
                        className={
                          "inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full " +
                          statusBadgeClass(adminStatus.estadoPago)
                        }
                      >
                        {adminStatus.estadoPago}
                      </span>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No tienes cobro de administración activo.
                    </p>
                  )}
                  <button
                    onClick={fetchAdminStatus}
                    className="mt-4 text-xs px-3 py-1 rounded bg-white border border-gray-300 hover:bg-gray-100"
                  >
                    Actualizar estado
                  </button>
                </div>

                {/* Cobro administración (form) */}
                <form
                  onSubmit={handleAdminCharge}
                  className="border rounded-lg p-4 bg-gray-50"
                >
                  <h3 className="text-lg font-semibold mb-3">
                    Generar Cobro de Administración
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Concepto
                      </label>
                      <input
                        type="text"
                        value="Administración"
                        disabled
                        className="w-full border rounded px-3 py-2 bg-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Tipo de Propiedad
                      </label>
                      <select
                        value={adminChargeForm.tipoPropiedad}
                        onChange={e =>
                          setAdminChargeForm({
                            ...adminChargeForm,
                            tipoPropiedad: e.target.value
                          })
                        }
                        className="w-full border rounded px-3 py-2"
                      >
                        <option value="PROPIO">PROPIO</option>
                        <option value="ARRENDADO">ARRENDADO</option>
                        <option value="SOCIAL">SOCIAL</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm"
                  >
                    Crear cobro
                  </button>
                </form>

                {/* Historial administración */}
                <div className="border rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold">
                      Historial Administración
                    </h3>
                    <button
                      onClick={fetchAdminHistory}
                      className="text-xs px-3 py-1 rounded bg-white border border-gray-300 hover:bg-gray-100"
                    >
                      Actualizar
                    </button>
                  </div>
                  {loadingAdminHistory ? (
                    <p className="text-sm text-gray-500">Cargando...</p>
                  ) : adminHistory.length === 0 ? (
                    <p className="text-sm text-gray-500">
                      No hay registros de administración.
                    </p>
                  ) : (
                    <div className="overflow-auto max-h-72">
                      <table className="min-w-full text-xs">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="px-2 py-1 text-left">ID</th>
                            <th className="px-2 py-1 text-left">Periodo</th>
                            <th className="px-2 py-1 text-left">Monto</th>
                            <th className="px-2 py-1 text-left">Estado</th>
                          </tr>
                        </thead>
                        <tbody>
                          {adminHistory.map(item => (
                            <tr
                              key={item.id}
                              className="border-t border-gray-200"
                            >
                              <td className="px-2 py-1">{item.id}</td>
                              <td className="px-2 py-1">
                                {item.periodoCobrado}
                              </td>
                              <td className="px-2 py-1">
                                {moneyFormat(item.montoTotal)}
                              </td>
                              <td className="px-2 py-1">
                                <span
                                  className={
                                    "px-2 py-0.5 rounded-full " +
                                    statusBadgeClass(item.estadoPago)
                                  }
                                >
                                  {item.estadoPago}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === "reservas" && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Filtro apartamento + historial */}
                <div className="lg:col-span-2 border rounded-lg p-4 bg-gray-50">
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-4">
                    <div className="flex flex-col w-full max-w-xs">
                      <label className="text-sm text-gray-700 mb-1">
                        ID Apartamento
                      </label>
                      <input
                        type="number"
                        value={apartmentIdForReserves}
                        onChange={e =>
                          setApartmentIdForReserves(e.target.value)
                        }
                        className="border rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <button
                      onClick={fetchReserveHistory}
                      className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      Ver historial reservas
                    </button>
                  </div>
                  {loadingReserveHistory ? (
                    <p className="text-sm text-gray-500">Cargando...</p>
                  ) : reserveHistory.length === 0 ? (
                    <p className="text-sm text-gray-500">
                      No hay pagos de reservas registrados.
                    </p>
                  ) : (
                    <div className="overflow-auto max-h-80">
                      <table className="min-w-full text-xs">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="px-2 py-1 text-left">ID</th>
                            <th className="px-2 py-1 text-left">Zona</th>
                            <th className="px-2 py-1 text-left">Descripción</th>
                            <th className="px-2 py-1 text-left">Monto</th>
                            <th className="px-2 py-1 text-left">Estado</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reserveHistory.map(item => (
                            <tr
                              key={item.id}
                              className="border-t border-gray-200"
                            >
                              <td className="px-2 py-1">{item.id}</td>
                              <td className="px-2 py-1">
                                {item.zonaNombreSnapshot}
                              </td>
                              <td className="px-2 py-1">{item.descripcion}</td>
                              <td className="px-2 py-1">
                                {moneyFormat(item.monto)}
                              </td>
                              <td className="px-2 py-1">
                                <span
                                  className={
                                    "px-2 py-0.5 rounded-full " +
                                    statusBadgeClass(item.estadoPago)
                                  }
                                >
                                  {item.estadoPago}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Cobro reserva */}
                <form
                  onSubmit={handleReserveCharge}
                  className="border rounded-lg p-4 bg-gray-50"
                >
                  <h3 className="text-lg font-semibold mb-3">
                    Generar Cobro de Reserva
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <label className="block text-gray-700 mb-1">
                        ID Reserva
                      </label>
                      <input
                        type="number"
                        value={reserveChargeForm.reservaId}
                        onChange={e =>
                          setReserveChargeForm({
                            ...reserveChargeForm,
                            reservaId: e.target.value
                          })
                        }
                        className="w-full border rounded px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Descripción
                      </label>
                      <input
                        type="text"
                        value={reserveChargeForm.descripcion}
                        onChange={e =>
                          setReserveChargeForm({
                            ...reserveChargeForm,
                            descripcion: e.target.value
                          })
                        }
                        className="w-full border rounded px-3 py-2"
                        placeholder="Pago reserva piscina"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm"
                  >
                    Crear cobro de reserva
                  </button>
                </form>
              </div>
            </>
          )}

          {activeTab === "otros" && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Historial otros */}
                <div className="lg:col-span-2 border rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold">
                      Historial de Otros Pagos
                    </h3>
                    <button
                      onClick={fetchOthersHistory}
                      className="text-xs px-3 py-1 rounded bg-white border border-gray-300 hover:bg-gray-100"
                    >
                      Actualizar
                    </button>
                  </div>
                  {loadingOthersHistory ? (
                    <p className="text-sm text-gray-500">Cargando...</p>
                  ) : othersHistory.length === 0 ? (
                    <p className="text-sm text-gray-500">
                      No hay pagos de tipo "Otros".
                    </p>
                  ) : (
                    <div className="overflow-auto max-h-80">
                      <table className="min-w-full text-xs">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="px-2 py-1 text-left">ID</th>
                            <th className="px-2 py-1 text-left">Descripción</th>
                            <th className="px-2 py-1 text-left">Monto</th>
                            <th className="px-2 py-1 text-left">Estado</th>
                          </tr>
                        </thead>
                        <tbody>
                          {othersHistory.map(item => (
                            <tr
                              key={item.id}
                              className="border-t border-gray-200"
                            >
                              <td className="px-2 py-1">{item.id}</td>
                              <td className="px-2 py-1">{item.descripcion}</td>
                              <td className="px-2 py-1">
                                {moneyFormat(item.monto)}
                              </td>
                              <td className="px-2 py-1">
                                <span
                                  className={
                                    "px-2 py-0.5 rounded-full " +
                                    statusBadgeClass(item.estadoPago)
                                  }
                                >
                                  {item.estadoPago}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Cobro otros */}
                <form
                  onSubmit={handleOtherCharge}
                  className="border rounded-lg p-4 bg-gray-50"
                >
                  <h3 className="text-lg font-semibold mb-3">
                    Generar Cobro Otros
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <label className="block text-gray-700 mb-1">Monto</label>
                      <input
                        type="number"
                        value={otherChargeForm.monto}
                        onChange={e =>
                          setOtherChargeForm({
                            ...otherChargeForm,
                            monto: e.target.value
                          })
                        }
                        className="w-full border rounded px-3 py-2"
                        placeholder="75000"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Descripción
                      </label>
                      <input
                        type="text"
                        value={otherChargeForm.descripcion}
                        onChange={e =>
                          setOtherChargeForm({
                            ...otherChargeForm,
                            descripcion: e.target.value
                          })
                        }
                        className="w-full border rounded px-3 py-2"
                        placeholder="Reparación de cerradura"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">
                        Tipo de Propiedad
                      </label>
                      <select
                        value={otherChargeForm.tipoPropiedad}
                        onChange={e =>
                          setOtherChargeForm({
                            ...otherChargeForm,
                            tipoPropiedad: e.target.value
                          })
                        }
                        className="w-full border rounded px-3 py-2"
                      >
                        <option value="PROPIO">PROPIO</option>
                        <option value="ARRENDADO">ARRENDADO</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1">Notas</label>
                      <textarea
                        value={otherChargeForm.notas}
                        onChange={e =>
                          setOtherChargeForm({
                            ...otherChargeForm,
                            notas: e.target.value
                          })
                        }
                        className="w-full border rounded px-3 py-2"
                        rows={3}
                        placeholder="Pago por servicio de cerrajería"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm"
                  >
                    Crear cobro otros
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
