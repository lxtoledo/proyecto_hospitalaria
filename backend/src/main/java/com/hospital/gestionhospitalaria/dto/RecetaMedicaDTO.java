package com.hospital.gestionhospitalaria.dto;

import java.util.List;

public class RecetaMedicaDTO {
    private Integer idConsulta;
    private String indicaciones;
    private List<DetalleRecetaDTO> detalles;

    public Integer getIdConsulta() {
        return idConsulta;
    }

    public void setIdConsulta(Integer idConsulta) {
        this.idConsulta = idConsulta;
    }

    public String getIndicaciones() {
        return indicaciones;
    }

    public void setIndicaciones(String indicaciones) {
        this.indicaciones = indicaciones;
    }

    public List<DetalleRecetaDTO> getDetalles() {
        return detalles;
    }

    public void setDetalles(List<DetalleRecetaDTO> detalles) {
        this.detalles = detalles;
    }

    // Genera todos los Getters y Setters
}