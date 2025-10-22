package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.dto.DetalleRecetaDTO;
import com.hospital.gestionhospitalaria.dto.RecetaMedicaDTO;
import com.hospital.gestionhospitalaria.entity.Consulta;
import com.hospital.gestionhospitalaria.entity.DetalleReceta;
import com.hospital.gestionhospitalaria.entity.RecetaMedica;
import com.hospital.gestionhospitalaria.repository.ConsultaRepository;
import com.hospital.gestionhospitalaria.repository.RecetaMedicaRepository;
import com.hospital.gestionhospitalaria.service.RecetaMedicaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class RecetaMedicaServiceImpl implements RecetaMedicaService {

    // 1. Las variables ahora son 'private final' y no llevan @Autowired
    private final RecetaMedicaRepository recetaMedicaRepository;
    private final ConsultaRepository consultaRepository;

    // 2. Se crea un constructor para inyectar las dependencias
    @Autowired
    public RecetaMedicaServiceImpl(RecetaMedicaRepository recetaMedicaRepository, ConsultaRepository consultaRepository) {
        this.recetaMedicaRepository = recetaMedicaRepository;
        this.consultaRepository = consultaRepository;
    }

    @Override
    public List<RecetaMedica> findAll() {
        return recetaMedicaRepository.findAll();
    }

    @Override
    public Optional<RecetaMedica> findById(Integer id) {
        return recetaMedicaRepository.findById(id);
    }

    @Override
    @Transactional
    public RecetaMedica save(RecetaMedicaDTO recetaMedicaDTO) {
        Consulta consulta = consultaRepository.findById(recetaMedicaDTO.getIdConsulta())
                .orElseThrow(() -> new RuntimeException("Consulta no encontrada con ID: " + recetaMedicaDTO.getIdConsulta()));

        RecetaMedica recetaMedica = new RecetaMedica();
        recetaMedica.setConsulta(consulta);
        recetaMedica.setIndicaciones(recetaMedicaDTO.getIndicaciones());

        List<DetalleReceta> detalles = recetaMedicaDTO.getDetalles().stream().map(detalleDTO -> {
            DetalleReceta detalle = new DetalleReceta();
            detalle.setMedicamento(detalleDTO.getMedicamento());
            detalle.setDosis(detalleDTO.getDosis());
            detalle.setFrecuencia(detalleDTO.getFrecuencia());
            detalle.setDuracion(detalleDTO.getDuracion());
            detalle.setRecetaMedica(recetaMedica); // Enlazar el detalle con la receta
            return detalle;
        }).collect(Collectors.toList());

        recetaMedica.getDetalles().addAll(detalles);

        return recetaMedicaRepository.save(recetaMedica);
    }
}