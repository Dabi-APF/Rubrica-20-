import { useState, useEffect } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from './services/api';
import ProductTable from './components/ProductTable';
import ProductForm from './components/ProductForm';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ id: '', name: '', price: '', description: '' });

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  async function handleDelete(id) {
    if (!window.confirm('¿Eliminar este producto?')) return;
    await deleteProduct(id);
    loadProducts();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const body = { name: form.name, price: parseFloat(form.price), description: form.description };
    if (form.id) {
      await updateProduct(form.id, body);
    } else {
      await createProduct(body);
    }
    setForm({ id: '', name: '', price: '', description: '' });
    loadProducts();
  }

  function handleEdit(prod) {
    setForm({ id: prod.id, name: prod.name, price: prod.price, description: prod.description });
  }

  function handleCancel() {
    setForm({ id: '', name: '', price: '', description: '' });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-rose-200 text-rose-900 py-6 shadow-md">
        <h1 className="text-4xl text-center font-extrabold">Leche y Miel</h1>
        <p className="text-center mt-1">Tu Repostería — Panel de productos</p>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Nuestros Productos</h2>
          <ProductTable products={products} onEdit={handleEdit} onDelete={handleDelete} />
        </section>

        <section className="mt-12">
          <ProductForm 
            form={form}
            setForm={setForm}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </section>
      </main>

      <footer className="bg-gray-200 text-center py-4 mt-12">
        <span className="text-gray-600">© 2025 Leche y Miel</span>
      </footer>
    </div>
  );
}

export default App;
