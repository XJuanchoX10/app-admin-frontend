import { useEffect, useState } from "react";
const API_BASE = import.meta.env.VITE_API_URL;

export default function MeUser() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editar, setEditar] = useState(false);
  const [form, setForm] = useState({
    id: '',
    username: '',
    email: '',
    fullName: '',
    phone: '',
    role: ''
  });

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
          id: json.id || '',
          username: json.username || '',
          email: json.email || '',
          fullName: json.fullName || '',
          phone: json.phone || '',
          role: json.roles?.[0]?.name || ''
        });
        setLoading(false);
      })
      .catch(err => {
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
          role: updatedData.roles?.[0]?.name || ''
        });
        setEditar(false);
        alert('Perfil actualizado correctamente');
      })
      .catch(err => {
        setError("Error actualizando el perfil");
      });
  };

  const limpiarFormulario = () => {
    setForm({
      id: data?.id || '',
      username: data?.username || '',
      email: data?.email || '',
      fullName: data?.fullName || '',
      phone: data?.phone || '',
      role: data?.roles?.[0]?.name || ''
    });
    setEditar(false);
  };

  if (loading) return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <p className="text-lg text-gray-600">Cargando perfil...</p>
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
      <h1 className="text-4xl font-bold text-gray-800">Mi Perfil</h1>

      {/* Información del Perfil */}
      <div className="bg-white shadow-md rounded-lg p-6 space-y-6 border border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-700">
            {editar ? 'Editar Perfil' : 'Información Personal'}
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input 
              type="text" 
              value={form.username} 
              onChange={e => setForm({ ...form, username: e.target.value })} 
              className="border rounded p-2 w-full"
              disabled={!editar}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input 
              type="email" 
              value={form.email} 
              onChange={e => setForm({ ...form, email: e.target.value })} 
              className="border rounded p-2 w-full"
              disabled={!editar}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
            <input 
              type="text" 
              value={form.fullName} 
              onChange={e => setForm({ ...form, fullName: e.target.value })} 
              className="border rounded p-2 w-full"
              disabled={!editar}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">ID</label>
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
          <label className="block text-sm font-medium text-gray-700">Estado:</label>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            data?.enabled ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {data?.enabled ? 'Activo' : 'Inactivo'}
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
    </div>
  );
}