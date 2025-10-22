package com.hospital.gestionhospitalaria.service;

import com.hospital.gestionhospitalaria.entity.Habitacion;
import java.util.List;
import java.util.Optional;

public interface HabitacionService {
    List<Habitacion> findAll();
    Optional<Habitacion> findById(Integer id);
    Habitacion save(Habitacion habitacion);
    void deleteById(Integer id);
}