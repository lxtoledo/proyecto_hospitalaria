package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.entity.Paciente;
import java.util.List;
import java.util.Optional;

public interface PacienteService {
    List<Paciente> findAll();
    Optional<Paciente> findById(Integer id);
    Paciente save(Paciente paciente);
    void deleteById(Integer id);
}