import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import api from '../services/api';

interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria_id: number;
}

interface Category {
  id: number;
  nombre: string;
}

export default function Productos() {
  const [productos, setProductos] = useState<Product[]>([]);
  const [categorias, setCategorias] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [prodRes, catRes] = await Promise.all([
        api.get('/productos'),
        api.get('/categorias')
      ]);
      setProductos(prodRes.data);
      setCategorias(catRes.data);
    } catch (err: any) {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentProduct.id) {
        await api.put(`/productos/${currentProduct.id}`, currentProduct);
      } else {
        await api.post('/productos', currentProduct);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      setError('Error al guardar producto');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
      try {
        await api.delete(`/productos/${id}`);
        fetchData();
      } catch (err) {
        setError('Error al eliminar');
      }
    }
  };

  const openModal = (prod?: Product) => {
    setCurrentProduct(prod || { nombre: '', descripcion: '', precio: 0, stock: 0, categoria_id: categorias[0]?.id || 0 });
    setShowModal(true);
  };

  return (
    <AdminLayout>
      <div className="p-lg md:p-xl space-y-xl">
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Gestión de Productos</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Administra el inventario de herramientas</p>
          </div>
          <button onClick={() => openModal()} className="px-md py-sm bg-secondary-fixed text-primary-container rounded-lg font-label-md text-label-md font-bold flex items-center gap-xs hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Nuevo Producto
          </button>
        </section>

        {error && <div className="p-sm bg-red-100 text-red-700 rounded">{error}</div>}

        <section className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/30">
                  <th className="p-md font-label-md text-on-surface-variant">ID</th>
                  <th className="p-md font-label-md text-on-surface-variant">Nombre</th>
                  <th className="p-md font-label-md text-on-surface-variant">Precio</th>
                  <th className="p-md font-label-md text-on-surface-variant">Stock</th>
                  <th className="p-md font-label-md text-on-surface-variant text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} className="p-md text-center">Cargando...</td></tr>
                ) : productos.length === 0 ? (
                  <tr><td colSpan={5} className="p-md text-center">No hay productos</td></tr>
                ) : (
                  productos.map(prod => (
                    <tr key={prod.id} className="border-b border-outline-variant/10 hover:bg-surface-container-low/50">
                      <td className="p-md text-on-surface">{prod.id}</td>
                      <td className="p-md text-on-surface font-medium">{prod.nombre}</td>
                      <td className="p-md text-on-surface">${prod.precio}</td>
                      <td className="p-md text-on-surface">{prod.stock}</td>
                      <td className="p-md flex justify-end gap-sm">
                        <button onClick={() => openModal(prod)} className="p-sm text-secondary hover:bg-secondary/10 rounded">
                          <span className="material-symbols-outlined">edit</span>
                        </button>
                        <button onClick={() => handleDelete(prod.id)} className="p-sm text-red-600 hover:bg-red-50 rounded">
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-surface-container-lowest rounded-xl shadow-xl max-w-md w-full p-xl">
              <h3 className="text-headline-md font-bold mb-md">{currentProduct.id ? 'Editar' : 'Nuevo'} Producto</h3>
              <form onSubmit={handleSave} className="space-y-md">
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-xs">Nombre</label>
                  <input required className="w-full p-sm border rounded-lg bg-surface-container-low text-on-surface" value={currentProduct.nombre || ''} onChange={e => setCurrentProduct({...currentProduct, nombre: e.target.value})} />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-xs">Descripción</label>
                  <textarea className="w-full p-sm border rounded-lg bg-surface-container-low text-on-surface" value={currentProduct.descripcion || ''} onChange={e => setCurrentProduct({...currentProduct, descripcion: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-md">
                  <div>
                    <label className="block text-label-md text-on-surface-variant mb-xs">Precio</label>
                    <input required type="number" step="0.01" className="w-full p-sm border rounded-lg bg-surface-container-low text-on-surface" value={currentProduct.precio || ''} onChange={e => setCurrentProduct({...currentProduct, precio: parseFloat(e.target.value)})} />
                  </div>
                  <div>
                    <label className="block text-label-md text-on-surface-variant mb-xs">Stock</label>
                    <input required type="number" className="w-full p-sm border rounded-lg bg-surface-container-low text-on-surface" value={currentProduct.stock || ''} onChange={e => setCurrentProduct({...currentProduct, stock: parseInt(e.target.value, 10)})} />
                  </div>
                </div>
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-xs">Categoría</label>
                  <select required className="w-full p-sm border rounded-lg bg-surface-container-low text-on-surface" value={currentProduct.categoria_id || ''} onChange={e => setCurrentProduct({...currentProduct, categoria_id: parseInt(e.target.value, 10)})}>
                    <option value="">Seleccione...</option>
                    {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                  </select>
                </div>
                <div className="flex justify-end gap-sm mt-lg">
                  <button type="button" onClick={() => setShowModal(false)} className="px-md py-sm rounded-lg hover:bg-surface-container">Cancelar</button>
                  <button type="submit" className="px-md py-sm bg-secondary-fixed text-primary-container rounded-lg font-bold">Guardar</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
