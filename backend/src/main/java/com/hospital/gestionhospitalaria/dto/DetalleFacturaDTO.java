package com.hospital.gestionhospitalaria.dto;

import java.math.BigDecimal;

public class DetalleFacturaDTO {
    private String concepto;
    private BigDecimal monto;

    // Getters y Setters
    public String getConcepto() { return concepto; }
    public void setConcepto(String concepto) { this.concepto = concepto; }
    public BigDecimal getMonto() { return monto; }
    public void setMonto(BigDecimal monto) { this.monto = monto; }
}