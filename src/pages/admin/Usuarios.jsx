import { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosConfig';

const API = '/users';
const TOKEN = localStorage.getItem('token');

const Usuarios = () => {
    
    const [usuarios, setUsuarios] = useState([]);
    const [form, setForm] = useState({
        id: '',
        username: '',
        password: '',
        email: '',
        fullName: '',
        phone: '',
        role: 'RESIDENTE',
    });
    const [buscarId, setBuscarId] = useState('');
    const [editar, setEditar] = useState(false);

    const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

    const cargarUsuarios = () => {
        axiosInstance.get(API, config)
            .then(res => setUsuarios(res.data))
            .catch(err => console.error(err));
    };

    const registrarUsuario = () => {
        axiosInstance.post(`${API}/register`, form, config)
            .then(() => {
                cargarUsuarios();
                alert('Usuario registrado');
                limpiarFormulario();
            })
            .catch(err => console.error(err));
    };

    const consultarPorId = () => {
        axiosInstance.get(`${API}/identificacion/${buscarId}`, config)
            .then(res => setUsuarios([res.data]))
            .catch(err => console.error(err));
    };

    const limpiarPayload = (form) => ({
        id: form.id,
        username: form.username,
        password: form.password,
        email: form.email,
        fullName: form.fullName,
        phone: form.phone,
        role: form.role,
    });

    const actualizarUsuario = () => {
        axiosInstance.put(`${API}/${form.id}`, limpiarPayload(form), config)
            .then(() => {
                cargarUsuarios();
                alert('Usuario actualizado');
                limpiarFormulario();
            })
            .catch(err => console.error(err));
    };

    const cambiarEstado = (id, enabled) => {
        axiosInstance.patch(`${API}/${id}/status`, { enabled }, config)
            .then(() => cargarUsuarios())
            .catch(err => console.error(err));
    };

    const limpiarFormulario = () => {
        setForm({
            id: '',
            username: '',
            password: '',
            email: '',
            fullName: '',
            phone: '',
            role: 'RESIDENTE',
        });
        setEditar(false);
    };

    useEffect(() => {
        cargarUsuarios();
    }, []);

    return (
        <div className="max-w-7xl mx-auto p-8 space-y-8">
            <h1 className="text-4xl font-bold text-gray-800">Gestión de Usuarios</h1>

            {/* Formulario */}
            <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
                <h2 className="text-2xl font-semibold text-gray-700">{editar ? 'Editar Usuario' : 'Registrar Usuario'}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="ID" value={form.id} onChange={e => setForm({ ...form, id: e.target.value })} className="border rounded p-2 w-full" />
                    <input type="text" placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} className="border rounded p-2 w-full" />
                    <input type="text" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="border rounded p-2 w-full" />
                    <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="border rounded p-2 w-full" />
                    <input type="text" placeholder="Full Name" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} className="border rounded p-2 w-full" />
                    <input type="text" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="border rounded p-2 w-full" />
                    <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="border rounded p-2 w-full">
                        <option value="RESIDENTE">RESIDENTE</option>
                        <option value="ADMINISTRADOR">ADMINISTRADOR</option>
                        <option value="VIGILANTE">VIGILANTE</option>
                    </select>
                </div>
                <div className="space-x-2">
                    <button onClick={editar ? actualizarUsuario : registrarUsuario} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">{editar ? 'Actualizar' : 'Registrar'}</button>
                    {editar && <button onClick={limpiarFormulario} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition">Cancelar</button>}
                </div>
            </div>

            {/* Buscar por ID */}
            <div className="bg-white shadow-md rounded-lg p-4 flex items-center gap-4 border border-gray-200">
                <input type="text" placeholder="Buscar usuario por ID" value={buscarId} onChange={e => setBuscarId(e.target.value)} className="border rounded p-2 w-64" />
                <button onClick={consultarPorId} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">Buscar</button>
                <button onClick={cargarUsuarios} className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition">Refrescar</button>
            </div>

            {/* Tabla usuarios */}
            <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">Usuarios</h2>
                <table className="w-full text-sm text-gray-700">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3">Nombre</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Estado</th>
                            <th className="p-3 text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map(user => (
                            <tr key={user.id} className="border-t even:bg-gray-50">
                                <td className="p-3">{user.id}</td>
                                <td>{user.fullName}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.enabled ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {user.enabled ? 'Activo' : 'Inactivo'}
                                    </span>
                                </td>
                                <td className="p-3 space-x-2 text-center">
                                    <button
                                        onClick={() => {
                                            setForm({
                                                id: user.id,
                                                username: user.username,
                                                password: '', // vacío para que no se edite por defecto
                                                email: user.email,
                                                fullName: user.fullName,
                                                phone: user.phone,
                                                role: user.roles?.[0]?.name || 'RESIDENTE',
                                            });
                                            setEditar(true);
                                        }}
                                        className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition"
                                    >
                                        Editar
                                    </button>
                                    <button 
                                        onClick={() => cambiarEstado(user.id, user.enabled ? false : true)} 
                                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                                    >
                                        {user.enabled ? 'Deshabilitar' : 'Habilitar'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {usuarios.length === 0 && <tr><td colSpan="6" className="text-center py-6 text-gray-500">No hay usuarios cargados.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Usuarios;