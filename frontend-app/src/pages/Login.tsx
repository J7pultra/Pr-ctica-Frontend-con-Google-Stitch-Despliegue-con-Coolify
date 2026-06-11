import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Login() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegistering) {
        await api.post('/auth/register', { nombre, email, password });
        // Automatically login after register
        const response = await api.post('/auth/login', { email, password });
        const { accessToken } = response.data;
        if (accessToken) {
          localStorage.setItem('token', accessToken);
          navigate('/admin');
        }
      } else {
        const response = await api.post('/auth/login', { email, password });
        const { accessToken } = response.data;
        if (accessToken) {
          localStorage.setItem('token', accessToken);
          navigate('/admin');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error de autenticación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-md bg-[#f3f4f6]">
      <main className="w-full max-w-md">
        <div className="bg-surface-container-lowest rounded-xl shadow-lg p-xl md:p-2xl flex flex-col items-center">
          <div className="mb-xl text-center">
            <div className="inline-flex items-center justify-center bg-primary-container p-sm rounded-lg mb-sm">
              <span className="material-symbols-outlined text-secondary-fixed text-4xl">hub</span>
            </div>
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">NexusSaaS</h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Acceso exclusivo para administradores</p>
          </div>

          {error && (
            <div className="w-full mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="w-full space-y-lg">
            {isRegistering && (
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="nombre">Nombre</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline-variant">person</span>
                  <input 
                    className="w-full pl-3xl pr-md py-md bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" 
                    id="nombre" 
                    name="nombre" 
                    placeholder="Admin Principal" 
                    required={isRegistering} 
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="email">Correo electrónico</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline-variant">mail</span>
                <input 
                  className="w-full pl-3xl pr-md py-md bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" 
                  id="email" 
                  name="email" 
                  placeholder="admin@nexussaas.com" 
                  required 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-xs">
              <div className="flex justify-between items-center">
                <label className="font-label-md text-label-md text-on-surface-variant block" htmlFor="password">Contraseña</label>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline-variant">lock</span>
                <input 
                  className="w-full pl-3xl pr-md py-md bg-surface-container-low border border-outline-variant rounded-xl font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" 
                  id="password" 
                  name="password" 
                  placeholder="••••••••" 
                  required 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button 
                  className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            <div className="text-right">
              <button 
                type="button" 
                className="font-label-md text-label-md text-secondary hover:text-secondary-container transition-colors"
                onClick={() => setIsRegistering(!isRegistering)}
              >
                {isRegistering ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
              </button>
            </div>

            <button 
              className="w-full py-md px-lg bg-secondary-fixed text-primary-container font-label-md text-label-md font-bold rounded-full neon-glow active:scale-95 transition-all flex items-center justify-center gap-sm disabled:opacity-50" 
              type="submit"
              disabled={loading}
            >
              {loading ? 'Procesando...' : (isRegistering ? 'Registrarse' : 'Iniciar Sesión')}
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
