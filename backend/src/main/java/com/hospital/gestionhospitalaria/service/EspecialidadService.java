package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.entity.Especialidad;
import java.util.List;
import java.util.Optional;

public interface EspecialidadService {
    List<Especialidad> findAll();
    Optional<Especialidad> findById(Integer id);
    Especialidad save(Especialidad especialidad);
    void deleteById(Integer id);
}