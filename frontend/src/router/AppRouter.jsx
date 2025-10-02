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
        <Route element={<AuthRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/clientes" element={<ClientesPage />} />
            <Route path="/alumnos" element={<AlumnosPage />} />
            <Route path="/evaluaciones" element={<EvaluacionesPage />} />
            <Route path="/facturacion" element={<FacturacionPage />} />
            <Route path="/reportes" element={<ReportesPage />} />
          </Route>
        </Route>

        <Route path="/*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;