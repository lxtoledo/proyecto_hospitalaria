package com.hospital.gestionhospitalaria.repository;

import com.hospital.gestionhospitalaria.entity.Factura;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FacturaRepository extends JpaRepository<Factura, Integer> {}