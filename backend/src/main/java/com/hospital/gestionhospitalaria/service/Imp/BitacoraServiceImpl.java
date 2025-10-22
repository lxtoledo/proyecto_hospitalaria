package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.dto.BitacoraDTO;
import com.hospital.gestionhospitalaria.entity.Bitacora;
import com.hospital.gestionhospitalaria.entity.Usuario;
import com.hospital.gestionhospitalaria.repository.BitacoraRepository;
import com.hospital.gestionhospitalaria.repository.UsuarioRepository;
import com.hospital.gestionhospitalaria.service.BitacoraService;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class BitacoraServiceImpl implements BitacoraService {

    private final BitacoraRepository bitacoraRepository;
    private final UsuarioRepository usuarioRepository;

    public BitacoraServiceImpl(BitacoraRepository bitacoraRepository, UsuarioRepository usuarioRepository) {
        this.bitacoraRepository = bitacoraRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public List<Bitacora> findAll() {
        return bitacoraRepository.findAll();
    }

    @Override
    public Bitacora save(BitacoraDTO bitacoraDTO) {
        Usuario usuario = usuarioRepository.findById(bitacoraDTO.getIdUsuario())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Bitacora bitacora = new Bitacora();
        bitacora.setUsuario(usuario);
        bitacora.setAccion(bitacoraDTO.getAccion());
        bitacora.setFechaHora(LocalDateTime.now()); // Se establece la fecha y hora actual

        return bitacoraRepository.save(bitacora);
    }
}