package com.hospital.gestionhospitalaria.dto;

import java.time.LocalDateTime;

public class HospitalizacionDTO {
    private Integer idPaciente;
    private Integer idHabitacion;
    private LocalDateTime fechaIngreso;
    private LocalDateTime fechaAlta;
    private String diagnosticoIngreso;
    private String estado;

    // Getters y Setters
    public Integer getIdPaciente() { return idPaciente; }
    public void setIdPaciente(Integer idPaciente) { this.idPaciente = idPaciente; }
    public Integer getIdHabitacion() { return idHabitacion; }
    public void setIdHabitacion(Integer idHabitacion) { this.idHabitacion = idHabitacion; }
    public LocalDateTime getFechaIngreso() { return fechaIngreso; }
    public void setFechaIngreso(LocalDateTime fechaIngreso) { this.fechaIngreso = fechaIngreso; }
    public LocalDateTime getFechaAlta() { return fechaAlta; }
    public void setFechaAlta(LocalDateTime fechaAlta) { this.fechaAlta = fechaAlta; }
    public String getDiagnosticoIngreso() { return diagnosticoIngreso; }
    public void setDiagnosticoIngreso(String diagnosticoIngreso) { this.diagnosticoIngreso = diagnosticoIngreso; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}