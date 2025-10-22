package com.hospital.gestionhospitalaria.repository;

import com.hospital.gestionhospitalaria.entity.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PacienteRepository extends JpaRepository<Paciente, Integer> {
    // Con solo extender JpaRepository, ya tenemos los métodos:
    // save(), findById(), findAll(), deleteById(), etc.
    // ¡No necesitamos escribir nada más aquí por ahora!
}