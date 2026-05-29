import React, { useEffect, useState } from "react";
import axiosInstance from "@/api/axiosInstance";
import { Card, CardContent } from "@/components/ui/card";

const Zonas = () => {
  const API = `${import.meta.env.VITE_API_URL}/communalareas`;
  const [zonas, setZonas] = useState([]);
  const [mostrarFiltro, setMostrarFiltro] = useState("all");

  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  };

  // Cargar zonas (todas, activas o inactivas)
  const cargarZonas = (tipo = "all") => {
    axiosInstance
      .get(`${API}/${tipo}`, config)
      .then((res) => setZonas(res.data))
      .catch((err) => console.error("Error al cargar zonas:", err));
  };

  useEffect(() => {
    cargarZonas();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Zonas Comunales</h1>

      {/* Botones de filtro */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => {
            setMostrarFiltro("all");
            cargarZonas("all");
          }}
          className={`px-4 py-2 rounded-xl font-medium transition-colors ${
            mostrarFiltro === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Todas
        </button>

        <button
          onClick={() => {
            setMostrarFiltro("active");
            cargarZonas("active");
          }}
          className={`px-4 py-2 rounded-xl font-medium transition-colors ${
            mostrarFiltro === "active"
              ? "bg-green-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Activas
        </button>

        <button
          onClick={() => {
            setMostrarFiltro("inactive");
            cargarZonas("inactive");
          }}
          className={`px-4 py-2 rounded-xl font-medium transition-colors ${
            mostrarFiltro === "inactive"
              ? "bg-red-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          Inactivas
        </button>
      </div>

      {/* Lista de zonas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {zonas.length > 0 ? (
          zonas.map((zona) => (
            <Card
              key={zona.id}
              className="shadow-lg rounded-2xl border border-gray-200 hover:shadow-xl transition-shadow"
            >
              <CardContent className="p-5">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {zona.name}
                </h2>
                <p className="text-gray-600 mb-2">{zona.description}</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    zona.enabled
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {zona.enabled ? "Activa" : "Inactiva"}
                </span>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">
            No hay zonas comunales para mostrar.
          </p>
        )}
      </div>
    </div>
  );
};

export default Zonas;
