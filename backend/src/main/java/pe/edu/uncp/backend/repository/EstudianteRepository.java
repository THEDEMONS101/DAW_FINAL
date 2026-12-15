package pe.edu.uncp.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.uncp.backend.model.Estudiante;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {}
