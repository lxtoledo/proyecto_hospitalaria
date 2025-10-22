package com.hospital.gestionhospitalaria.repository;

import com.hospital.gestionhospitalaria.entity.Medico;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MedicoRepository extends JpaRepository<Medico, Integer> {
}