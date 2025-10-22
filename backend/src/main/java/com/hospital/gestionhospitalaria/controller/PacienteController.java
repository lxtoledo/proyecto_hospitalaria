package com.hospital.gestionhospitalaria.controller;

import com.hospital.gestionhospitalaria.entity.Paciente;
import com.hospital.gestionhospitalaria.service.PacienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pacientes")
public class PacienteController {

    @Autowired
    private PacienteService pacienteService;

    @GetMapping
    public List<Paciente> listarTodos() {
        return pacienteService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Paciente> obtenerPorId(@PathVariable Integer id) {
        return pacienteService.findById(id)
                .map(paciente -> new ResponseEntity<>(paciente, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<Paciente> crear(@RequestBody Paciente paciente) {
        Paciente nuevoPaciente = pacienteService.save(paciente);
        return new ResponseEntity<>(nuevoPaciente, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Paciente> actualizar(@PathVariable Integer id, @RequestBody Paciente pacienteDetalles) {
        return pacienteService.findById(id)
                .map(paciente -> {
                    paciente.setNombres(pacienteDetalles.getNombres());
                    paciente.setApellidos(pacienteDetalles.getApellidos());
                    paciente.setDni(pacienteDetalles.getDni());
                    paciente.setDireccion(pacienteDetalles.getDireccion());
                    paciente.setTelefono(pacienteDetalles.getTelefono());
                    paciente.setCorreo(pacienteDetalles.getCorreo());
                    paciente.setEstado(pacienteDetalles.getEstado());
                    // ... puedes actualizar más campos si lo deseas
                    Paciente pacienteActualizado = pacienteService.save(paciente);
                    return new ResponseEntity<>(pacienteActualizado, HttpStatus.OK);
                })
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        return pacienteService.findById(id)
                .map(paciente -> {
                    pacienteService.deleteById(id);
                    return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
                })
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }
}