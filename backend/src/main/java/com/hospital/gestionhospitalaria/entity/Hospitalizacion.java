package com.hospital.gestionhospitalaria.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "Hospitalizacion")
public class Hospitalizacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idHosp;

    @ManyToOne
    @JoinColumn(name = "idPaciente", nullable = false)
    private Paciente paciente;

    @ManyToOne
    @JoinColumn(name = "idHabitacion", nullable = false)
    private Habitacion habitacion;

    @Column(nullable = false)
    private LocalDateTime fechaIngreso;

    private LocalDateTime fechaAlta;

    @Column(columnDefinition = "TEXT")
    private String diagnosticoIngreso;

    @Column(nullable = false, length = 20)
    private String estado;

    // Getters y Setters
    public Integer getIdHosp() {
        return idHosp;
    }

    public void setIdHosp(Integer idHosp) {
        this.idHosp = idHosp;
    }

    public Paciente getPaciente() {
        return paciente;
    }

    public void setPaciente(Paciente paciente) {
        this.paciente = paciente;
    }

    public Habitacion getHabitacion() {
        return habitacion;
    }

    public void setHabitacion(Habitacion habitacion) {
        this.habitacion = habitacion;
    }

    public LocalDateTime getFechaIngreso() {
        return fechaIngreso;
    }

    public void setFechaIngreso(LocalDateTime fechaIngreso) {
        this.fechaIngreso = fechaIngreso;
    }

    public LocalDateTime getFechaAlta() {
        return fechaAlta;
    }

    public void setFechaAlta(LocalDateTime fechaAlta) {
        this.fechaAlta = fechaAlta;
    }

    public String getDiagnosticoIngreso() {
        return diagnosticoIngreso;
    }

    public void setDiagnosticoIngreso(String diagnosticoIngreso) {
        this.diagnosticoIngreso = diagnosticoIngreso;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }
}