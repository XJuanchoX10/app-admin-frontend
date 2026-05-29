import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = `${import.meta.env.VITE_API_URL}/parqueaderos-visitantes`;
const TOKEN = localStorage.getItem("token");

const ParqueaderosVisitantesAdmin = () => {
  const [parqueaderos, setParqueaderos] = useState([]);
  const [tipoSeleccionado, setTipoSeleccionado] = useState("CARRO");
  const [nuevoParqueadero, setNuevoParqueadero] = useState({
    numero: "",
    tipo: "CARRO",
    tarifaHora: "",
    tarifaPlena: "",
  });

  const [asignacion, setAsignacion] = useState({
    parqueaderoId: "",
    apartamentoId: "",
    nombreVisitante: "",
    identificacionVisitante: "",
    placaVehiculo: "",
  });

  const [ocupados, setOcupados] = useState([]);
  const [parqueaderoLiberar, setParqueaderoLiberar] = useState("");

  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  // Obtener parqueaderos según tipo
  const cargarParqueaderos = () => {
    axiosInstance
      .get(`${API}/${tipoSeleccionado}/disponibles`, config)
      .then((res) => setParqueaderos(res.data))
      .catch((err) => console.error("Error al cargar parqueaderos:", err));
  };

  // Crear nuevo parqueadero visitante
  const crearParqueadero = (e) => {
    e.preventDefault();
    if (!nuevoParqueadero.numero || !nuevoParqueadero.tarifaHora || !nuevoParqueadero.tarifaPlena) {
      alert("Por favor completa todos los campos antes de crear el parqueadero.");
      return;
    }

    axiosInstance
      .post(`${API}/crear`, nuevoParqueadero, config)
      .then(() => {
        alert("✅ Parqueadero visitante creado exitosamente.");
        setNuevoParqueadero({ numero: "", tipo: "CARRO", tarifaHora: "", tarifaPlena: "" });
        cargarParqueaderos();
      })
      .catch((err) => {
        console.error("Error al crear el parqueadero:", err);
        alert("❌ Error al crear el parqueadero visitante.");
      });
  };

  // Consultar ocupados
  const cargarOcupados = () => {
    axiosInstance
      .get(`${API}/${tipoSeleccionado}/ocupados`, config)
      .then((res) => setOcupados(res.data))
      .catch((err) => console.error("Error al cargar ocupados:", err));
  };

  // Asignar parqueadero
  const asignarParqueadero = (e) => {
    e.preventDefault();
    axiosInstance
      .post(`${API}/asignar`, asignacion, config)
      .then((res) => {
        alert("🚗 Parqueadero asignado correctamente.");
        setAsignacion({ parqueaderoId: "", apartamentoId: "", nombreVisitante: "", identificacionVisitante: "", placaVehiculo: "" });
        cargarOcupados();
        cargarParqueaderos();
      })
      .catch((err) => {
        console.error("Error al asignar parqueadero:", err);
        alert("❌ Error al asignar el parqueadero.");
      });
  };

  // Liberar parqueadero
  const liberarParqueadero = () => {
    if (!parqueaderoLiberar) return alert("Debes seleccionar un ID.");

    axiosInstance
      .post(`${API}/${parqueaderoLiberar}/liberar`, {}, config)
      .then(() => {
        alert("🟩 Parqueadero liberado correctamente.");
        setParqueaderoLiberar("");
        cargarOcupados();
        cargarParqueaderos();
      })
      .catch((err) => {
        console.error("Error al liberar:", err);
        alert("❌ Error al liberar el parqueadero.");
      });
  };

  useEffect(() => {
    cargarParqueaderos();
    cargarOcupados();
  }, [tipoSeleccionado]);

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-10">
      <h1 className="text-4xl font-bold text-gray-800">Gestión de Parqueaderos Visitantes</h1>

      {/* CREAR */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Crear Parqueadero Visitante</h2>
        <form onSubmit={crearParqueadero} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700">Número</label>
            <input type="number" value={nuevoParqueadero.numero} onChange={(e) => setNuevoParqueadero({ ...nuevoParqueadero, numero: e.target.value })} className="border rounded p-2 w-full" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Tipo</label>
            <select value={nuevoParqueadero.tipo} onChange={(e) => setNuevoParqueadero({ ...nuevoParqueadero, tipo: e.target.value })} className="border rounded p-2 w-full">
              <option value="CARRO">CARRO</option>
              <option value="MOTO">MOTO</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Tarifa por Hora</label>
            <input type="number" value={nuevoParqueadero.tarifaHora} onChange={(e) => setNuevoParqueadero({ ...nuevoParqueadero, tarifaHora: e.target.value })} className="border rounded p-2 w-full" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Tarifa Plena</label>
            <input type="number" value={nuevoParqueadero.tarifaPlena} onChange={(e) => setNuevoParqueadero({ ...nuevoParqueadero, tarifaPlena: e.target.value })} className="border rounded p-2 w-full" />
          </div>

          <div className="md:col-span-4 flex justify-end mt-4">
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition">Crear</button>
          </div>
        </form>
      </div>

      {/* ASIGNAR */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Asignar Parqueadero Visitante</h2>
        <form onSubmit={asignarParqueadero} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <input className="border p-2 rounded" placeholder="ID Parqueadero" value={asignacion.parqueaderoId} onChange={(e) => setAsignacion({ ...asignacion, parqueaderoId: e.target.value })} />
          <input className="border p-2 rounded" placeholder="ID Apartamento" value={asignacion.apartamentoId} onChange={(e) => setAsignacion({ ...asignacion, apartamentoId: e.target.value })} />
          <input className="border p-2 rounded" placeholder="Nombre Visitante" value={asignacion.nombreVisitante} onChange={(e) => setAsignacion({ ...asignacion, nombreVisitante: e.target.value })} />
          <input className="border p-2 rounded" placeholder="Identificación" value={asignacion.identificacionVisitante} onChange={(e) => setAsignacion({ ...asignacion, identificacionVisitante: e.target.value })} />
          <input className="border p-2 rounded" placeholder="Placa Vehículo" value={asignacion.placaVehiculo} onChange={(e) => setAsignacion({ ...asignacion, placaVehiculo: e.target.value })} />

          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition md:col-span-3">Asignar</button>
        </form>
      </div>

      {/* LIBERAR */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Liberar Parqueadero</h2>
        <div className="flex gap-4 items-end">
          <input type="number" className="border p-2 rounded" placeholder="ID Parqueadero" value={parqueaderoLiberar} onChange={(e) => setParqueaderoLiberar(e.target.value)} />
          <button onClick={liberarParqueadero} className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition">Liberar</button>
        </div>
      </div>

      {/* DISPONIBLES */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">Parqueaderos Disponibles</h2>
          <select value={tipoSeleccionado} onChange={(e) => setTipoSeleccionado(e.target.value)} className="border rounded p-2">
            <option value="CARRO">CARRO</option>
            <option value="MOTO">MOTO</option>
          </select>
        </div>

        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th>Número</th>
              <th>Tipo</th>
              <th>Tarifa Hora</th>
              <th>Tarifa Plena</th>
              <th>Ocupado</th>
            </tr>
          </thead>
          <tbody>
            {parqueaderos.map((p) => (
              <tr key={p.id} className="border-t even:bg-gray-50 text-center">
                <td className="p-3">{p.id}</td>
                <td>{p.numero}</td>
                <td>{p.tipo}</td>
                <td>${p.tarifaHora.toLocaleString()}</td>
                <td>${p.tarifaPlena.toLocaleString()}</td>
                <td>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${p.ocupado ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>{p.ocupado ? "Ocupado" : "Disponible"}</span>
                </td>
              </tr>
            ))}
            {parqueaderos.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">No hay parqueaderos disponibles.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* OCUPADOS */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Parqueaderos Ocupados</h2>
        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th>ID</th>
              <th>Número</th>
              <th>Visitante</th>
              <th>Placa</th>
              <th>Apartamento</th>
              <th>Entrada</th>
            </tr>
          </thead>
          <tbody>
            {ocupados.map((p) => (
              <tr key={p.id} className="border-t even:bg-gray-50 text-center">
                <td>{p.id}</td>
                <td>{p.numero}</td>
                <td>{p.nombreVisitante}</td>
                <td>{p.placaVehiculo}</td>
                <td>
                  {p.torre} / Piso {p.piso} / Apt {p.numeroApartamento}
                </td>
                <td>{p.horaEntrada}</td>
              </tr>
            ))}
            {ocupados.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">No hay parqueaderos ocupados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ParqueaderosVisitantesAdmin;
