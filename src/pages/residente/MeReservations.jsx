import { useEffect, useState } from "react";

export default function MeReservas() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${import.meta.env.VITE_API_URL}/reservations/me`, {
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
        setError("No fue posible cargar tus reservas.");
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <p className="text-lg text-gray-600">Cargando reservas...</p>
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
      <h1 className="text-4xl font-bold text-gray-800">Mis Reservas</h1>

      {/* Información General */}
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
            <span className="font-medium text-gray-600">Total de Reservas:</span>
            <p className="text-gray-800 text-lg">{data.totalReservas}</p>
          </div>
          {data.message && (
            <div className="md:col-span-2">
              <span className="font-medium text-gray-600">Mensaje:</span>
              <p className="text-gray-800 text-lg">{data.message}</p>
            </div>
          )}
        </div>
      </div>

      {/* Lista de Reservas */}
      {data.reservas && data.reservas.length > 0 ? (
        <div className="space-y-6">
          {data.reservas.map((reserva) => (
            <div key={reserva.id} className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Reserva #{reserva.id}</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  reserva.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                  reserva.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                  reserva.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {reserva.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Información de la Reserva */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700">Información de la Reserva</h3>
                  <div>
                    <span className="font-medium text-gray-600">Zona Comunal:</span>
                    <p className="text-gray-800">{reserva.communalAreaName}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Fecha:</span>
                    <p className="text-gray-800">{new Date(reserva.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Resident ID:</span>
                    <p className="text-gray-800">{reserva.residentId}</p>
                  </div>
                </div>

                {/* Información del Horario */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700">Horario</h3>
                  <div>
                    <span className="font-medium text-gray-600">Hora de Inicio:</span>
                    <p className="text-gray-800">{reserva.startTime}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Hora de Fin:</span>
                    <p className="text-gray-800">{reserva.endTime}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Duración:</span>
                    <p className="text-gray-800">
                      {(() => {
                        const start = new Date(`2000-01-01T${reserva.startTime}`);
                        const end = new Date(`2000-01-01T${reserva.endTime}`);
                        const diff = (end - start) / (1000 * 60 * 60);
                        return `${diff} hora${diff !== 1 ? 's' : ''}`;
                      })()}
                    </p>
                  </div>
                </div>

                {/* Información del Usuario */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700">Información del Reservante</h3>
                  <div>
                    <span className="font-medium text-gray-600">Nombre:</span>
                    <p className="text-gray-800">{reserva.userFullName}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">ID:</span>
                    <p className="text-gray-800">{reserva.residentId}</p>
                  </div>
                </div>

                {/* Estado de la Reserva */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-700">Estado de la Reserva</h3>
                  <div>
                    <span className="font-medium text-gray-600">Estado:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs font-semibold ${
                      reserva.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                      reserva.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                      reserva.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {reserva.status}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">ID Reserva:</span>
                    <p className="text-gray-800">{reserva.id}</p>
                  </div>
                </div>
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
                <p>{data.message || "No tienes reservas registradas."}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resumen en tarjetas */}
      {data.reservas && data.reservas.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-gray-700">Total</h4>
            <p className="text-lg font-bold text-blue-600">{data.totalReservas}</p>
          </div>
          
          <div className="bg-green-50 border border-green-200 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-gray-700">Confirmadas</h4>
            <p className="text-lg font-bold text-green-600">
              {data.reservas.filter(item => item.status === 'CONFIRMED').length}
            </p>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-gray-700">Pendientes</h4>
            <p className="text-lg font-bold text-yellow-600">
              {data.reservas.filter(item => item.status === 'PENDING').length}
            </p>
          </div>
          
          <div className="bg-red-50 border border-red-200 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-gray-700">Canceladas</h4>
            <p className="text-lg font-bold text-red-600">
              {data.reservas.filter(item => item.status === 'CANCELLED').length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}