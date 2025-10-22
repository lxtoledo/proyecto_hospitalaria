import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiUsers, 
  FiCalendar, 
  FiClipboard,
  FiActivity,
  FiBriefcase,
  FiBook,
  FiDollarSign,
  FiSettings,
  FiGrid,
  FiLayout
} from 'react-icons/fi';
import '../styles/sidebar.css';

import {
  PATIENT_ROUTES,
  MEDIC_ROUTES,
  CITA_ROUTES,
  CONSULTA_ROUTES,
  DIAGNOSTICO_ROUTES,
  ESPECIALIDAD_ROUTES,
  HABITACION_ROUTES,
  HOSPITALIZACION_ROUTES,
  FACTURACION_ROUTES,
  USUARIO_ROUTES,
  OTHER_ROUTES,
} from '../utils/routePaths';

const menuItems = [
  { icon: FiHome, label: 'Dashboard', path: OTHER_ROUTES.DASHBOARD },
  { icon: FiUsers, label: 'Pacientes', path: PATIENT_ROUTES.LIST },
  { icon: FiBriefcase, label: 'Médicos', path: MEDIC_ROUTES.LIST },
  { icon: FiCalendar, label: 'Citas', path: CITA_ROUTES.LIST },
  { icon: FiClipboard, label: 'Consultas', path: CONSULTA_ROUTES.LIST },
  { icon: FiActivity, label: 'Diagnósticos', path: DIAGNOSTICO_ROUTES.ADD },
  { icon: FiBook, label: 'Especialidades', path: ESPECIALIDAD_ROUTES.LIST },
  { icon: FiGrid, label: 'Habitaciones', path: HABITACION_ROUTES.LIST },
  { icon: FiLayout, label: 'Hospitalizaciones', path: HOSPITALIZACION_ROUTES.LIST },
  { icon: FiDollarSign, label: 'Facturación', path: FACTURACION_ROUTES.LIST },
  { icon: FiUsers, label: 'Usuarios', path: USUARIO_ROUTES.LIST }
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="logo-container">
          <div className="logo">GH</div>
          <h2>Gestión Hospitalaria</h2>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || 
                         (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
            
            return (
              <Link
                key={index}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon className="nav-icon" />
                <span className="nav-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}