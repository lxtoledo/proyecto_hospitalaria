// DiagnosticoDTO.java
package com.hospital.gestionhospitalaria.dto;

public class DiagnosticoDTO {
    private Integer idConsulta;
    private String descripcion;
    private String tipo;

    public Integer getIdConsulta() {
        return idConsulta;
    }

    public void setIdConsulta(Integer idConsulta) {
        this.idConsulta = idConsulta;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }
    // Genera Getters y Setters para todos los campos
}