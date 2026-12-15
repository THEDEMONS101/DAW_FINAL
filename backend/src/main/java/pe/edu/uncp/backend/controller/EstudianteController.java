package pe.edu.uncp.backend.controller;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pe.edu.uncp.backend.model.Estudiante;
import pe.edu.uncp.backend.repository.EstudianteRepository;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/students")
public class EstudianteController {
    private final EstudianteRepository repo;

    public EstudianteController(EstudianteRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Estudiante> listar() { return repo.findAll(); }

    @PostMapping
    public ResponseEntity<Estudiante> crear(@Valid @RequestBody Estudiante e) {
        e.setId(null);
        return ResponseEntity.status(201).body(repo.save(e));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @Valid @RequestBody Estudiante datos) {
        return repo.findById(id).<ResponseEntity<?>>map(e -> {
            e.setCodigo(datos.getCodigo());
            e.setDni(datos.getDni());
            e.setNombres(datos.getNombres());
            e.setApellidos(datos.getApellidos());
            e.setCorreo(datos.getCorreo());
            e.setCarreraProfesional(datos.getCarreraProfesional());
            return ResponseEntity.ok(repo.save(e));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Estudiante eliminado"));
    }
}
