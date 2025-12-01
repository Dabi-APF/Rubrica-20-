import React from 'react';

export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white border border-gray-200 shadow-sm rounded-lg">
        <thead className="bg-rose-100 text-gray-700">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Nombre</th>
            <th className="px-4 py-2">Precio</th>
            <th className="px-4 py-2">Descripción</th>
            <th className="px-4 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(prod => (
            <tr key={prod.id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{prod.id}</td>
              <td className="px-4 py-2">{prod.name}</td>
              <td className="px-4 py-2">S/ ${prod.price.toFixed(2)}</td>
              <td className="px-4 py-2">{prod.description}</td>
              <td className="px-4 py-2 space-x-2">
                <button
                  className="px-2 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded"
                  onClick={() => onEdit(prod)}
                >
                  Editar
                </button>
                <button
                  className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
                  onClick={() => onDelete(prod.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
