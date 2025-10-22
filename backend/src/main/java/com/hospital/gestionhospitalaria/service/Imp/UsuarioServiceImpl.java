package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.entity.Usuario;
import com.hospital.gestionhospitalaria.repository.UsuarioRepository;
import com.hospital.gestionhospitalaria.service.UsuarioService;
import org.springframework.security.crypto.password.PasswordEncoder; // <-- 1. IMPORTA PasswordEncoder
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder; // <-- 2. AÑADE EL CAMPO

    // 3. ACTUALIZA EL CONSTRUCTOR PARA RECIBIR EL PasswordEncoder
    public UsuarioServiceImpl(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public List<Usuario> findAll() { return usuarioRepository.findAll(); }

    @Override
    public Optional<Usuario> findById(Integer id) { return usuarioRepository.findById(id); }

    @Override
    public Usuario save(Usuario usuario) {
        // 4. ENCRIPTA LA CONTRASEÑA ANTES DE GUARDAR UN NUEVO USUARIO
        usuario.setContraseña(passwordEncoder.encode(usuario.getContraseña()));
        return usuarioRepository.save(usuario);
    }

    @Override
    public Usuario update(Integer id, Usuario usuarioDetalles) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado con ID: " + id));

        usuario.setNombreUsuario(usuarioDetalles.getNombreUsuario());
        usuario.setRol(usuarioDetalles.getRol());

        // 5. SI SE PROPORCIONA UNA NUEVA CONTRASEÑA, TAMBIÉN SE ENCRIPTA
        if (usuarioDetalles.getContraseña() != null && !usuarioDetalles.getContraseña().isEmpty()) {
            usuario.setContraseña(passwordEncoder.encode(usuarioDetalles.getContraseña()));
        }

        return usuarioRepository.save(usuario);
    }

    @Override
    public void deleteById(Integer id) {
        if (!usuarioRepository.existsById(id)) {
            throw new RuntimeException("No se puede eliminar. Usuario no encontrado con ID: " + id);
        }
        usuarioRepository.deleteById(id);
    }
}