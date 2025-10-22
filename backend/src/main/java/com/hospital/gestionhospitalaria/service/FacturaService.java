package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.dto.FacturaDTO;
import com.hospital.gestionhospitalaria.entity.Factura;
import java.util.List;
import java.util.Optional;

public interface FacturaService {
    List<Factura> findAll();
    Optional<Factura> findById(Integer id);

    Factura save(FacturaDTO facturaDTO);
    Factura update(Integer id, FacturaDTO facturaDTO);
    void deleteById(Integer id);
}