import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import api from '../services/api';

interface Category {
  id: number;
  nombre: string;
  descripcion: string;
}

export default function Categorias() {
  const [categorias, setCategorias] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Partial<Category>>({});
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/categorias');
      setCategorias(res.data);
    } catch (err: any) {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentCategory.id) {
        await api.put(`/categorias/${currentCategory.id}`, currentCategory);
      } else {
        await api.post('/categorias', currentCategory);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      setError('Error al guardar categoría');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Seguro que deseas eliminar esta categoría?')) {
      try {
        await api.delete(`/categorias/${id}`);
        fetchData();
      } catch (err) {
        setError('Error al eliminar');
      }
    }
  };

  const openModal = (cat?: Category) => {
    setCurrentCategory(cat || { nombre: '', descripcion: '' });
    setShowModal(true);
  };

  return (
    <AdminLayout>
      <div className="p-lg md:p-xl space-y-xl">
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Gestión de Categorías</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Clasifica tus herramientas</p>
          </div>
          <button onClick={() => openModal()} className="px-md py-sm bg-secondary-fixed text-primary-container rounded-lg font-label-md text-label-md font-bold flex items-center gap-xs hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Nueva Categoría
          </button>
        </section>

        {error && <div className="p-sm bg-red-100 text-red-700 rounded">{error}</div>}

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {loading ? (
            <p>Cargando...</p>
          ) : categorias.length === 0 ? (
            <p>No hay categorías</p>
          ) : (
            categorias.map(cat => (
              <div key={cat.id} className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-lg shadow-sm">
                <div className="flex justify-between items-start mb-md">
                  <h3 className="font-headline-md text-headline-md text-on-surface">{cat.nombre}</h3>
                  <div className="flex gap-xs">
                    <button onClick={() => openModal(cat)} className="text-secondary hover:bg-secondary/10 p-xs rounded">
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button onClick={() => handleDelete(cat.id)} className="text-red-600 hover:bg-red-50 p-xs rounded">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{cat.descripcion}</p>
              </div>
            ))
          )}
        </section>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-surface-container-lowest rounded-xl shadow-xl max-w-md w-full p-xl">
              <h3 className="text-headline-md font-bold mb-md">{currentCategory.id ? 'Editar' : 'Nueva'} Categoría</h3>
              <form onSubmit={handleSave} className="space-y-md">
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-xs">Nombre</label>
                  <input required className="w-full p-sm border rounded-lg bg-surface-container-low text-on-surface" value={currentCategory.nombre || ''} onChange={e => setCurrentCategory({...currentCategory, nombre: e.target.value})} />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-xs">Descripción</label>
                  <textarea className="w-full p-sm border rounded-lg bg-surface-container-low text-on-surface" value={currentCategory.descripcion || ''} onChange={e => setCurrentCategory({...currentCategory, descripcion: e.target.value})} />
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
