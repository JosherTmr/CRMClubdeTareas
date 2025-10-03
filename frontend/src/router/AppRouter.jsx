import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import Login from '../modules/auth/Login';
import Dashboard from '../modules/dashboard/Dashboard';
import ClientesPage from '../modules/clientes/ClientesPage';
import AlumnosPage from '../modules/alumnos/AlumnosPage';
import EvaluacionesPage from '../modules/evaluaciones/EvaluacionesPage';
import FacturacionPage from '../modules/facturacion/FacturacionPage';
import ReportesPage from '../modules/reportes/ReportesPage';
import ProtectedRoute from './ProtectedRoute';
import AuthRoute from './AuthRoute';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública: solo accesible si no estás autenticado */}
        <Route
          path="/login"
          element={
            <AuthRoute>
              <Login />
            </AuthRoute>
          }
        />

        {/* Rutas protegidas: solo accesibles si estás autenticado */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Rutas que se renderizarán dentro de DashboardLayout */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="alumnos" element={<AlumnosPage />} />
          <Route path="evaluaciones" element={<EvaluacionesPage />} />
          <Route path="facturacion" element={<FacturacionPage />} />
          <Route path="reportes" element={<ReportesPage />} />

          {/* Redirección por defecto para cualquier ruta protegida no definida */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;