import { useEffect, useState } from "react";
const API_BASE = import.meta.env.VITE_API_URL;

export default function PaymentsInfra() {
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("adminFee"); // adminFee | visitors | parkingInfra | searchByApartment

  // Helpers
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

  const showTempMessage = (msg, isError = false) => {
    if (isError) {
      setError(msg);
      setTimeout(() => setError(null), 4000);
    } else {
      setMessage(msg);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    };
  };

  // ---------------- TARIFA ADMIN ----------------
  const [currentAdminFee, setCurrentAdminFee] = useState(null);
  const [adminFeeForm, setAdminFeeForm] = useState({ monto: "" });
  const [loadingAdminFee, setLoadingAdminFee] = useState(false);

  const fetchCurrentAdminFee = async () => {
    setLoadingAdminFee(true);
    try {
      const res = await fetch(
        API_BASE + "/payments/admin-fee/current",
        {
          headers: getAuthHeaders()
        }
      );
      const json = await res.json();
      if (json.ok) {
        setCurrentAdminFee(json.data);
        if (!adminFeeForm.monto) {
          setAdminFeeForm({ monto: json.data || "" });
        }
      } else {
        showTempMessage("No se pudo obtener la tarifa actual.", true);
      }
    } catch {
      showTempMessage("Error consultando la tarifa de administración.", true);
    } finally {
      setLoadingAdminFee(false);
    }
  };

  const handleSetAdminFee = async e => {
    e.preventDefault();
    try {
      const res = await fetch(
        API_BASE + "/payments/admin-fee/set",
        {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({
            monto: Number(adminFeeForm.monto)
          })
        }
      );
      const json = await res.json();
      if (json.ok) {
        showTempMessage("Tarifa de administración actualizada correctamente.");
        setCurrentAdminFee(adminFeeForm.monto);
      } else {
        showTempMessage("No se pudo actualizar la tarifa.", true);
      }
    } catch {
      showTempMessage("Error actualizando la tarifa de administración.", true);
    }
  };

  // ---------------- VISITANTES ----------------
  const [visitorsForm, setVisitorsForm] = useState({
    placa: ""
  });
  const [lastVisitorPayment, setLastVisitorPayment] = useState(null);
  const [loadingVisitors, setLoadingVisitors] = useState(false);

  const handleCreateVisitorPayment = async e => {
    e.preventDefault();
    setLoadingVisitors(true);
    try {
      const res = await fetch(
        API_BASE + "/payments/visitors/create",
        {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({
            conceptoNombre: "Parqueadero visitantes",
            placa: visitorsForm.placa
          })
        }
      );
      const json = await res.json();
      if (json.ok) {
        setLastVisitorPayment(json.data);
        showTempMessage("Pago de parqueadero de visitantes creado.");
      } else {
        showTempMessage("No se pudo crear el pago de visitantes.", true);
      }
    } catch {
      showTempMessage(
        "Error creando el pago de parqueadero de visitantes.",
        true
      );
    } finally {
      setLoadingVisitors(false);
    }
  };

  // ---------------- PARQUEADERO INFRA ----------------
  const [parkingInfraForm, setParkingInfraForm] = useState({
    conceptoNombre: "Parqueaderos",
    monto: "",
    descripcion: "",
    tipoPropiedad: "PROPIO"
  });

  const [confirmForm, setConfirmForm] = useState({
    paymentId: "",
    metodoPago: "TRANSFERENCIA",
    notas: ""
  });

  const [parkingInfraList, setParkingInfraList] = useState([]);
  const [loadingParkingInfra, setLoadingParkingInfra] = useState(false);
  const [loadingConfirm, setLoadingConfirm] = useState(false);

  const fetchParkingInfra = async () => {
    setLoadingParkingInfra(true);
    try {
      const res = await fetch(
        API_BASE + "/payments/parking-infra/latest",
        {
          headers: getAuthHeaders()
        }
      );
      const json = await res.json();
    //   if (json.ok && Array.isArray(json.data)) {
    //     setParkingInfraList(json.data);
    //   } else {
    //     showTempMessage(
    //       "No se pudo obtener el listado de compras de parqueaderos.",
    //       true
    //     );
    //   }
    } catch {
      showTempMessage(
        "Error consultando el historial de compras de parqueaderos.",
        true
      );
    } finally {
      setLoadingParkingInfra(false);
    }
  };

  const handleCreateParkingInfra = async e => {
    e.preventDefault();
    try {
      const res = await fetch(
        API_BASE + "/payments/create/compra/parqueadero",
        {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({
            conceptoNombre: parkingInfraForm.conceptoNombre,
            monto: Number(parkingInfraForm.monto),
            descripcion: parkingInfraForm.descripcion,
            tipoPropiedad: parkingInfraForm.tipoPropiedad
          })
        }
      );
      const json = await res.json();
      if (json.ok) {
        showTempMessage("Compra de parqueaderos registrada correctamente.");
        await fetchParkingInfra();
      } else {
        showTempMessage("No se pudo registrar la compra de parqueaderos.", true);
      }
    } catch {
      showTempMessage(
        "Error creando la compra de parqueaderos (infraestructura).",
        true
      );
    }
  };

  const handleConfirmPayment = async e => {
    e.preventDefault();
    if (!confirmForm.paymentId) {
      showTempMessage("Debes seleccionar un ID de pago.", true);
      return;
    }
    setLoadingConfirm(true);
    try {
      const res = await fetch(
        `${API_BASE}/payments/${confirmForm.paymentId}/confirm`,
        {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({
            metodoPago: confirmForm.metodoPago,
            notas: confirmForm.notas
          })
        }
      );
      const json = await res.json();
      if (json.ok) {
        showTempMessage("Pago confirmado correctamente.");
        setConfirmForm(prev => ({
          ...prev,
          notas: ""
        }));
        await fetchParkingInfra();
      } else {
        showTempMessage("No se pudo confirmar el pago.", true);
      }
    } catch {
      showTempMessage("Error confirmando el pago.", true);
    } finally {
      setLoadingConfirm(false);
    }
  };

  // ---------------- BUSCAR POR APTO+TORRE+CONCEPTO ----------------
  const [searchForm, setSearchForm] = useState({
    tower: "Torre A",
    apartment: "",
    conceptoNombre: "Administración"
  });
  const [searchResults, setSearchResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);

  const handleSearchByApartment = async e => {
    e.preventDefault();
    setLoadingSearch(true);
    try {
      const params = new URLSearchParams({
        tower: searchForm.tower,
        apartment: searchForm.apartment,
        conceptoNombre: searchForm.conceptoNombre
      });

      const res = await fetch(
        `${API_BASE}/payments/by-apartment-and-concept?${params.toString()}`,
        {
          headers: getAuthHeaders()
        }
      );
      const json = await res.json();
      if (json.ok && Array.isArray(json.data)) {
        setSearchResults(json.data);
      } else {
        setSearchResults([]);
        showTempMessage("No se encontraron pagos con esos filtros.", true);
      }
    } catch {
      showTempMessage(
        "Error consultando los pagos por torre, apartamento y concepto.",
        true
      );
    } finally {
      setLoadingSearch(false);
    }
  };

  // ---------------- INIT ----------------
  useEffect(() => {
    fetchCurrentAdminFee();
    fetchParkingInfra();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------------- UI ----------------
  return (
    <div className="max-w-6xl mx-auto p-8 space-y-6">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
        Gestión de Tarifas y Parqueaderos
      </h1>
      <p className="text-gray-500 text-sm">
        Administra la tarifa de administración, cobros de parqueadero y consulta
        de pagos desde un solo módulo.
      </p>

      {message && (
        <div className="bg-green-50 border border-green-400 text-green-800 px-4 py-2 rounded text-sm">
          {message}
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-400 text-red-800 px-4 py-2 rounded text-sm">
          {error}
        </div>
      )}

      <div className="bg-white shadow-md rounded-lg border border-gray-200">
        {/* Pestañas */}
        <div className="px-6 pt-4 border-b border-gray-200 flex flex-wrap gap-2 text-sm">
          <button
            onClick={() => setActiveTab("adminFee")}
            className={`px-4 py-2 rounded-t-lg border-b-2 transition ${
              activeTab === "adminFee"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Tarifa administración
          </button>
          <button
            onClick={() => setActiveTab("visitors")}
            className={`px-4 py-2 rounded-t-lg border-b-2 transition ${
              activeTab === "visitors"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Parqueadero visitantes
          </button>
          <button
            onClick={() => setActiveTab("parkingInfra")}
            className={`px-4 py-2 rounded-t-lg border-b-2 transition ${
              activeTab === "parkingInfra"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Infraestructura parqueaderos
          </button>
          <button
            onClick={() => setActiveTab("searchByApartment")}
            className={`px-4 py-2 rounded-t-lg border-b-2 transition ${
              activeTab === "searchByApartment"
                ? "border-blue-600 text-blue-700 bg-blue-50"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            Buscar por Torre/Apto/Concepto
          </button>
        </div>

        {/* Contenido de pestañas */}
        <div className="p-6 space-y-6">
          {/* TAB 1: TARIFA ADMIN */}
          {activeTab === "adminFee" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tarifa actual */}
              <div className="border rounded-lg p-4 bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold">
                    Tarifa actual de administración
                  </h3>
                  <button
                    onClick={fetchCurrentAdminFee}
                    className="text-xs px-3 py-1 rounded bg-white border border-gray-300 hover:bg-gray-100"
                  >
                    Actualizar
                  </button>
                </div>
                {loadingAdminFee ? (
                  <p className="text-sm text-gray-500">Cargando...</p>
                ) : currentAdminFee != null ? (
                  <div className="text-2xl font-bold text-blue-700">
                    {moneyFormat(currentAdminFee)}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">
                    No hay tarifa configurada aún.
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-3">
                  Este valor se usa para generar los cobros de administración de
                  los residentes.
                </p>
              </div>

              {/* Form actualizar tarifa */}
              <form
                onSubmit={handleSetAdminFee}
                className="border rounded-lg p-4 bg-gray-50"
              >
                <h3 className="text-lg font-semibold mb-3">
                  Actualizar Tarifa de Administración
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <label className="block text-gray-700 mb-1">Monto</label>
                    <input
                      type="number"
                      value={adminFeeForm.monto}
                      onChange={e =>
                        setAdminFeeForm({ ...adminFeeForm, monto: e.target.value })
                      }
                      className="w-full border rounded px-3 py-2"
                      placeholder="120000"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm"
                >
                  Guardar tarifa
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: VISITANTES */}
          {activeTab === "visitors" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form crear pago visitantes */}
              <form
                onSubmit={handleCreateVisitorPayment}
                className="border rounded-lg p-4 bg-gray-50 lg:col-span-1"
              >
                <h3 className="text-lg font-semibold mb-3">
                  Cobro parqueadero visitantes
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Concepto
                    </label>
                    <input
                      type="text"
                      value="Parqueadero visitantes"
                      disabled
                      className="w-full border rounded px-3 py-2 bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Placa visitante
                    </label>
                    <input
                      type="text"
                      value={visitorsForm.placa}
                      onChange={e =>
                        setVisitorsForm({ ...visitorsForm, placa: e.target.value })
                      }
                      className="w-full border rounded px-3 py-2"
                      placeholder="ABC122"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm"
                  disabled={loadingVisitors}
                >
                  {loadingVisitors ? "Creando..." : "Crear cobro visitantes"}
                </button>
              </form>

              {/* Detalle último pago visitante */}
              <div className="border rounded-lg p-4 bg-gray-50 lg:col-span-2">
                <h3 className="text-lg font-semibold mb-3">
                  Último pago parqueadero visitantes
                </h3>
                {!lastVisitorPayment ? (
                  <p className="text-sm text-gray-500">
                    Aún no has generado cobros de parqueadero visitantes en esta
                    sesión.
                  </p>
                ) : (
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">ID: </span>
                      {lastVisitorPayment.id}
                    </p>
                    <p>
                      <span className="font-semibold">Placa: </span>
                      {lastVisitorPayment.visitPlaca}
                    </p>
                    <p>
                      <span className="font-semibold">Visitante: </span>
                      {lastVisitorPayment.visitNombre} (
                      {lastVisitorPayment.visitIdentificacion})
                    </p>
                    <p>
                      <span className="font-semibold">Monto: </span>
                      {moneyFormat(lastVisitorPayment.monto)}
                    </p>
                    <p>
                      <span className="font-semibold">Parqueadero: </span>
                      {lastVisitorPayment.visitParqueaderoNombre} -{" "}
                      {lastVisitorPayment.visitParqueaderoTipo}
                    </p>
                    <p>
                      <span className="font-semibold">Referencia: </span>
                      {lastVisitorPayment.referencia}
                    </p>
                    <p>
                      <span className="font-semibold">Estado visita: </span>
                      {lastVisitorPayment.visitEstado}
                    </p>
                    <span
                      className={
                        "inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full " +
                        statusBadgeClass(lastVisitorPayment.estadoPago)
                      }
                    >
                      {lastVisitorPayment.estadoPago}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: PARQUEADERO INFRA */}
          {activeTab === "parkingInfra" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form compra parqueadero */}
              <form
                onSubmit={handleCreateParkingInfra}
                className="border rounded-lg p-4 bg-gray-50"
              >
                <h3 className="text-lg font-semibold mb-3">
                  Registrar compra parqueaderos
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Concepto
                    </label>
                    <input
                      type="text"
                      value={parkingInfraForm.conceptoNombre}
                      onChange={e =>
                        setParkingInfraForm({
                          ...parkingInfraForm,
                          conceptoNombre: e.target.value
                        })
                      }
                      className="w-full border rounded px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">Monto</label>
                    <input
                      type="number"
                      value={parkingInfraForm.monto}
                      onChange={e =>
                        setParkingInfraForm({
                          ...parkingInfraForm,
                          monto: e.target.value
                        })
                      }
                      className="w-full border rounded px-3 py-2"
                      placeholder="85000"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Descripción
                    </label>
                    <input
                      type="text"
                      value={parkingInfraForm.descripcion}
                      onChange={e =>
                        setParkingInfraForm({
                          ...parkingInfraForm,
                          descripcion: e.target.value
                        })
                      }
                      className="w-full border rounded px-3 py-2"
                      placeholder="Compra parqueadero 2 pisos para CARROS"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Tipo de Propiedad
                    </label>
                    <select
                      value={parkingInfraForm.tipoPropiedad}
                      onChange={e =>
                        setParkingInfraForm({
                          ...parkingInfraForm,
                          tipoPropiedad: e.target.value
                        })
                      }
                      className="w-full border rounded px-3 py-2"
                    >
                      <option value="PROPIO">PROPIO</option>
                      <option value="SOCIAL">SOCIAL</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm"
                >
                  Registrar compra
                </button>
              </form>

              {/* Historial compras parqueaderos */}
              <div className="border rounded-lg p-4 bg-gray-50 lg:col-span-2">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold">
                    Historial de compras de parqueaderos
                  </h3>
                  <button
                    onClick={fetchParkingInfra}
                    className="text-xs px-3 py-1 rounded bg-white border border-gray-300 hover:bg-gray-100"
                  >
                    Actualizar
                  </button>
                </div>
                {loadingParkingInfra ? (
                  <p className="text-sm text-gray-500">Cargando...</p>
                ) : parkingInfraList.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No hay compras registradas.
                  </p>
                ) : (
                  <div className="overflow-auto max-h-72">
                    <table className="min-w-full text-xs">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-2 py-1 text-left">ID</th>
                          <th className="px-2 py-1 text-left">Descripción</th>
                          <th className="px-2 py-1 text-left">Monto</th>
                          <th className="px-2 py-1 text-left">Estado</th>
                          <th className="px-2 py-1 text-left">Ref.</th>
                          <th className="px-2 py-1 text-left">Seleccionar</th>
                        </tr>
                      </thead>
                      <tbody>
                        {parkingInfraList.map(item => (
                          <tr
                            key={item.id}
                            className="border-t border-gray-200"
                          >
                            <td className="px-2 py-1">{item.id}</td>
                            <td className="px-2 py-1">
                              {item.descripcion || "-"}
                            </td>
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
                            <td className="px-2 py-1">
                              {item.referencia || "-"}
                            </td>
                            <td className="px-2 py-1">
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmForm(prev => ({
                                    ...prev,
                                    paymentId: item.id
                                  }))
                                }
                                className="text-xs px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
                              >
                                Usar ID
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Form confirmar pago */}
                <form
                  onSubmit={handleConfirmPayment}
                  className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm"
                >
                  <div>
                    <label className="block text-gray-700 mb-1">
                      ID Pago a confirmar
                    </label>
                    <input
                      type="number"
                      value={confirmForm.paymentId}
                      onChange={e =>
                        setConfirmForm({
                          ...confirmForm,
                          paymentId: e.target.value
                        })
                      }
                      className="w-full border rounded px-3 py-2"
                      placeholder="12"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Método de pago
                    </label>
                    <select
                      value={confirmForm.metodoPago}
                      onChange={e =>
                        setConfirmForm({
                          ...confirmForm,
                          metodoPago: e.target.value
                        })
                      }
                      className="w-full border rounded px-3 py-2"
                    >
                      <option value="TRANSFERENCIA">TRANSFERENCIA</option>
                      <option value="NEQUI">NEQUI</option>
                      <option value="DAVIPLATA">DAVIPLATA</option>
                      <option value="EFECTIVO">EFECTIVO</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">Notas</label>
                    <input
                      type="text"
                      value={confirmForm.notas}
                      onChange={e =>
                        setConfirmForm({
                          ...confirmForm,
                          notas: e.target.value
                        })
                      }
                      className="w-full border rounded px-3 py-2"
                      placeholder="Pagó parqueaderos carros"
                    />
                  </div>
                  <div className="md:col-span-3 flex justify-end">
                    <button
                      type="submit"
                      disabled={loadingConfirm}
                      className="mt-2 bg-green-600 text-white px-6 py-2 rounded text-sm hover:bg-green-700"
                    >
                      {loadingConfirm
                        ? "Confirmando..."
                        : "Confirmar pago seleccionado"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB 4: BUSCAR POR APTO/TORRE/CONCEPTO */}
          {activeTab === "searchByApartment" && (
            <>
              <form
                onSubmit={handleSearchByApartment}
                className="border rounded-lg p-4 bg-gray-50 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm"
              >
                <div>
                  <label className="block text-gray-700 mb-1">Torre</label>
                  <input
                    type="text"
                    value={searchForm.tower}
                    onChange={e =>
                      setSearchForm({ ...searchForm, tower: e.target.value })
                    }
                    className="w-full border rounded px-3 py-2"
                    placeholder="Torre A"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    Apartamento
                  </label>
                  <input
                    type="number"
                    value={searchForm.apartment}
                    onChange={e =>
                      setSearchForm({
                        ...searchForm,
                        apartment: e.target.value
                      })
                    }
                    className="w-full border rounded px-3 py-2"
                    placeholder="102"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">
                    Concepto
                  </label>
                  <input
                    type="text"
                    value={searchForm.conceptoNombre}
                    onChange={e =>
                      setSearchForm({
                        ...searchForm,
                        conceptoNombre: e.target.value
                      })
                    }
                    className="w-full border rounded px-3 py-2"
                    placeholder="Administración"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                  >
                    {loadingSearch ? "Buscando..." : "Buscar pagos"}
                  </button>
                </div>
              </form>

              <div className="border rounded-lg p-4 bg-gray-50">
                <h3 className="text-lg font-semibold mb-3">
                  Resultados de la búsqueda
                </h3>
                {loadingSearch ? (
                  <p className="text-sm text-gray-500">Cargando...</p>
                ) : searchResults.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No hay resultados para los filtros actuales.
                  </p>
                ) : (
                  <div className="overflow-auto max-h-80">
                    <table className="min-w-full text-xs">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-2 py-1 text-left">ID</th>
                          <th className="px-2 py-1 text-left">Torre</th>
                          <th className="px-2 py-1 text-left">Apto</th>
                          <th className="px-2 py-1 text-left">Concepto</th>
                          <th className="px-2 py-1 text-left">Descripción</th>
                          <th className="px-2 py-1 text-left">Monto</th>
                          <th className="px-2 py-1 text-left">Estado</th>
                          <th className="px-2 py-1 text-left">Referencia</th>
                        </tr>
                      </thead>
                      <tbody>
                        {searchResults.map(item => (
                          <tr
                            key={item.id}
                            className="border-t border-gray-200"
                          >
                            <td className="px-2 py-1">{item.id}</td>
                            <td className="px-2 py-1">{item.torre}</td>
                            <td className="px-2 py-1">{item.apartamento}</td>
                            <td className="px-2 py-1">
                              {item.conceptoNombre}
                            </td>
                            <td className="px-2 py-1">
                              {item.descripcion || "-"}
                            </td>
                            <td className="px-2 py-1">
                              {moneyFormat(item.montoTotal || item.monto)}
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
                            <td className="px-2 py-1">
                              {item.referencia || "-"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
