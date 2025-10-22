package com.hospital.gestionhospitalaria;

import io.swagger.v3.oas.annotations.OpenAPIDefinition; // <-- Importa esto
import io.swagger.v3.oas.annotations.info.Info;       // <-- Importa esto
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// V ↓↓↓ AÑADE ESTA ANOTACIÓN ↓↓↓ V
@OpenAPIDefinition(info = @Info(title = "API de Gestión Hospitalaria", version = "1.0", description = "Documentación de los endpoints del sistema de gestión hospitalaria."))
@SpringBootApplication
public class GestionHospitalariaApplication {

    public static void main(String[] args) {
        SpringApplication.run(GestionHospitalariaApplication.class, args);
    }

}