import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import StatCard from '../components/StatCard';
import { FiUsers, FiCalendar, FiClock, FiGrid } from 'react-icons/fi';
import '../styles/dashboard.css';

const actividadSemanal = [
  { name: 'Lun', pacientes: 30, citas: 25 },
  { name: 'Mar', pacientes: 45, citas: 38 },
  { name: 'Mié', pacientes: 28, citas: 22 },
  { name: 'Jue', pacientes: 60, citas: 45 },
  { name: 'Vie', pacientes: 50, citas: 40 },
  { name: 'Sáb', pacientes: 35, citas: 28 },
  { name: 'Dom', pacientes: 20, citas: 15 },
];

const distribucionPacientes = [
  { name: 'Consulta General', value: 45 },
  { name: 'Especialidades', value: 30 },
  { name: 'Emergencias', value: 15 },
  { name: 'Hospitalización', value: 10 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function Dashboard() {
  return (
    <>
      <div className="stats-grid">
        <StatCard 
          title="Total Pacientes" 
          value="1,234" 
          icon={<FiUsers />}
          bg="gradient-1" 
          change="+12%"
        />
        <StatCard 
          title="Citas Hoy" 
          value="48" 
          icon={<FiCalendar />}
          bg="gradient-2" 
          change="+5%"
        />
        <StatCard 
          title="En Espera" 
          value="13" 
          icon={<FiClock />}
          bg="gradient-3" 
          change="-2%"
        />
        <StatCard 
          title="Habitaciones Ocupadas" 
          value="85%" 
          icon={<FiGrid />}
          bg="gradient-4" 
          change="+8%"
        />
      </div>

      <div className="charts-grid">
        <section className="panel">
          <h3 className="panel-title">Actividad Semanal</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={actividadSemanal} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="pacientes" 
                  stroke="#0088FE" 
                  strokeWidth={2} 
                  dot={{ r: 4 }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="citas" 
                  stroke="#00C49F" 
                  strokeWidth={2} 
                  dot={{ r: 4 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel">
          <h3 className="panel-title">Distribución de Pacientes</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={distribucionPacientes}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {distribucionPacientes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </>
  );
}