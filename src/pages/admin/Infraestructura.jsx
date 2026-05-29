import { useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../../utils/axiosConfig";

const API = "/infraestructura";
const TOKEN = localStorage.getItem("token");

const Infraestructura = () => {
  const [infraestructura, setInfraestructura] = useState([]);
  const [torreNombre, setTorreNombre] = useState("");
  const [pisoData, setPisoData] = useState({ torreId: "", numero: "" });
  const [apartamentoData, setApartamentoData] = useState({
    pisoId: "",
    numero: "",
  });
  const [asignacionData, setAsignacionData] = useState({
    apartamentoId: "",
    usuarioId: "",
  });
  const [torreSeleccionada, setTorreSeleccionada] = useState(null);
  const [apartamentosDesocupados, setApartamentosDesocupados] = useState([]);
  const [mostrarDesocupados, setMostrarDesocupados] = useState(false);
  const [apartamentosOcupados, setApartamentosOcupados] = useState([]);
  const [mostrarOcupados, setMostrarOcupados] = useState(false);
  const [usuarioIdConsulta, setUsuarioIdConsulta] = useState("");
  const [apartamentoUsuario, setApartamentoUsuario] = useState(null);
  const [mostrarApartamentoUsuario, setMostrarApartamentoUsuario] =
    useState(false);

  const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

  const obtenerApartamentoPorUsuario = () => {
    if (!usuarioIdConsulta) {
      alert("Por favor ingrese un ID de usuario.");
      return;
    }

    axiosInstance
      .get(`${API}/apartamentos/usuario/${usuarioIdConsulta}`, config)
      .then((res) => {
        setApartamentoUsuario(res.data);
        setMostrarApartamentoUsuario(true);
      })
      .catch((err) => {
        console.error(err);
        alert("No se encontró un apartamento asignado a ese usuario.");
        setMostrarApartamentoUsuario(false);
      });
  };

  const obtenerApartamentosOcupados = () => {
    axiosInstance
      .get(`${API}/apartamentos/ocupados`, config)
      .then((res) => {
        setApartamentosOcupados(res.data);
        setMostrarOcupados(true);
      })
      .catch((err) => {
        console.error(err);
        alert("No se pudieron obtener los apartamentos ocupados.");
      });
  };

  const obtenerApartamentosDesocupados = () => {
    axiosInstance
      .get(`${API}/apartamentos/desocupados`, config)
      .then((res) => {
        setApartamentosDesocupados(res.data);
        setMostrarDesocupados(true);
      })
      .catch((err) => {
        console.error(err);
        alert("No se pudieron obtener los apartamentos desocupados.");
      });
  };

  const obtenerTorrePorId = (idTorre) => {
    if (!idTorre) {
      alert("Por favor ingrese un ID de torre");
      return;
    }

    axiosInstance
      .get(`${API}/torre/${idTorre}`, config)
      .then((res) => {
        setTorreSeleccionada(res.data);
      })
      .catch((err) => {
        console.error(err);
        alert("No se pudo encontrar la torre. Verifique el ID.");
      });
  };

  const cargarInfraestructura = () => {
    axiosInstance
      .get(`${API}/estructura-completa`, config)
      .then((res) => setInfraestructura(res.data))
      .catch((err) => console.error(err));
  };

  const crearTorre = () => {
    axiosInstance
      .post(`${API}/torres`, { nombre: torreNombre }, config)
      .then(() => {
        cargarInfraestructura();
        setTorreNombre("");
        alert("Torre creada");
      })
      .catch((err) => console.error(err));
  };

  const crearPiso = () => {
    axiosInstance
      .post(`${API}/pisos`, pisoData, config)
      .then(() => {
        cargarInfraestructura();
        setPisoData({ torreId: "", numero: "" });
        alert("Piso creado");
      })
      .catch((err) => console.error(err));
  };

  const crearApartamento = () => {
    axiosInstance
      .post(`${API}/apartamentos`, apartamentoData, config)
      .then(() => {
        cargarInfraestructura();
        setApartamentoData({ pisoId: "", numero: "" });
        alert("Apartamento creado");
      })
      .catch((err) => console.error(err));
  };

  const asignarApartamento = () => {
    axiosInstance
      .post(`${API}/asignar`, asignacionData, config)
      .then(() => {
        cargarInfraestructura();
        setAsignacionData({ apartamentoId: "", usuarioId: "" });
        alert("Apartamento asignado");
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    cargarInfraestructura();
  }, []);

  return (
    <div className="max-w-7xl h-full overflow-auto mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">
        Gestión de Infraestructura
      </h1>

      {/* Crear torre */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">Crear Torre</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Nombre de la Torre"
            value={torreNombre}
            onChange={(e) => setTorreNombre(e.target.value)}
            className="border rounded p-2 w-full"
          />
          <button
            onClick={crearTorre}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Crear
          </button>
        </div>
      </div>

      {/* Crear piso */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">Crear Piso</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="ID Torre"
            value={pisoData.torreId}
            onChange={(e) =>
              setPisoData({ ...pisoData, torreId: e.target.value })
            }
            className="border rounded p-2 w-full"
          />
          <input
            type="text"
            placeholder="Número de Piso"
            value={pisoData.numero}
            onChange={(e) =>
              setPisoData({ ...pisoData, numero: e.target.value })
            }
            className="border rounded p-2 w-full"
          />
        </div>
        <button
          onClick={crearPiso}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Crear
        </button>
      </div>

      {/* Crear apartamento */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Crear Apartamento
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="ID Piso"
            value={apartamentoData.pisoId}
            onChange={(e) =>
              setApartamentoData({ ...apartamentoData, pisoId: e.target.value })
            }
            className="border rounded p-2 w-full"
          />
          <input
            type="text"
            placeholder="Número de Apartamento"
            value={apartamentoData.numero}
            onChange={(e) =>
              setApartamentoData({ ...apartamentoData, numero: e.target.value })
            }
            className="border rounded p-2 w-full"
          />
        </div>
        <button
          onClick={crearApartamento}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Crear
        </button>
      </div>

      {/* Asignar apartamento */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Asignar Apartamento a Usuario
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="ID Apartamento"
            value={asignacionData.apartamentoId}
            onChange={(e) =>
              setAsignacionData({
                ...asignacionData,
                apartamentoId: e.target.value,
              })
            }
            className="border rounded p-2 w-full"
          />
          <input
            type="text"
            placeholder="ID Usuario"
            value={asignacionData.usuarioId}
            onChange={(e) =>
              setAsignacionData({
                ...asignacionData,
                usuarioId: e.target.value,
              })
            }
            className="border rounded p-2 w-full"
          />
        </div>
        <button
          onClick={asignarApartamento}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Asignar
        </button>
      </div>

      {/* Consultar Torre por ID */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Consultar Torre por ID
        </h2>
        <div className="flex gap-4">
          <input
            type="number"
            placeholder="Ingrese ID de la Torre"
            value={torreNombre} // puedes usar otro estado si prefieres
            onChange={(e) => setTorreNombre(e.target.value)}
            className="border rounded p-2 w-full"
          />
          <button
            onClick={() => obtenerTorrePorId(torreNombre)}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Consultar
          </button>
        </div>

        {torreSeleccionada && (
          <div className="mt-6">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              Torre: {torreSeleccionada.nombre} (ID: {torreSeleccionada.id})
            </h3>

            {torreSeleccionada.pisos?.length > 0 ? (
              torreSeleccionada.pisos.map((piso) => (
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
                      {piso.apartamentos?.length > 0 ? (
                        piso.apartamentos.map((apto) => (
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
                        ))
                      ) : (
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
              ))
            ) : (
              <p className="ml-4 text-gray-500 italic">Sin pisos registrados</p>
            )}
          </div>
        )}
      </div>

      {/* Consultar Apartamentos Desocupados */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Apartamentos Desocupados
        </h2>

        <button
          onClick={obtenerApartamentosDesocupados}
          className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition"
        >
          Consultar Desocupados
        </button>

        {mostrarDesocupados && (
          <div className="mt-6 overflow-x-auto">
            {apartamentosDesocupados.length > 0 ? (
              <table className="min-w-full text-sm bg-white border border-gray-200 rounded shadow-sm">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-4 py-2 text-left">ID</th>
                    <th className="px-4 py-2 text-left">Número</th>
                    <th className="px-4 py-2 text-left">Piso</th>
                    <th className="px-4 py-2 text-left">Torre</th>
                  </tr>
                </thead>
                <tbody>
                  {apartamentosDesocupados.map((apto) => (
                    <tr key={apto.id} className="border-t even:bg-gray-50">
                      <td className="px-4 py-2">{apto.id}</td>
                      <td className="px-4 py-2">{apto.numero}</td>
                      <td className="px-4 py-2">{apto.piso?.numero || "-"}</td>
                      <td className="px-4 py-2">
                        {apto.piso?.torre?.nombre || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-gray-500 italic mt-4">
                No hay apartamentos desocupados
              </p>
            )}
          </div>
        )}
      </div>

      {/* Consultar Apartamentos Ocupados */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Apartamentos Ocupados
        </h2>

        <button
          onClick={obtenerApartamentosOcupados}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Consultar Ocupados
        </button>

        {mostrarOcupados && (
          <div className="mt-6 overflow-x-auto">
            {apartamentosOcupados.length > 0 ? (
              <table className="min-w-full text-sm bg-white border border-gray-200 rounded shadow-sm">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-4 py-2 text-left">ID</th>
                    <th className="px-4 py-2 text-left">Número</th>
                    <th className="px-4 py-2 text-left">Piso</th>
                    <th className="px-4 py-2 text-left">Torre</th>
                    <th className="px-4 py-2 text-left">Usuario Asignado</th>
                    <th className="px-4 py-2 text-left">Teléfono</th>
                  </tr>
                </thead>
                <tbody>
                  {apartamentosOcupados.map((apto) => (
                    <tr key={apto.id} className="border-t even:bg-gray-50">
                      <td className="px-4 py-2">{apto.id}</td>
                      <td className="px-4 py-2">{apto.numero}</td>
                      <td className="px-4 py-2">{apto.piso?.numero || "-"}</td>
                      <td className="px-4 py-2">
                        {apto.piso?.torre?.nombre || "-"}
                      </td>
                      <td className="px-4 py-2">
                        {apto.usuarioAsignado
                          ? `${apto.usuarioAsignado.nombreCompleto} (ID: ${apto.usuarioAsignado.id})`
                          : "-"}
                      </td>
                      <td className="px-4 py-2">
                        {apto.usuarioAsignado?.telefono || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-gray-500 italic mt-4">
                No hay apartamentos ocupados
              </p>
            )}
          </div>
        )}
      </div>

      {/* Consultar Apartamento por ID de Usuario */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Consultar Apartamento por ID de Usuario
        </h2>

        <div className="flex gap-4">
          <input
            type="number"
            placeholder="Ingrese ID de Usuario"
            value={usuarioIdConsulta}
            onChange={(e) => setUsuarioIdConsulta(e.target.value)}
            className="border rounded p-2 w-full"
          />
          <button
            onClick={obtenerApartamentoPorUsuario}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
          >
            Consultar
          </button>
        </div>

        {mostrarApartamentoUsuario && apartamentoUsuario && (
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-sm bg-white border border-gray-200 rounded shadow-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-2 text-left">ID Apartamento</th>
                  <th className="px-4 py-2 text-left">Número</th>
                  <th className="px-4 py-2 text-left">Piso</th>
                  <th className="px-4 py-2 text-left">Torre</th>
                  <th className="px-4 py-2 text-left">Usuario Asignado</th>
                  <th className="px-4 py-2 text-left">Teléfono</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t even:bg-gray-50">
                  <td className="px-4 py-2">{apartamentoUsuario.id}</td>
                  <td className="px-4 py-2">{apartamentoUsuario.numero}</td>
                  <td className="px-4 py-2">
                    {apartamentoUsuario.piso?.numero || "-"}
                  </td>
                  <td className="px-4 py-2">
                    {apartamentoUsuario.piso?.torre?.nombre || "-"}
                  </td>
                  <td className="px-4 py-2">
                    {apartamentoUsuario.usuarioAsignado
                      ? `${apartamentoUsuario.usuarioAsignado.nombreCompleto} (ID: ${apartamentoUsuario.usuarioAsignado.id})`
                      : "No asignado"}
                  </td>
                  <td className="px-4 py-2">
                    {apartamentoUsuario.usuarioAsignado?.telefono || "-"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {mostrarApartamentoUsuario && !apartamentoUsuario && (
          <p className="text-gray-500 italic mt-4">
            Este usuario no tiene apartamento asignado.
          </p>
        )}
      </div>

      {/* Mostrar infraestructura */}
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
    </div>
  );
};

export default Infraestructura;
