import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

import Productos from './pages/Productos';
import Categorias from './pages/Categorias';
import Clientes from './pages/Clientes';
import Ventas from './pages/Ventas';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/productos" element={<ProtectedRoute><Productos /></ProtectedRoute>} />
        <Route path="/admin/categorias" element={<ProtectedRoute><Categorias /></ProtectedRoute>} />
        <Route path="/admin/clientes" element={<ProtectedRoute><Clientes /></ProtectedRoute>} />
        <Route path="/admin/ventas" element={<ProtectedRoute><Ventas /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
