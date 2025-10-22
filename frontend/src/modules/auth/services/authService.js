import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

class AuthService {
    constructor() {
        // Ya no necesitamos inicializar interceptores aquí
        // porque lo manejamos en api.js
    }

    setSession(token, userData) {
        console.log('Intentando guardar sesión...', { token: !!token, userData });

        if (!token) {
            console.error('Token no proporcionado');
            return false;
        }

        if (!userData || typeof userData !== 'object') {
            console.error('Datos de usuario inválidos');
            return false;
        }

        try {
            // Asegurarnos de que tenemos al menos los campos básicos
            const userDataToStore = {
                ...userData,
                nombreUsuario: userData.nombreUsuario || userData.username || 'unknown',
                rol: userData.rol || userData.role || 'user'
            };

            // Guardar en localStorage
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userDataToStore));
            
            // Ya no necesitamos configurar axios aquí
            // porque lo manejamos en api.js
            console.log('Sesión guardada correctamente');
            return true;
        } catch (error) {
            console.error('Error al guardar la sesión:', error);
            this.clearSession();
            return false;
        }
    }

    clearSession() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];
    }

    async login(nombreUsuario, contraseña) {
        try {
            // Limpiar cualquier sesión anterior
            this.clearSession();

            console.log('Enviando solicitud de login...');
            const response = await axios.post(`${API_URL}/auth/login`, {
                nombreUsuario,
                contraseña
            });

            console.log('Respuesta completa del servidor:', {
                status: response.status,
                headers: response.headers,
                data: response.data,
                dataType: typeof response.data,
                dataKeys: Object.keys(response.data || {})
            });

            const { data } = response;
            
            if (!data) {
                throw new Error('Respuesta vacía del servidor');
            }

            // Basándonos en el modelo de Usuario de la API
            const token = data.token;
            console.log('Token encontrado:', { 
                token,
                tieneToken: !!token,
                tipoToken: typeof token
            });

            if (!token) {
                throw new Error('Token no encontrado en la respuesta');
            }

            // Extraer datos de usuario según el modelo de la API
            let userData = {
                idUsuario: data.idUsuario,
                nombreUsuario: data.nombreUsuario,
                rol: data.rol
            };

            console.log('Datos de usuario extraídos del modelo:', {
                userData,
                tipo: typeof userData,
                propiedades: Object.keys(userData)
            });

            // Si no tenemos los datos en la raíz, buscar en user o usuario
            if (!userData.nombreUsuario) {
                const possibleUserData = data.usuario || data.user;
                if (possibleUserData) {
                    userData = {
                        idUsuario: possibleUserData.idUsuario,
                        nombreUsuario: possibleUserData.nombreUsuario,
                        rol: possibleUserData.rol
                    };
                }
            }

            console.log('Datos de usuario finales:', {
                userData,
                propiedades: Object.keys(userData),
                valores: {
                    idUsuario: userData.idUsuario,
                    nombreUsuario: userData.nombreUsuario,
                    rol: userData.rol
                }
            });

            // Si no tenemos nombreUsuario pero tenemos el que se usó para login
            if (!userData.nombreUsuario && nombreUsuario) {
                console.log('Usando nombreUsuario del login:', nombreUsuario);
                userData.nombreUsuario = nombreUsuario;
            }

            // Verificar datos mínimos según el modelo de Usuario
            if (!userData.nombreUsuario) {
                console.error('Datos de usuario insuficientes:', userData);
                throw new Error('Datos de usuario incompletos en la respuesta');
            }

            // Asegurar que tengamos un rol por defecto si no se especifica
            if (!userData.rol) {
                userData.rol = 'USER';
            }

            // Guardar datos de sesión
            const sessionSaved = this.setSession(token, userData);
            if (!sessionSaved) {
                throw new Error('Error al guardar la sesión');
            }

            console.log('Sesión guardada exitosamente');
            return { token, usuario: userData };
        } catch (error) {
            this.clearSession();
            console.error('Error en login:', error);
            throw error;
        }
    }

    logout() {
        this.clearSession();
        window.location.href = '/login';
    }

    getToken() {
        return localStorage.getItem('token');
    }

    getCurrentUser() {
        try {
            const userStr = localStorage.getItem('user');
            return userStr ? JSON.parse(userStr) : null;
        } catch (error) {
            console.error('Error al obtener usuario:', error);
            this.clearSession();
            return null;
        }
    }

    hasRole(requiredRole) {
        const user = this.getCurrentUser();
        return user?.rol === requiredRole;
    }

    isAuthenticated() {
        try {
            const token = this.getToken();
            const user = this.getCurrentUser();

            if (!token || !user) {
                return false;
            }

            return true;
        } catch (error) {
            console.error('Error al verificar autenticación:', error);
            return false;
        }
    }
}

export const authService = new AuthService();