package com.hospital.gestionhospitalaria.controller;

import com.hospital.gestionhospitalaria.dto.LoginRequest;
import com.hospital.gestionhospitalaria.dto.LoginResponse;
import com.hospital.gestionhospitalaria.entity.Usuario;
import com.hospital.gestionhospitalaria.repository.UsuarioRepository;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.security.Key;
import java.util.Date;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    // --- 1. Usamos campos 'final' para la inyección por constructor ---
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final Key signingKey; // Guardaremos la clave ya procesada

    // --- 2. Inyectamos todo a través del constructor (mejor práctica) ---
    public AuthController(UsuarioRepository usuarioRepository,
                          PasswordEncoder passwordEncoder,
                          @Value("${jwt.secret.key}") String secretKey) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;

        // --- 3. Preparamos la clave para el nuevo método 'signWith' ---
        byte[] keyBytes = Decoders.BASE64.decode(secretKey);
        this.signingKey = Keys.hmacShaKeyFor(keyBytes);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {

        Usuario usuario = usuarioRepository.findByNombreUsuario(loginRequest.getNombreUsuario())
                .orElseThrow(() -> new RuntimeException("Usuario o contraseña incorrectos"));

        if (passwordEncoder.matches(loginRequest.getContraseña(), usuario.getContraseña())) {
            String token = Jwts.builder()
                    .setSubject(usuario.getNombreUsuario())
                    .claim("rol", usuario.getRol())
                    .setIssuedAt(new Date())
                    .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 10)) // 10 horas
                    // --- 4. Usamos el nuevo método 'signWith' que no está obsoleto ---
                    .signWith(signingKey)
                    .compact();
            return ResponseEntity.ok(new LoginResponse(token));
        } else {
            throw new RuntimeException("Usuario o contraseña incorrectos");
        }
    }
}