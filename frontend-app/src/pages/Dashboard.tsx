import AdminLayout from '../components/AdminLayout';

export default function Dashboard() {
  return (
    <AdminLayout>
      <div className="p-lg md:p-xl space-y-xl">
        {/* Welcome Header */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Bienvenido, Administrador</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Aquí tienes el resumen del rendimiento de tu plataforma hoy.</p>
          </div>
          <div className="flex gap-sm">
            <button className="px-md py-sm border border-outline-variant rounded-lg font-label-md text-label-md flex items-center gap-xs hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-[20px]">calendar_today</span>
              Últimos 30 días
            </button>
            <button className="px-md py-sm bg-primary-container text-secondary-fixed rounded-lg font-label-md text-label-md flex items-center gap-xs hover:opacity-90 transition-opacity">
              <span className="material-symbols-outlined text-[20px]">download</span>
              Exportar
            </button>
          </div>
        </section>

        {/* KPI Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          <div className="bg-surface-container-lowest p-lg rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-md">
              <div className="p-sm bg-secondary/10 rounded-xl">
                <span className="material-symbols-outlined text-secondary">payments</span>
              </div>
              <span className="text-secondary font-bold text-label-sm">+12.5%</span>
            </div>
            <p className="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">Ventas Totales</p>
            <h3 className="text-on-surface font-headline-md text-headline-md font-bold mt-xs">$24,500</h3>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-md">
              <div className="p-sm bg-blue-500/10 rounded-xl text-blue-600">
                <span className="material-symbols-outlined">person_add</span>
              </div>
              <span className="text-blue-600 font-bold text-label-sm">+18</span>
            </div>
            <p className="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">Nuevos Clientes</p>
            <h3 className="text-on-surface font-headline-md text-headline-md font-bold mt-xs">320</h3>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-md">
              <div className="p-sm bg-orange-500/10 rounded-xl text-orange-600">
                <span className="material-symbols-outlined">inventory_2</span>
              </div>
              <span className="text-orange-600 font-bold text-label-sm">+5</span>
            </div>
            <p className="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">Productos Activos</p>
            <h3 className="text-on-surface font-headline-md text-headline-md font-bold mt-xs">45</h3>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-md">
              <div className="p-sm bg-purple-500/10 rounded-xl text-purple-600">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <span className="text-purple-600 font-bold text-label-sm">+0.5%</span>
            </div>
            <p className="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">Tasa de Conversión</p>
            <h3 className="text-on-surface font-headline-md text-headline-md font-bold mt-xs">4.2%</h3>
          </div>
        </section>

        {/* Main Interactive Area */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl overflow-hidden flex flex-col">
            <div className="p-lg border-b border-outline-variant/20 flex justify-between items-center">
              <div>
                <h4 className="font-headline-md text-headline-md text-on-surface">Crecimiento de Ventas</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Visualización de ingresos mensuales</p>
              </div>
              <div className="flex gap-sm">
                <span className="h-3 w-3 rounded-full bg-secondary"></span>
                <span className="font-label-sm text-label-sm">Ingresos</span>
              </div>
            </div>
            <div className="relative flex-1 min-h-[350px] p-lg flex items-end gap-md">
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="w-full h-full" style={{backgroundImage: 'radial-gradient(#006d36 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
              </div>
              <div className="flex-1 h-full flex items-end gap-md">
                <div className="flex-1 bg-secondary/10 rounded-t-lg transition-all hover:bg-secondary/30" style={{height: '40%'}}></div>
                <div className="flex-1 bg-secondary/10 rounded-t-lg transition-all hover:bg-secondary/30" style={{height: '55%'}}></div>
                <div className="flex-1 bg-secondary/10 rounded-t-lg transition-all hover:bg-secondary/30" style={{height: '45%'}}></div>
                <div className="flex-1 bg-secondary/10 rounded-t-lg transition-all hover:bg-secondary/30" style={{height: '70%'}}></div>
                <div className="flex-1 bg-secondary/10 rounded-t-lg transition-all hover:bg-secondary/30" style={{height: '60%'}}></div>
                <div className="flex-1 bg-secondary/10 rounded-t-lg transition-all hover:bg-secondary/30" style={{height: '85%'}}></div>
                <div className="flex-1 bg-secondary/10 rounded-t-lg transition-all hover:bg-secondary/30" style={{height: '100%'}}></div>
              </div>
            </div>
            <div className="px-lg py-md bg-surface-container-low flex justify-between text-on-surface-variant font-label-sm text-label-sm uppercase">
              <span>Lunes</span><span>Martes</span><span>Miércoles</span><span>Jueves</span><span>Viernes</span><span>Sábado</span><span>Domingo</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl flex flex-col">
            <div className="p-lg border-b border-outline-variant/20">
              <h4 className="font-headline-md text-headline-md text-on-surface">Actividades Recientes</h4>
            </div>
            <div className="flex-1 p-lg overflow-y-auto space-y-lg">
              <div className="flex gap-md">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-surface-container">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_rN9WR__g8OfBF7MmN6diGqEPBbB0elTpP2kU4FPvjdyfFn9eLsMJQJTfDsjaBGEG52Nw8TV3_JoKRpT3R4yqnZmLyl52sT6VBLLrvPEBvZz1D92h0Dv2NQPjV0CXZxsy51V4nbuwlgCW472mo-XMY-9OWYO5u_bmemj_gEbiS5qF5S7c226e_byGGdAUIcW-Cqj5vdDs-YCgo2H8woRDXgfFn96h2NB_NldMhKlOtMd9GQFUcEzIlR6v-sKSwku6D01IMA6MELc" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-secondary-fixed text-on-secondary-fixed material-symbols-outlined text-[12px] p-0.5 rounded-full border border-white">shopping_cart</span>
                </div>
                <div>
                  <p className="font-body-md text-body-md text-on-surface"><span className="font-bold">Lucía Pérez</span> compró Nexus Pro</p>
                  <span className="text-on-surface-variant font-body-sm text-body-sm">Hace 5 minutos</span>
                </div>
              </div>
              <div className="flex gap-md">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-surface-container bg-surface-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-surface-variant">person_add</span>
                  </div>
                </div>
                <div>
                  <p className="font-body-md text-body-md text-on-surface">Nuevo cliente registrado: <span className="font-bold">Carlos Ruiz</span></p>
                  <span className="text-on-surface-variant font-body-sm text-body-sm">Hace 12 minutos</span>
                </div>
              </div>
              <div className="flex gap-md">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-surface-container">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZe1DpmeUDWSWjXM3Dld8G99_fksWu51NqkhoIB8pls5QHgC9kLksf1YFwIJArdAv_47HzK07gAo-yJynogxqXr4P_2Z1povR6FI7LbmnpSUoJgAoHKXY16fQeXqMEXXMR6YjNZs1oZ59dpg-Gyif0ue_orske2mk4ZOAprNAd25eI8cCkfygvURFoH9wYusMXFzpSb6GXDBThKmwzkiJ61UMwhIoQ2y73ctA7uEMCpjHO-khbPXZmwOlrb0kbNAKiZnxXbZc1wZc" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-orange-500 text-white material-symbols-outlined text-[12px] p-0.5 rounded-full border border-white">warning</span>
                </div>
                <div>
                  <p className="font-body-md text-body-md text-on-surface">Stock bajo en <span className="font-bold">Licencias API</span></p>
                  <span className="text-on-surface-variant font-body-sm text-body-sm">Hace 45 minutos</span>
                </div>
              </div>
            </div>
            <div className="p-md bg-surface-container-low text-center">
              <a className="text-secondary font-label-md text-label-md hover:underline" href="#">Ver todo el historial</a>
            </div>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
