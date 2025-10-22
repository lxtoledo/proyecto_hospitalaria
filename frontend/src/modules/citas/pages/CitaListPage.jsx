import React, { useState, useEffect } from "react";
import { citaService } from "../services/citaService";
import { Link } from "react-router-dom";
import { FiCalendar, FiEdit2, FiTrash2, FiSearch, FiClipboard } from 'react-icons/fi';
import styles from '../../../styles/list.module.css';
import DataTable from '../../../components/DataTable';
import { CITA_ROUTES } from '../../../utils/routePaths';

const CitaListPage = () => {
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCitas = async () => {
      try {
        const response = await citaService.getAllCitas();
        setCitas(response.data);
      } catch (err) {
        console.error("Error al cargar las citas:", err);
        setError('No se pudieron cargar las citas');
      } finally {
        setLoading(false);
      }
    };
    fetchCitas();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta cita?")) {
      try {
        await citaService.deleteCita(id);
        setCitas(citas.filter((c) => c.idCita !== id));
      } catch (err) {
        console.error("Error al eliminar la cita:", err);
        setError('No se pudo eliminar la cita');
      }
    }
  };

  const filteredCitas = citas.filter(cita => 
    cita.paciente.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cita.paciente.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cita.medico.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cita.medico.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cita.fecha.includes(searchTerm)
  );

  const getStatusClass = (estado) => {
    switch (estado.toLowerCase()) {
      case 'programada':
        return styles.statusPending;
      case 'atendida':
        return styles.statusCompleted;
      case 'cancelada':
        return styles.statusCancelled;
      default:
        return styles.statusPending;
    }
  };

  return (
    <div className={styles.listContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Agenda de Citas</h1>
        <Link to={CITA_ROUTES.ADD} className={styles.addButton}>
          <FiCalendar />
          <span>Agendar Cita</span>
        </Link>
      </div>

      <div className={styles.searchContainer}>
        <div className={styles.searchWrapper}>
          <FiSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Buscar por paciente, médico o fecha..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      <DataTable
        columns={[
          { 
            field: 'paciente',
            header: 'Paciente',
            render: (_, cita) => `${cita.paciente.nombres} ${cita.paciente.apellidos}`
          },
          { 
            field: 'medico',
            header: 'Médico',
            render: (_, cita) => `${cita.medico.nombres} ${cita.medico.apellidos}`
          },
          { 
            field: 'fecha',
            header: 'Fecha y Hora',
            render: (_, cita) => `${cita.fecha} ${cita.hora}`
          },
          { 
            field: 'estado',
            header: 'Estado',
            render: (estado) => (
              <span className={`${styles.status} ${getStatusClass(estado)}`}>
                {estado}
              </span>
            )
          }
        ]}
        data={filteredCitas}
        loading={loading}
        error={error}
        actions={(cita) => (
          <>
            <Link
              to={CITA_ROUTES.EDIT(cita.idCita)}
              className={styles.actionButton}
              title="Editar cita"
            >
              <FiEdit2 />
            </Link>
            <button
              onClick={() => handleDelete(cita.idCita)}
              className={`${styles.actionButton} ${styles.deleteButton}`}
              title="Eliminar cita"
            >
              <FiTrash2 />
            </button>
            {cita.estado === "programada" && (
              <Link
                to={`/consultas/agregar?citaId=${cita.idCita}&pacienteId=${cita.paciente.idPaciente}&medicoId=${cita.medico.idMedico}`}
                className={styles.actionButton}
                title="Registrar consulta"
              >
                <FiClipboard />
              </Link>
            )}
          </>
        )}
      />
    </div>
  );
};

export default CitaListPage;
