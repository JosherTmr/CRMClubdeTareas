import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h1 className="sidebar-title">CRM</h1>
      <ul className="sidebar-menu">
        <li><NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>Dashboard</NavLink></li>
        <li><NavLink to="/clientes" className={({ isActive }) => (isActive ? 'active' : '')}>Clientes</NavLink></li>
        <li><NavLink to="/alumnos" className={({ isActive }) => (isActive ? 'active' : '')}>Alumnos</NavLink></li>
        <li><NavLink to="/evaluaciones" className={({ isActive }) => (isActive ? 'active' : '')}>Evaluaciones</NavLink></li>
        <li><NavLink to="/facturacion" className={({ isActive }) => (isActive ? 'active' : '')}>Facturación</NavLink></li>
        <li><NavLink to="/reportes" className={({ isActive }) => (isActive ? 'active' : '')}>Reportes</NavLink></li>
      </ul>
    </div>
  );
};

export default Sidebar;