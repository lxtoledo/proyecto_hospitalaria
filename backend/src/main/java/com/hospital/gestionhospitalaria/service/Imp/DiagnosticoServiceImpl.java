package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.dto.DiagnosticoDTO;
import com.hospital.gestionhospitalaria.entity.Consulta;
import com.hospital.gestionhospitalaria.entity.Diagnostico;
import com.hospital.gestionhospitalaria.repository.ConsultaRepository;
import com.hospital.gestionhospitalaria.repository.DiagnosticoRepository;
import com.hospital.gestionhospitalaria.service.DiagnosticoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DiagnosticoServiceImpl implements DiagnosticoService {

    @Autowired private DiagnosticoRepository diagnosticoRepository;
    @Autowired private ConsultaRepository consultaRepository;

    @Override
    public List<Diagnostico> findAll() {
        return diagnosticoRepository.findAll();
    }

    @Override
    public Optional<Diagnostico> findById(Integer id) {
        return diagnosticoRepository.findById(id);
    }

    @Override
    public Diagnostico save(DiagnosticoDTO diagnosticoDTO) {
        Consulta consulta = consultaRepository.findById(diagnosticoDTO.getIdConsulta())
                .orElseThrow(() -> new RuntimeException("Consulta no encontrada con ID: " + diagnosticoDTO.getIdConsulta()));

        Diagnostico diagnostico = new Diagnostico();
        diagnostico.setConsulta(consulta);
        diagnostico.setDescripcion(diagnosticoDTO.getDescripcion());
        diagnostico.setTipo(diagnosticoDTO.getTipo());

        return diagnosticoRepository.save(diagnostico);
    }

    @Override
    public void deleteById(Integer id) {
        diagnosticoRepository.deleteById(id);
    }
}