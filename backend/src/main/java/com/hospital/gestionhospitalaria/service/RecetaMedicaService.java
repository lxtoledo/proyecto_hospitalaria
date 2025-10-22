package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.dto.RecetaMedicaDTO;
import com.hospital.gestionhospitalaria.entity.RecetaMedica;
import java.util.List;
import java.util.Optional;

public interface RecetaMedicaService {
    List<RecetaMedica> findAll();
    Optional<RecetaMedica> findById(Integer id);
    RecetaMedica save(RecetaMedicaDTO recetaMedicaDTO);
}