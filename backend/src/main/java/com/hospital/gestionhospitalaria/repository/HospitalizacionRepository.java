package com.hospital.gestionhospitalaria.repository;

import com.hospital.gestionhospitalaria.entity.Hospitalizacion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HospitalizacionRepository extends JpaRepository<Hospitalizacion, Integer> {
}