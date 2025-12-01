import React from 'react';

export default function ProductForm({ form, setForm, onSubmit, onCancel }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-rose-700 mb-4">
        {form.id ? 'Editar producto' : 'Agregar producto'}
      </h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Nombre:</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-rose-300"
            value={form.name}
            required
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Precio:</label>
          <input
            type="number"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-rose-300"
            value={form.price}
            required
            onChange={e => setForm({ ...form, price: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Descripción:</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-rose-300"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="space-x-2">
          <button
            type="submit"
            className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded"
          >
            Guardar
          </button>
          {form.id && (
            <button
              type="button"
              className="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded"
              onClick={onCancel}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
