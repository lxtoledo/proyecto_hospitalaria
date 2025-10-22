package com.hospital.gestionhospitalaria.controller;

import com.hospital.gestionhospitalaria.dto.BitacoraDTO;
import com.hospital.gestionhospitalaria.entity.Bitacora;
import com.hospital.gestionhospitalaria.service.BitacoraService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bitacora")
public class BitacoraController {

    private final BitacoraService bitacoraService;

    public BitacoraController(BitacoraService bitacoraService) {
        this.bitacoraService = bitacoraService;
    }

    @GetMapping
    public List<Bitacora> listarRegistros() {
        return bitacoraService.findAll();
    }

    // Nota: Este endpoint es para demostración. En un sistema real, los registros
    // de la bitácora se crearían automáticamente desde otros servicios.
    @PostMapping
    public ResponseEntity<?> crearRegistro(@RequestBody BitacoraDTO bitacoraDTO) {
        try {
            Bitacora nuevoRegistro = bitacoraService.save(bitacoraDTO);
            return new ResponseEntity<>(nuevoRegistro, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
}