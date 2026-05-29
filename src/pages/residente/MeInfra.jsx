import { useEffect, useState } from "react";

export default function MeInfra() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${import.meta.env.VITE_API_URL}/infraestructura/me`, {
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
        setError("No fue posible cargar tus datos de infraestructura.");
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <p className="text-lg text-gray-600">Cargando información de infraestructura...</p>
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
      <h1 className="text-4xl font-bold text-gray-800">Infraestructura - Mi Apartamento</h1>

      {/* Información General */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Información General</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <span className="font-medium text-gray-600">Mensaje:</span>
            <p className="text-gray-800 text-lg">{data.mensaje}</p>
          </div>
          <div className="md:col-span-2">
            <span className="font-medium text-gray-600">Tiene Apartamento:</span>
            <span className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold ${
              data.tieneApartamento ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {data.tieneApartamento ? 'SÍ' : 'NO'}
            </span>
          </div>
        </div>
      </div>

      {/* Información del Apartamento (solo si tiene) */}
      {data.tieneApartamento && (
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Información del Apartamento</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="font-medium text-gray-600">Apartamento ID:</span>
              <p className="text-gray-800 text-lg">{data.apartamentoId}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Número Apartamento:</span>
              <p className="text-gray-800 text-lg">{data.numeroApartamento}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Piso ID:</span>
              <p className="text-gray-800 text-lg">{data.pisoId}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Número Piso:</span>
              <p className="text-gray-800 text-lg">{data.numeroPiso}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Torre ID:</span>
              <p className="text-gray-800 text-lg">{data.torreId}</p>
            </div>
            <div>
              <span className="font-medium text-gray-600">Nombre Torre:</span>
              <p className="text-gray-800 text-lg">{data.nombreTorre}</p>
            </div>
          </div>
        </div>
      )}

      {/* Resumen en tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-center">
          <h4 className="font-semibold text-gray-700">Estado</h4>
          <p className={`text-lg font-bold ${
            data.tieneApartamento ? 'text-green-600' : 'text-red-600'
          }`}>
            {data.tieneApartamento ? 'CON APTO' : 'SIN APTO'}
          </p>
        </div>
        
        {data.tieneApartamento && (
          <>
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg text-center">
              <h4 className="font-semibold text-gray-700">Apartamento</h4>
              <p className="text-lg font-bold text-green-600">{data.numeroApartamento}</p>
            </div>
            
            <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg text-center">
              <h4 className="font-semibold text-gray-700">Torre</h4>
              <p className="text-lg font-bold text-purple-600">{data.nombreTorre}</p>
            </div>
          </>
        )}
      </div>

      {/* Cuando no tiene apartamento */}
      {!data.tieneApartamento && (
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
                <p>No tienes un apartamento asignado en el sistema.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}