package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.dto.CitaDTO;
import com.hospital.gestionhospitalaria.entity.Cita;
import java.util.List;
import java.util.Optional;

public interface CitaService {
    List<Cita> findAll();
    Optional<Cita> findById(Integer id);
    Cita save(CitaDTO citaDTO);
    Cita update(Integer id, CitaDTO citaDTO);
    void deleteById(Integer id);
}