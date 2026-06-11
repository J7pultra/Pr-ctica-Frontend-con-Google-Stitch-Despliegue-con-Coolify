import { Link, useNavigate } from 'react-router-dom';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-[#f9f9ff] text-[#151c27] font-['Inter'] overflow-x-hidden">
      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full w-[260px] bg-primary-container text-secondary-fixed shadow-lg flex flex-col py-xl border-r border-outline-variant/10 z-40 hidden md:flex">
        <div className="px-lg mb-2xl">
          <h1 className="font-headline-md text-headline-md font-black text-secondary-fixed">Admin Panel</h1>
          <p className="font-label-md text-label-md text-on-primary-container opacity-70">Management Console</p>
        </div>
        <nav className="flex-1 space-y-base">
          <Link to="/admin" className="flex items-center gap-md bg-secondary/10 text-secondary-fixed border-l-4 border-secondary-fixed px-lg py-md transition-all active:scale-95">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-label-md text-label-md">Dashboard</span>
          </Link>
          <Link to="/admin/productos" className="flex items-center gap-md text-on-primary-container px-lg py-md hover:bg-on-primary-fixed-variant/20 hover:text-secondary-fixed transition-all active:scale-95">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-label-md text-label-md">Productos</span>
          </Link>
          <Link to="/admin/categorias" className="flex items-center gap-md text-on-primary-container px-lg py-md hover:bg-on-primary-fixed-variant/20 hover:text-secondary-fixed transition-all active:scale-95">
            <span className="material-symbols-outlined">category</span>
            <span className="font-label-md text-label-md">Categorías</span>
          </Link>
          <Link to="/admin/clientes" className="flex items-center gap-md text-on-primary-container px-lg py-md hover:bg-on-primary-fixed-variant/20 hover:text-secondary-fixed transition-all active:scale-95">
            <span className="material-symbols-outlined">group</span>
            <span className="font-label-md text-label-md">Clientes</span>
          </Link>
          <Link to="/admin/ventas" className="flex items-center gap-md text-on-primary-container px-lg py-md hover:bg-on-primary-fixed-variant/20 hover:text-secondary-fixed transition-all active:scale-95">
            <span className="material-symbols-outlined">payments</span>
            <span className="font-label-md text-label-md">Ventas</span>
          </Link>
        </nav>
        <div className="mt-auto px-lg py-md space-y-sm">
          <a className="flex items-center gap-md text-on-primary-container py-sm hover:text-secondary-fixed transition-colors" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-label-md text-label-md">Settings</span>
          </a>
          <button onClick={handleLogout} className="w-full flex items-center gap-md text-on-primary-container py-sm hover:text-secondary-fixed transition-colors">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-label-md text-label-md">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <main className="flex-1 md:ml-[260px] flex flex-col min-h-screen">
        {/* TopNavBar */}
        <header className="sticky top-0 w-full z-30 flex justify-between items-center px-lg h-16 bg-primary-container text-secondary-fixed shadow-md">
          <div className="flex items-center gap-md">
            <span className="md:hidden material-symbols-outlined cursor-pointer">menu</span>
            <span className="font-headline-md text-headline-md font-bold text-secondary-fixed">NexusSaaS</span>
          </div>
          <div className="hidden lg:flex flex-1 max-w-md mx-xl">
            <div className="relative w-full">
              <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-on-primary-container">search</span>
              <input className="w-full bg-on-primary-fixed-variant/20 border-none rounded-full pl-3xl pr-md py-base text-on-primary-container placeholder:text-on-primary-container focus:ring-2 focus:ring-secondary-fixed transition-all" placeholder="Search data..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-lg">
            <div className="flex items-center gap-sm">
              <button className="font-body-md text-body-md px-lg py-base bg-secondary-fixed text-on-secondary-fixed rounded-full font-bold hover:brightness-110 transition-all neon-glow">Acceso Admin</button>
              <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-secondary-fixed">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9HiV2GLK34g0MlimAdI8EaQuFR_7UxAx0PKdo8CUjqBaeCFgBDC3lRNGRisxyPOjosJTLGCbiWG1ml26zb6wEKwvKHXfOBDGaN3MlIuBd1yFWSqutH6uacRZztQIBOuzzmoIn9EaSUG4lfIHaPccKNlkgE2avpFI-YmMK5D2D0FsQ5e5sVti0OIhvqzO29CvwYVeA9Ayi0js5Knldvf73Z5v54G-uizp1npkTnZhT9PXRs5aoZhVzlY29qNzUDlaki1M8ewWBIj8" />
              </div>
            </div>
          </div>
        </header>

        {/* Canvas Area */}
        {children}

        {/* Footer */}
        <footer className="mt-auto w-full bg-surface-container-lowest border-t border-outline-variant py-xl px-lg flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto rounded-t-xl">
          <div className="mb-md md:mb-0">
            <span className="font-label-md text-label-md font-bold text-on-surface">NexusSaaS</span>
            <p className="font-body-sm text-body-sm text-on-surface-variant">© 2024 NexusSaaS. All rights reserved.</p>
          </div>
          <div className="flex gap-xl">
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Legal</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Privacy</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Sitemap</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Terms</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
