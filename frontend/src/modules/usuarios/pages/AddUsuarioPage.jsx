import React, { useState } from 'react';
import { usuarioService } from '../services/usuarioService';
import { useNavigate } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi'; // Importa FiX para el cancelar
import styles from '../../../styles/form.module.css';  // Misma hoja de estilos que AddMedicPage
import { USUARIO_ROUTES } from '../../../utils/routePaths';

const AddUsuarioPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombreUsuario: '',
    contraseña: '',
    rol: 'recepcionista',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await usuarioService.createUsuario(formData);
      navigate(USUARIO_ROUTES.LIST);
    } catch (err) {
      setError(err.message || 'Error al crear usuario');
      console.error('Error al crear usuario:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h1 className={styles.formTitle}>Crear Nuevo Usuario</h1>
        <p className={styles.formSubtitle}>Complete el formulario para agregar un nuevo usuario</p>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="nombreUsuario" className={`${styles.label} ${styles.required}`}>
              Nombre de Usuario
            </label>
            <input
              id="nombreUsuario"
              name="nombreUsuario"
              type="text"
              value={formData.nombreUsuario}
              onChange={handleChange}
              className={styles.input}
              required
              autoFocus
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="contraseña" className={`${styles.label} ${styles.required}`}>
              Contraseña
            </label>
            <input
              id="contraseña"
              name="contraseña"
              type="password"
              value={formData.contraseña}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="rol" className={styles.label}>
              Rol
            </label>
            <select
              id="rol"
              name="rol"
              value={formData.rol}
              onChange={handleChange}
              className={styles.input}
            >
              <option value="recepcionista">Recepcionista</option>
              <option value="medico">Médico</option>
              <option value="enfermera">Enfermera</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
        </div>

        <div className={styles.buttonGroup}>
          <button
            type="button"
            onClick={() => navigate(USUARIO_ROUTES.LIST)}
            className={styles.buttonSecondary}
          >
            <FiX /> Cancelar
          </button>
          <button type="submit" disabled={loading} className={styles.buttonPrimary}>
            {loading ? 'Guardando...' : <><FiSave /> Guardar Usuario</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUsuarioPage;
