package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.dto.ConsultaDTO;
import com.hospital.gestionhospitalaria.entity.Consulta;
import java.util.List;
import java.util.Optional;

public interface ConsultaService {
    List<Consulta> findAll();
    Optional<Consulta> findById(Integer id);
    Consulta save(ConsultaDTO consultaDTO);
    Consulta update(Integer id, ConsultaDTO consultaDTO); // <-- Añade esta línea
    void deleteById(Integer id);
}