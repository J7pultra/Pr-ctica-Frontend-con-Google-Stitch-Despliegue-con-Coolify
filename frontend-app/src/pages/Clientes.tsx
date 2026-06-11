import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import api from '../services/api';

interface Client {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
}

export default function Clientes() {
  const [clientes, setClientes] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/clientes');
      setClientes(res.data);
    } catch (err: any) {
      setError('Error al cargar clientes');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-lg md:p-xl space-y-xl">
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Clientes</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Listado de clientes registrados</p>
          </div>
        </section>

        {error && <div className="p-sm bg-red-100 text-red-700 rounded">{error}</div>}

        <section className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/30">
                  <th className="p-md font-label-md text-on-surface-variant">ID</th>
                  <th className="p-md font-label-md text-on-surface-variant">Nombre</th>
                  <th className="p-md font-label-md text-on-surface-variant">Email</th>
                  <th className="p-md font-label-md text-on-surface-variant">Teléfono</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={4} className="p-md text-center">Cargando...</td></tr>
                ) : clientes.length === 0 ? (
                  <tr><td colSpan={4} className="p-md text-center">No hay clientes</td></tr>
                ) : (
                  clientes.map(cli => (
                    <tr key={cli.id} className="border-b border-outline-variant/10 hover:bg-surface-container-low/50">
                      <td className="p-md text-on-surface">{cli.id}</td>
                      <td className="p-md text-on-surface font-medium">{cli.nombre}</td>
                      <td className="p-md text-on-surface">{cli.email}</td>
                      <td className="p-md text-on-surface">{cli.telefono}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
