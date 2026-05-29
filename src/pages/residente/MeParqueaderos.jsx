import { useEffect, useState } from "react";

export default function MeParqueaderos() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${import.meta.env.VITE_API_URL}/parqueaderos/me`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(() => {
        setError("Error obteniendo información del parqueadero.");
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <p className="text-lg text-gray-600">Cargando información del parqueadero...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <p className="font-bold">Error</p>
        <p>{error}</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">Mi Parqueadero</h1>

      {/* Información del Usuario */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Información del Usuario</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <span className="font-medium text-gray-600">User ID:</span>
            <p className="text-gray-800 text-lg">{data.userId}</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Nombre Completo:</span>
            <p className="text-gray-800 text-lg">{data.userFullName}</p>
          </div>
          <div className="md:col-span-2">
            <span className="font-medium text-gray-600">Tiene Parqueadero:</span>
            <span className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold ${
              data.hasParqueadero ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {data.hasParqueadero ? 'SÍ' : 'NO'}
            </span>
          </div>
        </div>
      </div>

      {/* Información del Parqueadero (solo si tiene) */}
      {data.hasParqueadero && data.parqueadero && (
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Información del Parqueadero</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="font-medium text-gray-600">ID Parqueadero:</span>
              <p className="text-gray-800 text-lg">{data.parqueadero.id}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Número:</span>
              <p className="text-gray-800 text-lg">{data.parqueadero.numero}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Tipo:</span>
              <p className="text-gray-800 text-lg">{data.parqueadero.tipo}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Estado:</span>
              <span className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold ${
                data.parqueadero.ocupado ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
              }`}>
                {data.parqueadero.ocupado ? 'OCUPADO' : 'DISPONIBLE'}
              </span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Torre:</span>
              <p className="text-gray-800 text-lg">{data.parqueadero.torre}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Piso:</span>
              <p className="text-gray-800 text-lg">{data.parqueadero.piso}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Apartamento ID:</span>
              <p className="text-gray-800 text-lg">{data.parqueadero.apartamentoId}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Número Apartamento:</span>
              <p className="text-gray-800 text-lg">{data.parqueadero.numeroApartamento}</p>
            </div>
          </div>
        </div>
      )}

      {/* Mensaje cuando no tiene parqueadero */}
      {!data.hasParqueadero && data.message && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-yellow-800">Información</h3>
              <div className="mt-2 text-yellow-700">
                <p>{data.message}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resumen en tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-center">
          <h4 className="font-semibold text-gray-700">Usuario</h4>
          <p className="text-lg font-bold text-blue-600">{data.userId}</p>
        </div>
        
        <div className={`p-4 rounded-lg text-center ${
          data.hasParqueadero ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          <h4 className="font-semibold text-gray-700">Parqueadero</h4>
          <p className={`text-lg font-bold ${
            data.hasParqueadero ? 'text-green-600' : 'text-red-600'
          }`}>
            {data.hasParqueadero ? 'ASIGNADO' : 'NO ASIGNADO'}
          </p>
        </div>
        
        {data.hasParqueadero && (
          <div className={`p-4 rounded-lg text-center ${
            data.parqueadero.ocupado ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'
          }`}>
            <h4 className="font-semibold text-gray-700">Estado</h4>
            <p className={`text-lg font-bold ${
              data.parqueadero.ocupado ? 'text-red-600' : 'text-green-600'
            }`}>
              {data.parqueadero.ocupado ? 'OCUPADO' : 'DISPONIBLE'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}