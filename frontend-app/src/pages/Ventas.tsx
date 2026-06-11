import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import api from '../services/api';

interface Sale {
  id: number;
  cliente_id: number;
  total: number;
  fecha: string;
}

export default function Ventas() {
  const [ventas, setVentas] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/ventas');
      setVentas(res.data);
    } catch (err: any) {
      setError('Error al cargar ventas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-lg md:p-xl space-y-xl">
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Historial de Ventas</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Registro de todas las transacciones</p>
          </div>
        </section>

        {error && <div className="p-sm bg-red-100 text-red-700 rounded">{error}</div>}

        <section className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/30">
                  <th className="p-md font-label-md text-on-surface-variant">ID</th>
                  <th className="p-md font-label-md text-on-surface-variant">Cliente ID</th>
                  <th className="p-md font-label-md text-on-surface-variant">Total</th>
                  <th className="p-md font-label-md text-on-surface-variant">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={4} className="p-md text-center">Cargando...</td></tr>
                ) : ventas.length === 0 ? (
                  <tr><td colSpan={4} className="p-md text-center">No hay ventas registradas</td></tr>
                ) : (
                  ventas.map(venta => (
                    <tr key={venta.id} className="border-b border-outline-variant/10 hover:bg-surface-container-low/50">
                      <td className="p-md text-on-surface">{venta.id}</td>
                      <td className="p-md text-on-surface font-medium">{venta.cliente_id}</td>
                      <td className="p-md text-on-surface">${venta.total}</td>
                      <td className="p-md text-on-surface">{new Date(venta.fecha).toLocaleString()}</td>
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
