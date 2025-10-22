import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';

// --- COMPONENTES DE AUTENTICACIÓN ---
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './modules/auth/pages/LoginPage';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';

// --- ESTILOS GLOBALES ---
import './styles/dashboard.css';
import './styles/sidebar.css';
import './styles/topbar.css';

// --- PÁGINAS DE MÓDULOS ---
// Pacientes
import PatientListPage from './modules/patients/pages/PatientListPage';
import AddPatientPage from './modules/patients/pages/AddPatientPage';
import EditPatientPage from './modules/patients/pages/EditPatientPage';

// Médicos
import MedicListPage from './modules/medics/pages/MedicListPage';
import AddMedicPage from './modules/medics/pages/AddMedicPage';
import EditMedicPage from './modules/medics/pages/EditMedicPage';

// Citas
import CitaListPage from './modules/citas/pages/CitaListPage';
import AddCitaPage from './modules/citas/pages/AddCitaPage';
import EditCitaPage from './modules/citas/pages/EditCitaPage';

// Consultas
import ConsultaListPage from './modules/consultas/pages/ConsultaListPage';
import AddConsultaPage from './modules/consultas/pages/AddConsultaPage';
import ConsultaDetailPage from './modules/consultas/pages/ConsultaDetailPage';

// Diagnósticos y Recetas
import AddDiagnosticoPage from './modules/diagnosticos/pages/AddDiagnosticoPage';
import AddRecetaPage from './modules/recetas/pages/AddRecetaPage';

// Hospitalización
import HospitalizacionListPage from './modules/hospitalizaciones/pages/HospitalizacionListPage';
import AddHospitalizacionPage from './modules/hospitalizaciones/pages/AddHospitalizacionPage';

// Facturación
import FacturaListPage from './modules/facturacion/pages/FacturaListPage';
import AddFacturaPage from './modules/facturacion/pages/AddFacturaPage';
import FacturaDetailPage from './modules/facturacion/pages/FacturaDetailPage';

// Administración
import UsuarioListPage from './modules/usuarios/pages/UsuarioListPage';
import AddUsuarioPage from './modules/usuarios/pages/AddUsuarioPage';
import EditUsuarioPage from './modules/usuarios/pages/EditUsuarioPage';
import EspecialidadListPage from './modules/especialidades/pages/EspecialidadListPage';
import AddEspecialidadPage from './modules/especialidades/pages/AddEspecialidadPage';
import EditEspecialidadPage from './modules/especialidades/pages/EditEspecialidadPage';
import HabitacionListPage from './modules/habitaciones/pages/HabitacionListPage';
import AddHabitacionPage from './modules/habitaciones/pages/AddHabitacionPage';
import EditHabitacionPage from './modules/habitaciones/pages/EditHabitacionPage';
import BitacoraListPage from './modules/bitacora/pages/BitacoraListPage';

// Dashboard
import Dashboard from './pages/Dashboard';

const AppLayout = () => {
    return (
        <div className="dashboard-root">
            <Sidebar />
            <div className="dashboard-container">
                <Topbar />
                <main className="dashboard-main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route path="/" element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="dashboard" element={<Dashboard />} />

                    {/* Pacientes */}
                    <Route path="pacientes">
                        <Route index element={<PatientListPage />} />
                        <Route path="add" element={<AddPatientPage />} />
                        <Route path="editar/:id" element={<EditPatientPage />} />
                    </Route>

                    {/* Médicos */}
                    <Route path="medicos">
                        <Route index element={<MedicListPage />} />
                        <Route path="add" element={<AddMedicPage />} />
                        <Route path="editar/:id" element={<EditMedicPage />} />
                    </Route>

                    {/* Citas */}
                    <Route path="citas">
                        <Route index element={<CitaListPage />} />
                        <Route path="add" element={<AddCitaPage />} />
                        <Route path="editar/:id" element={<EditCitaPage />} />
                    </Route>

                    {/* Consultas */}
                    <Route path="consultas">
                        <Route index element={<ConsultaListPage />} />
                        <Route path="add" element={<AddConsultaPage />} />
                        <Route path=":id" element={<ConsultaDetailPage />} />
                    </Route>

                    {/* Diagnósticos y Recetas */}
                    <Route path="diagnosticos">
                        <Route path="add" element={<AddDiagnosticoPage />} />
                    </Route>
                    <Route path="recetas">
                        <Route path="add" element={<AddRecetaPage />} />
                    </Route>

                    {/* Hospitalizaciones */}
                    <Route path="hospitalizaciones">
                        <Route index element={<HospitalizacionListPage />} />
                        <Route path="add" element={<AddHospitalizacionPage />} />
                    </Route>

                    {/* Facturación */}
                    <Route path="facturacion">
                        <Route index element={<FacturaListPage />} />
                        <Route path="add" element={<AddFacturaPage />} />
                        <Route path=":id" element={<FacturaDetailPage />} />
                    </Route>

                    {/* Usuarios */}
                    <Route path="usuarios">
                        <Route index element={<UsuarioListPage />} />
                        <Route path="add" element={<AddUsuarioPage />} />
                        <Route path="editar/:id" element={<EditUsuarioPage />} />
                    </Route>

                    {/* Especialidades */}
                    <Route path="especialidades">
                        <Route index element={<EspecialidadListPage />} />
                        <Route path="add" element={<AddEspecialidadPage />} />
                        <Route path="editar/:id" element={<EditEspecialidadPage />} />
                    </Route>

                    {/* Habitaciones */}
                    <Route path="habitaciones">
                        <Route index element={<HabitacionListPage />} />
                        <Route path="add" element={<AddHabitacionPage />} />
                        <Route path="editar/:id" element={<EditHabitacionPage />} />
                    </Route>

                    {/* Bitácora */}
                    <Route path="bitacora" element={<BitacoraListPage />} />
                </Route>
            </Route>
        </Routes>
    );
}

export default App;
