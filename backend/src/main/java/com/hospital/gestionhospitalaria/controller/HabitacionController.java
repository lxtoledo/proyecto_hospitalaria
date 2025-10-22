package com.hospital.gestionhospitalaria.controller;

import com.hospital.gestionhospitalaria.entity.Habitacion;
import com.hospital.gestionhospitalaria.service.HabitacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/habitaciones")
public class HabitacionController {

    @Autowired
    private HabitacionService habitacionService;

    @GetMapping
    public List<Habitacion> listarTodos() { return habitacionService.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Habitacion> obtenerPorId(@PathVariable Integer id) {
        return habitacionService.findById(id)
                .map(h -> new ResponseEntity<>(h, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<Habitacion> crear(@RequestBody Habitacion habitacion) {
        Habitacion nuevaHabitacion = habitacionService.save(habitacion);
        return new ResponseEntity<>(nuevaHabitacion, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Habitacion> actualizar(@PathVariable Integer id, @RequestBody Habitacion habitacionDetalles) {
        return habitacionService.findById(id)
                .map(habitacion -> {
                    habitacion.setNumero(habitacionDetalles.getNumero());
                    habitacion.setTipo(habitacionDetalles.getTipo());
                    habitacion.setEstado(habitacionDetalles.getEstado());
                    Habitacion actualizada = habitacionService.save(habitacion);
                    return new ResponseEntity<>(actualizada, HttpStatus.OK);
                })
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer id) {
        habitacionService.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}