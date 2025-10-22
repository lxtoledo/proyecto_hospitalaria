package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.dto.HospitalizacionDTO;
import com.hospital.gestionhospitalaria.entity.Hospitalizacion;
import java.util.List;
import java.util.Optional;

public interface HospitalizacionService {
    List<Hospitalizacion> findAll();
    Optional<Hospitalizacion> findById(Integer id);
    Hospitalizacion save(HospitalizacionDTO hospitalizacionDTO);
    void deleteById(Integer id);
}