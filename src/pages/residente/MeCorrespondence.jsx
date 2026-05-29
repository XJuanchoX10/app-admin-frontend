import { useEffect, useState } from "react";

export default function MeCorrespondencias() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${import.meta.env.VITE_API_URL}/correspondence/mine`, {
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
        setError("No fue posible cargar tus correspondencias.");
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <p className="text-lg text-gray-600">Cargando correspondencias...</p>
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
    <div className="max-w-6xl mx-auto p-8 space-y-8">
      <h1 className="text-4xl font-bold text-gray-800">Mis Correspondencias</h1>

      {/* Información General */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Información General</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <span className="font-medium text-gray-600">Mensaje:</span>
            <p className="text-gray-800 text-lg">{data.message}</p>
          </div>
          <div className="md:col-span-2">
            <span className="font-medium text-gray-600">Estado:</span>
            <span className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold ${
              data.ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {data.ok ? 'ÉXITO' : 'ERROR'}
            </span>
          </div>
          <div className="md:col-span-2">
            <span className="font-medium text-gray-600">Total de Correspondencias:</span>
            <p className="text-gray-800 text-lg">{data.data?.length || 0} elementos</p>
          </div>
        </div>
      </div>

      {/* Lista de Correspondencias */}
      {data.data && data.data.length > 0 ? (
        <div className="space-y-6">
          {data.data.map((correspondencia) => (
            <div key={correspondencia.id} className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Correspondencia #{correspondencia.id}</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  correspondencia.status === 'RECEIVED' ? 'bg-blue-100 text-blue-700' :
                  correspondencia.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                  correspondencia.status === 'NOTIFIED' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {correspondencia.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Información de la Correspondencia */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700">Información del Paquete</h3>
                  <div>
                    <span className="font-medium text-gray-600">Tipo:</span>
                    <p className="text-gray-800">{correspondencia.type}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Transportadora:</span>
                    <p className="text-gray-800">{correspondencia.carrier}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Número de Seguimiento:</span>
                    <p className="text-gray-800 font-mono">{correspondencia.trackingNumber}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Frágil:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs font-semibold ${
                      correspondencia.fragile ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {correspondencia.fragile ? 'SÍ' : 'NO'}
                    </span>
                  </div>
                </div>

                {/* Información de Recepción */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700">Información de Recepción</h3>
                  <div>
                    <span className="font-medium text-gray-600">Recibido por:</span>
                    <p className="text-gray-800">{correspondencia.receivedBy}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Fecha de Recepción:</span>
                    <p className="text-gray-800">{new Date(correspondencia.receivedAt).toLocaleString()}</p>
                  </div>
                  {correspondencia.deliveredAt && (
                    <div>
                      <span className="font-medium text-gray-600">Fecha de Entrega:</span>
                      <p className="text-gray-800">{new Date(correspondencia.deliveredAt).toLocaleString()}</p>
                    </div>
                  )}
                </div>

                {/* Información del Residente */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700">Información del Residente</h3>
                  <div>
                    <span className="font-medium text-gray-600">Nombre:</span>
                    <p className="text-gray-800">{correspondencia.resident.fullName}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Email:</span>
                    <p className="text-gray-800">{correspondencia.resident.email}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Teléfono:</span>
                    <p className="text-gray-800">{correspondencia.resident.phone}</p>
                  </div>
                </div>

                {/* Información de Ubicación */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700">Ubicación</h3>
                  <div>
                    <span className="font-medium text-gray-600">Torre:</span>
                    <p className="text-gray-800">{correspondencia.tower}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Apartamento:</span>
                    <p className="text-gray-800">{correspondencia.apartment}</p>
                  </div>
                </div>

                {/* Notas */}
                {correspondencia.notes && (
                  <div className="md:col-span-2 space-y-4">
                    <h3 className="text-lg font-medium text-gray-700">Notas</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-800">{correspondencia.notes}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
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
                <p>No tienes correspondencias registradas.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resumen en tarjetas */}
      {data.data && data.data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-gray-700">Total</h4>
            <p className="text-lg font-bold text-blue-600">{data.data.length}</p>
          </div>
          
          <div className="bg-green-50 border border-green-200 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-gray-700">Recibidas</h4>
            <p className="text-lg font-bold text-green-600">
              {data.data.filter(item => item.status === 'RECEIVED').length}
            </p>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-gray-700">Notificadas</h4>
            <p className="text-lg font-bold text-yellow-600">
              {data.data.filter(item => item.status === 'NOTIFIED').length}
            </p>
          </div>
          
          <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-gray-700">Entregadas</h4>
            <p className="text-lg font-bold text-purple-600">
              {data.data.filter(item => item.status === 'DELIVERED').length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}