import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="bg-background text-on-surface antialiased overflow-x-hidden min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-lg h-16 bg-primary-container shadow-md">
        <div className="flex items-center gap-xl">
          <span className="font-headline-md text-headline-md font-bold text-secondary-fixed">NexusSaaS</span>
          <div className="hidden md:flex gap-lg">
            <a className="font-body-md text-body-md text-secondary-fixed border-b-2 border-secondary-fixed pb-1 hover:text-secondary-fixed-dim transition-colors" href="#">Inicio</a>
            <a className="font-body-md text-body-md text-on-primary-container hover:text-secondary-fixed-dim transition-colors" href="#caracteristicas">Características</a>
            <a className="font-body-md text-body-md text-on-primary-container hover:text-secondary-fixed-dim transition-colors" href="#categorias">Categorías</a>
            <a className="font-body-md text-body-md text-on-primary-container hover:text-secondary-fixed-dim transition-colors" href="#precios">Precios</a>
          </div>
        </div>
        <div className="flex items-center gap-md">
          <Link to="/login" className="hidden sm:block text-secondary-fixed font-label-md px-md py-sm rounded-full transition-all duration-200 ease-in-out hover:bg-secondary/10">Acceso Admin</Link>
          <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/30">
            <img alt="User Profile Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIeS-bCbhFXpWEtRHObLLyrGWG9LIAzsqmFSh6GLkqwi_Dh00xXsRTUOEiHYgw3qESwL0EsVMLrPnlYdqSAmOViDWqKMl8RiK8Ko_AE8I0O1ijIhwmj82rU4LkGpI0BYkBXuyPRvfxtuYgW_Dd3wv3wXExKmpExhvUPXG1SY63OnRH7Pj0I_3IvEAbgoLFUP4baYov_4nwlxF11TzDE3n137BBit5LFE8kWnCgY1XaJ6CZ9cCwpuTisMeQOoAeP4MwKCODBFPTilg" />
          </div>
        </div>
      </nav>

      <main className="mt-16">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center justify-center bg-primary-container overflow-hidden px-margin-mobile md:px-lg">
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-secondary-fixed rounded-full blur-[120px]"></div>
            <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-secondary/50 rounded-full blur-[100px]"></div>
          </div>
          <div className="container max-w-container-max mx-auto relative z-10 text-center">
            <span className="inline-block font-label-md text-label-md text-secondary-fixed bg-secondary/10 px-md py-base rounded-full mb-lg tracking-widest uppercase">Tecnología de Próxima Generación</span>
            <h1 className="font-display-lg text-[40px] md:text-display-lg leading-tight text-white mb-xl max-w-4xl mx-auto">
              Optimización de flujos de trabajo con <span className="text-secondary-fixed">herramientas inteligentes</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl mx-auto mb-3xl">
              Escala tu productividad con automatización impulsada por IA y análisis de datos en tiempo real. La solución definitiva para equipos modernos de alto rendimiento.
            </p>
            <div className="flex flex-col sm:flex-row gap-md justify-center items-center">
              <Link to="/login" className="neon-glow bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md py-md px-3xl rounded-full transition-all duration-300 font-bold active:scale-95">
                Comenzar Gratis
              </Link>
              <Link to="/login" className="flex items-center gap-sm text-white font-label-md hover:text-secondary-fixed transition-colors py-md px-xl">
                <span className="material-symbols-outlined">play_circle</span>
                Ver Demo
              </Link>
            </div>
            <div className="mt-3xl max-w-5xl mx-auto rounded-xl border border-outline-variant/10 shadow-2xl overflow-hidden bg-primary-container/50 backdrop-blur-sm">
              <img alt="Plataforma SaaS Dashboard" className="w-full h-auto opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXFzmLJguuvpUUNtgZvugp-z0bKzP84JNu_plDL3VQIRgr40XI8L_GZg8kvIcLedkhJ7NqpVseyvZzjBJkUht_Md5vb767SHNWClI1-m-Q55M0174YUlwKeo2EyEuOxudGz-sYqH4SxL4ICbUJkaETYf1OUkY4XoNXDYnWjDKhkVM4tiyvpU8PJhtRCx73eUbQVuu3j9sUrLIDZphQedWPjybsjJMSo8rtJC30ekjKHE6VLyOiT5eY0J-AoH_XebZea3qSG0sVG2c" />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="caracteristicas" className="py-3xl bg-surface">
          <div className="container max-w-container-max mx-auto px-margin-mobile md:px-lg">
            <div className="text-center mb-3xl">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-md">Potencia tu Negocio</h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">Diseñado para simplificar lo complejo y acelerar lo importante.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
              <div className="bento-card p-xl bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm hover:shadow-lg">
                <div className="w-12 h-12 bg-secondary-container/20 flex items-center justify-center rounded-xl mb-xl text-secondary">
                  <span className="material-symbols-outlined text-[32px]">bolt</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Velocidad Extrema</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Sistemas optimizados que procesan millones de datos en milisegundos sin comprometer la estabilidad.</p>
              </div>
              <div className="bento-card p-xl bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm hover:shadow-lg">
                <div className="w-12 h-12 bg-secondary-container/20 flex items-center justify-center rounded-xl mb-xl text-secondary">
                  <span className="material-symbols-outlined text-[32px]">security</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Seguridad Total</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Encriptación de grado bancario y protocolos de seguridad avanzados para proteger tu información más valiosa.</p>
              </div>
              <div className="bento-card p-xl bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm hover:shadow-lg">
                <div className="w-12 h-12 bg-secondary-container/20 flex items-center justify-center rounded-xl mb-xl text-secondary">
                  <span className="material-symbols-outlined text-[32px]">hub</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Escalabilidad</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Arquitectura modular que crece junto a tu empresa, desde startups hasta grandes corporaciones globales.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categorias Section */}
        <section id="categorias" className="py-3xl bg-surface-container-low overflow-hidden">
          <div className="container max-w-container-max mx-auto px-margin-mobile md:px-lg">
            <div className="flex flex-col md:flex-row justify-between items-end mb-3xl gap-md">
              <div className="max-w-2xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-md">Explora por Categorías</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">Soluciones especializadas para cada aspecto crítico de tu flujo operativo diario.</p>
              </div>
              <button className="font-label-md text-label-md text-secondary border border-secondary px-lg py-sm rounded-full hover:bg-secondary/5 transition-colors">Ver Todo</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-xl">
              <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-md transition-all hover:shadow-2xl">
                <img alt="Automation Technology" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdEsKGQTmN4rh9m6SLToKS2VHxCl7IgJGJ_CRjz-DSy0V5IGZffpkdjb3BjnH3gu8pk7YpCkJzF6oRz5yqpOLW9Cxkd8PA8hXbpZwkRH1ic0bf1ZKCubnRyrgz6bsnEpO3pObNqJ2g9FBTlEaGKMp9x3VdY7v1w1LeChfXD8R6v9uuvy11iUMYYTtWtAEPdU1PxI1GdQ2xrCtHZo504GISxs8LXIuc8SQBokf_vP_WqTuxdTmNMuV4cr_QZRQGYVYepiOgqOEXZEc" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container/90 via-primary-container/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-xl text-white">
                  <span className="material-symbols-outlined mb-md text-secondary-fixed">settings_suggest</span>
                  <h4 className="font-headline-md text-headline-md mb-xs">Automation</h4>
                  <p className="font-body-sm text-body-sm text-on-primary-container opacity-0 group-hover:opacity-100 transition-opacity duration-300">Optimiza procesos repetitivos con flujos inteligentes.</p>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-md transition-all hover:shadow-2xl">
                <img alt="Data Analytics" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABADJP7yj-GV6H3f_pqZG0QLI2iCZgPYDs0btQ1qZjv2SQIERXuu3vqDGpwZBaTt3bG6OxpaGx51-DlPQyXF3FIhe6APWkhhjvVzDu-YCgkr-hsrjMdzpHAVGQw0GgjCuzdKDWp69vXA3rdjDCiBNmen64gHmk-ZGpsiT00TNMfQPDVMvdF7SJACpgv5vU46JhXgJFU098nI9UdNU0AMWSqs3HMk59E4uwD2cTIkQjxDRw8NTxlxFiuFn1w5rhKdTG57Hi_1MaRx4" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container/90 via-primary-container/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-xl text-white">
                  <span className="material-symbols-outlined mb-md text-secondary-fixed">query_stats</span>
                  <h4 className="font-headline-md text-headline-md mb-xs">Analytics</h4>
                  <p className="font-body-sm text-body-sm text-on-primary-container opacity-0 group-hover:opacity-100 transition-opacity duration-300">Descubre insights profundos con tableros en tiempo real.</p>
                </div>
              </div>
              <div className="group relative overflow-hidden rounded-2xl aspect-[4/5] shadow-md transition-all hover:shadow-2xl">
                <img alt="Digital Integrations" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUPOHNSoTCG7X66QxKfGuiztz-O7y04NGe6MXcLOYzKze503YtYVho_YiLhTsqo9BESRvVVop_pL00CI3LFJqszhdwTZz5PHS0DUQ3vWXythn2HQfRNyS86aqhUju7l9KX7yHhh1wxprAyhLlAuykWozNDq4XIktyx7_2CW4w4vxooAJMyocKYnrvrtmo3XrxojWCnbPK1JwwoZnY8jEXsHZhLx-8aDcraS73azcx3paeXfE_uneJHSld4WaEQoyxn37GQ6Df_3_Y" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container/90 via-primary-container/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-xl text-white">
                  <span className="material-symbols-outlined mb-md text-secondary-fixed">integration_instructions</span>
                  <h4 className="font-headline-md text-headline-md mb-xs">Integrations</h4>
                  <p className="font-body-sm text-body-sm text-on-primary-container opacity-0 group-hover:opacity-100 transition-opacity duration-300">Conecta todas tus herramientas favoritas sin fricción.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Precios Section */}
        <section id="precios" className="py-2xl bg-primary-container text-white border-y border-outline-variant/10">
          <div className="container max-w-container-max mx-auto px-lg grid grid-cols-2 md:grid-cols-4 gap-xl text-center">
            <div>
              <p className="font-display-lg text-[32px] text-secondary-fixed">Gratis</p>
              <p className="font-label-md text-on-primary-container">Plan Básico</p>
            </div>
            <div>
              <p className="font-display-lg text-[32px] text-secondary-fixed">$9.99</p>
              <p className="font-label-md text-on-primary-container">Plan Pro</p>
            </div>
            <div>
              <p className="font-display-lg text-[32px] text-secondary-fixed">$49.99</p>
              <p className="font-label-md text-on-primary-container">Plan Enterprise</p>
            </div>
            <div>
              <p className="font-display-lg text-[32px] text-secondary-fixed">Contactar</p>
              <p className="font-label-md text-on-primary-container">Plan Custom</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface-container-lowest dark:bg-surface-dim border-t border-outline-variant w-full rounded-t-xl py-xl px-lg">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-xl">
          <div className="flex flex-col items-center md:items-start gap-sm">
            <span className="font-label-md text-label-md font-bold text-on-surface">NexusSaaS</span>
            <p className="font-body-sm text-body-sm text-on-surface-variant">© 2024 NexusSaaS. All rights reserved.</p>
          </div>
          <div className="flex gap-lg">
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Legal</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Privacy</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
