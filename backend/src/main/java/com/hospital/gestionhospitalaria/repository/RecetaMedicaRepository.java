package com.hospital.gestionhospitalaria.repository;

import com.hospital.gestionhospitalaria.entity.RecetaMedica;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RecetaMedicaRepository extends JpaRepository<RecetaMedica, Integer> {
}