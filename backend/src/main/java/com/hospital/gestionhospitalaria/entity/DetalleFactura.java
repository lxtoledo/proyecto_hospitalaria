package com.hospital.gestionhospitalaria.entity;

import com.fasterxml.jackson.annotation.JsonIgnore; // <-- Asegúrate de tener este import
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "DetalleFactura")
public class DetalleFactura {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idDetalleFactura;

    @JsonIgnore // <-- ¡LA ANOTACIÓN MÁS IMPORTANTE!
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idFactura", nullable = false)
    private Factura factura;

    @Column(nullable = false, length = 150)
    private String concepto;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal monto;

    // Getters y Setters
    public Integer getIdDetalleFactura() { return idDetalleFactura; }
    public void setIdDetalleFactura(Integer idDetalleFactura) { this.idDetalleFactura = idDetalleFactura; }
    public Factura getFactura() { return factura; }
    public void setFactura(Factura factura) { this.factura = factura; }
    public String getConcepto() { return concepto; }
    public void setConcepto(String concepto) { this.concepto = concepto; }
    public BigDecimal getMonto() { return monto; }
    public void setMonto(BigDecimal monto) { this.monto = monto; }
}