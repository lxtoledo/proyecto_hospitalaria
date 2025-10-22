package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.dto.HospitalizacionDTO;
import com.hospital.gestionhospitalaria.entity.Habitacion;
import com.hospital.gestionhospitalaria.entity.Hospitalizacion;
import com.hospital.gestionhospitalaria.entity.Paciente;
import com.hospital.gestionhospitalaria.repository.HabitacionRepository;
import com.hospital.gestionhospitalaria.repository.HospitalizacionRepository;
import com.hospital.gestionhospitalaria.repository.PacienteRepository;
import com.hospital.gestionhospitalaria.service.HospitalizacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class HospitalizacionServiceImpl implements HospitalizacionService {

    @Autowired private HospitalizacionRepository hospitalizacionRepository;
    @Autowired private PacienteRepository pacienteRepository;
    @Autowired private HabitacionRepository habitacionRepository;

    @Override
    public List<Hospitalizacion> findAll() { return hospitalizacionRepository.findAll(); }

    @Override
    public Optional<Hospitalizacion> findById(Integer id) { return hospitalizacionRepository.findById(id); }

    @Override
    public Hospitalizacion save(HospitalizacionDTO dto) {
        Paciente paciente = pacienteRepository.findById(dto.getIdPaciente())
                .orElseThrow(() -> new RuntimeException("Paciente no encontrado"));

        Habitacion habitacion = habitacionRepository.findById(dto.getIdHabitacion())
                .orElseThrow(() -> new RuntimeException("Habitación no encontrada"));

        Hospitalizacion hosp = new Hospitalizacion();
        hosp.setPaciente(paciente);
        hosp.setHabitacion(habitacion);
        hosp.setFechaIngreso(dto.getFechaIngreso());
        hosp.setFechaAlta(dto.getFechaAlta());
        hosp.setDiagnosticoIngreso(dto.getDiagnosticoIngreso());
        hosp.setEstado(dto.getEstado());

        return hospitalizacionRepository.save(hosp);
    }

    @Override
    public void deleteById(Integer id) { hospitalizacionRepository.deleteById(id); }
}