package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.dto.BitacoraDTO;
import com.hospital.gestionhospitalaria.entity.Bitacora;
import java.util.List;

public interface BitacoraService {
    List<Bitacora> findAll();
    Bitacora save(BitacoraDTO bitacoraDTO);
}