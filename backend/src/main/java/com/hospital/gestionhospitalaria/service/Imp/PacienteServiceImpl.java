// 1. Cambia esta línea para que coincida con la nueva ubicación de la carpeta
package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.entity.Paciente;
import com.hospital.gestionhospitalaria.repository.PacienteRepository;
// 2. Asegúrate de importar la interfaz desde el paquete padre
import com.hospital.gestionhospitalaria.service.PacienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PacienteServiceImpl implements PacienteService {

    @Autowired
    private PacienteRepository pacienteRepository;

    @Override
    public List<Paciente> findAll() {
        return pacienteRepository.findAll();
    }

    @Override
    public Optional<Paciente> findById(Integer id) {
        return pacienteRepository.findById(id);
    }

    @Override
    public Paciente save(Paciente paciente) {
        return pacienteRepository.save(paciente);
    }

    @Override
    public void deleteById(Integer id) {
        pacienteRepository.deleteById(id);
    }
}