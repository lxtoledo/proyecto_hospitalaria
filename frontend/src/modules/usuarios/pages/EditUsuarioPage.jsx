import React, { useState, useEffect } from 'react';
import { usuarioService } from '../services/usuarioService';
import { useNavigate, useParams } from 'react-router-dom';
import { FiSave, FiX } from 'react-icons/fi';
import styles from '../../../styles/form.module.css';  // Usa la hoja de estilos compartida
import { USUARIO_ROUTES } from '../../../utils/routePaths';

const EditUsuarioPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    nombreUsuario: '',
    contraseña: '',
    rol: 'recepcionista',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchUsuario = async () => {
      try {
        setFetching(true);
        const response = await usuarioService.getUsuarioById(id);
        setFormData({
          nombreUsuario: response.data.nombreUsuario,
          contraseña: '',
          rol: response.data.rol,
        });
      } catch (err) {
        console.error('Error al cargar el usuario:', err);
        alert('No se pudieron cargar los datos del usuario.');
      } finally {
        setFetching(false);
      }
    };

    fetchUsuario();
  }, [id]);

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
      const dataToUpdate = { ...formData };
      if (!dataToUpdate.contraseña) {
        delete dataToUpdate.contraseña; // Si no se cambia, no enviar
      }

      await usuarioService.updateUsuario(id, dataToUpdate);
      navigate(USUARIO_ROUTES.LIST);
    } catch (err) {
      setError(err.message || 'Error al actualizar usuario');
      console.error('Error al actualizar usuario:', err);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="container mx-auto p-4 max-w-2xl">
        <p>Cargando usuario...</p>
      </div>
    );
  }

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h1 className={styles.formTitle}>Editar Usuario</h1>
        <p className={styles.formSubtitle}>Modifique los datos del usuario</p>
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
            <label htmlFor="contraseña" className={styles.label}>
              Nueva Contraseña (opcional)
            </label>
            <input
              id="contraseña"
              name="contraseña"
              type="password"
              placeholder="Dejar en blanco para no cambiar"
              value={formData.contraseña}
              onChange={handleChange}
              className={styles.input}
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
            {loading ? 'Actualizando...' : <><FiSave /> Actualizar Usuario</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUsuarioPage;
