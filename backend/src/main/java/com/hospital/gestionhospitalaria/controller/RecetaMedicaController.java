package com.hospital.gestionhospitalaria.controller;

import com.hospital.gestionhospitalaria.dto.RecetaMedicaDTO;
import com.hospital.gestionhospitalaria.entity.RecetaMedica;
import com.hospital.gestionhospitalaria.service.RecetaMedicaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/recetas")
public class RecetaMedicaController {

    @Autowired
    private RecetaMedicaService recetaMedicaService;

    @GetMapping
    public List<RecetaMedica> listarRecetas() {
        return recetaMedicaService.findAll();
    }

    @PostMapping
    public ResponseEntity<?> crearReceta(@RequestBody RecetaMedicaDTO recetaMedicaDTO) {
        try {
            RecetaMedica nuevaReceta = recetaMedicaService.save(recetaMedicaDTO);
            return new ResponseEntity<>(nuevaReceta, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
}