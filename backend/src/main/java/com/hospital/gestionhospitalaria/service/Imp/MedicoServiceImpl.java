package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.entity.Medico;
import com.hospital.gestionhospitalaria.repository.MedicoRepository;
import com.hospital.gestionhospitalaria.service.MedicoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MedicoServiceImpl implements MedicoService {

    @Autowired
    private MedicoRepository medicoRepository;

    @Override
    public List<Medico> findAll() {
        return medicoRepository.findAll();
    }

    @Override
    public Optional<Medico> findById(Integer id) {
        return medicoRepository.findById(id);
    }

    @Override
    public Medico save(Medico medico) {
        return medicoRepository.save(medico);
    }

    @Override
    public void deleteById(Integer id) {
        medicoRepository.deleteById(id);
    }
}