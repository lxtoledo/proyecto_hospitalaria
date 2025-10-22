package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.dto.CitaDTO;
import com.hospital.gestionhospitalaria.entity.Cita;
import com.hospital.gestionhospitalaria.entity.Medico;
import com.hospital.gestionhospitalaria.entity.Paciente;
import com.hospital.gestionhospitalaria.repository.CitaRepository;
import com.hospital.gestionhospitalaria.repository.MedicoRepository;
import com.hospital.gestionhospitalaria.repository.PacienteRepository;
import com.hospital.gestionhospitalaria.service.CitaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CitaServiceImpl implements CitaService {

    @Autowired private CitaRepository citaRepository;
    @Autowired private PacienteRepository pacienteRepository;
    @Autowired private MedicoRepository medicoRepository;

    @Override
    public List<Cita> findAll() { return citaRepository.findAll(); }

    @Override
    public Optional<Cita> findById(Integer id) { return citaRepository.findById(id); }

    @Override
    public Cita save(CitaDTO citaDTO) {
        Paciente paciente = pacienteRepository.findById(citaDTO.getIdPaciente())
                .orElseThrow(() -> new RuntimeException("Paciente no encontrado con ID: " + citaDTO.getIdPaciente()));

        Medico medico = medicoRepository.findById(citaDTO.getIdMedico())
                .orElseThrow(() -> new RuntimeException("Médico no encontrado con ID: " + citaDTO.getIdMedico()));

        Cita cita = new Cita();
        cita.setPaciente(paciente);
        cita.setMedico(medico);
        cita.setFecha(citaDTO.getFecha());
        cita.setHora(citaDTO.getHora());
        cita.setMotivo(citaDTO.getMotivo());
        cita.setEstado(citaDTO.getEstado());

        return citaRepository.save(cita);
    }

    @Override
    public Cita update(Integer id, CitaDTO citaDTO) {
        Cita citaExistente = citaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cita no encontrada con ID: " + id));

        Paciente paciente = pacienteRepository.findById(citaDTO.getIdPaciente())
                .orElseThrow(() -> new RuntimeException("Paciente no encontrado con ID: " + citaDTO.getIdPaciente()));

        Medico medico = medicoRepository.findById(citaDTO.getIdMedico())
                .orElseThrow(() -> new RuntimeException("Médico no encontrado con ID: " + citaDTO.getIdMedico()));

        citaExistente.setPaciente(paciente);
        citaExistente.setMedico(medico);
        citaExistente.setFecha(citaDTO.getFecha());
        citaExistente.setHora(citaDTO.getHora());
        citaExistente.setMotivo(citaDTO.getMotivo());
        citaExistente.setEstado(citaDTO.getEstado());

        return citaRepository.save(citaExistente);
    }

    @Override
    public void deleteById(Integer id) {
        if (!citaRepository.existsById(id)) {
            throw new RuntimeException("No se puede eliminar. Cita no encontrada con ID: " + id);
        }
        citaRepository.deleteById(id);
    }
}