package com.hospital.gestionhospitalaria.controller;

import com.hospital.gestionhospitalaria.dto.HospitalizacionDTO;
import com.hospital.gestionhospitalaria.entity.Hospitalizacion;
import com.hospital.gestionhospitalaria.service.HospitalizacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/hospitalizaciones")
public class HospitalizacionController {

    @Autowired
    private HospitalizacionService hospitalizacionService;

    @GetMapping
    public List<Hospitalizacion> listarTodos() { return hospitalizacionService.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Hospitalizacion> obtenerPorId(@PathVariable Integer id) {
        return hospitalizacionService.findById(id)
                .map(h -> new ResponseEntity<>(h, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<?> crear(@RequestBody HospitalizacionDTO dto) {
        try {
            Hospitalizacion nueva = hospitalizacionService.save(dto);
            return new ResponseEntity<>(nueva, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        hospitalizacionService.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}