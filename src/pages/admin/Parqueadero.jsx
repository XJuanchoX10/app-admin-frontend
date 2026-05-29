import { useState, useEffect } from 'react';
import axios from 'axios';
import axiosInstance from '../../utils/axiosConfig';

const API = '/parqueaderos';
const INFRA_API = '/infraestructura';
const TOKEN = localStorage.getItem('token');

const Parqueaderos = () => {
    const [parqueaderos, setParqueaderos] = useState([]);
    const [form, setForm] = useState({ numero: '', tipo: 'CARRO' });
    const [asignacion, setAsignacion] = useState({ parqueaderoId: '', apartamentoId: '' });
    const [filtroTipo, setFiltroTipo] = useState('CARRO');
    const [filtroEstado, setFiltroEstado] = useState('all');
    const [apartamentos, setApartamentos] = useState([]);

    const config = { headers: { Authorization: `Bearer ${TOKEN}` } };

    const cargarParqueaderos = () => {
        let url = `${API}/${filtroTipo}`;
        if (filtroEstado === 'disponibles') url += '/disponibles';
        if (filtroEstado === 'ocupados') url += '/ocupados';

        axiosInstance.get(url, config)
            .then(res => setParqueaderos(res.data))
            .catch(err => console.error(err));
    };

    const cargarApartamentos = () => {
        axiosInstance.get(`${INFRA_API}/estructura-completa`, config)
            .then(res => {
                const lista = [];
                res.data.forEach(torre => {
                    torre.pisos?.forEach(piso => {
                        piso.apartamentos?.forEach(apto => {
                            lista.push({
                                id: apto.id,
                                numero: apto.numero,
                                torre: torre.nombre,
                                piso: piso.numero,
                                usuario: apto.usuarioAsignado?.nombreCompleto || 'No asignado',
                            });
                        });
                    });
                });
                setApartamentos(lista);
            })
            .catch(err => console.error(err));
    };

    const crearParqueadero = () => {
        axiosInstance.post(`${API}/crear`, form, config)
            .then(() => {
                cargarParqueaderos();
                setForm({ numero: '', tipo: 'CARRO' });
                alert('Parqueadero creado');
            })
            .catch(err => console.error(err));
    };

    const asignarParqueadero = () => {
        axiosInstance.post(`${API}/asignar`, asignacion, config)
            .then(() => {
                cargarParqueaderos();
                setAsignacion({ parqueaderoId: '', apartamentoId: '' });
                alert('Parqueadero asignado');
            })
            .catch(err => console.error(err));
    };

    useEffect(() => {
        cargarParqueaderos();
        cargarApartamentos();
    }, [filtroTipo, filtroEstado]);

    return (
        <div className="max-w-7xl mx-auto p-8 space-y-8">
            <h1 className="text-4xl font-bold text-gray-800">Gestión de Parqueaderos</h1>

            {/* Crear parqueadero */}
            <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
                <h2 className="text-2xl font-semibold text-gray-700">Crear Parqueadero</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Número" value={form.numero} onChange={e => setForm({ ...form, numero: e.target.value })} className="border rounded p-2 w-full" />
                    <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} className="border rounded p-2 w-full">
                        <option value="CARRO">CARRO</option>
                        <option value="MOTO">MOTO</option>
                        <option value="BICICLETA">BICICLETA</option>
                    </select>
                </div>
                <button onClick={crearParqueadero} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Crear</button>
            </div>

            {/* Asignar parqueadero */}
            <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
                <h2 className="text-2xl font-semibold text-gray-700">Asignar Parqueadero a Apartamento</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="ID Parqueadero" value={asignacion.parqueaderoId} onChange={e => setAsignacion({ ...asignacion, parqueaderoId: e.target.value })} className="border rounded p-2 w-full" />
                    <input type="text" placeholder="ID Apartamento" value={asignacion.apartamentoId} onChange={e => setAsignacion({ ...asignacion, apartamentoId: e.target.value })} className="border rounded p-2 w-full" />
                </div>
                <button onClick={asignarParqueadero} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Asignar</button>
            </div>

            {/* Filtro por tipo y estado */}
            <div className="flex flex-wrap gap-4 bg-white shadow-md rounded-lg p-4 border border-gray-200">
                <select value={filtroTipo} onChange={e => setFiltroTipo(e.target.value)} className="border rounded p-2">
                    <option value="CARRO">CARRO</option>
                    <option value="MOTO">MOTO</option>
                    <option value="BICICLETA">BICICLETA</option>
                </select>
                <button onClick={() => setFiltroEstado('all')} className={`px-4 py-2 rounded ${filtroEstado === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>Todos</button>
                <button onClick={() => setFiltroEstado('disponibles')} className={`px-4 py-2 rounded ${filtroEstado === 'disponibles' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>Disponibles</button>
                <button onClick={() => setFiltroEstado('ocupados')} className={`px-4 py-2 rounded ${filtroEstado === 'ocupados' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>Ocupados</button>
            </div>

            {/* Tabla parqueaderos */}
            <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">Parqueaderos</h2>
                <table className="w-full text-sm text-gray-700">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3">Número</th>
                            <th>Tipo</th>
                            <th>Ocupado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {parqueaderos.map(p => (
                            <tr key={p.id} className="border-t even:bg-gray-50 text-center">
                                <td className="p-3">{p.id}</td>
                                <td>{p.numero}</td>
                                <td>{p.tipo}</td>
                                <td>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${p.ocupado ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                        {p.ocupado ? 'Ocupado' : 'Disponible'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {parqueaderos.length === 0 && <tr><td colSpan="4" className="text-center py-6 text-gray-500">No hay parqueaderos.</td></tr>}
                    </tbody>
                </table>
            </div>

            {/* Tabla apartamentos */}
            <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200 overflow-x-auto">
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">Apartamentos</h2>
                <table className="w-full text-sm text-gray-700">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3">Número</th>
                            <th>Torre</th>
                            <th>Piso</th>
                            <th>Usuario Asignado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {apartamentos.map(apto => (
                            <tr key={apto.id} className="border-t even:bg-gray-50 text-center">
                                <td className="p-3">{apto.id}</td>
                                <td>{apto.numero}</td>
                                <td>{apto.torre}</td>
                                <td>{apto.piso}</td>
                                <td>{apto.usuario}</td>
                            </tr>
                        ))}
                        {apartamentos.length === 0 && (
                            <tr><td colSpan="5" className="text-center py-6 text-gray-500">No hay apartamentos.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Parqueaderos;
