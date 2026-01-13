import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { Login } from './pages/auth/Login';
import { Dashboard } from './pages/Dashboard';
import { Garita } from './pages/garita/Garita';
import { Laboratorio } from './pages/laboratorio/Laboratorio';
import { Bascula } from './pages/bascula/Bascula';
import { Descargue } from './pages/descargue/Descargue';
import { Compras } from './pages/compras/Compras';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<Layout />}>
            <Route element={<ProtectedRoute allowedRoles={['admin', 'garita', 'laboratorio', 'bascula', 'compras']} />}>
               <Route path="/" element={<Dashboard />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['admin', 'garita']} />}>
              <Route path="/garita" element={<Garita />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['admin', 'laboratorio']} />}>
              <Route path="/laboratorio" element={<Laboratorio />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['admin', 'bascula']} />}>
              <Route path="/bascula" element={<Bascula />} />
              <Route path="/descargue" element={<Descargue />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['admin', 'compras']} />}>
              <Route path="/compras" element={<Compras />} />
            </Route>
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
