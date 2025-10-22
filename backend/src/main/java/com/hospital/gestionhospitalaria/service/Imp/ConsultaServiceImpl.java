package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.dto.ConsultaDTO;
import com.hospital.gestionhospitalaria.entity.*;
import com.hospital.gestionhospitalaria.repository.*;
import com.hospital.gestionhospitalaria.service.ConsultaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ConsultaServiceImpl implements ConsultaService {

    @Autowired private ConsultaRepository consultaRepository;
    @Autowired private CitaRepository citaRepository;
    @Autowired private MedicoRepository medicoRepository;
    @Autowired private PacienteRepository pacienteRepository;

    @Override public List<Consulta> findAll() { return consultaRepository.findAll(); }
    @Override public Optional<Consulta> findById(Integer id) { return consultaRepository.findById(id); }

    @Override
    public Consulta save(ConsultaDTO dto) {
        Cita cita = citaRepository.findById(dto.getIdCita()).orElseThrow(() -> new RuntimeException("Cita no encontrada"));
        Medico medico = medicoRepository.findById(dto.getIdMedico()).orElseThrow(() -> new RuntimeException("Médico no encontrado"));
        Paciente paciente = pacienteRepository.findById(dto.getIdPaciente()).orElseThrow(() -> new RuntimeException("Paciente no encontrado"));

        Consulta consulta = new Consulta();
        consulta.setCita(cita);
        consulta.setMedico(medico);
        consulta.setPaciente(paciente);
        consulta.setFecha(dto.getFecha());
        consulta.setHora(dto.getHora());
        consulta.setMotivoConsulta(dto.getMotivoConsulta());
        consulta.setObservaciones(dto.getObservaciones());

        return consultaRepository.save(consulta);
    }

    @Override
    public Consulta update(Integer id, ConsultaDTO dto) {
        Consulta consultaExistente = consultaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Consulta no encontrada con ID: " + id));

        Cita cita = citaRepository.findById(dto.getIdCita()).orElseThrow(() -> new RuntimeException("Cita no encontrada"));
        Medico medico = medicoRepository.findById(dto.getIdMedico()).orElseThrow(() -> new RuntimeException("Médico no encontrado"));
        Paciente paciente = pacienteRepository.findById(dto.getIdPaciente()).orElseThrow(() -> new RuntimeException("Paciente no encontrado"));

        consultaExistente.setCita(cita);
        consultaExistente.setMedico(medico);
        consultaExistente.setPaciente(paciente);
        consultaExistente.setFecha(dto.getFecha());
        consultaExistente.setHora(dto.getHora());
        consultaExistente.setMotivoConsulta(dto.getMotivoConsulta());
        consultaExistente.setObservaciones(dto.getObservaciones());

        return consultaRepository.save(consultaExistente);
    }

    @Override
    public void deleteById(Integer id) {
        if (!consultaRepository.existsById(id)) {
            throw new RuntimeException("No se puede eliminar. Consulta no encontrada con ID: " + id);
        }
        consultaRepository.deleteById(id);
    }
}