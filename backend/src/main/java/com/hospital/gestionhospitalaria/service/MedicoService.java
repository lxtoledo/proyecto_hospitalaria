package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.entity.Medico;
import java.util.List;
import java.util.Optional;

public interface MedicoService {
    List<Medico> findAll();
    Optional<Medico> findById(Integer id);
    Medico save(Medico medico);
    void deleteById(Integer id);
}