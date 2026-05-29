import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosConfig";

const API = "/infraestructura";
const TOKEN = localStorage.getItem("token");

const Infraestructura = () => {
  const [infraestructura, setInfraestructura] = useState([]);
  const [torreId, setTorreId] = useState("");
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

  // 🔹 1. Obtener infraestructura completa
  const cargarInfraestructura = () => {
    axiosInstance
      .get(`${API}/estructura-completa`, config)
      .then((res) => setInfraestructura(res.data))
      .catch((err) => console.error(err));
  };

  // 🔹 2. Obtener estructura de torre por ID
  const obtenerTorrePorId = (idTorre) => {
    if (!idTorre) {
      alert("Por favor ingrese un ID de torre");
      return;
    }

    axiosInstance
      .get(`${API}/torre/${idTorre}`, config)
      .then((res) => setTorreSeleccionada(res.data))
      .catch((err) => {
        console.error(err);
        alert("No se pudo encontrar la torre. Verifique el ID.");
      });
  };

  // 🔹 3. Apartamentos desocupados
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

  // 🔹 4. Apartamentos ocupados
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

  // 🔹 5. Apartamento por ID de usuario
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

  useEffect(() => {
    cargarInfraestructura();
  }, []);

  return (
    <div className="max-w-7xl h-full overflow-auto mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">
        Consultas de Infraestructura
      </h1>

      {/* 🔹 Torre por ID */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Estructura de la Torre con ID
        </h2>
        <div className="flex gap-4">
          <input
            type="number"
            placeholder="Ingrese ID de la Torre"
            value={torreId}
            onChange={(e) => setTorreId(e.target.value)}
            className="border rounded p-2 w-full"
          />
          <button
            onClick={() => obtenerTorrePorId(torreId)}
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
                        <th className="px-4 py-2">ID Apartamento</th>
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
                          <td colSpan="4" className="text-center py-3">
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

      {/* 🔹 Apartamentos Desocupados */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Apartamentos Desocupados
        </h2>
        <button
          onClick={obtenerApartamentosDesocupados}
          className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition mt-2"
        >
          Consultar
        </button>

        {mostrarDesocupados && (
          <div className="mt-6 overflow-x-auto">
            {apartamentosDesocupados.length > 0 ? (
              <table className="min-w-full text-sm bg-white border border-gray-200 rounded shadow-sm">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-4 py-2">ID</th>
                    <th className="px-4 py-2">Número</th>
                    <th className="px-4 py-2">Piso</th>
                    <th className="px-4 py-2">Torre</th>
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
                No hay apartamentos desocupados.
              </p>
            )}
          </div>
        )}
      </div>

      {/* 🔹 Apartamentos Ocupados */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Apartamentos Ocupados
        </h2>
        <button
          onClick={obtenerApartamentosOcupados}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition mt-2"
        >
          Consultar
        </button>

        {mostrarOcupados && (
          <div className="mt-6 overflow-x-auto">
            {apartamentosOcupados.length > 0 ? (
              <table className="min-w-full text-sm bg-white border border-gray-200 rounded shadow-sm">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-4 py-2">ID</th>
                    <th className="px-4 py-2">Número</th>
                    <th className="px-4 py-2">Piso</th>
                    <th className="px-4 py-2">Torre</th>
                    <th className="px-4 py-2">Usuario Asignado</th>
                    <th className="px-4 py-2">Teléfono</th>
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
                No hay apartamentos ocupados.
              </p>
            )}
          </div>
        )}
      </div>

      {/* 🔹 Apartamento por ID de Usuario */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700">
          Apartamento por ID de Usuario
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
                  <th className="px-4 py-2">ID Apartamento</th>
                  <th className="px-4 py-2">Número</th>
                  <th className="px-4 py-2">Piso</th>
                  <th className="px-4 py-2">Torre</th>
                  <th className="px-4 py-2">Usuario Asignado</th>
                  <th className="px-4 py-2">Teléfono</th>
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
      </div>

      {/* 🔹 Infraestructura completa */}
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
                        <th className="px-4 py-2">ID Apartamento</th>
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
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Infraestructura;
