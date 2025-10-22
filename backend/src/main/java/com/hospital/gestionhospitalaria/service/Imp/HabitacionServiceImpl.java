package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.entity.Habitacion;
import com.hospital.gestionhospitalaria.repository.HabitacionRepository;
import com.hospital.gestionhospitalaria.service.HabitacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class HabitacionServiceImpl implements HabitacionService {

    @Autowired
    private HabitacionRepository habitacionRepository;

    @Override
    public List<Habitacion> findAll() { return habitacionRepository.findAll(); }

    @Override
    public Optional<Habitacion> findById(Integer id) { return habitacionRepository.findById(id); }

    @Override
    public Habitacion save(Habitacion habitacion) { return habitacionRepository.save(habitacion); }

    @Override
    public void deleteById(Integer id) { habitacionRepository.deleteById(id); }
}