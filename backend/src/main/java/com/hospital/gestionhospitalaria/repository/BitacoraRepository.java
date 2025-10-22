package com.hospital.gestionhospitalaria.repository;

import com.hospital.gestionhospitalaria.entity.Bitacora;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BitacoraRepository extends JpaRepository<Bitacora, Integer> {}