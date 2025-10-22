// Diagnostico.java
package com.hospital.gestionhospitalaria.entity;
import jakarta.persistence.*;

@Entity
@Table(name = "Diagnostico")
public class Diagnostico {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idDiagnostico;

    @ManyToOne
    @JoinColumn(name = "idConsulta", nullable = false)
    private Consulta consulta;

    @Column(columnDefinition = "TEXT") private String descripcion;
    @Column(nullable = false, length = 20) private String tipo;

    public Integer getIdDiagnostico() {
        return idDiagnostico;
    }

    public void setIdDiagnostico(Integer idDiagnostico) {
        this.idDiagnostico = idDiagnostico;
    }

    public Consulta getConsulta() {
        return consulta;
    }

    public void setConsulta(Consulta consulta) {
        this.consulta = consulta;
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
    // Genera Getters y Setters
}