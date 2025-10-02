import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import DashboardLayout from '../layouts/DashboardLayout';
import Login from '../modules/auth/Login';
import Dashboard from '../modules/dashboard/Dashboard';
import ClientesPage from '../modules/clientes/ClientesPage';
import AlumnosPage from '../modules/alumnos/AlumnosPage';
import EvaluacionesPage from '../modules/evaluaciones/EvaluacionesPage';
import FacturacionPage from '../modules/facturacion/FacturacionPage';
import ReportesPage from '../modules/reportes/ReportesPage';
import ProtectedRoute from './ProtectedRoute';

const AppRouter = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <DashboardLayout>
                <Routes>
                  <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                  <Route path="clientes" element={<ProtectedRoute><ClientesPage /></ProtectedRoute>} />
                  <Route path="alumnos" element={<ProtectedRoute><AlumnosPage /></ProtectedRoute>} />
                  <Route path="evaluaciones" element={<ProtectedRoute><EvaluacionesPage /></ProtectedRoute>} />
                  <Route path="facturacion" element={<ProtectedRoute><FacturacionPage /></ProtectedRoute>} />
                  <Route path="reportes" element={<ProtectedRoute><ReportesPage /></ProtectedRoute>} />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </DashboardLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;