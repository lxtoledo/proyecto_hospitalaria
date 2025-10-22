package com.hospital.gestionhospitalaria.controller;

import com.hospital.gestionhospitalaria.entity.Medico;
import com.hospital.gestionhospitalaria.service.MedicoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicos")
public class MedicoController {

    @Autowired
    private MedicoService medicoService;

    @GetMapping
    public List<Medico> listarTodos() {
        return medicoService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Medico> obtenerPorId(@PathVariable Integer id) {
        return medicoService.findById(id)
                .map(medico -> new ResponseEntity<>(medico, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<Medico> crear(@RequestBody Medico medico) {
        Medico nuevoMedico = medicoService.save(medico);
        return new ResponseEntity<>(nuevoMedico, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Medico> actualizar(@PathVariable Integer id, @RequestBody Medico medicoDetalles) {
        return medicoService.findById(id)
                .map(medico -> {
                    medico.setNombres(medicoDetalles.getNombres());
                    medico.setApellidos(medicoDetalles.getApellidos());
                    medico.setColegiatura(medicoDetalles.getColegiatura());
                    medico.setTelefono(medicoDetalles.getTelefono());
                    medico.setCorreo(medicoDetalles.getCorreo());
                    medico.setEstado(medicoDetalles.getEstado());
                    Medico medicoActualizado = medicoService.save(medico);
                    return new ResponseEntity<>(medicoActualizado, HttpStatus.OK);
                })
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        return medicoService.findById(id)
                .map(medico -> {
                    medicoService.deleteById(id);
                    return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
                })
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }
}