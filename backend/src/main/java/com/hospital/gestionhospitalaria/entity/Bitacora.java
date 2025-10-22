package com.hospital.gestionhospitalaria.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "Bitacora")
public class Bitacora {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idBitacora;

    @ManyToOne
    @JoinColumn(name = "idUsuario") // Puede ser nulo si la acción es del sistema
    private Usuario usuario;

    @Column(nullable = false)
    private String accion;

    @Column(nullable = false)
    private LocalDateTime fechaHora;

    // Getters y Setters
    public Integer getIdBitacora() { return idBitacora; }
    public void setIdBitacora(Integer idBitacora) { this.idBitacora = idBitacora; }
    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
    public String getAccion() { return accion; }
    public void setAccion(String accion) { this.accion = accion; }
    public LocalDateTime getFechaHora() { return fechaHora; }
    public void setFechaHora(LocalDateTime fechaHora) { this.fechaHora = fechaHora; }
}