import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

// Función auxiliar para manejar el almacenamiento local
const storage = {
    setToken: (token) => localStorage.setItem('token', token),
    getToken: () => localStorage.getItem('token'),
    setUser: (user) => localStorage.setItem('user', JSON.stringify(user)),
    getUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },
    clear: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
};

class AuthService {
    constructor() {
        // Configurar interceptor para agregar el token a todas las peticiones
        axios.interceptors.request.use(
            (config) => {
                const token = this.getToken();
                if (token) {
                    config.headers['Authorization'] = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );
    class AuthService {
    constructor() {
        // Configurar interceptor para agregar el token a todas las peticiones
        axios.interceptors.request.use(
            (config) => {
                const token = this.getToken();
                if (token) {
                    config.headers['Authorization'] = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );
    }

    async login(nombreUsuario, contraseña) {
        try {
            console.log('Iniciando login para usuario:', nombreUsuario);
            
            const response = await axios.post(`${API_URL}/auth/login`, {
                nombreUsuario,
                contraseña
            });
            
            console.log('Respuesta completa del servidor:', {
                status: response.status,
                data: response.data
            });

            // Verificar la estructura de la respuesta
            if (!data) {
                throw new Error('La respuesta está vacía');
            }

            // Extraer token y datos de usuario
            const token = data.token;
            const userData = data.usuario || data.user;

            console.log('Datos extraídos:', { 
                tieneToken: !!token, 
                tieneUsuario: !!userData,
                datosUsuario: userData 
            });

            if (!token || !userData) {
                throw new Error(`Respuesta incompleta: ${!token ? 'falta token' : 'faltan datos de usuario'}`);
            }

            // Limpiar localStorage antes de guardar nuevos datos
            localStorage.clear();

            // Guardar token
            localStorage.setItem('token', token);
            console.log('Token guardado:', !!localStorage.getItem('token'));

            // Guardar usuario
            const userStr = JSON.stringify(userData);
            localStorage.setItem('user', userStr);
            console.log('Usuario guardado:', !!localStorage.getItem('user'));

            // Verificar que se guardaron los datos
            const savedToken = localStorage.getItem('token');
            const savedUser = localStorage.getItem('user');
            console.log('Verificación de datos guardados:', {
                tokenGuardado: !!savedToken,
                usuarioGuardado: !!savedUser,
                datosUsuarioGuardados: savedUser ? JSON.parse(savedUser) : null
            });

            // Configurar axios
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            return {
                ...data,
                token,
                usuario: userData
            };
        } catch (error) {
            console.error('Error en login:', error);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            throw error;
        }
            } else {
                console.error('Token no encontrado en la respuesta');
                throw new Error('No se recibió el token de autenticación');
            }
        } catch (error) {
            console.error('Error durante el login:', error);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            delete axios.defaults.headers.common['Authorization'];
            throw error;
        }
    }

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    }

    getToken() {
        return localStorage.getItem('token');
    }

    getCurrentUser() {
        try {
            const userStr = localStorage.getItem('user');
            console.log('Datos de usuario en localStorage:', userStr ? 'encontrados' : 'no encontrados');
            
            if (!userStr) {
                console.log('No se encontraron datos de usuario en localStorage');
                return null;
            }
            
            const user = JSON.parse(userStr);
            
            // Validar que el objeto usuario tenga la estructura esperada
            if (!user || typeof user !== 'object') {
                console.error('Datos de usuario inválidos');
                this.logout();
                return null;
            }
            
            console.log('Usuario recuperado:', {
                id: user.id,
                username: user.nombreUsuario,
                hasRole: !!user.rol
            });
            
            return user;
        } catch (error) {
            console.error('Error al obtener datos del usuario:', error);
            this.logout();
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
            
            console.log('Estado de autenticación:', {
                tokenExists: !!token,
                userExists: !!user,
                tokenValue: token ? `${token.substring(0, 10)}...` : null,
                userData: user ? { id: user.id, username: user.nombreUsuario } : null
            });
            
            if (!token || !user) {
                console.log('Falta token o datos de usuario');
                return false;
            }
            
            // Verificar que el token sea válido (al menos tenga el formato correcto)
            if (typeof token !== 'string' || token.length < 10) {
                console.log('Token inválido');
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