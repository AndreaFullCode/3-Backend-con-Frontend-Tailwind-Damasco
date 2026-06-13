import React, { useEffect, useState } from 'react'

const API = 'http://localhost:3000/api/productos';

const Productos = () => {
 const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getDatos = async () => {
        try {
            const response = await fetch(API);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setDatos(data); //se borra products pq el api no tiene nombre en los productos
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };
    useEffect(() => {
        getDatos();
    }, []);
    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Cargando Productos...</p>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-5 text-danger">
                <h4>Error al cargar los Productos</h4>
                <p>{error}</p>
            </div>
        );
    }

  return (
    <>
   {datos.map((item) => (
<div className="max-w-sm bg-gray-800 border border-gray-700 rounded-lg  overflow-hidden">
  <img className="w-full h-40 object-cover rounded-t-lg" src="https://via.placeholder.com/400x200/1f2937/6b7280?text=Card+image" alt="Card image" />
  <div className="px-5 py-3 border-b border-gray-700 text-sm font-medium text-gray-300">Destacado</div>
  <div className="p-5">
    <h3 className="text-lg font-semibold text-white mb-2">Título de la Tarjeta</h3>
    <p className="text-sm text-gray-400 leading-relaxed">Este es un texto de ejemplo para mostrar el contenido de la tarjeta</p>
    <div className="mt-4"><button className="px-4 py-2 text-sm font-medium rounded-lg transition-all bg-blue-500 hover:bg-blue-600 text-white">Ir a algún lado</button></div>
  </div>
  <div className="px-5 py-3 border-t border-gray-700 text-xs text-gray-500">Actualizado hace 5 minutos</div>
</div>
))}
</>
  )
}

export default Productos