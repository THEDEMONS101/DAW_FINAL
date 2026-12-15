package pe.edu.uncp.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import pe.edu.uncp.backend.model.Usuario;
import pe.edu.uncp.backend.repository.UsuarioRepository;
import pe.edu.uncp.backend.security.JwtUtil;
import java.util.Map;

@RestController
public class AuthController {
    private final UsuarioRepository repo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwt;

    public AuthController(UsuarioRepository repo, PasswordEncoder encoder, JwtUtil jwt) {
        this.repo = repo; this.encoder = encoder; this.jwt = jwt;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");
        if (username == null || username.isBlank() || password == null || password.length() < 4)
            return ResponseEntity.badRequest().body(Map.of("error", "Usuario y contraseña (mín. 4 caracteres) son obligatorios"));
        if (repo.existsByUsername(username))
            return ResponseEntity.status(409).body(Map.of("error", "El usuario ya existe"));
        Usuario u = new Usuario();
        u.setUsername(username);
        u.setPassword(encoder.encode(password));
        repo.save(u);
        return ResponseEntity.status(201).body(Map.of("message", "Usuario registrado"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");
        if (username == null || password == null)
            return ResponseEntity.status(401).body(Map.of("error", "Credenciales inválidas"));
        return repo.findByUsername(username)
                .filter(u -> encoder.matches(password, u.getPassword()))
                .<ResponseEntity<?>>map(u -> ResponseEntity.ok(
                        Map.of("token", jwt.generarToken(u.getUsername()), "username", u.getUsername())))
                .orElse(ResponseEntity.status(401).body(Map.of("error", "Credenciales inválidas")));
    }
}
