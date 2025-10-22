package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.dto.DiagnosticoDTO;
import com.hospital.gestionhospitalaria.entity.Diagnostico;
import java.util.List;
import java.util.Optional;

public interface DiagnosticoService {
    List<Diagnostico> findAll();
    Optional<Diagnostico> findById(Integer id);
    Diagnostico save(DiagnosticoDTO diagnosticoDTO);
    void deleteById(Integer id);
}