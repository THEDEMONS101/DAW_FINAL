package pe.edu.uncp.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import pe.edu.uncp.backend.model.Usuario;
import pe.edu.uncp.backend.repository.AdminRepository;
import pe.edu.uncp.backend.repository.UsuarioRepository;
import pe.edu.uncp.backend.security.JwtUtil;
import java.util.Map;

@RestController
public class AuthController {
    private final UsuarioRepository usuarios;
    private final AdminRepository admins;
    private final PasswordEncoder encoder;
    private final JwtUtil jwt;

    public AuthController(UsuarioRepository usuarios, AdminRepository admins,
                          PasswordEncoder encoder, JwtUtil jwt) {
        this.usuarios = usuarios;
        this.admins = admins;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    /** Registro público: siempre crea una cuenta de tipo ESTUDIANTE. */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");
        if (username == null || username.isBlank() || password == null || password.length() < 4)
            return ResponseEntity.badRequest().body(Map.of("error", "Usuario y contraseña (mín. 4 caracteres) son obligatorios"));
        if (usuarios.existsByUsername(username) || admins.existsByUsername(username))
            return ResponseEntity.status(409).body(Map.of("error", "El usuario ya existe"));
        Usuario u = new Usuario();
        u.setUsername(username);
        u.setPassword(encoder.encode(password));
        usuarios.save(u);
        return ResponseEntity.status(201).body(Map.of("message", "Cuenta de estudiante registrada"));
    }

    /** Busca primero en la tabla admins y luego en usuarios (estudiantes). */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");
        if (username == null || password == null)
            return ResponseEntity.status(401).body(Map.of("error", "Credenciales inválidas"));

        var admin = admins.findByUsername(username).filter(a -> encoder.matches(password, a.getPassword()));
        if (admin.isPresent())
            return ResponseEntity.ok(Map.of("token", jwt.generarToken(username, "ADMIN"),
                    "username", username, "rol", "ADMIN"));

        var usuario = usuarios.findByUsername(username).filter(u -> encoder.matches(password, u.getPassword()));
        if (usuario.isPresent())
            return ResponseEntity.ok(Map.of("token", jwt.generarToken(username, "ESTUDIANTE"),
                    "username", username, "rol", "ESTUDIANTE"));

        return ResponseEntity.status(401).body(Map.of("error", "Credenciales inválidas"));
    }
}
