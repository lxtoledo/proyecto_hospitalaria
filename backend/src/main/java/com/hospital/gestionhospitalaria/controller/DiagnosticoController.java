package com.hospital.gestionhospitalaria.controller;

import com.hospital.gestionhospitalaria.dto.DiagnosticoDTO;
import com.hospital.gestionhospitalaria.entity.Diagnostico;
import com.hospital.gestionhospitalaria.service.DiagnosticoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/diagnosticos")
public class DiagnosticoController {

    @Autowired
    private DiagnosticoService diagnosticoService;

    @GetMapping
    public List<Diagnostico> listarTodos() {
        return diagnosticoService.findAll();
    }

    @PostMapping
    public ResponseEntity<?> crear(@RequestBody DiagnosticoDTO diagnosticoDTO) {
        try {
            Diagnostico nuevoDiagnostico = diagnosticoService.save(diagnosticoDTO);
            return new ResponseEntity<>(nuevoDiagnostico, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    // Aquí puedes agregar los otros endpoints (GET por ID, PUT, DELETE) si los necesitas
}