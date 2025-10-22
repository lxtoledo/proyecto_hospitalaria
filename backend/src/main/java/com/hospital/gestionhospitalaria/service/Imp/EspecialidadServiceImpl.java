package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.entity.Especialidad;
import com.hospital.gestionhospitalaria.repository.EspecialidadRepository;
import com.hospital.gestionhospitalaria.service.EspecialidadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class EspecialidadServiceImpl implements EspecialidadService {

    @Autowired
    private EspecialidadRepository especialidadRepository;

    @Override
    public List<Especialidad> findAll() {
        return especialidadRepository.findAll();
    }

    @Override
    public Optional<Especialidad> findById(Integer id) {
        return especialidadRepository.findById(id);
    }

    @Override
    public Especialidad save(Especialidad especialidad) {
        return especialidadRepository.save(especialidad);
    }

    @Override
    public void deleteById(Integer id) {
        especialidadRepository.deleteById(id);
    }
}