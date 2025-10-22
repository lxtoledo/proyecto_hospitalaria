package com.hospital.gestionhospitalaria.repository;
import com.hospital.gestionhospitalaria.entity.Consulta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ConsultaRepository extends JpaRepository<Consulta, Integer> {}