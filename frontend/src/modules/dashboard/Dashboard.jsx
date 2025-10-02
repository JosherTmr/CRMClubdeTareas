import React from 'react';
import Card from '../../components/Card';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div>
      <h2>Dashboard</h2>
      <div className="dashboard-cards">
        <Card title="Clientes Activos">
          <p className="metric">125</p>
        </Card>
        <Card title="Alumnos Registrados">
          <p className="metric">850</p>
        </Card>
        <Card title="Evaluaciones Pendientes">
          <p className="metric">12</p>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;