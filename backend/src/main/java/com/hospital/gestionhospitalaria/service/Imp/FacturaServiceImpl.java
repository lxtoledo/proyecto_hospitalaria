package com.hospital.gestionhospitalaria.service.Imp;

import com.hospital.gestionhospitalaria.dto.FacturaDTO;
import com.hospital.gestionhospitalaria.entity.DetalleFactura;
import com.hospital.gestionhospitalaria.entity.Factura;
import com.hospital.gestionhospitalaria.entity.Paciente;
import com.hospital.gestionhospitalaria.repository.FacturaRepository;
import com.hospital.gestionhospitalaria.repository.PacienteRepository;
import com.hospital.gestionhospitalaria.service.FacturaService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class FacturaServiceImpl implements FacturaService {

    private final FacturaRepository facturaRepository;
    private final PacienteRepository pacienteRepository;

    public FacturaServiceImpl(FacturaRepository facturaRepository, PacienteRepository pacienteRepository) {
        this.facturaRepository = facturaRepository;
        this.pacienteRepository = pacienteRepository;
    }

    @Override
    public List<Factura> findAll() {
        return facturaRepository.findAll();
    }

    @Override
    public Optional<Factura> findById(Integer id) {
        return facturaRepository.findById(id);
    }

    @Override
    @Transactional
    public Factura save(FacturaDTO facturaDTO) {
        Paciente paciente = pacienteRepository.findById(facturaDTO.getIdPaciente())
                .orElseThrow(() -> new RuntimeException("Paciente no encontrado con ID: " + facturaDTO.getIdPaciente()));

        Factura factura = new Factura();
        factura.setPaciente(paciente);
        factura.setFechaEmision(facturaDTO.getFechaEmision());
        factura.setTotal(facturaDTO.getTotal());
        factura.setEstado(facturaDTO.getEstado());

        List<DetalleFactura> detalles = facturaDTO.getDetalles().stream().map(dto -> {
            DetalleFactura detalle = new DetalleFactura();
            detalle.setConcepto(dto.getConcepto());
            detalle.setMonto(dto.getMonto());
            detalle.setFactura(factura); // Enlace crucial con la factura padre
            return detalle;
        }).collect(Collectors.toList());

        factura.getDetalles().addAll(detalles);

        return facturaRepository.save(factura);
    }

    @Override
    @Transactional
    public Factura update(Integer id, FacturaDTO facturaDTO) {
        Factura facturaExistente = facturaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Factura no encontrada con ID: " + id));

        Paciente paciente = pacienteRepository.findById(facturaDTO.getIdPaciente())
                .orElseThrow(() -> new RuntimeException("Paciente no encontrado con ID: " + facturaDTO.getIdPaciente()));

        // Actualizar datos de la factura
        facturaExistente.setPaciente(paciente);
        facturaExistente.setFechaEmision(facturaDTO.getFechaEmision());
        facturaExistente.setTotal(facturaDTO.getTotal());
        facturaExistente.setEstado(facturaDTO.getEstado());

        // Limpiar detalles antiguos y agregar los nuevos
        facturaExistente.getDetalles().clear();
        List<DetalleFactura> detallesNuevos = facturaDTO.getDetalles().stream().map(dto -> {
            DetalleFactura detalle = new DetalleFactura();
            detalle.setConcepto(dto.getConcepto());
            detalle.setMonto(dto.getMonto());
            detalle.setFactura(facturaExistente);
            return detalle;
        }).collect(Collectors.toList());
        facturaExistente.getDetalles().addAll(detallesNuevos);

        return facturaRepository.save(facturaExistente);
    }

    @Override
    public void deleteById(Integer id) {
        if (!facturaRepository.existsById(id)) {
            throw new RuntimeException("No se puede eliminar. Factura no encontrada con ID: " + id);
        }
        facturaRepository.deleteById(id);
    }
}